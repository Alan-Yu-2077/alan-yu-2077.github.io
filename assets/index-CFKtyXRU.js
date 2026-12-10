(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const er=["en","zh","fr"];let wr="en";const Ls=()=>wr;function ju(n){return er.includes(n)&&(wr=n),wr}const bc=n=>n!==null&&typeof n=="object"&&!Array.isArray(n)&&"en"in n&&Object.keys(n).every(e=>er.includes(e)),Ec=n=>n.replace(/ ([?!;])/g," $1").replace(/ :/g," :").replace(/« /g,"« ").replace(/ »/g," »");function Ss(n,e=wr){if(!bc(n))return n;const t=n[e];return t===void 0?n.en:e==="fr"&&typeof t=="string"?Ec(t):t}function qi(n,e=wr){return bc(n)?Ss(n,e):Array.isArray(n)?n.map(t=>qi(t,e)):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([t,i])=>[t,qi(i,e)])):n}const wc={name:"Alan Yu",title:{en:"Software Engineer · AI Systems",zh:"软件工程师 · AI 系统",fr:"Software Engineer · AI Systems"},tagline:{en:"I enjoy building things from scratch. Give me a new feature your team needs, and I’ll make it real end to end.",zh:"我享受从无到有把东西搭出来的过程。给我一个团队需要的新功能，我会端到端地把它变成现实。",fr:"J’aime construire à partir de zéro. Confiez-moi une nouvelle fonctionnalité dont votre équipe a besoin : je la concrétiserai de bout en bout."},status:{en:"Open to work",zh:"求职中",fr:"À l’écoute d’opportunités"},staffNo:"No. 000001",facts:[{k:{en:"Looking for",zh:"求职意向",fr:"Recherche"},v:{en:"January 2027 internship",zh:"2027 年 1 月起实习",fr:"Stage dès janvier 2027"},print:{en:"January 2027 internship, up to 6 months · Convention de stage provided",zh:"2027 年 1 月起实习，最长 6 个月 · 可提供实习协议（convention de stage）",fr:"Stage dès janvier 2027, jusqu’à 6 mois · Convention de stage fournie"}},{k:{en:"Location",zh:"所在地",fr:"Localisation"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Education",zh:"学历",fr:"Formation"},v:{en:"BSc CS · EPITA",zh:"计算机科学学士 · EPITA",fr:"Bachelor informatique · EPITA"}},{k:{en:"Languages",zh:"语言",fr:"Langues"},v:{en:"English · Chinese",zh:"英语 · 中文",fr:"Anglais · Chinois"}}],contact:{email:"yualan077@gmail.com",github:"github.com/Alan-Yu-2077",site:"",home:"alanyu.here",location:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"},resumePdf:"alan-yu-2077.github.io/alan-yu-resume.pdf",phone:"",wechat:"",linkedin:"linkedin.com/in/alanyu2077",note:{en:"January 2027 internship in Paris · English-speaking team · Convention de stage provided",zh:"2027 年 1 月起在巴黎实习 · 英语工作环境 · 可提供实习协议",fr:"Stage à Paris dès janvier 2027 · Équipe anglophone · Convention de stage fournie"}},about:{lead:{en:"I build long-running AI agents: the software around the model, not the model itself.",zh:"我构建长时间运行的 AI agent：做的是模型外围的软件，而不是模型本身。",fr:"Je développe des agents IA qui tournent dans la durée : le logiciel autour du modèle, pas le modèle lui-même."},intro:{en:"My CS degree in Paris is a dual degree with Chang’an University’s AI program, but I chose the systems side over model training. When OpenClaw took off in early 2026, I started building my own personal agent. Over the next three months, I got hands-on with the whole agent stack.",zh:"我在巴黎读的计算机学位，和长安大学的人工智能专业是双学位；不过我选了系统方向，而不是模型训练。2026 年初 OpenClaw 火起来的时候，我开始动手做自己的个人 agent。接下来的三个月里，我把整条 agent 技术栈都亲手实践了一遍。",fr:"Mon cursus d’informatique à Paris s’inscrit dans un double diplôme avec la filière IA de l’université Chang’an, mais j’ai choisi le versant systèmes plutôt que l’entraînement de modèles. Quand OpenClaw a décollé début 2026, j’ai commencé à construire mon propre agent personnel. Au cours des trois mois suivants, j’ai pris en main l’ensemble de la stack agent."},pointsLead:{en:"What I work on:",zh:"我的方向：",fr:"Ce sur quoi je travaille :"},points:[{k:{en:"Agent architecture",zh:"Agent 架构",fr:"Architecture d’agents"},v:{en:"Personal agents that stay stable and remember across one long session",zh:"在单次长会话里保持稳定、拥有长程记忆的个人 agent",fr:"Des agents personnels qui restent stables et gardent la mémoire tout au long d’une même session"}},{k:{en:"Full-stack",zh:"全栈",fr:"Full-stack"},v:{en:"A whole agent product built on my own, backend and app included",zh:"独立做出一款完整的 agent 产品，后端和 App 都包括在内",fr:"Un produit agent complet, développé en autonomie, backend et application compris"}},{k:{en:"Production engineering",zh:"生产级工程",fr:"Systèmes en production"},v:{en:"Strict discipline and distributed design as I move toward business agents",zh:"在转向 toB agent 的路上，坚持严格的工程纪律，实践分布式设计",fr:"Une discipline stricte et une architecture distribuée, à mesure que je m’oriente vers les agents B2B"}}],now:[{k:{en:"Why a startup",zh:"为什么选初创公司",fr:"Pourquoi une startup"},v:{en:"I learn by building: what I know about agents came from shipping my own and using it every day. A startup is where I’d get to build the most.",zh:"我靠动手来学：我对 agent 的了解，都来自亲手把自己的 agent 做出来、每天用它。初创公司是我能动手做得最多的地方。",fr:"J’apprends en construisant : ce que je sais des agents, je l’ai appris en livrant le mien et en m’en servant chaque jour. C’est en startup que j’aurai le plus d’occasions de construire."}},{k:{en:"Availability",zh:"到岗时间",fr:"Disponibilité"},v:{en:"Full-time from 18 January 2027, for up to 6 months. Permanent role welcome from June 2027.",zh:"2027 年 1 月 18 日起可全职到岗，最长 6 个月。2027 年 6 月起接受转正。",fr:"Temps plein dès le 18 janvier 2027, pour 6 mois maximum. CDI envisageable à partir de juin 2027."}}],code:[["c","// about.me"],["k","const","v"," me ","p","= {"],["p","  name:    ","s",'"Alan Yu"',"p",","],["p","  role:    ","s",{en:'"Software Engineer · AI Systems"',zh:'"软件工程师 · AI 系统"',fr:'"Software Engineer · AI Systems"'},"p",","],["p","  base:    ","s",{en:'"Paris, France"',zh:'"法国巴黎"',fr:'"Paris, France"'},"p",","],["p","  focus:   [","s",{en:'"agent runtime"',zh:'"agent 运行时"',fr:'"runtime d’agent"'},"p",", ","s",{en:'"long-term memory"',zh:'"长程记忆"',fr:'"mémoire à long terme"'},"p","],"],["p","  seeking: ","s",{en:'"January 2027 internship"',zh:'"2027 年 1 月起实习"',fr:'"stage dès janvier 2027"'},"p",","],["p","  open:    ","n","true","p",","],["p","};"]]},skills:[{group:{en:"Agent Systems & Runtime",zh:"Agent 系统与运行时",fr:"Systèmes d’agents & runtime"},tone:"blue",items:[{name:{en:"Agent Loops & StateGraph",zh:"Agent 循环与 StateGraph",fr:"Boucles d’agent & StateGraph"},key:{en:"Agent loops",zh:"Agent 循环",fr:"Boucles d’agent"}},{name:{en:"Tool Calling & Registry",zh:"工具调用与注册表",fr:"Appel d’outils & registre"},key:{en:"Tool calling",zh:"工具调用",fr:"Appel d’outils"}},{name:"MCP (Model Context Protocol)",key:"MCP"},{name:{en:"Memory & Context Management",zh:"记忆与上下文管理",fr:"Gestion de la mémoire & du contexte"},key:{en:"Memory",zh:"记忆管理",fr:"Mémoire"}},{name:{en:"Tracing & Observability",zh:"链路追踪与可观测性",fr:"Tracing & observabilité"},key:{en:"Tracing",zh:"链路追踪",fr:"Tracing"}},{name:{en:"RAG & Data Pipelines",zh:"RAG 与数据管线",fr:"RAG & pipelines de données"},key:"RAG"}]},{group:{en:"Languages & Backend",zh:"编程语言与后端",fr:"Langages & backend"},tone:"violet",items:[{name:"TypeScript / Node.js / Bun",key:"TypeScript"},{name:"Python"},{name:"Swift"},{name:"PostgreSQL / SQLite",key:"PostgreSQL"},{name:"Zod"},{name:"WebSockets / WebRTC",key:"WebSockets"}]},{group:{en:"Infrastructure & Workflow",zh:"基础设施与工作流",fr:"Infrastructure & workflow"},tone:"amber",items:[{name:"Docker"},{name:{en:"Lease & State-Machine Orchestration",zh:"租约与状态机编排",fr:"Orchestration par leases & machines à états"},key:{en:"State machines",zh:"状态机",fr:"Machines à états"}},{name:"n8n"},{name:"CI/CD (GitHub Actions / Xcode Cloud)",key:"CI/CD"},{name:{en:"AI-Assisted Engineering (Claude Code)",zh:"AI 辅助工程（Claude Code）",fr:"Ingénierie assistée par IA (Claude Code)"},key:"Claude Code"}]}],experience:[{company:"airi & velin · moeru-ai",role:{en:"Open-source contributor",zh:"开源贡献者",fr:"Contributions open source"},period:"2026.06 – 2026.08",link:"https://github.com/moeru-ai/airi",points:[{en:"Shipped web search for airi (~50k★ AI companion), a feature users kept asking for (#2066)",zh:"为 airi（约 5 万星的 AI 伙伴项目）上线了用户呼声很高的网页搜索（#2066）",fr:"Ajout de la recherche web à airi (compagnon IA, ~50k ★), une fonctionnalité très demandée par les utilisateurs (#2066)"},{en:"Fixed a background-process leak in airi’s computer-use MCP (#2006)",zh:"修复 airi 的 computer-use MCP 中后台进程泄漏的问题（#2006）",fr:"Correction d’une fuite de processus en arrière-plan dans le MCP computer-use d’airi (#2006)"},{en:"Landed prompt-as-tool in velin (#49)",zh:"在 velin 中落地 prompt-as-tool（#49）",fr:"Intégration de prompt-as-tool dans velin (#49)"}],stack:[{en:"Open source",zh:"开源",fr:"Open source"},"TypeScript","Vue","MCP"]},{company:{en:"ByteDance · TRAE",zh:"字节跳动 · TRAE",fr:"ByteDance · TRAE"},role:{en:"Campus Partner, Lead",zh:"校园合伙人（负责人）",fr:"Partenaire campus, responsable"},period:"2025",place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},link:"https://www.trae.ai/",points:[{en:"Ran TRAE hackathons and vibe-coding workshops for students at Chang’an University",zh:"在长安大学面向学生组织 TRAE 黑客松和 vibe coding 工作坊",fr:"Organisation de hackathons TRAE et d’ateliers de vibe coding pour les étudiants de l’université Chang’an"},{en:"Named Outstanding Campus Partner of the Year",zh:"获评年度优秀校园伙伴",fr:"Titre de partenaire campus remarquable de l’année"}],stack:["TRAE",{en:"Hackathons",zh:"黑客松",fr:"Hackathons"},{en:"Workshops",zh:"工作坊",fr:"Ateliers"},{en:"Developer community",zh:"开发者社区",fr:"Communauté de développeurs"}]},{company:{en:"Sino-French International Exchange Association",zh:"中法国际交流协会",fr:"Association sino-française d’échanges internationaux"},short:{en:"Sino-French Association",zh:"中法国际交流协会",fr:"Association sino-française"},role:{en:"Founding President",zh:"创始主席",fr:"Fondation et présidence"},period:{en:"2025.05 – Autumn 2026",zh:"2025.05 – 2026 年秋",fr:"2025.05 – automne 2026"},place:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},points:[{en:"Founded the official student association: ~50 members from all four years, now run by my successor",zh:"创立官方学生协会：约 50 名成员，覆盖全部四个年级，现已交由继任者运营",fr:"Création de l’association étudiante officielle : ~50 membres issus des quatre promotions, aujourd’hui reprise par la relève"},{en:"Started the welcome-night tradition for freshmen and foreign teachers: ~RMB 7,000, university and sponsors",zh:"开创迎新晚会的传统，邀请新生和外教参加：经费近 7000 元，来自学校拨款和商业赞助",fr:"Lancement de la soirée d’intégration, devenue une tradition, pour les nouveaux étudiants et les enseignants étrangers : ~7 000 RMB, financés par l’université et des sponsors"},{en:"Invited a French developer to teach AI agents beyond the curriculum: 8 workshop sessions",zh:"邀请一位法国开发者讲授课程之外的 AI agent 知识：共举办 8 期工作坊",fr:"Invitation d’un développeur français pour enseigner les agents IA au-delà du programme : 8 ateliers"}],stack:[{en:"University-registered",zh:"学校备案",fr:"Agrément universitaire"},{en:"Budget & sponsorship",zh:"经费预算与赞助",fr:"Budget & sponsoring"},{en:"Agent workshops",zh:"Agent 工作坊",fr:"Ateliers agents"}]},{company:{en:"E-class, Chang’an University",zh:"长安大学 E-class",fr:"E-class, université Chang’an"},role:{en:"Technical Intern",zh:"技术实习生",fr:"Stagiaire technique"},period:"2024.10 – 2025.02",place:{en:"Xi’an",zh:"西安",fr:"Xi’an"},points:[{en:"Selected 1 of 12",zh:"12 人中选 1",fr:"1 profil retenu sur 12"},{en:"Owned the data pipeline for AI Counselor, a campus RAG assistant",zh:"负责校园 RAG 助手 AI Counselor 的数据管线",fr:"Responsable du pipeline de données d’AI Counselor, un assistant RAG pour le campus"},{en:"Built a crawler that resumes where it stopped after a restart",zh:"编写支持断点续爬的爬虫，重启后从中断处接着抓取",fr:"Développement d’un crawler qui reprend là où il s’était arrêté après un redémarrage"}],stack:["Python","Selenium","RAG",{en:"Data pipelines",zh:"数据管线",fr:"Pipelines de données"}]}],projects:[{name:"Luna",period:"2026.06 – 2026.09",tag:{en:"Long-running personal agent",zh:"长时间运行的个人 agent",fr:"Agent personnel longue durée"},color:"#a5e3a0",what:{en:"A desktop AI companion that stays in one long session and remembers you",zh:"一个桌面 AI 伙伴，始终待在同一个长会话里，并且记得你",fr:"Un compagnon IA de bureau qui vit dans une seule longue session et se souvient de vous"},did:{en:"Built its runtime and long-term memory myself, over 260+ logged versions",zh:"亲手构建它的运行时和长程记忆，留有 260 多个版本的迭代记录",fr:"J’ai construit moi-même son runtime et sa mémoire à long terme, sur plus de 260 versions documentées"},learned:{en:"How to fix what breaks in a long-running agent: persona drift, tool overload, hallucination, memory loss",zh:"逐一解决长时间运行的 agent 会遇到的人格漂移、工具超载、幻觉、记忆丢失等问题",fr:"Comment réparer ce qui casse dans un agent qui tourne longtemps — dérive de personnalité, surcharge d’outils, hallucinations, pertes de mémoire"},next:{en:"Planning a v2.0 rebuild (Python → TS → TS v2.0): the tech has moved on in six months, so I’ll try a new memory architecture and new engineering standards",zh:"计划中的 v2.0 重建（Python → TS → TS v2.0）。时隔半年技术也在升级，我打算尝试新的记忆架构和新的工程规范",fr:"Une refonte v2.0 en projet (Python → TS → TS v2.0). La technologie a évolué en six mois, je vais donc tester une nouvelle architecture mémoire et de nouveaux standards d’ingénierie"},keywords:[{en:"Agent runtime",zh:"Agent 运行时",fr:"Runtime d’agent"},{en:"Long-term memory",zh:"长程记忆",fr:"Mémoire à long terme"},"TypeScript","SQLite","Electron"],links:[{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/Luna"},{label:"agent-kernel",href:"https://github.com/Alan-Yu-2077/agent-kernel"},{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/Luna/"}],demo:"luna"},{name:"Echo",period:{en:"2026.10 – Present",zh:"2026.10 – 至今",fr:"2026.10 – aujourd’hui"},tag:{en:"iOS AI companion",zh:"iOS AI 陪伴应用",fr:"Compagnon IA sur iOS"},color:"#8fd0ff",what:{en:"A small black cat on your iPhone that chats with you and remembers your life",zh:"住在你 iPhone 里的一只小黑猫，陪你聊天，记得你生活里的点点滴滴",fr:"Un petit chat noir sur votre iPhone, qui discute avec vous et se souvient de votre vie"},did:{en:"Designed the product and built all of it: backend, avatar engine, iOS app",zh:"设计产品，并独立完成后端、虚拟形象引擎和 iOS App 的全部开发",fr:"J’ai conçu le produit et je l’ai entièrement développé, du backend à l’app iOS en passant par le moteur d’avatar"},learned:{en:"Taking an agent from one computer to a multi-user server, then onto a real phone, end to end",zh:"把一个 agent 从单机运行搬到服务器上支撑多用户，再端到端地做成真正在手机上跑起来的产品",fr:"Faire passer un agent d’un seul ordinateur à un serveur multi-utilisateur, puis jusqu’à un vrai téléphone, de bout en bout"},keywords:[{en:"Multi-user backend",zh:"多用户后端",fr:"Backend multi-utilisateur"},"Swift","TypeScript","PostgreSQL",{en:"Cost tracking",zh:"成本追踪",fr:"Suivi des coûts"}],links:[],demo:"echo"},{name:"Hold’em",period:"2026.11",tag:{en:"Serverless P2P poker",zh:"无服务器 P2P 扑克",fr:"Poker P2P sans serveur"},color:"#ff9eb5",what:{en:"Texas Hold’em for friends in one static web page, with no game server",zh:"一个静态网页就能和朋友玩德州扑克，无需游戏服务器",fr:"Un Texas Hold’em entre amis dans une simple page web statique, sans serveur de jeu"},did:{en:"Built peer-to-peer play and a card deal that even the host can’t peek at",zh:"实现点对点对局，以及连房主都偷看不到的发牌",fr:"J’ai développé le jeu en pair-à-pair et une distribution des cartes que même l’hôte ne peut pas espionner"},learned:{en:"Applied my software security course: security among parties who don’t trust each other",zh:"把软件安全课所学用于实践，在互不信任的各方之间建立安全",fr:"Mise en pratique de mon cours de sécurité logicielle, pour établir la sécurité entre des parties qui ne se font pas confiance"},keywords:["WebRTC",{en:"Mental poker",zh:"心理扑克",fr:"Mental poker"},{en:"P-256 crypto",zh:"P-256 加密",fr:"Cryptographie P-256"},"Three.js"],links:[{label:{en:"Live demo",zh:"在线体验",fr:"Démo en ligne"},href:"https://alan-yu-2077.github.io/holdem/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/holdem"}],demo:"holdem"},{name:"Podcast Tutor",period:{en:"2026.11 – Present",zh:"2026.11 – 至今",fr:"2026.11 – aujourd’hui"},tag:{en:"Distributed agent system",zh:"分布式 agent 系统",fr:"Système d’agents distribué"},color:"#ffd866",what:{en:"Nightly learning podcasts: light agent planning in the cloud, heavy TTS on users’ idle Macs",zh:"每晚生成学习播客，轻量的 agent 规划在云端，繁重的 TTS 在用户闲置的 Mac 上",fr:"Podcasts éducatifs chaque nuit — agents légers dans le cloud, TTS lourd sur les Mac inactifs"},did:{en:"Applied n8n workflow design and distributed design, set the system–agent boundary, and established strict engineering discipline for a production workflow",zh:"应用 n8n 工作流设计和分布式设计，划清系统与 agent 的边界，为生产环境下的工作流程建立严格的工程纪律",fr:"J’ai appliqué la conception de workflows n8n et l’architecture distribuée, fixé la frontière entre système et agent, et instauré une discipline d’ingénierie stricte pour un workflow en production"},learned:{en:"Agents in production need rigorous engineering, so I’m learning distributed design here",zh:"进入生产环境的 agent 需要严谨的工程设计，所以我在这里实践并学习分布式设计",fr:"Un agent en production exige une ingénierie rigoureuse, c’est pourquoi j’apprends ici l’architecture distribuée"},keywords:[{en:"Idle compute",zh:"闲置算力",fr:"Calcul inexploité"},"n8n","Claude",{en:"Local TTS",zh:"本地 TTS",fr:"TTS local"},{en:"Fault-injection tests",zh:"故障注入测试",fr:"Tests par injection de fautes"}],links:[{label:{en:"Website",zh:"官网",fr:"Site web"},href:"https://podcast.alanyu.here/"},{label:{en:"Source",zh:"源码",fr:"Code source"},href:"https://github.com/Alan-Yu-2077/podcast-tutor"}],demo:"podcast-tutor",films:[{slug:"pt-promo",title:{en:"Promo",zh:"宣传片",fr:"Présentation"},about:{en:"What Podcast Tutor is, in under two minutes",zh:"两分钟内讲清 Podcast Tutor 是什么",fr:"Podcast Tutor en moins de deux minutes"}},{slug:"pt-demo",title:{en:"Product demo",zh:"产品演示",fr:"Démo produit"},about:{en:"One listener’s first day, filmed on the real product",zh:"一位听众的第一天，在真实产品上拍摄",fr:"La première journée d’un auditeur, filmée sur le vrai produit"}},{slug:"pt-distributed",title:{en:"Distributed design",zh:"分布式设计",fr:"Architecture distribuée"},about:{en:"Leases, fencing tokens and recovery when the Macs doing the work fall asleep",zh:"租约、防护令牌，以及干活的 Mac 进入睡眠后怎样恢复",fr:"Leases, fencing tokens et reprise quand les Mac qui font le travail se mettent en veille"}},{slug:"pt-agents",title:{en:"Agent workflow",zh:"Agent 工作流",fr:"Workflow des agents"},about:{en:"How one topic travels through the agents overnight and becomes an episode",zh:"一个主题如何在一夜之间流经各个 agent，最后变成一期节目",fr:"Comment un sujet traverse les agents pendant la nuit et devient un épisode"}}]}],education:[{school:{en:"EPITA, Paris",zh:"巴黎 EPITA",fr:"EPITA, Paris"},degree:{en:"BSc Computer Science",zh:"计算机科学学士",fr:"Bachelor en informatique (BSc)"},period:{en:"2026.09 – 2027.06 (expected)",zh:"2026.09 – 2027.06（预计）",fr:"2026.09 – 2027.06 (prévu)"},note:{en:"The Paris year of a Sino-French 3+1 joint programme (Chang’an University × EPITA).",zh:"中法 3+1 联合培养项目（长安大学 × EPITA）在巴黎的一年。",fr:"L’année parisienne d’un programme conjoint sino-français en 3+1 (université Chang’an × EPITA)."}},{school:{en:"Chang’an University",zh:"长安大学",fr:"Université Chang’an"},degree:{en:"BEng Artificial Intelligence",zh:"人工智能 · 工学学士",fr:"Bachelor en intelligence artificielle (BEng)"},period:"2023.09 – 2026.07",note:{en:"The first three years of the 3+1, in Xi’an.",zh:"3+1 项目的前三年，在西安。",fr:"Les trois premières années du 3+1, à Xi’an."},gradeMax:100,courses:[{name:"Systems Administrator",grade:100},{name:"Shell Programming",grade:98.5},{name:"C++ Object-Oriented Programming",grade:98},{name:"Computer Networks and Communication",grade:98},{name:"Java Programming",grade:96},{name:"Functional Programming",grade:94.5},{name:"Basic Python Programming",grade:94},{name:"Pattern Recognition and Machine Learning (1)",grade:90},{name:"Database",grade:90},{name:"Python Object-Oriented Programming",grade:89.7},{name:"Operating Systems",grade:89.5},{name:"Advanced Mathematics II (2)",grade:91},{name:"Probability Theory and Mathematical Statistics",grade:88},{name:"Specialized English (2)",grade:96},{name:"English Writing",grade:91}]}],awards:[{name:{en:"Outstanding Campus Partner of the Year · TRAE Achievement Award",zh:"年度优秀校园伙伴 · TRAE Achievement Award",fr:"Partenaire campus remarquable de l’année · TRAE Achievement Award"},short:{en:"Campus Partner of the Year",zh:"年度优秀校园伙伴",fr:"Partenaire campus de l’année"},year:"2025",photo:"trae",photoAlt:{en:"The award plaque: TRAE Achievement Award 2025, Outstanding Campus Partner of the Year, Chang’an University",zh:"奖牌：TRAE Achievement Award 2025，年度优秀校园伙伴，长安大学",fr:"La plaque : TRAE Achievement Award 2025, partenaire campus remarquable de l’année, université Chang’an"}}],egg:{kicker:{en:"Easter egg unlocked",zh:"彩蛋已解锁",fr:"Easter egg débloqué"},question:{en:"My favorite food?",zh:"我最爱吃什么？",fr:"Ma gourmandise préférée ?"},answer:{en:"Croissants!",zh:"可颂！",fr:"Les croissants !"},notes:[{en:"Bribes accepted in pastry form.",zh:"欢迎用可颂贿赂我。",fr:"Pots-de-vin acceptés en viennoiseries."},{en:"Still croissants. Always croissants.",zh:"还是可颂，永远是可颂。",fr:"Des croissants. Encore et toujours."},{en:"Buttery, flaky, non-negotiable.",zh:"黄油、酥皮，没得商量。",fr:"Beurré, feuilleté, non négociable."}]},next:{company:{en:"[Your Company]",zh:"[贵司]",fr:"[Votre entreprise]"},stamp:{en:"READY TO JOIN",zh:"待入职",fr:"BON POUR EMBAUCHE"},title:{en:"One badge left to print — the one with your logo on it.",zh:"还差最后一张工牌没印：印着贵司 logo 的那一张。",fr:"Il reste un badge à imprimer : celui qui porte votre logo."},text:{en:"Open to English-speaking teams across France and the EU.",zh:"法国及欧盟范围内的英语团队，我都乐意加入。",fr:"Disponible pour rejoindre une équipe anglophone, partout en France et dans l’UE."},facts:[{k:{en:"Start",zh:"到岗",fr:"Début"},v:{en:"January 2027",zh:"2027 年 1 月",fr:"Janvier 2027"}},{k:{en:"Based in",zh:"常驻",fr:"Lieu"},v:{en:"Paris, France",zh:"法国巴黎",fr:"Paris, France"}},{k:{en:"Paperwork",zh:"手续",fr:"Formalités"},v:{en:"Convention de stage",zh:"法国实习协议",fr:"Convention de stage"}}]}},Tc=[{id:"hero",prop:{en:"Badge",zh:"工牌",fr:"Badge"},nav:{en:"Hello",zh:"你好",fr:"Bonjour"},side:"R"},{id:"about",prop:{en:"Monitor",zh:"显示器",fr:"Écran"},nav:{en:"About",zh:"关于",fr:"À propos"},side:"L"},{id:"skills",prop:{en:"Keyboard",zh:"键盘",fr:"Clavier"},nav:{en:"Skills",zh:"技能",fr:"Compétences"},side:"R"},{id:"projects",prop:{en:"Second screen",zh:"副屏",fr:"Second écran"},nav:{en:"Projects",zh:"项目",fr:"Projets"},side:"R"},{id:"experience",prop:{en:"Calendar",zh:"台历",fr:"Calendrier"},nav:{en:"Experience",zh:"经历",fr:"Expérience"},side:"L"},{id:"education",prop:{en:"Books",zh:"书本",fr:"Livres"},nav:{en:"Education",zh:"教育",fr:"Formation"},side:"L"},{id:"contact",prop:{en:"Coffee & phone",zh:"咖啡和手机",fr:"Café & téléphone"},nav:{en:"Contact",zh:"联系",fr:"Contact"},side:"R"},{id:"next",prop:{en:"New badge",zh:"新工牌",fr:"Nouveau badge"},nav:"",side:"L"}],ue=qi(wc),$n=qi(Tc);function Zu(){Object.assign(ue,qi(wc)),qi(Tc).forEach((n,e)=>Object.assign($n[e],n))}const Ac={email:{en:"Email",zh:"邮箱",fr:"E-mail"},phone:{en:"Phone",zh:"电话",fr:"Téléphone"},wechat:{en:"WeChat",zh:"微信",fr:"WeChat"},linkedin:"LinkedIn",github:"GitHub",website:{en:"Website",zh:"网站",fr:"Site web"},based:{en:"Based in",zh:"所在地",fr:"Lieu"},resume:{en:"Résumé",zh:"简历",fr:"CV"}},Ju={en:"PDF ↗",zh:"PDF（英文）↗",fr:"PDF (anglais) ↗"};function Ds({withResume:n=!1}={}){const e=ue.contact,t=(i,r)=>({id:i,label:Ss(Ac[i]),...r});return[t("email",{value:e.email,href:`mailto:${e.email}`}),t("phone",{value:e.phone,href:`tel:${e.phone.replace(/[^\d+]/g,"")}`}),t("wechat",{value:e.wechat,copy:!0}),t("linkedin",{value:e.linkedin,href:`https://${e.linkedin}`}),t("github",{value:e.github,href:`https://${e.github}`}),t("website",{value:e.site,href:`https://${e.site}`}),t("based",{value:e.location}),t("resume",{value:n&&e.resumePdf?Ss(Ju):"",href:`https://${e.resumePdf}`})].filter(i=>i.value)}function Ku(){const n=ue.contact,e=Ds().filter(t=>t.id!=="based");return n.home&&e.push({id:"home",label:Ss(Ac.website),value:n.home,href:`https://${n.home}/`}),e.slice(0,6)}const Qu={language:{en:"Language",zh:"语言",fr:"Langue"},backToTop:{en:"Back to top",zh:"回到顶部",fr:"Retour en haut"},chaptersNav:{en:"Chapters",zh:"章节",fr:"Chapitres"},soundOn:{en:"Sound effects: on",zh:"音效：开",fr:"Effets sonores : activés"},soundOff:{en:"Sound effects: off",zh:"音效：关",fr:"Effets sonores : désactivés"},soundOnTitle:{en:"Sound on — click to mute",zh:"音效已开启，点击静音",fr:"Son activé — cliquer pour couper"},soundOffTitle:{en:"Sound off — click to unmute",zh:"音效已关闭，点击开启",fr:"Son coupé — cliquer pour réactiver"},quickResume:{en:"Quick résumé",zh:"简历速览",fr:"CV express"},resume:{en:"Résumé",zh:"简历",fr:"CV"},whoIAm:{en:"Who I am",zh:"自我介绍",fr:"Qui je suis"},aboutMe:{en:"About me",zh:"关于我",fr:"À propos de moi"},skills:{en:"Skills",zh:"技能",fr:"Compétences"},skillsTitle:{en:"Skills",zh:"专业技能",fr:"Compétences"},projects:{en:"Projects",zh:"项目",fr:"Projets"},projectsTitle:{en:"Projects",zh:"项目经历",fr:"Projets"},experience:{en:"Experience",zh:"经历",fr:"Expérience"},experienceTitle:{en:"Experience",zh:"实践经历",fr:"Expérience"},education:{en:"Education",zh:"教育",fr:"Formation"},educationTitle:{en:"Education",zh:"教育背景",fr:"Formation"},contact:{en:"Contact",zh:"联系",fr:"Contact"},whatsNextEyebrow:{en:"What's next",zh:"下一步",fr:"Et maintenant"},emailMe:{en:"Email me",zh:"发邮件给我",fr:"M’écrire"},scrollCue:{en:"Scroll to tour my desk",zh:"向下滚动，参观我的工位",fr:"Faites défiler pour visiter mon bureau"},skillsNote:{en:"Every skill is a keycap on the keyboard — tap one and it bounces.",zh:"每项技能都是键盘上的一颗键帽，点一下，它就会弹起来。",fr:"Chaque compétence est une touche du clavier : appuyez dessus, elle rebondit."},whatItIs:{en:"What it is",zh:"简介",fr:"Le projet"},whatIDid:{en:"What I did",zh:"我的工作",fr:"Mon rôle"},whatILearned:{en:"What I learned",zh:"收获",fr:"Ce que j’en retiens"},whatsNext:{en:"What’s next",zh:"下一步",fr:"La suite"},playDemoAria:{en:"Play the {name} demo video ({time})",zh:"播放 {name} 的演示视频（{time}）",fr:"Lire la vidéo de démo de {name} ({time})"},moreVideos:{en:"More videos",zh:"更多视频",fr:"Plus de vidéos"},filmsCount:{en:"{n} films · {m} min",zh:"{n} 部 · {m} 分钟",fr:"{n} films · {m} min"},filmsAria:{en:"More videos about {name}: {n} films, {m} minutes",zh:"{name} 的更多视频：{n} 部，共 {m} 分钟",fr:"Plus de vidéos sur {name} : {n} films, {m} minutes"},selectedCourses:{en:"Selected courses",zh:"部分课程成绩",fr:"Sélection de cours"},honors:{en:"Honors & certificates",zh:"荣誉与证书",fr:"Distinctions et certificats"},seeAwardPlaque:{en:"See the award plaque",zh:"查看奖牌",fr:"Voir la plaque"},coffeeChat:{en:"Coffee and a chat?",zh:"一起喝杯咖啡，聊聊？",fr:"Un café pour en discuter ?"},tapToCopy:{en:"Tap to copy",zh:"点击复制",fr:"Copier"},copied:{en:"Copied ✓",zh:"已复制 ✓",fr:"Copié ✓"},holdToCopy:{en:"Press and hold to copy",zh:"长按即可复制",fr:"Appui long pour copier"},printableResume:{en:"Printable résumé",zh:"可打印简历",fr:"CV imprimable"},yourMove:{en:"Your move",zh:"轮到你了",fr:"À vous de jouer"},stampClick:{en:"Click the new badge to stamp it.",zh:"点击新工牌，盖上印章。",fr:"Cliquez sur le nouveau badge pour le tamponner."},stampTap:{en:"Tap the new badge to stamp it.",zh:"轻点新工牌，盖上印章。",fr:"Touchez le nouveau badge pour le tamponner."},stamped:{en:"Stamped",zh:"已盖章",fr:"Tamponné"},makeItOfficial:{en:"Now let's make it official.",zh:"接下来，我们把它正式定下来吧。",fr:"Reste à l’officialiser."},backToFirstBadge:{en:"Back to the first badge ↑",zh:"回到第一张工牌 ↑",fr:"Retour au premier badge ↑"},hintDesktop:{en:"Psst — click, drag or type: the desk plays along ↗",zh:"悄悄说：点一点、拖一拖、敲敲键盘，桌上的东西都会回应你 ↗",fr:"Psst — cliquez, faites glisser ou tapez : le bureau joue le jeu ↗"},hintTouch:{en:"Psst — tap things on the desk ↗",zh:"悄悄说：点点桌上的东西试试 ↗",fr:"Psst — touchez les objets du bureau ↗"},eggCloseClick:{en:"click anywhere to close",zh:"点击任意位置关闭",fr:"cliquez n’importe où pour fermer"},eggCloseTap:{en:"tap anywhere to close",zh:"轻点任意位置关闭",fr:"touchez n’importe où pour fermer"},print:{en:"Print / Save as PDF",zh:"打印 / 存为 PDF",fr:"Imprimer / PDF"},backToDesk:{en:"Back to desk ✕",zh:"回到工位 ✕",fr:"Retour au bureau ✕"},summary:{en:"Summary",zh:"个人简介",fr:"Profil"},keywords:{en:"Keywords",zh:"关键词",fr:"Mots-clés"},demoVideos:{en:"Project demo videos",zh:"项目演示视频",fr:"Vidéos de démo des projets"},videos:{en:"Videos",zh:"视频",fr:"Vidéos"},closePlayer:{en:"Close the demo player",zh:"关闭播放器",fr:"Fermer le lecteur"},demoVideo:{en:"Demo video",zh:"演示视频",fr:"Vidéo de démo"},demoVideoOf:{en:"{name} demo video",zh:"{name} 演示视频",fr:"Vidéo de démo de {name}"},playVideo:{en:"Play the video",zh:"播放视频",fr:"Lire la vidéo"},videoFailed:{en:"This video didn’t load.",zh:"视频没能加载出来。",fr:"La vidéo n’a pas pu se charger."},openFile:{en:"Open the file ↗",zh:"直接打开文件 ↗",fr:"Ouvrir le fichier ↗"},videosInEnglish:{en:"",zh:"视频为英文",fr:"Vidéos en anglais"},awardPhoto:{en:"Award photo",zh:"奖牌照片",fr:"Photo de la distinction"},closePhoto:{en:"Close the photo",zh:"关闭照片",fr:"Fermer la photo"},tipBadgeFlip:{en:"Click to flip",zh:"点击翻面",fr:"Cliquer pour retourner"},tipBadgeStamp:{en:"Click to stamp it",zh:"点击盖章",fr:"Cliquer pour tamponner"},tipBadgeSwing:{en:"Click to flip · drag to swing",zh:"点击翻面 · 拖动摇晃",fr:"Cliquer pour retourner · glisser pour balancer"},tipRetype:{en:"Click to retype",zh:"点一下，重新敲一遍",fr:"Cliquer pour retaper"},tipLightOff:{en:"Light off",zh:"关灯",fr:"Éteindre la lampe"},tipLightOn:{en:"Light on",zh:"开灯",fr:"Allumer la lampe"},tipNextRole:{en:"Flip to the next role",zh:"翻到下一段经历",fr:"Passer à l’expérience suivante"},tipPlayDemo:{en:"{name} — play demo",zh:"{name}：播放演示",fr:"{name} — lire la démo"},tipOpen:{en:"{name} — open",zh:"{name}：查看",fr:"{name} — ouvrir"},tipDragScroll:{en:"Drag to scroll",zh:"拖动可滚动",fr:"Glisser pour faire défiler"},tipTossCap:{en:"Toss the cap",zh:"抛起学士帽",fr:"Lancer le chapeau de diplômé"},tipSeeAward:{en:"{name} · see the award",zh:"{name} · 查看奖牌",fr:"{name} · voir la distinction"},tipSip:{en:"Take a sip",zh:"喝一口",fr:"Boire une gorgée"},tipRefill:{en:"Empty — click to refill",zh:"喝完了，点击续杯",fr:"Vide — cliquer pour remplir"},tipBuzz:{en:"Buzz",zh:"震一下",fr:"Faire vibrer"},tipCroissant:{en:"Croissant — my favorite",zh:"可颂，我的最爱",fr:"Croissant — mon péché mignon"},tipCroissantHmm:{en:"Hmm, what’s this?",zh:"咦，这是什么？",fr:"Tiens, qu’est-ce que c’est ?"},tipChair:{en:"Click or drag to spin",zh:"点击或拖动，转一转",fr:"Cliquer ou glisser pour faire tourner"},workPass:{en:"WORK PASS",zh:"工作证",fr:"BADGE COLLABORATEUR"},newHirePass:{en:"NEW HIRE · WORK PASS",zh:"新员工 · 工作证",fr:"NOUVELLE RECRUE · BADGE"},getInTouch:{en:"Get in touch",zh:"联系我",fr:"Me contacter"},contactCaps:{en:"CONTACT",zh:"联系方式",fr:"CONTACT"},qrPlaceholder:{en:"QR placeholder · tap the badge to flip back",zh:"二维码仅为示意 · 点击工牌翻回正面",fr:"QR code fictif · touchez le badge pour le retourner"},roleOf:{en:"Role {i} of {n}",zh:"经历 {i} / {n}",fr:"Expérience {i} sur {n}"},projectCount:{en:({n})=>`${n} project${n===1?"":"s"}`,zh:({n})=>`${n} 个项目`,fr:({n})=>`${n} projet${n>1?"s":""}`},moreAbove:{en:"↑ {n} above",zh:"↑ 上面还有 {n} 个",fr:"↑ {n} de plus au-dessus"},moreBelow:{en:"↓ {n} more",zh:"↓ 下面还有 {n} 个",fr:"↓ {n} de plus"},screenDragOpen:{en:"drag to scroll · click to open",zh:"拖动滚动 · 点击查看",fr:"glisser pour défiler · cliquer pour ouvrir"},screenOpen:{en:"click to open",zh:"点击查看",fr:"cliquer pour ouvrir"},screenDragPlay:{en:"drag to scroll · click to play",zh:"拖动滚动 · 点击播放",fr:"glisser pour défiler · cliquer pour lire"},screenPlay:{en:"click to play",zh:"点击播放",fr:"cliquer pour lire"},honorsBook:{en:"Honors & Awards",zh:"荣誉奖项",fr:"Distinctions"},itemCount:{en:({n})=>`${n} item${n===1?"":"s"}`,zh:({n})=>`共 ${n} 项`,fr:({n})=>`${n} au total`},award:{en:"Award",zh:"奖项",fr:"Distinction"},mugCoffee:{en:"Coffee?",zh:"来杯咖啡？",fr:"Un café ?"},mugChat:{en:"LET'S CHAT",zh:"聊聊吧",fr:"DISCUTONS"}};function Z(n,e){const t=Qu[n];if(!t)return console.warn(`[i18n] 没有这个键：${n}`),n;const i=Ls(),r=t[i],s=r===void 0?t.en:r;let o=typeof s=="function"?s(e||{}):e?s.replace(/\{(\w+)\}/g,(a,l)=>e[l]??""):s;return i==="fr"&&r!==void 0&&(o=Ec(o)),o}const Is=()=>({en:[":"," "],zh:["：",""],fr:[" :"," "]})[Ls()],or=new Map,xe={on(n,e){return or.has(n)||or.set(n,new Set),or.get(n).add(e),()=>or.get(n).delete(e)},emit(n,e){const t=or.get(n);t&&t.forEach(i=>i(e))}},Cc="desk-resume:lang",bs={en:"en",zh:"zh-CN",fr:"fr"},Rc={en:"English",zh:"中文",fr:"Français"},eh={en:"EN",zh:"中文",fr:"FR"},th=()=>{const n=new URLSearchParams(location.search).get("lang");return er.includes(n)?n:null},nh=()=>{try{const n=localStorage.getItem(Cc);return er.includes(n)?n:null}catch{return null}};function Pc(n){ju(n),Zu(),document.documentElement.lang=bs[n]}Pc(th()||nh()||"en");function ih(n){const e=new URL(location.href);n==="en"?e.searchParams.delete("lang"):e.searchParams.set("lang",n),history.replaceState(history.state,"",e.pathname+e.search+e.hash)}function rh(n){if(!(!er.includes(n)||n===Ls())){Pc(n);try{localStorage.setItem(Cc,n)}catch{}ih(n),xe.emit("lang",n),Dc()}}const sh='<svg class="lang-globe" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" /></svg>';let oh=0;function Lc(){const n=`lang-menu-${++oh}`,e=er.map(i=>`<li><a href="?lang=${i}" hreflang="${bs[i]}" lang="${bs[i]}" data-set-lang="${i}">${Rc[i]}</a></li>`).join("");return`<div class="lang" data-lang>
        <button type="button" class="lang-btn" aria-expanded="false" aria-controls="${n}">${sh}<span class="lang-code"></span></button>
        <ul class="lang-menu" id="${n}" hidden>${e}</ul>
      </div>`}function Dc(n=document){const e=Ls();n.querySelectorAll("[data-lang]").forEach(t=>{const i=t.querySelector(".lang-btn"),r=i.querySelector(".lang-code");r.textContent=eh[e],r.lang=bs[e];const[s,o]=Is();i.setAttribute("aria-label",`${Z("language")}${s}${o}${Rc[e]}`),i.title=Z("language"),t.querySelectorAll("[data-set-lang]").forEach(a=>{a.dataset.setLang===e?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})})}const kr=n=>n.querySelector(".lang-btn").getAttribute("aria-expanded")==="true";function ki(n,e,{focus:t}={}){const i=n.querySelector(".lang-btn"),r=n.querySelector(".lang-menu");i.setAttribute("aria-expanded",String(e)),r.hidden=!e,n.classList.toggle("open",e),e&&ah(n,r),e&&t&&(r.querySelector('[aria-current="true"]')||r.querySelector("a")).focus({preventScroll:!0})}function ah(n,e){e.style.right="",e.style.transformOrigin="";const t=n.getBoundingClientRect(),i=e.offsetWidth,r=t.right-i,s=Math.max(8,Math.min(r,window.innerWidth-8-i));Math.abs(s-r)<.5||(e.style.right=`${r-s}px`,e.style.transformOrigin=`${t.left+t.width/2-s}px -8px`)}const $a=n=>document.querySelectorAll("[data-lang].open").forEach(e=>e!==n&&ki(e,!1));let qa=!1;function lh(){Dc(),!qa&&(qa=!0,document.addEventListener("click",n=>{const e=n.target.closest(".lang-btn");if(e){const i=e.closest("[data-lang]");$a(i),ki(i,!kr(i));return}const t=n.target.closest("[data-set-lang]");if(t){if(n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey)return;n.preventDefault();const i=t.closest("[data-lang]");ki(i,!1),rh(t.dataset.setLang),i.querySelector(".lang-btn").focus({preventScroll:!0});return}n.target.closest("[data-lang]")||$a()}),document.addEventListener("keydown",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");if(!e)return;const t=[...e.querySelectorAll("[data-set-lang]")],i=t.indexOf(document.activeElement);if(n.key==="Escape"&&kr(e))n.preventDefault(),n.stopPropagation(),ki(e,!1),e.querySelector(".lang-btn").focus({preventScroll:!0});else if(n.key==="ArrowDown"||n.key==="ArrowUp"){if(n.preventDefault(),!kr(e))return ki(e,!0,{focus:!0});const r=n.key==="ArrowDown"?1:-1;t[(i+r+t.length)%t.length].focus({preventScroll:!0})}},!0),document.addEventListener("focusout",n=>{const e=n.target.closest&&n.target.closest("[data-lang]");e&&kr(e)&&n.relatedTarget&&!e.contains(n.relatedTarget)&&ki(e,!1)}))}const Ic="desk-resume:sound";let Lr=!0;try{Lr=localStorage.getItem(Ic)!=="0"}catch{}function ch(n,e){const t=n.createBuffer(1,n.sampleRate,n.sampleRate),i=t.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;const r=(s,o,a,l,c)=>{s.gain.setValueAtTime(1e-4,o),s.gain.exponentialRampToValueAtTime(Math.max(2e-4,c),o+a),s.gain.exponentialRampToValueAtTime(1e-4,o+a+l)};return{tone(s,{f0:o,f1:a=o,dur:l=.1,peak:c=.2,type:u="sine",attack:h=.004,lp:f=0}){const p=n.createOscillator(),g=n.createGain();p.type=u,p.frequency.setValueAtTime(o,s),a!==o&&p.frequency.exponentialRampToValueAtTime(a,s+h+l),r(g,s,h,l,c);let v=p;if(f){const m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=f,p.connect(m),v=m}v.connect(g),g.connect(e),p.start(s),p.stop(s+h+l+.03)},noise(s,{f0:o,f1:a=o,dur:l=.1,peak:c=.1,filter:u="bandpass",q:h=1,attack:f=.004}){const p=n.createBufferSource();p.buffer=t,p.loop=!0;const g=n.createBiquadFilter();g.type=u,g.Q.value=h,g.frequency.setValueAtTime(o,s),a!==o&&g.frequency.exponentialRampToValueAtTime(a,s+f+l);const v=n.createGain();r(v,s,f,l,c),p.connect(g),g.connect(v),v.connect(e),p.start(s,Math.random()*.9),p.stop(s+f+l+.03)}}}const uh={tick:(n,e,t)=>{n.noise(e,{f0:3e3,q:1.6,dur:.022,peak:.3*t}),n.tone(e,{f0:1750,f1:1250,dur:.03,peak:.045*t})},pop:(n,e,t,i)=>{n.tone(e,{f0:440*i,f1:150*i,dur:.12,peak:.24*t}),n.noise(e,{f0:2400,dur:.014,peak:.045*t})},key:(n,e,t,i)=>{n.noise(e,{f0:2600*i,q:1.4,dur:.03,peak:.2*t}),n.tone(e,{type:"triangle",f0:200*i,f1:105*i,dur:.05,peak:.17*t})},type:(n,e,t,i)=>{n.noise(e,{f0:3200*i,q:1.2,dur:.02,peak:.17*t})},page:(n,e,t)=>{n.noise(e,{f0:900,f1:3400,q:.8,dur:.17,attack:.02,peak:.43*t})},whoosh:(n,e,t,i)=>{n.noise(e,{f0:280*i,f1:1500*i,q:.7,dur:.34,attack:.12,peak:.45*t})},flip:(n,e,t,i)=>{n.noise(e,{f0:2600,f1:4200,q:.6,dur:.12,attack:.03,peak:.2*t}),n.tone(e+.05,{f0:720*i,f1:1040*i,dur:.06,peak:.09*t})},stamp:(n,e,t)=>{n.tone(e,{f0:125,f1:46,dur:.24,peak:.5*t}),n.noise(e,{filter:"lowpass",f0:1100,dur:.05,peak:.22*t})},thud:(n,e,t,i)=>{n.tone(e,{f0:150*i,f1:68*i,dur:.15,peak:.3*t})},ding:(n,e,t)=>{n.tone(e,{f0:1568,dur:.75,peak:.13*t}),n.tone(e,{f0:2349,dur:.5,peak:.06*t}),n.tone(e,{f0:3136,dur:.3,peak:.03*t})},switch:(n,e,t)=>{n.noise(e,{f0:2800,q:2,dur:.018,peak:.34*t}),n.noise(e+.07,{f0:1900,q:2,dur:.022,peak:.26*t})},buzz:(n,e,t)=>{for(const i of[0,.19])n.tone(e+i,{type:"sawtooth",f0:152,dur:.12,attack:.012,peak:.2*t,lp:800})},sip:(n,e,t,i)=>{n.tone(e,{f0:340*i,f1:205*i,dur:.09,peak:.19*t}),n.tone(e+.11,{f0:300*i,f1:180*i,dur:.09,peak:.16*t})},pour:(n,e,t)=>{n.noise(e,{f0:520,f1:1700,q:.9,dur:.5,attack:.1,peak:.21*t}),n.tone(e,{f0:230,f1:540,dur:.5,attack:.08,peak:.12*t})},rustle:(n,e,t)=>{n.noise(e,{f0:5200,q:.5,dur:.2,attack:.04,peak:.14*t})},sparkle:(n,e,t)=>{[2093,2637,3136].forEach((i,r)=>n.tone(e+r*.055,{f0:i,dur:.22,peak:.1*t}))},tada:(n,e,t)=>{[523.25,659.25,783.99,1046.5].forEach((i,r)=>n.tone(e+r*.075,{type:"triangle",f0:i,dur:.3,peak:.13*t})),[523.25,659.25,783.99].forEach(i=>n.tone(e+.3,{f0:i*2,dur:.7,attack:.02,peak:.04*t})),n.noise(e+.28,{filter:"highpass",f0:6e3,dur:.5,attack:.05,peak:.025*t})}},hh={key:.02,type:.045,tick:.03,pop:.04,whoosh:.28,page:.12,buzz:.5};let Kt=null,Uc=null;const Ya={};function Nc(){if(!Lr)return;if(Kt){Kt.state==="suspended"&&Kt.resume().catch(()=>{});return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;Kt=new n;const e=Kt.createGain();e.gain.value=.6;const t=Kt.createDynamicsCompressor();e.connect(t),t.connect(Kt.destination),Uc=ch(Kt,e)}["pointerdown","pointerup","touchend","click","keydown"].forEach(n=>window.addEventListener(n,Nc,{capture:!0,passive:!0}));function Yt(n,{vol:e=1,delay:t=0}={}){if(!Lr||!n||!Kt||document.hidden)return;const i=()=>{const r=uh[n];if(!r)return;const s=Kt.currentTime;s-(Ya[n]??-9)<(hh[n]??.03)||(Ya[n]=s,r(Uc,s+.004+t,e,1+(Math.random()*2-1)*.1))};Kt.state==="running"?i():Kt.resume().then(i).catch(()=>{})}const us=()=>Lr;function dh(n){Lr=n;try{localStorage.setItem(Ic,n?"1":"0")}catch{}n&&Nc(),xe.emit("sound",n)}const fh={duration:37.63,rev:"2ade35bb"},ph={duration:32.83,rev:"663a34d1"},mh={duration:71.4,rev:"7b1cd89e"},gh={"podcast-tutor":{duration:38.83,rev:"69794313"},holdem:fh,echo:ph,luna:mh},vh={"pt-promo":{duration:105.64,rev:"6e93ced0"},"pt-demo":{duration:206.4,rev:"ae74cdf9"},"pt-distributed":{duration:191,rev:"f1b5a2a7"},"pt-agents":{duration:171,rev:"e40b5b08"}},_h="./media/demos/",xh=n=>{const e=Math.round(n);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},Fc=n=>Oc(_h,gh,n&&n.demo),zc=n=>Oc("./media/films/",vh,n);function Oc(n,e,t){const i=t?e[t]:null;if(!i)return null;const r=n,s=o=>`${r}${t}${o}?v=${i.rev}`;return{slug:t,duration:i.duration,time:xh(i.duration),hd:s(".mp4"),sd:s("-720.mp4"),thumb:s("-thumb.jpg"),poster:s("-poster.jpg"),file:`${r}${t}.mp4`}}const yh=""+new URL("award-trae-Dl8JLlsc.jpg",import.meta.url).href,Mh=""+new URL("award-trae-thumb-DSEZqZqM.jpg",import.meta.url).href,Sh={trae:{full:yh,thumb:Mh,w:963,h:1400}},kc=n=>n&&Sh[n]||null,W=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),bh=n=>String(n+1).padStart(2,"0"),Kn=(n,e)=>`<p class="eyebrow"><b>${bh(n)}</b><span>${W($n[n].prop)}</span><em>${W(e)}</em></p>`,Es=(n=[],e="keys")=>{if(!n.length)return"";const[t,i]=Is();return`<ul class="${e}">${n.map(r=>`<li><b>${W(r.k)}${t}</b>${i}${W(r.v)}</li>`).join("")}</ul>`},Bc=n=>`<ul class="tags">${n.map(e=>`<li>${W(e)}</li>`).join("")}</ul>`,Hc=n=>[{k:Z("whatItIs"),v:n.what},{k:Z("whatIDid"),v:n.did},{k:Z("whatILearned"),v:n.learned},{k:Z("whatsNext"),v:n.next}].filter(e=>e.v),Eh=(n,e)=>{const t=Fc(n);return t?`<a class="demo" href="${W(t.file)}" data-demo="${e}" aria-label="${W(Z("playDemoAria",{name:n.name,time:t.time}))}">
          <img src="${W(t.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />
          <span class="demo-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
          <span class="demo-time" aria-hidden="true">${W(t.time)}</span>
        </a>`:""},wh=n=>n.courses&&n.courses.length?`<h4 class="courses-h">${W(Z("selectedCourses"))}</h4>
        <ul class="courses">${n.courses.map(e=>`<li><b>${W(e.grade)}<i>/${W(n.gradeMax)}</i></b><span>${W(e.name)}</span></li>`).join("")}</ul>`:"",Vc=(n,e)=>`<a href="${W(n)}" target="_blank" rel="noopener">${e} <span aria-hidden="true">↗</span></a>`,Gc=(n,e="")=>`<dl class="facts ${e}">${n.map(t=>`<div><dt>${W(t.k)}</dt><dd>${W(t.v)}</dd></div>`).join("")}</dl>`,Th=`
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
      </svg>`;function Ah(){const n=$n.map((e,t)=>e.nav&&t>0?`<a href="#${e.id}" data-nav="${t}">${W(e.nav)}</a>`:"").join("");return`
    <a class="brand" href="#hero" aria-label="${W(Z("backToTop"))}">
${Th}
      <span class="brand-name">${W(ue.name)}</span>
    </a>
    <nav class="links" aria-label="${W(Z("chaptersNav"))}">${n}</nav>
    <div class="top-actions">
      ${Lc()}
      <button class="snd" type="button" data-sound aria-pressed="true" aria-label="Sound effects">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor" stroke-width="1.6" />
          <path class="snd-on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.6a8 8 0 0 1 0 10.8" />
          <path class="snd-off" d="M16 9.5l5 5M21 9.5l-5 5" />
        </svg>
      </button>
      <button class="btn btn-ink btn-sm" type="button" data-open-sheet>${W(Z("quickResume"))}</button>
    </div>`}function Ch(){return`
    ${Kn(0,Z("whoIAm"))}
    <p class="status"><i></i>${W(ue.status)}</p>
    <h1>${W(ue.name)}</h1>
    <p class="role">${W(ue.title)}</p>
    <p class="lead">${W(ue.tagline)}</p>
    ${Gc(ue.facts)}
    <div class="actions">
      <button class="btn btn-ink" type="button" data-open-sheet>${W(Z("quickResume"))}</button>
      <a class="btn btn-ghost" href="mailto:${W(ue.contact.email)}">${W(Z("emailMe"))}</a>
    </div>
    <p class="scroll-cue">${W(Z("scrollCue"))} <span aria-hidden="true">↓</span></p>`}function Rh(){return`
    ${Kn(1,Z("aboutMe"))}
    <h2>${W(ue.about.lead)}</h2>
    ${ue.about.intro?`<p>${W(ue.about.intro)}</p>`:""}
    ${ue.about.pointsLead?`<p>${W(ue.about.pointsLead)}</p>`:""}
    ${Es(ue.about.points)}
    <dl class="now">${ue.about.now.map(n=>`<div><dt>${W(n.k)}</dt><dd>${W(n.v)}</dd></div>`).join("")}</dl>`}function Ph(){let n=0;const e=ue.skills.map(t=>`
      <div class="skill-group tone-${t.tone}">
        <h3>${W(t.group)}</h3>
        <ul class="chips">${t.items.map(i=>`<li><button type="button" class="chip" data-skill="${n++}">${W(i.name)}</button></li>`).join("")}</ul>
      </div>`).join("");return`
    ${Kn(2,Z("skills"))}
    <h2>${W(Z("skillsTitle"))}</h2>
    <p class="muted">${W(Z("skillsNote"))}</p>
    ${e}`}function Lh(){return`
    ${Kn(4,Z("experience"))}
    <h2>${W(Z("experienceTitle"))}</h2>
    <ol class="timeline">${ue.experience.map((n,e)=>`
      <li class="job" data-job="${e}">
        <div class="row-head"><h3>${n.link?Vc(n.link,W(n.company)):W(n.company)}</h3><span class="period">${W(n.period)}</span></div>
        <p class="sub">${W([n.role,n.place].filter(Boolean).join(" · "))}</p>
        <ul class="points">${n.points.map(t=>`<li>${W(t)}</li>`).join("")}</ul>
        ${Bc(n.stack)}
      </li>`).join("")}</ol>`}function Dh(){return`
    ${Kn(3,Z("projects"))}
    <h2>${W(Z("projectsTitle"))}</h2>
    <ol class="projects">${ue.projects.map((n,e)=>{const t=Eh(n,e);return`
      <li class="project${t?" has-demo":""}" data-project="${e}"${n.color?` style="--note-c:${W(n.color)}"`:""}>
        <div class="phead">
          <div class="pmeta">
            <div class="row-head"><h3>${W(n.name)}</h3>${n.period?`<span class="period">${W(n.period)}</span>`:""}</div>
            <p class="ptag"><span class="pill">${W(n.tag)}</span></p>
          </div>
          ${t}
        </div>
        ${Es(Hc(n))}
        ${Bc(n.keywords)}
        ${n.links&&n.links.length?`<p class="plinks">${n.links.map(i=>Vc(i.href,W(i.label))).join("")}</p>`:""}
        ${Ih(n,e)}
      </li>`}).join("")}</ol>`}function Ih(n,e){const t=(n.films||[]).map(s=>zc(s.slug)).filter(Boolean);if(!t.length)return"";const i=t.reduce((s,o)=>s+o.duration,0),r={name:n.name,n:t.length,m:Math.round(i/60)};return`<a class="films" href="${W(t[0].file)}" data-films="${e}" aria-label="${W(Z("filmsAria",r))}">
          <span class="films-thumbs" aria-hidden="true">${t.map(s=>`<img src="${W(s.thumb)}" alt="" width="320" height="180" loading="lazy" decoding="async" />`).join("")}</span>
          <span class="films-text"><b>${W(Z("moreVideos"))}</b><small>${W(Z("filmsCount",r))}</small></span>
          <span class="films-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg></span>
        </a>`}function Uh(n,e){const t=kc(n.photo);return t?`<a class="award-photo" href="${W(t.full)}" target="_blank" rel="noopener" data-photo="${e}" aria-label="${W(Z("seeAwardPlaque"))}"><img src="${W(t.thumb)}" alt="" width="44" height="64" loading="lazy" decoding="async" /></a>`:""}function Nh(){return`
    ${Kn(5,Z("education"))}
    <h2>${W(Z("educationTitle"))}</h2>
    <ul class="edu">${ue.education.map(n=>`
      <li>
        <div class="row-head"><h3>${W(n.school)}</h3><span class="period">${W(n.period)}</span></div>
        <p class="sub">${W(n.degree)}</p>
        <p>${W(n.note)}</p>
        ${wh(n)}
      </li>`).join("")}</ul>
    <h2 class="h-sub">${W(Z("honors"))}</h2>
    <ul class="awards">${ue.awards.map((n,e)=>`<li><span>${W(n.name)}</span><em>${W(n.year)}</em>${Uh(n,e)}</li>`).join("")}</ul>`}function Fh(){const n=ue.contact,e=t=>{const i=`<span>${W(t.label)}</span><b>${W(t.value)}</b>`;return t.href?`<li><a href="${W(t.href)}"${/^https?:/.test(t.href)?' target="_blank" rel="noopener"':""}>${i}</a></li>`:t.copy?`<li><button type="button" data-copy="${W(t.value)}">${i}<em>${W(Z("tapToCopy"))}</em></button></li>`:`<li><div class="plain">${i}</div></li>`};return`
    ${Kn(6,Z("contact"))}
    <h2>${W(Z("coffeeChat"))}</h2>
    <p>${W(n.note)}</p>
    <ul class="contacts">${Ds({withResume:!0}).map(e).join("")}</ul>
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${W(n.email)}">${W(Z("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${W(Z("printableResume"))}</button>
    </div>`}function zh(){const n=window.matchMedia("(hover: none)").matches?"stampTap":"stampClick";return`
    ${Kn(7,Z("whatsNextEyebrow"))}
    <h2>${W(ue.next.title)}</h2>
    <p>${W(ue.next.text)}</p>
    <p class="stamp-cta" data-stamp><b>${W(Z("yourMove"))}</b><span>${W(Z(n))}</span></p>
    ${Gc(ue.next.facts,"facts-3")}
    <div class="actions">
      <a class="btn btn-ink" href="mailto:${W(ue.contact.email)}">${W(Z("emailMe"))}</a>
      <button class="btn btn-ghost" type="button" data-open-sheet>${W(Z("quickResume"))}</button>
    </div>
    <p class="back"><a href="#hero">${W(Z("backToFirstBadge"))}</a></p>`}const ja={hero:Ch,about:Rh,skills:Ph,experience:Lh,projects:Dh,education:Nh,contact:Fh,next:zh};let Za=!1;function Wc(){if(document.title=`${ue.name} · ${ue.title} · ${Z("resume")}`,document.getElementById("opening").innerHTML=`<span>${W(Z("resume"))}</span><strong>${W(ue.name)}</strong><em>${W(ue.title)}</em>`,!Za){Za=!0,document.getElementById("topbar").innerHTML=Ah(),document.getElementById("story").innerHTML=$n.map((e,t)=>`
    <section class="chapter obj-${e.side}" id="${e.id}" data-chapter="${t}" aria-label="${W(e.nav||e.prop)}">
      <div class="card card-${e.id}">${ja[e.id]()}</div>
    </section>`).join("");return}const n=document.getElementById("topbar");n.querySelector(".brand").setAttribute("aria-label",Z("backToTop")),n.querySelector(".links").setAttribute("aria-label",Z("chaptersNav")),n.querySelectorAll("[data-nav]").forEach(e=>e.textContent=$n[Number(e.dataset.nav)].nav),n.querySelector("[data-open-sheet]").textContent=Z("quickResume"),Oh(()=>document.querySelectorAll("#story .chapter").forEach((e,t)=>{const i=$n[t];e.setAttribute("aria-label",i.nav||i.prop),e.querySelector(".card").innerHTML=ja[i.id]()}))}function Oh(n){const e=[...document.querySelectorAll("#story .chapter")],t=window.scrollY,i=e.findIndex(o=>o.offsetTop+o.offsetHeight>t),r=e[i<0?e.length-1:i],s=r&&r.offsetHeight?(t-r.offsetTop)/r.offsetHeight:0;n(),!(!r||t<=0)&&window.scrollTo({top:r.offsetTop+s*r.offsetHeight,behavior:"instant"})}function Xc(n,e,t){const i=()=>{e.forEach(r=>n.classList.toggle(r,!1));for(const r of e){if(!t())return;n.classList.add(r)}};return i(),"ResizeObserver"in window?new ResizeObserver(i).observe(n):window.addEventListener("resize",i),i}let $c=()=>{};const kh=()=>$c();function Bh(){const n=(A,y=document)=>[...y.querySelectorAll(A)];if("IntersectionObserver"in window){const A=new IntersectionObserver(y=>y.forEach(x=>x.target.classList.toggle("in",x.isIntersecting)),{threshold:.08});n(".card").forEach(y=>A.observe(y))}else n(".card").forEach(A=>A.classList.add("in"));const e=n("[data-nav]");xe.on("chapter",A=>{e.forEach(y=>y.classList.toggle("active",Number(y.dataset.nav)===A)),document.documentElement.dataset.chapter=A});let t=[],i=[],r=[];const s=()=>{t=n("[data-skill]"),t.forEach(A=>{const y=Number(A.dataset.skill);A.addEventListener("pointerenter",()=>xe.emit("skill:hover",y)),A.addEventListener("pointerleave",()=>xe.emit("skill:hover",-1)),A.addEventListener("focus",()=>xe.emit("skill:hover",y)),A.addEventListener("blur",()=>xe.emit("skill:hover",-1)),A.addEventListener("click",()=>{xe.emit("skill:poke",y),hi(A)})}),i=n("[data-project]"),i.forEach(A=>{const y=Number(A.dataset.project);A.addEventListener("pointerenter",()=>xe.emit("project:hover",y)),A.addEventListener("pointerleave",()=>xe.emit("project:hover",-1)),A.addEventListener("click",()=>xe.emit("project:poke",y))}),r=n("[data-job]")};s(),xe.on("key:hover",A=>t.forEach((y,x)=>y.classList.toggle("hot",x===A))),xe.on("key:poke",A=>t[A]&&hi(t[A])),xe.on("timeline:hover",A=>i.forEach((y,x)=>y.classList.toggle("hot",x===A)));const o=window.matchMedia("(max-width: 860px)"),a=document.getElementById("stage-wrap"),l=()=>a.getBoundingClientRect().bottom,c=A=>o.matches?(l()+window.innerHeight)/2:window.innerHeight*A;xe.on("timeline:poke",A=>{const y=i[A];if(y){if(o.matches){const x=window.scrollY+y.getBoundingClientRect().top-(l()+10);window.scrollTo({top:x,behavior:"smooth"})}else y.scrollIntoView({behavior:"smooth",block:"center"});hi(y)}});const u=Vh(),h=Gh(),f=Hh();let p=!1;const g=()=>{const A=document.querySelector("[data-stamp]");return!A||!p?null:(A.classList.add("done"),A.querySelector("b").textContent=Z("stamped"),A.querySelector("span").textContent=Z("makeItOfficial"),A)};xe.on("stamped",()=>{p=!0;const A=g();A&&hi(A)});let v=-1;const m=()=>{const A=c(.55);let y=0,x=1/0;r.forEach((w,E)=>{const C=w.getBoundingClientRect(),D=Math.abs((C.top+C.bottom)/2-A);D<x&&(x=D,y=E)}),y!==v&&(v=y,r.forEach((w,E)=>w.classList.toggle("active",E===y)),xe.emit("job",y))};let d=-1;const S=()=>{if(!i.length)return;const A=c(.5);let y=0,x=1/0;i.forEach((w,E)=>{const C=w.getBoundingClientRect(),D=A<C.top?C.top-A:A>C.bottom?A-C.bottom:0;D<x&&(x=D,y=E)}),y!==d&&(d=y,xe.emit("project:read",y))},M=document.querySelector("#progress i"),_=document.getElementById("hint");let N=!1;const R=()=>{N||(N=!0,requestAnimationFrame(()=>{N=!1;const A=document.documentElement.scrollHeight-window.innerHeight;M.style.transform=`scaleX(${A>0?Math.min(1,window.scrollY/A):0})`,m(),S(),window.scrollY>40&&_.classList.remove("show")}))};window.addEventListener("scroll",R,{passive:!0}),R();const L=()=>_.textContent=Z(window.matchMedia("(hover: none)").matches?"hintTouch":"hintDesktop");L(),setTimeout(()=>window.scrollY<40&&_.classList.add("show"),2600),setTimeout(()=>_.classList.remove("show"),9e3),xe.on("poke",()=>_.classList.remove("show")),document.addEventListener("click",async A=>{const y=A.target.closest("[data-copy]");if(!y)return;const x=y.querySelector("em");try{await navigator.clipboard.writeText(y.dataset.copy),x&&(x.textContent=Z("copied"))}catch{x&&(x.textContent=Z("holdToCopy"))}hi(y),setTimeout(()=>x&&(x.textContent=Z("tapToCopy")),1800)}),$c=()=>{s(),g(),r.forEach((A,y)=>A.classList.toggle("active",y===v)),L(),u(),h(),f(),R()}}function Hh(){const n=document.getElementById("topbar"),e=n.querySelector(".brand-name"),t=n.querySelector(".top-actions");return Xc(n,["fit-1","fit-2","fit-3","fit-4"],()=>{if(e&&e.getClientRects().length&&e.scrollWidth>e.offsetWidth+.5)return!0;const i=n.clientWidth-parseFloat(getComputedStyle(n).paddingRight);return t.offsetLeft+t.offsetWidth>i+.5})}function Vh(){const n=document.getElementById("egg");n.innerHTML=`
    <div class="egg-rays" aria-hidden="true"></div>
    <div class="egg-card">
      <p class="egg-kicker"></p>
      <p class="egg-q"></p>
      <div class="egg-hole" aria-hidden="true"></div>
      <p class="egg-a"></p>
      <p class="egg-note"></p>
      <p class="egg-close"></p>
    </div>`;const e=n.querySelector(".egg-hole"),t=n.querySelector(".egg-note"),i=()=>{const h=ue.egg;n.querySelector(".egg-kicker").textContent=h.kicker,n.querySelector(".egg-q").textContent=h.question,n.querySelector(".egg-a").textContent=h.answer,n.querySelector(".egg-close").textContent=Z(window.matchMedia("(hover: none)").matches?"eggCloseTap":"eggCloseClick")};i();const r=document.getElementById("stage"),s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=0,a=0,l=0;const c=()=>{for(let h=0;h<24;h++){const f=document.createElement("span");f.className="egg-rain",f.textContent="🥐";const p=Math.random;f.style.cssText=`--x:${p()*100}%;--s:${22+p()*36}px;--d:${2.4+p()*2.2}s;--w:${p()*1.8}s;--r:${(p()-.5)*900}deg`,n.appendChild(f)}},u=()=>{n.classList.contains("show")&&(clearTimeout(o),n.classList.remove("show"),document.documentElement.classList.remove("egg-open"),xe.emit("egg:close"),setTimeout(()=>{n.classList.contains("show")||(n.hidden=!0,n.querySelectorAll(".egg-rain").forEach(h=>h.remove()))},450))};return xe.on("egg:open",()=>{const h=ue.egg.notes;t.textContent=h[a++%h.length],n.querySelectorAll(".egg-rain").forEach(m=>m.remove()),n.hidden=!1;const f=e.getBoundingClientRect(),p=f.left+f.width/2,g=f.top+f.height/2;n.style.setProperty("--hx",`${p}px`),n.style.setProperty("--hy",`${g}px`);const v=r.getBoundingClientRect();v.width&&v.height&&xe.emit("egg:target",{x:(p-v.left)/v.width*2-1,y:1-(g-v.top)/v.height*2}),n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),document.documentElement.classList.add("egg-open"),s||c(),Yt("tada",{delay:.85}),l=window.scrollY,clearTimeout(o),o=setTimeout(u,6e3)}),n.addEventListener("click",u),document.addEventListener("keydown",h=>h.key==="Escape"&&u()),window.addEventListener("scroll",()=>Math.abs(window.scrollY-l)>140&&u(),{passive:!0}),i}function Gh(){const n=document.querySelector("[data-sound]"),e=t=>{n.setAttribute("aria-pressed",String(t)),n.setAttribute("aria-label",Z(t?"soundOn":"soundOff")),n.title=Z(t?"soundOnTitle":"soundOffTitle")};return e(us()),n.addEventListener("click",()=>{const t=!us();dh(t),e(t),t&&Yt("pop"),hi(n)}),document.addEventListener("click",t=>{const i=t.target.closest("[data-skill], [data-photo], .project, .btn, [data-nav], .brand, [data-copy], .plinks a, .contacts a, .back a, .card h3 a");i&&Yt(i.matches("[data-skill]")?"key":"tick")}),xe.on("sheet",()=>Yt("page",{vol:.7})),()=>e(us())}function hi(n){n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}function Wh(){return`
  <div class="sheet-bar">
    <strong>${W(Z("quickResume"))}</strong>
    <div class="sheet-actions">
      ${Lc()}
      <button class="btn btn-ghost btn-sm" type="button" data-print>${W(Z("print"))}</button>
      <button class="btn btn-ink btn-sm" type="button" data-close-sheet>${W(Z("backToDesk"))}</button>
    </div>
  </div>`}function Ja(){const n=i=>i.replace(/^https?:\/\//,"").replace(/\/$/,""),[e,t]=Is();return`
  <article class="paper" tabindex="-1">
    <header class="paper-head">
      <div>
        <h1>${W(ue.name)}</h1>
        <p class="paper-role">${W(ue.title)} · ${W(ue.status)}</p>
      </div>
      <ul class="paper-contact">${Ku().map(i=>`<li><span>${W(i.label)}</span>${i.href?`<a href="${W(i.href)}">${W(i.value)}</a>`:W(i.value)}</li>`).join("")}</ul>
    </header>

    <ul class="paper-facts">${ue.facts.map(i=>`<li><span>${W(i.k)}</span><b>${W(i.print||i.v)}</b></li>`).join("")}</ul>

    <section>
      <h2>${W(Z("summary"))}</h2>
      <p>${W(ue.tagline)}${/[。！？]$/.test(ue.tagline)?"":" "}${W(ue.about.lead)}</p>
      ${Es(ue.about.points,"paper-keys")}
    </section>

    <section>
      <h2>${W(Z("skillsTitle"))}</h2>
      <dl class="paper-skills">${ue.skills.map(i=>`<div><dt>${W(i.group)}</dt><dd>${i.items.map(r=>W(r.name)).join(" · ")}</dd></div>`).join("")}</dl>
    </section>

    <section>
      <h2>${W(Z("projectsTitle"))}</h2>
      ${ue.projects.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${W(i.name)} <small>${W(i.tag)}</small></h3>${i.period?`<time>${W(i.period)}</time>`:""}</div>
          ${Es(Hc(i),"paper-keys")}
          <p class="paper-links">${W(Z("keywords"))}${e}${t}${i.keywords.map(W).join(" / ")}${(i.links||[]).map(r=>` · ${W(r.label)}${e}${t}<a href="${W(r.href)}">${W(n(r.href))}</a>`).join("")}</p>
        </div>`).join("")}
    </section>

    <section>
      <h2>${W(Z("experienceTitle"))}</h2>
      ${ue.experience.map(i=>`
        <div class="paper-item">
          <div class="paper-row"><h3>${W(i.company)} <small>${W([i.role,i.place].filter(Boolean).join(" · "))}</small></h3><time>${W(i.period)}</time></div>
          <ul>${i.points.map(r=>`<li>${W(r)}</li>`).join("")}</ul>
        </div>`).join("")}
    </section>

    <section class="paper-cols">
      <div>
        <h2>${W(Z("educationTitle"))}</h2>
        ${ue.education.map(i=>`
          <div class="paper-item">
            <div class="paper-row"><h3>${W(i.school)}</h3><time>${W(i.period)}</time></div>
            <p>${W(i.degree)}</p>
          </div>`).join("")}
      </div>
      
      <div class="paper-honors">
        <h2>${W(Z("honors"))}</h2>
        <ul class="paper-awards">${ue.awards.map(i=>`<li><span>${W(i.name)}</span><time>${W(i.year)}</time></li>`).join("")}</ul>
      </div>
    </section>
  </article>`}function Xh(){const n=document.getElementById("sheet");n.innerHTML=Wh()+Ja(),n.setAttribute("aria-label",Z("quickResume"));let e=null;const t=n.querySelector(".sheet-bar"),i=t.querySelector(".sheet-actions"),r=Xc(t,["fit-1","fit-2","fit-3","fit-4"],()=>i.scrollWidth>i.clientWidth+.5||t.scrollWidth>t.clientWidth+.5);xe.on("lang",()=>{n.setAttribute("aria-label",Z("quickResume")),n.querySelector(".sheet-bar strong").textContent=Z("quickResume"),n.querySelector("[data-print]").textContent=Z("print"),n.querySelector("[data-close-sheet]").textContent=Z("backToDesk"),r();const o=n.scrollTop,a=n.querySelector(".paper"),l=document.createElement("div");l.innerHTML=Ja(),a.replaceWith(l.firstElementChild),n.scrollTop=o});const s=o=>{o!==!n.hidden&&(n.hidden=!o,document.documentElement.classList.toggle("sheet-open",o),xe.emit("sheet",o),o?(e=document.activeElement,n.scrollTop=0,n.querySelector(".paper").focus({preventScroll:!0}),history.replaceState(null,"","#resume")):(history.replaceState(null,"",location.pathname+location.search),e&&e.focus&&e.focus({preventScroll:!0})))};return document.addEventListener("click",o=>{o.target.closest("[data-open-sheet]")?s(!0):o.target.closest("[data-close-sheet]")?s(!1):o.target.closest("[data-print]")&&window.print()}),document.addEventListener("keydown",o=>{o.defaultPrevented||o.key==="Escape"&&!n.hidden&&s(!1)}),location.hash==="#resume"&&s(!0),{setOpen:s}}const $h='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.5 12z" fill="currentColor" /></svg>',qh='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function Yh(){const n=document.getElementById("theater"),e=E=>{const C=document.querySelector(`.project[data-project="${E}"]`);return C&&getComputedStyle(C).getPropertyValue("--note-c").trim()||"#ffd866"},t={demos:ue.projects.map((E,C)=>({p:E,i:C,d:Fc(E)})).filter(E=>E.d)};ue.projects.forEach((E,C)=>{const D=(E.films||[]).map((H,F)=>({p:E,i:C,film:F,d:zc(H.slug)})).filter(H=>H.d);D.length&&(t[`films-${C}`]=D)});const i=Object.values(t).flat(),r=()=>i.forEach(E=>{const C=E.p=ue.projects[E.i],D=E.film!=null&&C.films[E.film];E.tab=E.name=D?D.title:C.name,E.what=D?D.about:C.what});if(r(),!n||!i.length||typeof n.showModal!="function")return;i.forEach(E=>E.color=e(E.i)),n.setAttribute("aria-label",Z("demoVideos"));const s=t.demos;n.innerHTML=`
    <div class="theater-frame">
      <div class="theater-bar">
        <nav class="theater-tabs" aria-label="${W(Z("videos"))}"></nav>
        <button type="button" class="theater-close" data-close-theater aria-label="${W(Z("closePlayer"))}">${qh}</button>
      </div>
      <div class="theater-screen">
        <video playsinline controls preload="none" aria-label="${W(Z("demoVideo"))}"></video>
        <button type="button" class="theater-start" aria-label="${W(Z("playVideo"))}">${$h}</button>
        <p class="theater-fail">${W(Z("videoFailed"))} <a target="_blank" rel="noopener">${W(Z("openFile"))}</a></p>
      </div>
      <div class="theater-cap">
        <p class="theater-what"></p>
        <p class="theater-links"></p>
      </div>
    </div>`;const o=n.querySelector(".theater-frame"),a=n.querySelector("video"),l=n.querySelector(".theater-tabs");let c=[],u=s;const h=E=>{E===u&&c.length||(u=E,l.innerHTML=E.map((C,D)=>`<button type="button" class="theater-tab" data-tab="${D}" style="--c:${W(C.color)}"><i aria-hidden="true"></i>${W(C.tab)}</button>`).join(""),c=[...l.querySelectorAll(".theater-tab")])},f=n.querySelector(".theater-what"),p=n.querySelector(".theater-links"),g=n.querySelector(".theater-fail a"),v=n.querySelector(".theater-start"),m=window.matchMedia("(prefers-reduced-motion: reduce)");let d=-1,S=0,M=null;const _=()=>Math.max(screen.width,screen.height)<=1024||!!(navigator.connection&&navigator.connection.saveData),N=()=>{const E=S;n.classList.remove("idle","ended"),a.controls=!0;const C=a.play();!C||!C.catch||C.catch(D=>{E!==S||!n.open||n.classList.contains("closing")||a.error||D&&D.name==="AbortError"||(n.classList.add("idle"),a.controls=!1,a.poster=u[d].d.poster,v.focus({preventScroll:!0}))})},R=E=>{const{d:C,color:D}=u[E];d=E,S++,n.classList.remove("idle","ended","failed"),o.style.setProperty("--note-c",D),c.forEach((H,F)=>H.setAttribute("aria-current",String(F===E))),l.scrollLeft=c[E].offsetLeft-(l.clientWidth-c[E].offsetWidth)/2,L(E),g.href=C.file,a.removeAttribute("poster"),a.src=_()?C.sd:C.hd,history.replaceState(null,"",`#demo-${C.slug}`),N()},L=E=>{const{p:C,name:D,what:H}=u[E];f.innerHTML=`<b>${W(D)}</b> ${W(H)}`;const F=Z("videosInEnglish");p.innerHTML=(C.links||[]).map(G=>`<a href="${W(G.href)}" target="_blank" rel="noopener">${W(G.label)} <span aria-hidden="true">↗</span></a>`).join("")+(F?`<span class="theater-note">${W(F)}</span>`:"");const[Y,B]=Is();a.setAttribute("aria-label",u===s?Z("demoVideoOf",{name:C.name}):`${C.name}${Y}${B}${D}`)};xe.on("lang",()=>{r(),n.setAttribute("aria-label",Z("demoVideos")),l.setAttribute("aria-label",Z("videos")),n.querySelector(".theater-close").setAttribute("aria-label",Z("closePlayer")),v.setAttribute("aria-label",Z("playVideo")),n.querySelector(".theater-fail").firstChild.nodeValue=`${Z("videoFailed")} `,g.textContent=Z("openFile");const E=u;c=[],h(E),d>=0&&d<c.length&&(c.forEach((C,D)=>C.setAttribute("aria-current",String(D===d))),L(d))});const A=(E,C,D=s)=>{if(n.open){D!==u?(h(D),R(E)):E!==d&&R(E);return}h(D),M=document.activeElement,n.classList.remove("closing"),n.showModal(),document.documentElement.classList.add("theater-open"),o.style.transformOrigin=C?`${C.x-o.offsetLeft}px ${C.y-o.offsetTop}px`:"",xe.emit("theater",!0),a.muted=!us(),R(E),a.focus({preventScroll:!0})},y=()=>{if(!(!n.open||n.classList.contains("closing"))){if(a.pause(),m.matches)return n.close();n.classList.add("closing"),setTimeout(()=>n.open&&n.close(),170)}};n.addEventListener("close",()=>{n.open||(S++,n.classList.remove("closing","idle","ended","failed"),a.pause(),a.removeAttribute("src"),a.removeAttribute("poster"),a.load(),document.documentElement.classList.remove("theater-open"),xe.emit("theater",!1),history.replaceState(null,"",location.pathname+location.search),M&&M.focus&&document.contains(M)&&M.focus({preventScroll:!0}),M=null)}),n.addEventListener("cancel",E=>{E.preventDefault(),y()}),n.addEventListener("click",E=>{(E.target===n||E.target.closest("[data-close-theater]"))&&y()}),l.addEventListener("click",E=>{const C=E.target.closest(".theater-tab");if(!C||n.classList.contains("closing"))return;const D=Number(C.dataset.tab);if(D!==d)return R(D);a.ended&&N()}),v.addEventListener("click",()=>{N(),a.focus({preventScroll:!0})}),a.addEventListener("play",()=>{n.classList.remove("idle","ended"),a.controls=!0}),a.addEventListener("ended",()=>{n.classList.add("ended"),c.length>1&&hi(c[(d+1)%c.length])}),a.addEventListener("error",()=>{n.open&&a.getAttribute("src")&&n.classList.add("failed")});let x=null;window.addEventListener("pointerdown",E=>x={x:E.clientX,y:E.clientY,t:performance.now()},{capture:!0,passive:!0}),document.addEventListener("click",E=>{const C=E.target.closest("[data-demo], [data-films]");if(!C||E.button||E.metaKey||E.ctrlKey||E.shiftKey||E.altKey)return;const D=C.dataset.films!=null?t[`films-${C.dataset.films}`]:null,H=D?0:s.findIndex(Y=>Y.i===Number(C.dataset.demo));if(H<0||C.dataset.films!=null&&!D)return;E.preventDefault();const F=C.getBoundingClientRect();A(H,{x:F.left+F.width/2,y:F.top+F.height/2},D||s)}),xe.on("timeline:poke",E=>{const C=s.findIndex(D=>D.i===E);C>=0&&A(C,x&&performance.now()-x.t<1200?x:null)}),xe.emit("demos",ue.projects.map((E,C)=>s.some(D=>D.i===C)));const w=()=>{const E=/^#demo-([\w-]+)$/.exec(location.hash),C=E&&s.find(H=>H.d.slug===E[1]);if(C)return xe.emit("timeline:poke",C.i);const D=E&&Object.values(t).find(H=>H!==s&&H.some(F=>F.d.slug===E[1]));D&&A(D.findIndex(H=>H.d.slug===E[1]),null,D)};window.addEventListener("hashchange",w),w(),document.readyState!=="complete"&&window.addEventListener("load",()=>n.open&&w(),{once:!0})}const jh='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>';function Zh(){const n=document.getElementById("photo");if(!n||typeof n.showModal!="function")return;n.innerHTML=`
    <figure class="photo-card">
      <img alt="" decoding="async" />
      <figcaption></figcaption>
      <button type="button" class="photo-close" data-close-photo aria-label="${W(Z("closePhoto"))}">${jh}</button>
    </figure>`;const e=()=>{n.setAttribute("aria-label",Z("awardPhoto")),n.querySelector(".photo-close").setAttribute("aria-label",Z("closePhoto"))};e(),xe.on("lang",e);const t=n.querySelector("img"),i=n.querySelector("figcaption");let r=null,s=!1;const o=()=>{!s||n.open||(s=!1,document.documentElement.classList.remove("photo-open"),xe.emit("photo",!1),r&&r.focus&&document.contains(r)&&r.focus({preventScroll:!0}),r=null)},a=c=>{const u=ue.awards[c],h=u&&kc(u.photo);return h?(t.width=h.w,t.height=h.h,t.src=h.full,t.alt=u.photoAlt||u.name,i.innerHTML=`<b>${W(u.name)}</b><span>${W(u.year)}</span>`,n.open||(r=document.activeElement,n.showModal(),s=!0,document.documentElement.classList.add("photo-open"),xe.emit("photo",!0)),n.querySelector(".photo-close").focus({preventScroll:!0}),!0):!1},l=()=>{n.open&&n.close(),o()};n.addEventListener("close",o),n.addEventListener("cancel",c=>{c.preventDefault(),l()}),n.addEventListener("click",c=>{(c.target===n||c.target.closest("[data-close-photo]"))&&l()}),document.addEventListener("click",c=>{const u=c.target.closest("[data-photo]");u&&a(Number(u.dataset.photo))&&c.preventDefault()}),xe.on("photo:open",c=>a(c||0))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ya="170",Jh=0,Ka=1,Kh=2,Ma=1,Qh=2,Tn=3,Zn=0,Ft=1,qt=2,qn=0,Wi=1,Qa=2,el=3,tl=4,ed=5,di=100,td=101,nd=102,id=103,rd=104,sd=200,od=201,ad=202,ld=203,Ro=204,Po=205,cd=206,ud=207,hd=208,dd=209,fd=210,pd=211,md=212,gd=213,vd=214,Lo=0,Do=1,Io=2,Yi=3,Uo=4,No=5,Fo=6,zo=7,qc=0,_d=1,xd=2,Yn=0,yd=1,Md=2,Sd=3,bd=4,Ed=5,wd=6,Yc=7,jc=300,ji=301,Zi=302,Oo=303,ko=304,Us=306,ws=1e3,mi=1001,Bo=1002,cn=1003,Td=1004,Br=1005,mn=1006,Vs=1007,gi=1008,In=1009,Zc=1010,Jc=1011,Tr=1012,Sa=1013,vi=1014,Rn=1015,Dr=1016,ba=1017,Ea=1018,Ji=1020,Kc=35902,Qc=1021,eu=1022,ln=1023,tu=1024,nu=1025,Xi=1026,Ki=1027,iu=1028,wa=1029,ru=1030,Ta=1031,Aa=1033,hs=33776,ds=33777,fs=33778,ps=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,$o=37492,qo=37496,Yo=37808,jo=37809,Zo=37810,Jo=37811,Ko=37812,Qo=37813,ea=37814,ta=37815,na=37816,ia=37817,ra=37818,sa=37819,oa=37820,aa=37821,ms=36492,la=36494,ca=36495,su=36283,ua=36284,ha=36285,da=36286,Ad=3200,Cd=3201,ou=0,Rd=1,Xn="",Ht="srgb",tr="srgb-linear",Ns="linear",ot="srgb",bi=7680,nl=519,Pd=512,Ld=513,Dd=514,au=515,Id=516,Ud=517,Nd=518,Fd=519,il=35044,rl="300 es",Pn=2e3,Ts=2001;class nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sl=1234567;const xr=Math.PI/180,Ar=180/Math.PI;function yi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function Ca(n,e){return(n%e+e)%e}function zd(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Od(n,e,t){return n!==e?(t-n)/(e-n):0}function yr(n,e,t){return(1-t)*n+t*e}function kd(n,e,t,i){return yr(n,e,1-Math.exp(-t*i))}function Bd(n,e=1){return e-Math.abs(Ca(n,e*2)-e)}function Hd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wd(n,e){return n+Math.random()*(e-n)}function Xd(n){return n*(.5-Math.random())}function $d(n){n!==void 0&&(sl=n);let e=sl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(n){return n*xr}function Yd(n){return n*Ar}function jd(n){return(n&n-1)===0&&n!==0}function Zd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kd(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function It(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qd={DEG2RAD:xr,RAD2DEG:Ar,generateUUID:yi,clamp:St,euclideanModulo:Ca,mapLinear:zd,inverseLerp:Od,lerp:yr,damp:kd,pingpong:Bd,smoothstep:Hd,smootherstep:Vd,randInt:Gd,randFloat:Wd,randFloatSpread:Xd,seededRandom:$d,degToRad:qd,radToDeg:Yd,isPowerOfTwo:jd,ceilPowerOfTwo:Zd,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:Kd,normalize:It,denormalize:Bi};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,i,r,s,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],v=r[0],m=r[3],d=r[6],S=r[1],M=r[4],_=r[7],N=r[2],R=r[5],L=r[8];return s[0]=o*v+a*S+l*N,s[3]=o*m+a*M+l*R,s[6]=o*d+a*_+l*L,s[1]=c*v+u*S+h*N,s[4]=c*m+u*M+h*R,s[7]=c*d+u*_+h*L,s[2]=f*v+p*S+g*N,s[5]=f*m+p*M+g*R,s[8]=f*d+p*_+g*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gs.makeScale(e,t)),this}rotate(e){return this.premultiply(Gs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gs=new $e;function lu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function As(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){const n=As("canvas");return n.style.display="block",n}const ol={};function gr(n){n in ol||(ol[n]=!0,console.warn(n))}function tf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function nf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?Ns:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const al=[.64,.33,.3,.6,.15,.06],ll=[.2126,.7152,.0722],cl=[.3127,.329],ul=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[tr]:{primaries:al,whitePoint:cl,transfer:Ns,toXYZ:ul,fromXYZ:hl,luminanceCoefficients:ll,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:al,whitePoint:cl,transfer:ot,toXYZ:ul,fromXYZ:hl,luminanceCoefficients:ll,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});let Ei;class sf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=As("canvas")),Ei.width=e.width,Ei.height=e.height;const i=Ei.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=As("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ln(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ln(t[i]/255)*255):t[i]=Ln(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let of=0;class cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ws(r[o].image)):s.push(Ws(r[o]))}else s=Ws(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ws(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let af=0;class zt extends nr{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=mi,r=mi,s=mn,o=gi,a=ln,l=In,c=zt.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=yi(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=jc;zt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,N=(d+1)/2,R=(u+f)/4,L=(h+v)/4,A=(g+m)/4;return M>_&&M>N?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=R/i,s=L/i):_>N?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=R/r,s=A/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=L/s,r=A/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-v)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lf extends nr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new cu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends lf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class uu extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==p||u!==g){let m=1-a;const d=l*f+c*p+u*g+h*v,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const N=Math.sqrt(M),R=Math.atan2(N,d*S);m=Math.sin(m*R)/N,a=Math.sin(a*R)/N}const _=a*S;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const N=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=N,c*=N,u*=N,h*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new U,dl=new jn;class Ir{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Vr.subVectors(this.max,ar),wi.subVectors(e.a,ar),Ti.subVectors(e.b,ar),Ai.subVectors(e.c,ar),On.subVectors(Ti,wi),kn.subVectors(Ai,Ti),ti.subVectors(wi,Ai);let t=[0,-On.z,On.y,0,-kn.z,kn.y,0,-ti.z,ti.y,On.z,0,-On.x,kn.z,0,-kn.x,ti.z,0,-ti.x,-On.y,On.x,0,-kn.y,kn.x,0,-ti.y,ti.x,0];return!$s(t,wi,Ti,Ai,Vr)||(t=[1,0,0,0,1,0,0,0,1],!$s(t,wi,Ti,Ai,Vr))?!1:(Gr.crossVectors(On,kn),t=[Gr.x,Gr.y,Gr.z],$s(t,wi,Ti,Ai,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mn=[new U,new U,new U,new U,new U,new U,new U,new U],tn=new U,Hr=new Ir,wi=new U,Ti=new U,Ai=new U,On=new U,kn=new U,ti=new U,ar=new U,Vr=new U,Gr=new U,ni=new U;function $s(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ni.fromArray(n,s);const a=r.x*Math.abs(ni.x)+r.y*Math.abs(ni.y)+r.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),u=i.dot(ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const uf=new Ir,lr=new U,qs=new U;class Ra{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):uf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);const t=lr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(qs)),this.expandByPoint(lr.copy(e.center).sub(qs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new U,Ys=new U,Wr=new U,Bn=new U,js=new U,Xr=new U,Zs=new U;class hu{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ys.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(Ys);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=Bn.dot(this.direction),l=-Bn.dot(Wr),c=Bn.lengthSq(),u=Math.abs(1-o*o);let h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ys).addScaledVector(Wr,f),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),r=Sn.dot(Sn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,r,s){js.subVectors(t,e),Xr.subVectors(i,e),Zs.crossVectors(js,Xr);let o=this.direction.dot(Zs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,e);const l=a*this.direction.dot(Xr.crossVectors(Bn,Xr));if(l<0)return null;const c=a*this.direction.dot(js.cross(Bn));if(c<0||l+c>o)return null;const u=-a*Bn.dot(Zs);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,g,v,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,v,m)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),o=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,df)}lookAt(e,t,i){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Hn.crossVectors(i,Wt),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Hn.crossVectors(i,Wt)),Hn.normalize(),$r.crossVectors(Wt,Hn),r[0]=Hn.x,r[4]=$r.x,r[8]=Wt.x,r[1]=Hn.y,r[5]=$r.y,r[9]=Wt.y,r[2]=Hn.z,r[6]=$r.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],S=i[3],M=i[7],_=i[11],N=i[15],R=r[0],L=r[4],A=r[8],y=r[12],x=r[1],w=r[5],E=r[9],C=r[13],D=r[2],H=r[6],F=r[10],Y=r[14],B=r[3],G=r[7],re=r[11],de=r[15];return s[0]=o*R+a*x+l*D+c*B,s[4]=o*L+a*w+l*H+c*G,s[8]=o*A+a*E+l*F+c*re,s[12]=o*y+a*C+l*Y+c*de,s[1]=u*R+h*x+f*D+p*B,s[5]=u*L+h*w+f*H+p*G,s[9]=u*A+h*E+f*F+p*re,s[13]=u*y+h*C+f*Y+p*de,s[2]=g*R+v*x+m*D+d*B,s[6]=g*L+v*w+m*H+d*G,s[10]=g*A+v*E+m*F+d*re,s[14]=g*y+v*C+m*Y+d*de,s[3]=S*R+M*x+_*D+N*B,s[7]=S*L+M*w+_*H+N*G,s[11]=S*A+M*E+_*F+N*re,s[15]=S*y+M*C+_*Y+N*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*p-i*l*p)+v*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],S=h*m*c-v*f*c+v*l*p-a*m*p-h*l*d+a*f*d,M=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,_=u*v*c-g*h*c+g*a*p-o*v*p-u*a*d+o*h*d,N=g*h*l-u*v*l-g*a*f+o*v*f+u*a*m-o*h*m,R=t*S+i*M+r*_+s*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return e[0]=S*L,e[1]=(v*f*s-h*m*s-v*r*p+i*m*p+h*r*d-i*f*d)*L,e[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*d+i*l*d)*L,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*p-i*l*p)*L,e[4]=M*L,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*L,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*L,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*L,e[8]=_*L,e[9]=(g*h*s-u*v*s-g*i*p+t*v*p+u*i*d-t*h*d)*L,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*d+t*a*d)*L,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*p-t*a*p)*L,e[12]=N*L,e[13]=(u*v*r-g*h*r+g*i*f-t*v*f-u*i*m+t*h*m)*L,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*m-t*a*m)*L,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,v=o*u,m=o*h,d=a*h,S=l*c,M=l*u,_=l*h,N=i.x,R=i.y,L=i.z;return r[0]=(1-(v+d))*N,r[1]=(p+_)*N,r[2]=(g-M)*N,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(f+d))*R,r[6]=(m+S)*R,r[7]=0,r[8]=(g+M)*L,r[9]=(m-S)*L,r[10]=(1-(f+v))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ci.set(r[0],r[1],r[2]).length();const o=Ci.set(r[4],r[5],r[6]).length(),a=Ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);const c=1/s,u=1/o,h=1/a;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Pn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let p,g;if(a===Pn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ts)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pn){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*c,p=(i+r)*u;let g,v;if(a===Pn)g=(o+s)*h,v=-2*h;else if(a===Ts)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ci=new U,nn=new mt,hf=new U(0,0,0),df=new U(1,1,1),Hn=new U,$r=new U,Wt=new U,fl=new mt,pl=new jn;class vn{constructor(e=0,t=0,i=0,r=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Pa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ff=0;const ml=new U,Ri=new jn,bn=new mt,qr=new U,cr=new U,pf=new U,mf=new jn,gl=new U(1,0,0),vl=new U(0,1,0),_l=new U(0,0,1),xl={type:"added"},gf={type:"removed"},Pi={type:"childadded",child:null},Js={type:"childremoved",child:null};class Ct extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new U,t=new vn,i=new jn,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new $e}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qr.copy(e):qr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(cr,qr,this.up):bn.lookAt(qr,cr,this.up),this.quaternion.setFromRotationMatrix(bn),r&&(bn.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(bn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new U,En=new U,Ks=new U,wn=new U,Li=new U,Di=new U,yl=new U,Qs=new U,eo=new U,to=new U,no=new at,io=new at,ro=new at;class an{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),rn.subVectors(e,t),r.cross(rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){rn.subVectors(r,t),En.subVectors(i,t),Ks.subVectors(e,t);const o=rn.dot(rn),a=rn.dot(En),l=rn.dot(Ks),c=En.dot(En),u=En.dot(Ks),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(a,wn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return no.setScalar(0),io.setScalar(0),ro.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,i),ro.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(no,s.x),o.addScaledVector(io,s.y),o.addScaledVector(ro,s.z),o}static isFrontFacing(e,t,i,r){return rn.subVectors(i,t),En.subVectors(e,t),rn.cross(En).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return an.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Li.subVectors(r,i),Di.subVectors(s,i),Qs.subVectors(e,i);const l=Li.dot(Qs),c=Di.dot(Qs);if(l<=0&&c<=0)return t.copy(i);eo.subVectors(e,r);const u=Li.dot(eo),h=Di.dot(eo);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Li,o);to.subVectors(e,s);const p=Li.dot(to),g=Di.dot(to);if(g>=0&&p<=g)return t.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Di,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return yl.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(yl,a);const d=1/(m+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(Li,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function so(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Ca(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=so(o,s,e+1/3),this.g=so(o,s,e),this.b=so(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Ht){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return et.fromWorkingColorSpace(Dt.copy(this),e),Math.round(St(Dt.r*255,0,255))*65536+Math.round(St(Dt.g*255,0,255))*256+Math.round(St(Dt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Dt.copy(this),t);const i=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ht){et.fromWorkingColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,r=Dt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Yr);const i=yr(Vn.h,Yr.h,t),r=yr(Vn.s,Yr.s,t),s=yr(Vn.l,Yr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new qe;qe.NAMES=du;let vf=0;class Ur extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=yi(),this.name="",this.blending=Wi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ro&&(i.blendSrc=this.blendSrc),this.blendDst!==Po&&(i.blendDst=this.blendDst),this.blendEquation!==di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mi extends Ur{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new U,jr=new he;class gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=il,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}}class fu extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class pu extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let _f=0;const Zt=new mt,oo=new Ct,Ii=new U,Xt=new Ir,ur=new Ir,Tt=new U;class Vt extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lu(e)?pu:fu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ra);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Xt.min,ur.min),Xt.expandByPoint(Tt),Tt.addVectors(Xt.max,ur.max),Xt.expandByPoint(Tt)):(Xt.expandByPoint(ur.min),Xt.expandByPoint(ur.max))}Xt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tt.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(e,c),Tt.add(Ii)),r=Math.max(r,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new U,l[A]=new U;const c=new U,u=new U,h=new U,f=new he,p=new he,g=new he,v=new U,m=new U;function d(A,y,x){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),p.sub(f),g.sub(f);const w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(w),a[A].add(v),a[y].add(v),a[x].add(v),l[A].add(m),l[y].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,y=S.length;A<y;++A){const x=S[A],w=x.start,E=x.count;for(let C=w,D=w+E;C<D;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new U,_=new U,N=new U,R=new U;function L(A){N.fromBufferAttribute(r,A),R.copy(N);const y=a[A];M.copy(y),M.sub(N.multiplyScalar(N.dot(y))).normalize(),_.crossVectors(R,y);const w=_.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,w)}for(let A=0,y=S.length;A<y;++A){const x=S[A],w=x.start,E=x.count;for(let C=w,D=w+E;C<D;C+=3)L(e.getX(C+0)),L(e.getX(C+1)),L(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new gn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ml=new mt,ii=new hu,Zr=new Ra,Sl=new U,Jr=new U,Kr=new U,Qr=new U,ao=new U,es=new U,bl=new U,ts=new U;class rt extends Ct{constructor(e=new Vt,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(ao.fromBufferAttribute(h,e),o?es.addScaledVector(ao,u):es.addScaledVector(ao.sub(t),u))}t.add(es)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),ii.copy(e.ray).recast(e.near),!(Zr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Zr,Sl)===null||ii.origin.distanceToSquared(Sl)>(e.far-e.near)**2))&&(Ml.copy(s).invert(),ii.copy(e.ray).applyMatrix4(Ml),!(i.boundingBox!==null&&ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,N=M;_<N;_+=3){const R=a.getX(_),L=a.getX(_+1),A=a.getX(_+2);r=ns(this,d,e,i,c,u,h,R,L,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const S=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=ns(this,o,e,i,c,u,h,S,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,N=M;_<N;_+=3){const R=_,L=_+1,A=_+2;r=ns(this,d,e,i,c,u,h,R,L,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const S=m,M=m+1,_=m+2;r=ns(this,o,e,i,c,u,h,S,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function xf(n,e,t,i,r,s,o,a){let l;if(e.side===Ft?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Zn,a),l===null)return null;ts.copy(a),ts.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ts);return c<t.near||c>t.far?null:{distance:c,point:ts.clone(),object:n}}function ns(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Jr),n.getVertexPosition(l,Kr),n.getVertexPosition(c,Qr);const u=xf(n,e,t,i,Jr,Kr,Qr,bl);if(u){const h=new U;an.getBarycoord(bl,Jr,Kr,Qr,h),r&&(u.uv=an.getInterpolatedAttribute(r,a,l,c,h,new he)),s&&(u.uv1=an.getInterpolatedAttribute(s,a,l,c,h,new he)),o&&(u.normal=an.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};an.getNormal(Jr,Kr,Qr,f.normal),u.face=f,u.barycoord=h}return u}class Un extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(v,m,d,S,M,_,N,R,L,A,y){const x=_/L,w=N/A,E=_/2,C=N/2,D=R/2,H=L+1,F=A+1;let Y=0,B=0;const G=new U;for(let re=0;re<F;re++){const de=re*w-C;for(let be=0;be<H;be++){const ze=be*x-E;G[v]=ze*S,G[m]=de*M,G[d]=D,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=R>0?1:-1,u.push(G.x,G.y,G.z),h.push(be/L),h.push(1-re/A),Y+=1}}for(let re=0;re<A;re++)for(let de=0;de<L;de++){const be=f+de+H*re,ze=f+de+H*(re+1),q=f+(de+1)+H*(re+1),ne=f+(de+1)+H*re;l.push(be,ze,ne),l.push(ze,q,ne),B+=6}a.addGroup(p,B,y),p+=B,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ut(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const r in i)e[r]=i[r]}return e}function yf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Mf={clone:Qi,merge:Ut};var Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Ur{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class gu extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new U,El=new he,wl=new he;class $t extends gu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,El,wl),t.subVectors(wl,El)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ni=1;class Ef extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t(Ui,Ni,e,t);r.layers=this.layers,this.add(r);const s=new $t(Ui,Ni,e,t);s.layers=this.layers,this.add(s);const o=new $t(Ui,Ni,e,t);o.layers=this.layers,this.add(o);const a=new $t(Ui,Ni,e,t);a.layers=this.layers,this.add(a);const l=new $t(Ui,Ni,e,t);l.layers=this.layers,this.add(l);const c=new $t(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class vu extends zt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ji,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wf extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Un(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:qn});s.uniforms.tEquirect.value=t;const o=new rt(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=mn),new Ef(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const lo=new U,Tf=new U,Af=new $e;class ai{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=lo.subVectors(i,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(lo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Af.getNormalMatrix(e),r=this.coplanarPoint(lo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ra,is=new U;class La{constructor(e=new ai,t=new ai,i=new ai,r=new ai,s=new ai,o=new ai){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],d=r[12],S=r[13],M=r[14],_=r[15];if(i[0].setComponents(l-s,f-c,m-p,_-d).normalize(),i[1].setComponents(l+s,f+c,m+p,_+d).normalize(),i[2].setComponents(l+o,f+u,m+g,_+S).normalize(),i[3].setComponents(l-o,f-u,m-g,_-S).normalize(),i[4].setComponents(l-a,f-h,m-v,_-M).normalize(),t===Pn)i[5].setComponents(l+a,f+h,m+v,_+M).normalize();else if(t===Ts)i[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(is.x=r.normal.x>0?e.max.x:e.min.x,is.y=r.normal.y>0?e.max.y:e.min.y,is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _u(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cf(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Qn extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const S=d*f-o;for(let M=0;M<c;M++){const _=M*h-s;g.push(_,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const M=S+c*d,_=S+c*(d+1),N=S+1+c*(d+1),R=S+1+c*d;p.push(M,_,R),p.push(_,N,R)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,t0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,a0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Rf,alphahash_pars_fragment:Pf,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:If,alphatest_pars_fragment:Uf,aomap_fragment:Nf,aomap_pars_fragment:Ff,batching_pars_vertex:zf,batching_vertex:Of,begin_vertex:kf,beginnormal_vertex:Bf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:jf,color_pars_vertex:Zf,color_vertex:Jf,common:Kf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:rp,colorspace_fragment:sp,colorspace_pars_fragment:op,envmap_fragment:ap,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Mp,envmap_vertex:hp,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:vp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:xp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Ep,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Up,map_fragment:Np,map_pars_fragment:Fp,map_particle_fragment:zp,map_particle_pars_fragment:Op,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:$p,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:jp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:rm,project_vertex:sm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:hm,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:vm,specularmap_fragment:_m,specularmap_pars_fragment:xm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Tm,worldpos_vertex:Am,background_vert:Cm,background_frag:Rm,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Im,depth_vert:Um,depth_frag:Nm,distanceRGBA_vert:Fm,distanceRGBA_frag:zm,equirect_vert:Om,equirect_frag:km,linedashed_vert:Bm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:$m,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:jm,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:Km,meshphysical_frag:Qm,meshtoon_vert:e0,meshtoon_frag:t0,points_vert:n0,points_frag:i0,shadow_vert:r0,shadow_frag:s0,sprite_vert:o0,sprite_frag:a0},ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},fn={basic:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ut([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ut([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ut([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ut([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ut([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ut([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Ut([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Ut([ge.lights,ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};fn.physical={uniforms:Ut([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const rs={r:0,b:0,g:0},si=new vn,l0=new mt;function c0(n,e,t,i,r,s,o){const a=new qe(0);let l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1;const _=g(S);_===null?d(a,l):_&&_.isColor&&(d(_,1),M=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===Us)?(u===void 0&&(u=new rt(new Un(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Qi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),si.copy(M.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(si)),u.material.toneMapped=et.getTransfer(_.colorSpace)!==ot,(h!==_||f!==_.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new Qn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Qi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=et.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,M){S.getRGB(rs,mu(n)),i.buffers.color.setClear(rs.r,rs.g,rs.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:v,addToRenderList:m}}function u0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(x,w,E,C,D){let H=!1;const F=h(C,E,w);s!==F&&(s=F,c(s.object)),H=p(x,C,E,D),H&&g(x,C,E,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(x,w,E,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,w,E){const C=E.wireframe===!0;let D=i[x.id];D===void 0&&(D={},i[x.id]=D);let H=D[w.id];H===void 0&&(H={},D[w.id]=H);let F=H[C];return F===void 0&&(F=f(l()),H[C]=F),F}function f(x){const w=[],E=[],C=[];for(let D=0;D<t;D++)w[D]=0,E[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:E,attributeDivisors:C,object:x,attributes:{},index:null}}function p(x,w,E,C){const D=s.attributes,H=w.attributes;let F=0;const Y=E.getAttributes();for(const B in Y)if(Y[B].location>=0){const re=D[B];let de=H[B];if(de===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(de=x.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(x,w,E,C){const D={},H=w.attributes;let F=0;const Y=E.getAttributes();for(const B in Y)if(Y[B].location>=0){let re=H[B];re===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));const de={};de.attribute=re,re&&re.data&&(de.data=re.data),D[B]=de,F++}s.attributes=D,s.attributesNum=F,s.index=C}function v(){const x=s.newAttributes;for(let w=0,E=x.length;w<E;w++)x[w]=0}function m(x){d(x,0)}function d(x,w){const E=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;E[x]=1,C[x]===0&&(n.enableVertexAttribArray(x),C[x]=1),D[x]!==w&&(n.vertexAttribDivisor(x,w),D[x]=w)}function S(){const x=s.newAttributes,w=s.enabledAttributes;for(let E=0,C=w.length;E<C;E++)w[E]!==x[E]&&(n.disableVertexAttribArray(E),w[E]=0)}function M(x,w,E,C,D,H,F){F===!0?n.vertexAttribIPointer(x,w,E,D,H):n.vertexAttribPointer(x,w,E,C,D,H)}function _(x,w,E,C){v();const D=C.attributes,H=E.getAttributes(),F=w.defaultAttributeValues;for(const Y in H){const B=H[Y];if(B.location>=0){let G=D[Y];if(G===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(G=x.instanceColor)),G!==void 0){const re=G.normalized,de=G.itemSize,be=e.get(G);if(be===void 0)continue;const ze=be.buffer,q=be.type,ne=be.bytesPerElement,fe=q===n.INT||q===n.UNSIGNED_INT||G.gpuType===Sa;if(G.isInterleavedBufferAttribute){const oe=G.data,Ae=oe.stride,ee=G.offset;if(oe.isInstancedInterleavedBuffer){for(let me=0;me<B.locationSize;me++)d(B.location+me,oe.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let me=0;me<B.locationSize;me++)M(B.location+me,de/B.locationSize,q,re,Ae*ne,(ee+de/B.locationSize*me)*ne,fe)}else{if(G.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)d(B.location+oe,G.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<B.locationSize;oe++)m(B.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let oe=0;oe<B.locationSize;oe++)M(B.location+oe,de/B.locationSize,q,re,de*ne,de/B.locationSize*oe*ne,fe)}}else if(F!==void 0){const re=F[Y];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(B.location,re);break;case 3:n.vertexAttrib3fv(B.location,re);break;case 4:n.vertexAttrib4fv(B.location,re);break;default:n.vertexAttrib1fv(B.location,re)}}}}S()}function N(){A();for(const x in i){const w=i[x];for(const E in w){const C=w[E];for(const D in C)u(C[D].object),delete C[D];delete w[E]}delete i[x]}}function R(x){if(i[x.id]===void 0)return;const w=i[x.id];for(const E in w){const C=w[E];for(const D in C)u(C[D].object),delete C[D];delete w[E]}delete i[x.id]}function L(x){for(const w in i){const E=i[w];if(E[x.id]===void 0)continue;const C=E[x.id];for(const D in C)u(C[D].object),delete C[D];delete E[x.id]}}function A(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function h0(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function d0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==ln&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const A=L===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==In&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Rn&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:N,maxSamples:R}}function f0(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ai,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const S=s?0:i,M=S*4;let _=d.clippingState||null;l.value=_,_=u(g,f,M,p);for(let N=0;N!==M;++N)_[N]=t[N];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,_=p;M!==v;++M,_+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function p0(n){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=ji:a===ko&&(o.mapping=Zi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oo||a===ko)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wf(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class xu extends gu{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vi=4,Tl=[.125,.215,.35,.446,.526,.582],fi=20,co=new xu,Al=new qe;let uo=null,ho=0,fo=0,po=!1;const li=(1+Math.sqrt(5))/2,Fi=1/li,Cl=[new U(-li,Fi,0),new U(li,Fi,0),new U(-Fi,0,li),new U(Fi,0,li),new U(0,li,-Fi),new U(0,li,Fi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uo,ho,fo),this._renderer.xr.enabled=po,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uo=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Dr,format:ln,colorSpace:tr,depthBuffer:!1},r=Rl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m0(s)),this._blurMaterial=g0(s,e,t)}return r}_compileMaterial(e){const t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,co)}_sceneToCubeUV(e,t,i,r){const a=new $t(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Al),u.toneMapping=Yn,u.autoClear=!1;const p=new Mi({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new rt(new Un,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Al),v=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const M=this._cubeSize;ss(r,S*M,d>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ji||e.mapping===Zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ss(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,co)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cl[(r-s-1)%Cl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new rt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*fi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):fi;m>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const d=[];let S=0;for(let L=0;L<fi;++L){const A=L/v,y=Math.exp(-A*A/2);d.push(y),L===0?S+=y:L<m&&(S+=2*y)}for(let L=0;L<d.length;L++)d[L]=d[L]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const _=this._sizeLods[r],N=3*_*(r>M-Vi?r-M+Vi:0),R=4*(this._cubeSize-_);ss(t,N,R,3*_,2*_),l.setRenderTarget(t),l.render(h,co)}}function m0(n){const e=[],t=[],i=[];let r=n;const s=n-Vi+1+Tl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Vi?l=Tl[o-n+Vi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,S=new Float32Array(v*g*p),M=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let R=0;R<p;R++){const L=R%3*2/3-1,A=R>2?0:-1,y=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];S.set(y,v*g*R),M.set(f,m*g*R);const x=[R,R,R,R,R,R];_.set(x,d*g*R)}const N=new Vt;N.setAttribute("position",new gn(S,v)),N.setAttribute("uv",new gn(M,m)),N.setAttribute("faceIndex",new gn(_,d)),e.push(N),r>Vi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rl(n,e,t){const i=new _i(n,e,t);return i.texture.mapping=Us,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function g0(n,e,t){const i=new Float32Array(fi),r=new U(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Da(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Pl(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ll(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function v0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oo||l===ko,u=l===ji||l===Zi;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fa(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new fa(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function x0(n,e,t,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let M=0,_=S.length;M<_;M+=3){const N=S[M+0],R=S[M+1],L=S[M+2];f.push(N,R,R,L,L,N)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const N=M+0,R=M+1,L=M+2;f.push(N,R,R,L,L,N)}}else return;const m=new(lu(f)?pu:fu)(f,1);m.version=v;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function y0(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*v[S];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function M0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function S0(n,e,t){const i=new WeakMap,r=new at;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,N=1;_>e.maxTextureSize&&(N=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*N*4*h),L=new uu(R,_,N,h);L.type=Rn,L.needsUpdate=!0;const A=M*4;for(let x=0;x<h;x++){const w=m[x],E=d[x],C=S[x],D=_*N*4*x;for(let H=0;H<w.count;H++){const F=H*A;p===!0&&(r.fromBufferAttribute(w,H),R[D+F+0]=r.x,R[D+F+1]=r.y,R[D+F+2]=r.z,R[D+F+3]=0),g===!0&&(r.fromBufferAttribute(E,H),R[D+F+4]=r.x,R[D+F+5]=r.y,R[D+F+6]=r.z,R[D+F+7]=0),v===!0&&(r.fromBufferAttribute(C,H),R[D+F+8]=r.x,R[D+F+9]=r.y,R[D+F+10]=r.z,R[D+F+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new he(_,N)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function b0(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class yu extends zt{constructor(e,t,i,r,s,o,a,l,c,u=Xi){if(u!==Xi&&u!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Xi&&(i=vi),i===void 0&&u===Ki&&(i=Ji),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Mu=new zt,Dl=new yu(1,1),Su=new uu,bu=new cf,Eu=new vu,Il=[],Ul=[],Nl=new Float32Array(16),Fl=new Float32Array(9),zl=new Float32Array(4);function ir(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Il[r];if(s===void 0&&(s=new Float32Array(r),Il[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fs(n,e){let t=Ul[e];t===void 0&&(t=new Int32Array(e),Ul[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function T0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function A0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function C0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;zl.set(i),n.uniformMatrix2fv(this.addr,!1,zl),wt(t,i)}}function R0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Fl.set(i),n.uniformMatrix3fv(this.addr,!1,Fl),wt(t,i)}}function P0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Nl.set(i),n.uniformMatrix4fv(this.addr,!1,Nl),wt(t,i)}}function L0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function I0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function N0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function F0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function k0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Dl.compareFunction=au,s=Dl):s=Mu,t.setTexture2D(e||s,r)}function B0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||bu,r)}function H0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Eu,r)}function V0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Su,r)}function G0(n){switch(n){case 5126:return E0;case 35664:return w0;case 35665:return T0;case 35666:return A0;case 35674:return C0;case 35675:return R0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return I0;case 35669:case 35673:return U0;case 5125:return N0;case 36294:return F0;case 36295:return z0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(n,e){n.uniform1fv(this.addr,e)}function X0(n,e){const t=ir(e,this.size,2);n.uniform2fv(this.addr,t)}function $0(n,e){const t=ir(e,this.size,3);n.uniform3fv(this.addr,t)}function q0(n,e){const t=ir(e,this.size,4);n.uniform4fv(this.addr,t)}function Y0(n,e){const t=ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j0(n,e){const t=ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z0(n,e){const t=ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J0(n,e){n.uniform1iv(this.addr,e)}function K0(n,e){n.uniform2iv(this.addr,e)}function Q0(n,e){n.uniform3iv(this.addr,e)}function eg(n,e){n.uniform4iv(this.addr,e)}function tg(n,e){n.uniform1uiv(this.addr,e)}function ng(n,e){n.uniform2uiv(this.addr,e)}function ig(n,e){n.uniform3uiv(this.addr,e)}function rg(n,e){n.uniform4uiv(this.addr,e)}function sg(n,e,t){const i=this.cache,r=e.length,s=Fs(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Mu,s[o])}function og(n,e,t){const i=this.cache,r=e.length,s=Fs(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||bu,s[o])}function ag(n,e,t){const i=this.cache,r=e.length,s=Fs(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Eu,s[o])}function lg(n,e,t){const i=this.cache,r=e.length,s=Fs(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Su,s[o])}function cg(n){switch(n){case 5126:return W0;case 35664:return X0;case 35665:return $0;case 35666:return q0;case 35674:return Y0;case 35675:return j0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return Q0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return lg}}class ug{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}}class hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}}class dg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Ol(n,e){n.seq.push(e),n.map[e.id]=e}function fg(n,e,t){const i=n.name,r=i.length;for(mo.lastIndex=0;;){const s=mo.exec(i),o=mo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ol(t,c===void 0?new ug(a,n,e):new hg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new dg(a),Ol(t,h)),t=h}}}class gs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);fg(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function kl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pg=37297;let mg=0;function gg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Bl=new $e;function vg(n){et._getMatrix(Bl,et.workingColorSpace,n);const e=`mat3( ${Bl.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+gg(n.getShaderSource(e),o)}else return r}function _g(n,e){const t=vg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xg(n,e){let t;switch(e){case yd:t="Linear";break;case Md:t="Reinhard";break;case Sd:t="Cineon";break;case bd:t="ACESFilmic";break;case wd:t="AgX";break;case Yc:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const os=new U;function yg(){et.getLuminanceCoefficients(os);const n=os.x.toFixed(4),e=os.y.toFixed(4),t=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Sg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function vr(n){return n!==""}function Vl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(n){return n.replace(Eg,Tg)}const wg=new Map;function Tg(n,e){let t=je[e];if(t===void 0){const i=wg.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pa(t)}const Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(n){return n.replace(Ag,Cg)}function Cg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Rg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ma?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ji:case Zi:e="ENVMAP_TYPE_CUBE";break;case Us:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zi:e="ENVMAP_MODE_REFRACTION";break}return e}function Dg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case _d:e="ENVMAP_BLENDING_MIX";break;case xd:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Ug(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Rg(t),c=Pg(t),u=Lg(t),h=Dg(t),f=Ig(t),p=Mg(t),g=Sg(s),v=r.createProgram();let m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),d.length>0&&(d+=`
`)):(m=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),d=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?je.tonemapping_pars_fragment:"",t.toneMapping!==Yn?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),o=pa(o),o=Vl(o,t),o=Gl(o,t),a=pa(a),a=Vl(a,t),a=Gl(a,t),o=Wl(o),a=Wl(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=S+m+o,_=S+d+a,N=kl(r,r.VERTEX_SHADER,M),R=kl(r,r.FRAGMENT_SHADER,_);r.attachShader(v,N),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function L(w){if(n.debug.checkShaderErrors){const E=r.getProgramInfoLog(v).trim(),C=r.getShaderInfoLog(N).trim(),D=r.getShaderInfoLog(R).trim();let H=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,N,R);else{const Y=Hl(r,N,"vertex"),B=Hl(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+E+`
`+Y+`
`+B)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(C===""||D==="")&&(F=!1);F&&(w.diagnostics={runnable:H,programLog:E,vertexShader:{log:C,prefix:m},fragmentShader:{log:D,prefix:d}})}r.deleteShader(N),r.deleteShader(R),A=new gs(r,v),y=bg(r,v)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,pg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=R,this}let Ng=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zg(e),t.set(e,i)),i}}class zg{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}}function Og(n,e,t,i,r,s,o){const a=new Pa,l=new Fg,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,w,E,C){const D=E.fog,H=C.geometry,F=y.isMeshStandardMaterial?E.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),B=Y&&Y.mapping===Us?Y.image.height:null,G=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=re!==void 0?re.length:0;let be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let ze,q,ne,fe;if(G){const st=fn[G];ze=st.vertexShader,q=st.fragmentShader}else ze=y.vertexShader,q=y.fragmentShader,l.update(y),ne=l.getVertexShaderID(y),fe=l.getFragmentShaderID(y);const oe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),ee=C.isInstancedMesh===!0,me=C.isBatchedMesh===!0,He=!!y.map,K=!!y.matcap,se=!!Y,I=!!y.aoMap,Ue=!!y.lightMap,ae=!!y.bumpMap,Te=!!y.normalMap,pe=!!y.displacementMap,Oe=!!y.emissiveMap,Ee=!!y.metalnessMap,P=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,J=y.dispersion>0,ie=y.iridescence>0,Q=y.sheen>0,Pe=y.transmission>0,ve=b&&!!y.anisotropyMap,we=V&&!!y.clearcoatMap,Je=V&&!!y.clearcoatNormalMap,le=V&&!!y.clearcoatRoughnessMap,Ce=ie&&!!y.iridescenceMap,ke=ie&&!!y.iridescenceThicknessMap,Ve=Q&&!!y.sheenColorMap,Re=Q&&!!y.sheenRoughnessMap,Ke=!!y.specularMap,Ye=!!y.specularColorMap,ut=!!y.specularIntensityMap,z=Pe&&!!y.transmissionMap,_e=Pe&&!!y.thicknessMap,j=!!y.gradientMap,te=!!y.alphaMap,Se=y.alphaTest>0,ye=!!y.alphaHash,We=!!y.extensions;let _t=Yn;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_t=n.toneMapping);const Pt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:q,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:me,batchingColor:me&&C._colorsTexture!==null,instancing:ee,instancingColor:ee&&C.instanceColor!==null,instancingMorph:ee&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:tr,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:K,envMap:se,envMapMode:se&&Y.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ue,bumpMap:ae,normalMap:Te,displacementMap:f&&pe,emissiveMap:Oe,normalMapObjectSpace:Te&&y.normalMapType===Rd,normalMapTangentSpace:Te&&y.normalMapType===ou,metalnessMap:Ee,roughnessMap:P,anisotropy:b,anisotropyMap:ve,clearcoat:V,clearcoatMap:we,clearcoatNormalMap:Je,clearcoatRoughnessMap:le,dispersion:J,iridescence:ie,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:Q,sheenColorMap:Ve,sheenRoughnessMap:Re,specularMap:Ke,specularColorMap:Ye,specularIntensityMap:ut,transmission:Pe,transmissionMap:z,thicknessMap:_e,gradientMap:j,opaque:y.transparent===!1&&y.blending===Wi&&y.alphaToCoverage===!1,alphaMap:te,alphaTest:Se,alphaHash:ye,combine:y.combine,mapUv:He&&v(y.map.channel),aoMapUv:I&&v(y.aoMap.channel),lightMapUv:Ue&&v(y.lightMap.channel),bumpMapUv:ae&&v(y.bumpMap.channel),normalMapUv:Te&&v(y.normalMap.channel),displacementMapUv:pe&&v(y.displacementMap.channel),emissiveMapUv:Oe&&v(y.emissiveMap.channel),metalnessMapUv:Ee&&v(y.metalnessMap.channel),roughnessMapUv:P&&v(y.roughnessMap.channel),anisotropyMapUv:ve&&v(y.anisotropyMap.channel),clearcoatMapUv:we&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(y.sheenRoughnessMap.channel),specularMapUv:Ke&&v(y.specularMap.channel),specularColorMapUv:Ye&&v(y.specularColorMap.channel),specularIntensityMapUv:ut&&v(y.specularIntensityMap.channel),transmissionMapUv:z&&v(y.transmissionMap.channel),thicknessMapUv:_e&&v(y.thicknessMap.channel),alphaMapUv:te&&v(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Te||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!H.attributes.uv&&(He||te),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ae,skinning:C.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qt,flipSided:y.side===Ft,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:We&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&y.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function d(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)x.push(w),x.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(S(x,y),M(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const x=g[y.type];let w;if(x){const E=fn[x];w=Mf.clone(E.uniforms)}else w=y.uniforms;return w}function N(y,x){let w;for(let E=0,C=u.length;E<C;E++){const D=u[E];if(D.cacheKey===x){w=D,++w.usedTimes;break}}return w===void 0&&(w=new Ug(n,x,y,s),u.push(w)),w}function R(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function L(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:N,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:A}}function kg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Bg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $l(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ql(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,p,g,v,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,g,v,m){const d=o(h,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,g,v,m){const d=o(h,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Bg),i.length>1&&i.sort(f||$l),r.length>1&&r.sort(f||$l)}function u(){for(let h=e,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Hg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ql,n.set(i,[o])):r>=s.length?(o=new ql,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Gg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Wg=0;function Xg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $g(n){const e=new Vg,t=Gg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new mt,o=new mt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,S=0,M=0,_=0,N=0,R=0,L=0;c.sort(Xg);for(let y=0,x=c.length;y<x;y++){const w=c[y],E=w.color,C=w.intensity,D=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=E.r*C,h+=E.g*C,f+=E.b*C;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],C);L++}else if(w.isDirectionalLight){const F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Y=w.shadow,B=t.get(w);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=w.shadow.matrix,S++}i.directional[p]=F,p++}else if(w.isSpotLight){const F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(E).multiplyScalar(C),F.distance=D,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[v]=F;const Y=w.shadow;if(w.map&&(i.spotLightMap[N]=w.map,N++,Y.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[v]=Y.matrix,w.castShadow){const B=t.get(w);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=H,_++}v++}else if(w.isRectAreaLight){const F=e.get(w);F.color.copy(E).multiplyScalar(C),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=F,m++}else if(w.isPointLight){const F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){const Y=w.shadow,B=t.get(w);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=w.shadow.matrix,M++}i.point[g]=F,g++}else if(w.isHemisphereLight){const F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(C),F.groundColor.copy(w.groundColor).multiplyScalar(C),i.hemi[d]=F,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==N||A.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+N-R,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=N,A.numLightProbes=L,i.version=Wg++)}function l(c,u){let h=0,f=0,p=0,g=0,v=0;const m=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const M=c[d];if(M.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Yl(n){const e=new $g(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function qg(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Yl(n),e.set(r,[a])):s>=o.length?(a=new Yl(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Yg extends Ur{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jg extends Ur{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Kg(n,e,t){let i=new La;const r=new he,s=new he,o=new at,a=new Yg({depthPacking:Cd}),l=new jg,c={},u=t.maxTextureSize,h={[Zn]:Ft,[Ft]:Zn,[qt]:qt},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let d=this.type;this.render=function(R,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),E=n.state;E.setBlending(qn),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const C=d!==Tn&&this.type===Tn,D=d===Tn&&this.type!==Tn;for(let H=0,F=R.length;H<F;H++){const Y=R[H],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const G=B.getFrameExtents();if(r.multiply(G),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,B.mapSize.y=s.y)),B.map===null||C===!0||D===!0){const de=this.type!==Tn?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new _i(r.x,r.y,de),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const re=B.getViewportCount();for(let de=0;de<re;de++){const be=B.getViewport(de);o.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),E.viewport(o),B.updateMatrices(Y,de),i=B.getFrustum(),_(L,A,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Tn&&S(B,A),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,w)};function S(R,L){const A=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new _i(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,A,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,A,p,v,null)}function M(R,L,A,y){let x=null;const w=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)x=w;else if(x=A.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const E=x.uuid,C=L.uuid;let D=c[E];D===void 0&&(D={},c[E]=D);let H=D[C];H===void 0&&(H=x.clone(),D[C]=H,L.addEventListener("dispose",N)),x=H}if(x.visible=L.visible,x.wireframe=L.wireframe,y===Tn?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:h[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const E=n.properties.get(x);E.light=A}return x}function _(R,L,A,y,x){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Tn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);const C=e.update(R),D=R.material;if(Array.isArray(D)){const H=C.groups;for(let F=0,Y=H.length;F<Y;F++){const B=H[F],G=D[B.materialIndex];if(G&&G.visible){const re=M(R,G,y,x);R.onBeforeShadow(n,R,L,A,C,re,B),n.renderBufferDirect(A,null,C,re,R,B),R.onAfterShadow(n,R,L,A,C,re,B)}}}else if(D.visible){const H=M(R,D,y,x);R.onBeforeShadow(n,R,L,A,C,H,null),n.renderBufferDirect(A,null,C,H,R,null),R.onAfterShadow(n,R,L,A,C,H,null)}}const E=R.children;for(let C=0,D=E.length;C<D;C++)_(E[C],L,A,y,x)}function N(R){R.target.removeEventListener("dispose",N);for(const A in c){const y=c[A],x=R.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Qg={[Lo]:Do,[Io]:Fo,[Uo]:zo,[Yi]:No,[Do]:Lo,[Fo]:Io,[zo]:Uo,[No]:Yi};function ev(n,e){function t(){let z=!1;const _e=new at;let j=null;const te=new at(0,0,0,0);return{setMask:function(Se){j!==Se&&!z&&(n.colorMask(Se,Se,Se,Se),j=Se)},setLocked:function(Se){z=Se},setClear:function(Se,ye,We,_t,Pt){Pt===!0&&(Se*=_t,ye*=_t,We*=_t),_e.set(Se,ye,We,_t),te.equals(_e)===!1&&(n.clearColor(Se,ye,We,_t),te.copy(_e))},reset:function(){z=!1,j=null,te.set(-1,0,0,0)}}}function i(){let z=!1,_e=!1,j=null,te=null,Se=null;return{setReversed:function(ye){if(_e!==ye){const We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const _t=Se;Se=null,this.setClear(_t)}_e=ye},getReversed:function(){return _e},setTest:function(ye){ye?oe(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ye){j!==ye&&!z&&(n.depthMask(ye),j=ye)},setFunc:function(ye){if(_e&&(ye=Qg[ye]),te!==ye){switch(ye){case Lo:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Io:n.depthFunc(n.LESS);break;case Yi:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ye}},setLocked:function(ye){z=ye},setClear:function(ye){Se!==ye&&(_e&&(ye=1-ye),n.clearDepth(ye),Se=ye)},reset:function(){z=!1,j=null,te=null,Se=null,_e=!1}}}function r(){let z=!1,_e=null,j=null,te=null,Se=null,ye=null,We=null,_t=null,Pt=null;return{setTest:function(st){z||(st?oe(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(st){_e!==st&&!z&&(n.stencilMask(st),_e=st)},setFunc:function(st,Qt,xn){(j!==st||te!==Qt||Se!==xn)&&(n.stencilFunc(st,Qt,xn),j=st,te=Qt,Se=xn)},setOp:function(st,Qt,xn){(ye!==st||We!==Qt||_t!==xn)&&(n.stencilOp(st,Qt,xn),ye=st,We=Qt,_t=xn)},setLocked:function(st){z=st},setClear:function(st){Pt!==st&&(n.clearStencil(st),Pt=st)},reset:function(){z=!1,_e=null,j=null,te=null,Se=null,ye=null,We=null,_t=null,Pt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,M=null,_=null,N=null,R=null,L=new qe(0,0,0),A=0,y=!1,x=null,w=null,E=null,C=null,D=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=Y>=2);let G=null,re={};const de=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ze=new at().fromArray(de),q=new at().fromArray(be);function ne(z,_e,j,te){const Se=new Uint8Array(4),ye=n.createTexture();n.bindTexture(z,ye),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<j;We++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(_e+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return ye}const fe={};fe[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(Yi),ae(!1),Te(Ka),oe(n.CULL_FACE),I(qn);function oe(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Ae(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ee(z,_e){return h[z]!==_e?(n.bindFramebuffer(z,_e),h[z]=_e,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=_e),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function me(z,_e){let j=p,te=!1;if(z){j=f.get(_e),j===void 0&&(j=[],f.set(_e,j));const Se=z.textures;if(j.length!==Se.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,We=Se.length;ye<We;ye++)j[ye]=n.COLOR_ATTACHMENT0+ye;j.length=Se.length,te=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,te=!0);te&&n.drawBuffers(j)}function He(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const K={[di]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};K[id]=n.MIN,K[rd]=n.MAX;const se={[sd]:n.ZERO,[od]:n.ONE,[ad]:n.SRC_COLOR,[Ro]:n.SRC_ALPHA,[fd]:n.SRC_ALPHA_SATURATE,[hd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[Po]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[vd]:n.ONE_MINUS_CONSTANT_ALPHA};function I(z,_e,j,te,Se,ye,We,_t,Pt,st){if(z===qn){v===!0&&(Ae(n.BLEND),v=!1);return}if(v===!1&&(oe(n.BLEND),v=!0),z!==ed){if(z!==m||st!==y){if((d!==di||_!==di)&&(n.blendEquation(n.FUNC_ADD),d=di,_=di),st)switch(z){case Wi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.ONE,n.ONE);break;case el:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case el:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,N=null,R=null,L.set(0,0,0),A=0,m=z,y=st}return}Se=Se||_e,ye=ye||j,We=We||te,(_e!==d||Se!==_)&&(n.blendEquationSeparate(K[_e],K[Se]),d=_e,_=Se),(j!==S||te!==M||ye!==N||We!==R)&&(n.blendFuncSeparate(se[j],se[te],se[ye],se[We]),S=j,M=te,N=ye,R=We),(_t.equals(L)===!1||Pt!==A)&&(n.blendColor(_t.r,_t.g,_t.b,Pt),L.copy(_t),A=Pt),m=z,y=!1}function Ue(z,_e){z.side===qt?Ae(n.CULL_FACE):oe(n.CULL_FACE);let j=z.side===Ft;_e&&(j=!j),ae(j),z.blending===Wi&&z.transparent===!1?I(qn):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const te=z.stencilWrite;a.setTest(te),te&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(z){x!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),x=z)}function Te(z){z!==Jh?(oe(n.CULL_FACE),z!==w&&(z===Ka?n.cullFace(n.BACK):z===Kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),w=z}function pe(z){z!==E&&(F&&n.lineWidth(z),E=z)}function Oe(z,_e,j){z?(oe(n.POLYGON_OFFSET_FILL),(C!==_e||D!==j)&&(n.polygonOffset(_e,j),C=_e,D=j)):Ae(n.POLYGON_OFFSET_FILL)}function Ee(z){z?oe(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function P(z){z===void 0&&(z=n.TEXTURE0+H-1),G!==z&&(n.activeTexture(z),G=z)}function b(z,_e,j){j===void 0&&(G===null?j=n.TEXTURE0+H-1:j=G);let te=re[j];te===void 0&&(te={type:void 0,texture:void 0},re[j]=te),(te.type!==z||te.texture!==_e)&&(G!==j&&(n.activeTexture(j),G=j),n.bindTexture(z,_e||fe[z]),te.type=z,te.texture=_e)}function V(){const z=re[G];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(z){ze.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ze.copy(z))}function Re(z){q.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),q.copy(z))}function Ke(z,_e){let j=c.get(_e);j===void 0&&(j=new WeakMap,c.set(_e,j));let te=j.get(z);te===void 0&&(te=n.getUniformBlockIndex(_e,z.name),j.set(z,te))}function Ye(z,_e){const te=c.get(_e).get(z);l.get(_e)!==te&&(n.uniformBlockBinding(_e,te,z.__bindingPointIndex),l.set(_e,te))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,re={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,M=null,_=null,N=null,R=null,L=new qe(0,0,0),A=0,y=!1,x=null,w=null,E=null,C=null,D=null,ze.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Ae,bindFramebuffer:ee,drawBuffers:me,useProgram:He,setBlending:I,setMaterial:Ue,setFlipSided:ae,setCullFace:Te,setLineWidth:pe,setPolygonOffset:Oe,setScissorTest:Ee,activeTexture:P,bindTexture:b,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:Ce,texImage3D:ke,updateUBOMapping:Ke,uniformBlockBinding:Ye,texStorage2D:Je,texStorage3D:le,texSubImage2D:Q,texSubImage3D:Pe,compressedTexSubImage2D:ve,compressedTexSubImage3D:we,scissor:Ve,viewport:Re,reset:ut}}function jl(n,e,t,i){const r=tv(i);switch(t){case Qc:return n*e;case tu:return n*e;case nu:return n*e*2;case iu:return n*e/r.components*r.byteLength;case wa:return n*e/r.components*r.byteLength;case ru:return n*e*2/r.components*r.byteLength;case Ta:return n*e*2/r.components*r.byteLength;case eu:return n*e*3/r.components*r.byteLength;case ln:return n*e*4/r.components*r.byteLength;case Aa:return n*e*4/r.components*r.byteLength;case hs:case ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fs:case ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(n,16)*Math.max(e,8)/4;case Ho:case Go:return Math.max(n,8)*Math.max(e,8)/2;case Xo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ms:case la:case ca:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ua:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ha:case da:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(n){switch(n){case In:case Zc:return{byteLength:1,components:1};case Tr:case Jc:case Dr:return{byteLength:2,components:1};case ba:case Ea:return{byteLength:2,components:4};case vi:case Sa:case Rn:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function nv(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):As("canvas")}function v(P,b,V){let J=1;const ie=Ee(P);if((ie.width>V||ie.height>V)&&(J=V/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(J*ie.width),Pe=Math.floor(J*ie.height);h===void 0&&(h=g(Q,Pe));const ve=b?g(Q,Pe):h;return ve.width=Q,ve.height=Pe,ve.getContext("2d").drawImage(P,0,0,Q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Pe+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,b,V,J,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=b;if(b===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),b===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),b===n.RGBA){const Pe=ie?Ns:et.getTransfer(J);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Pe===ot?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(P,b){let V;return P?b===null||b===vi||b===Ji?V=n.DEPTH24_STENCIL8:b===Rn?V=n.DEPTH32F_STENCIL8:b===Tr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vi||b===Ji?V=n.DEPTH_COMPONENT24:b===Rn?V=n.DEPTH_COMPONENT32F:b===Tr&&(V=n.DEPTH_COMPONENT16),V}function N(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=P.target;b.removeEventListener("dispose",R),A(b),b.isVideoTexture&&u.delete(b)}function L(P){const b=P.target;b.removeEventListener("dispose",L),x(b)}function A(P){const b=i.get(P);if(b.__webglInit===void 0)return;const V=P.source,J=f.get(V);if(J){const ie=J[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(P),Object.keys(J).length===0&&f.delete(V)}i.remove(P)}function y(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const V=P.source,J=f.get(V);delete J[b.__cacheKey],o.memory.textures--}function x(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ie=0;ie<b.__webglFramebuffer[J].length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[J][ie]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let J=0,ie=V.length;J<ie;J++){const Q=i.get(V[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(P)}let w=0;function E(){w=0}function C(){const P=w;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),w+=1,P}function D(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){const V=i.get(P);if(P.isVideoTexture&&pe(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,b);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function F(P,b){const V=i.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Y(P,b){const V=i.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function B(P,b){const V=i.get(P);if(P.version>0&&V.__version!==P.version){ne(V,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const G={[ws]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Bo]:n.MIRRORED_REPEAT},re={[cn]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Vs]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},de={[Pd]:n.NEVER,[Fd]:n.ALWAYS,[Ld]:n.LESS,[au]:n.LEQUAL,[Dd]:n.EQUAL,[Nd]:n.GEQUAL,[Id]:n.GREATER,[Ud]:n.NOTEQUAL};function be(P,b){if(b.type===Rn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Vs||b.magFilter===Br||b.magFilter===gi||b.minFilter===mn||b.minFilter===Vs||b.minFilter===Br||b.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,G[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,re[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Br&&b.minFilter!==gi||b.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ze(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",R));const J=b.source;let ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));const Q=D(b);if(Q!==P.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[Q].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(b)),P.__cacheKey=Q,P.__webglTexture=ie[Q].texture}return V}function q(P,b,V){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);const ie=ze(P,b),Q=b.source;t.bindTexture(J,P.__webglTexture,n.TEXTURE0+V);const Pe=i.get(Q);if(Q.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);const ve=et.getPrimaries(et.workingColorSpace),we=b.colorSpace===Xn?null:et.getPrimaries(b.colorSpace),Je=b.colorSpace===Xn||ve===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let le=v(b.image,!1,r.maxTextureSize);le=Oe(b,le);const Ce=s.convert(b.format,b.colorSpace),ke=s.convert(b.type);let Ve=M(b.internalFormat,Ce,ke,b.colorSpace,b.isVideoTexture);be(J,b);let Re;const Ke=b.mipmaps,Ye=b.isVideoTexture!==!0,ut=Pe.__version===void 0||ie===!0,z=Q.dataReady,_e=N(b,le);if(b.isDepthTexture)Ve=_(b.format===Ki,b.type),ut&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Ve,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ve,le.width,le.height,0,Ce,ke,null));else if(b.isDataTexture)if(Ke.length>0){Ye&&ut&&t.texStorage2D(n.TEXTURE_2D,_e,Ve,Ke[0].width,Ke[0].height);for(let j=0,te=Ke.length;j<te;j++)Re=Ke[j],Ye?z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,ke,Re.data):t.texImage2D(n.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Ce,ke,Re.data);b.generateMipmaps=!1}else Ye?(ut&&t.texStorage2D(n.TEXTURE_2D,_e,Ve,le.width,le.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le.width,le.height,Ce,ke,le.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,le.width,le.height,0,Ce,ke,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Ve,Ke[0].width,Ke[0].height,le.depth);for(let j=0,te=Ke.length;j<te;j++)if(Re=Ke[j],b.format!==ln)if(Ce!==null)if(Ye){if(z)if(b.layerUpdates.size>0){const Se=jl(Re.width,Re.height,b.format,b.type);for(const ye of b.layerUpdates){const We=Re.data.subarray(ye*Se/Re.data.BYTES_PER_ELEMENT,(ye+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,ye,Re.width,Re.height,1,Ce,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,le.depth,Ce,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Ve,Re.width,Re.height,le.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,le.depth,Ce,ke,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Ve,Re.width,Re.height,le.depth,0,Ce,ke,Re.data)}else{Ye&&ut&&t.texStorage2D(n.TEXTURE_2D,_e,Ve,Ke[0].width,Ke[0].height);for(let j=0,te=Ke.length;j<te;j++)Re=Ke[j],b.format!==ln?Ce!==null?Ye?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Re.width,Re.height,Ce,ke,Re.data):t.texImage2D(n.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Ce,ke,Re.data)}else if(b.isDataArrayTexture)if(Ye){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Ve,le.width,le.height,le.depth),z)if(b.layerUpdates.size>0){const j=jl(le.width,le.height,b.format,b.type);for(const te of b.layerUpdates){const Se=le.data.subarray(te*j/le.data.BYTES_PER_ELEMENT,(te+1)*j/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,le.width,le.height,1,Ce,ke,Se)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,ke,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,le.width,le.height,le.depth,0,Ce,ke,le.data);else if(b.isData3DTexture)Ye?(ut&&t.texStorage3D(n.TEXTURE_3D,_e,Ve,le.width,le.height,le.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,ke,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,le.width,le.height,le.depth,0,Ce,ke,le.data);else if(b.isFramebufferTexture){if(ut)if(Ye)t.texStorage2D(n.TEXTURE_2D,_e,Ve,le.width,le.height);else{let j=le.width,te=le.height;for(let Se=0;Se<_e;Se++)t.texImage2D(n.TEXTURE_2D,Se,Ve,j,te,0,Ce,ke,null),j>>=1,te>>=1}}else if(Ke.length>0){if(Ye&&ut){const j=Ee(Ke[0]);t.texStorage2D(n.TEXTURE_2D,_e,Ve,j.width,j.height)}for(let j=0,te=Ke.length;j<te;j++)Re=Ke[j],Ye?z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Ce,ke,Re):t.texImage2D(n.TEXTURE_2D,j,Ve,Ce,ke,Re);b.generateMipmaps=!1}else if(Ye){if(ut){const j=Ee(le);t.texStorage2D(n.TEXTURE_2D,_e,Ve,j.width,j.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,ke,le)}else t.texImage2D(n.TEXTURE_2D,0,Ve,Ce,ke,le);m(b)&&d(J),Pe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ne(P,b,V){if(b.image.length!==6)return;const J=ze(P,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);const Q=i.get(ie);if(ie.version!==Q.__version||J===!0){t.activeTexture(n.TEXTURE0+V);const Pe=et.getPrimaries(et.workingColorSpace),ve=b.colorSpace===Xn?null:et.getPrimaries(b.colorSpace),we=b.colorSpace===Xn||Pe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Je=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let te=0;te<6;te++)!Je&&!le?Ce[te]=v(b.image[te],!0,r.maxCubemapSize):Ce[te]=le?b.image[te].image:b.image[te],Ce[te]=Oe(b,Ce[te]);const ke=Ce[0],Ve=s.convert(b.format,b.colorSpace),Re=s.convert(b.type),Ke=M(b.internalFormat,Ve,Re,b.colorSpace),Ye=b.isVideoTexture!==!0,ut=Q.__version===void 0||J===!0,z=ie.dataReady;let _e=N(b,ke);be(n.TEXTURE_CUBE_MAP,b);let j;if(Je){Ye&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ke,ke.width,ke.height);for(let te=0;te<6;te++){j=Ce[te].mipmaps;for(let Se=0;Se<j.length;Se++){const ye=j[Se];b.format!==ln?Ve!==null?Ye?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,ye.width,ye.height,Ve,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,Ke,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,ye.width,ye.height,Ve,Re,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,Ke,ye.width,ye.height,0,Ve,Re,ye.data)}}}else{if(j=b.mipmaps,Ye&&ut){j.length>0&&_e++;const te=Ee(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ke,te.width,te.height)}for(let te=0;te<6;te++)if(le){Ye?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce[te].width,Ce[te].height,Ve,Re,Ce[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,Ce[te].width,Ce[te].height,0,Ve,Re,Ce[te].data);for(let Se=0;Se<j.length;Se++){const We=j[Se].image[te].image;Ye?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,We.width,We.height,Ve,Re,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,Ke,We.width,We.height,0,Ve,Re,We.data)}}else{Ye?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,Re,Ce[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,Ve,Re,Ce[te]);for(let Se=0;Se<j.length;Se++){const ye=j[Se];Ye?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,Ve,Re,ye.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,Ke,Ve,Re,ye.image[te])}}}m(b)&&d(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function fe(P,b,V,J,ie,Q){const Pe=s.convert(V.format,V.colorSpace),ve=s.convert(V.type),we=M(V.internalFormat,Pe,ve,V.colorSpace),Je=i.get(b),le=i.get(V);if(le.__renderTarget=b,!Je.__hasExternalTextures){const Ce=Math.max(1,b.width>>Q),ke=Math.max(1,b.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,we,Ce,ke,b.depth,0,Pe,ve,null):t.texImage2D(ie,Q,we,Ce,ke,0,Pe,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ie,le.__webglTexture,0,ae(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ie,le.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const J=b.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Q=_(b.stencilBuffer,ie),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=ae(b);Te(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,Q,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,P)}else{const J=b.textures;for(let ie=0;ie<J.length;ie++){const Q=J[ie],Pe=s.convert(Q.format,Q.colorSpace),ve=s.convert(Q.type),we=M(Q.internalFormat,Pe,ve,Q.colorSpace),Je=ae(b);V&&Te(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,we,b.width,b.height):Te(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,we,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,we,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const ie=J.__webglTexture,Q=ae(b);if(b.depthTexture.format===Xi)Te(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Ki)Te(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ee(P){const b=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=J}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ae(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[J],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(P,b,V){const J=i.get(P);b!==void 0&&fe(J.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ee(P)}function He(P){const b=P.texture,V=i.get(P),J=i.get(b);P.addEventListener("dispose",L);const ie=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let we=0;we<b.mipmaps.length;we++)V.__webglFramebuffer[ve][we]=n.createFramebuffer()}else V.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)V.__webglFramebuffer[ve]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ve=0,we=ie.length;ve<we;ve++){const Je=i.get(ie[ve]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<ie.length;ve++){const we=ie[ve];V.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);const Je=s.convert(we.format,we.colorSpace),le=s.convert(we.type),Ce=M(we.internalFormat,Je,le,we.colorSpace,P.isXRRenderTarget===!0),ke=ae(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Ce,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),be(n.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)fe(V.__webglFramebuffer[ve][we],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we);else fe(V.__webglFramebuffer[ve],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,we=ie.length;ve<we;ve++){const Je=ie[ve],le=i.get(Je);t.bindTexture(n.TEXTURE_2D,le.__webglTexture),be(n.TEXTURE_2D,Je),fe(V.__webglFramebuffer,P,Je,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),m(Je)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,J.__webglTexture),be(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)fe(V.__webglFramebuffer[we],P,b,n.COLOR_ATTACHMENT0,ve,we);else fe(V.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,ve,0);m(b)&&d(ve),t.unbindTexture()}P.depthBuffer&&ee(P)}function K(P){const b=P.textures;for(let V=0,J=b.length;V<J;V++){const ie=b[V];if(m(ie)){const Q=S(P),Pe=i.get(ie).__webglTexture;t.bindTexture(Q,Pe),d(Q),t.unbindTexture()}}}const se=[],I=[];function Ue(P){if(P.samples>0){if(Te(P)===!1){const b=P.textures,V=P.width,J=P.height;let ie=n.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(P),ve=b.length>1;if(ve)for(let we=0;we<b.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<b.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const Je=i.get(b[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,ie,n.NEAREST),l===!0&&(se.length=0,I.length=0,se.push(n.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(Q),I.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let we=0;we<b.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const Je=i.get(b[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ae(P){return Math.min(r.maxSamples,P.samples)}function Te(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pe(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Oe(P,b){const V=P.colorSpace,J=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==tr&&V!==Xn&&(et.getTransfer(V)===ot?(J!==ln||ie!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=me,this.setupRenderTarget=He,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Te}function iv(n,e){function t(i,r=Xn){let s;const o=et.getTransfer(r);if(i===In)return n.UNSIGNED_BYTE;if(i===ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ea)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.BYTE;if(i===Jc)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===Sa)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Dr)return n.HALF_FLOAT;if(i===Qc)return n.ALPHA;if(i===eu)return n.RGB;if(i===ln)return n.RGBA;if(i===tu)return n.LUMINANCE;if(i===nu)return n.LUMINANCE_ALPHA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===wa)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===Ta)return n.RG_INTEGER;if(i===Aa)return n.RGBA_INTEGER;if(i===hs||i===ds||i===fs||i===ps)if(o===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===$o||i===qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xo||i===$o)return o===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===jo||i===Zo||i===Jo||i===Ko||i===Qo||i===ea||i===ta||i===na||i===ia||i===ra||i===sa||i===oa||i===aa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===aa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ms||i===la||i===ca)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ms)return o===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===la)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ca)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ua||i===ha||i===da)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ms)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===da)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class rv extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _r extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sv={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`;class lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new zt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jn({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cv extends nr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const v=new lv,m=t.getContextAttributes();let d=null,S=null;const M=[],_=[],N=new he;let R=null;const L=new $t;L.viewport=new at;const A=new $t;A.viewport=new at;const y=[L,A],x=new rv;let w=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=M[q];return ne===void 0&&(ne=new go,M[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=M[q];return ne===void 0&&(ne=new go,M[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=M[q];return ne===void 0&&(ne=new go,M[q]=ne),ne.getHandSpace()};function C(q){const ne=_.indexOf(q.inputSource);if(ne===-1)return;const fe=M[ne];fe!==void 0&&(fe.update(q.inputSource,q.frame,c||o),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",H);for(let q=0;q<M.length;q++){const ne=_[q];ne!==null&&(_[q]=null,M[q].disconnect(ne))}w=null,E=null,v.reset(),e.setRenderTarget(d),p=null,f=null,h=null,r=null,S=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",D),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new _i(p.framebufferWidth,p.framebufferHeight,{format:ln,type:In,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,fe=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Ki:Xi,fe=m.stencil?Ji:vi);const Ae={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new _i(f.textureWidth,f.textureHeight,{format:ln,type:In,depthTexture:new yu(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(q){for(let ne=0;ne<q.removed.length;ne++){const fe=q.removed[ne],oe=_.indexOf(fe);oe>=0&&(_[oe]=null,M[oe].disconnect(fe))}for(let ne=0;ne<q.added.length;ne++){const fe=q.added[ne];let oe=_.indexOf(fe);if(oe===-1){for(let ee=0;ee<M.length;ee++)if(ee>=_.length){_.push(fe),oe=ee;break}else if(_[ee]===null){_[ee]=fe,oe=ee;break}if(oe===-1)break}const Ae=M[oe];Ae&&Ae.connect(fe)}}const F=new U,Y=new U;function B(q,ne,fe){F.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(fe.matrixWorld);const oe=F.distanceTo(Y),Ae=ne.projectionMatrix.elements,ee=fe.projectionMatrix.elements,me=Ae[14]/(Ae[10]-1),He=Ae[14]/(Ae[10]+1),K=(Ae[9]+1)/Ae[5],se=(Ae[9]-1)/Ae[5],I=(Ae[8]-1)/Ae[0],Ue=(ee[8]+1)/ee[0],ae=me*I,Te=me*Ue,pe=oe/(-I+Ue),Oe=pe*-I;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Oe),q.translateZ(pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ee=me+pe,P=He+pe,b=ae-Oe,V=Te+(oe-Oe),J=K*He/P*Ee,ie=se*He/P*Ee;q.projectionMatrix.makePerspective(b,V,J,ie,Ee,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function G(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ne=q.near,fe=q.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),x.near=A.near=L.near=ne,x.far=A.far=L.far=fe,(w!==x.near||E!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,E=x.far),L.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,x.layers.mask=L.layers.mask|A.layers.mask;const oe=q.parent,Ae=x.cameras;G(x,oe);for(let ee=0;ee<Ae.length;ee++)G(Ae[ee],oe);Ae.length===2?B(x,L,A):x.projectionMatrix.copy(L.projectionMatrix),re(q,x,oe)};function re(q,ne,fe){fe===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ar*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let de=null;function be(q,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){const fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let oe=!1;fe.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let ee=0;ee<fe.length;ee++){const me=fe[ee];let He=null;if(p!==null)He=p.getViewport(me);else{const se=h.getViewSubImage(f,me);He=se.viewport,ee===0&&(e.setRenderTargetTextures(S,se.colorTexture,f.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(S))}let K=y[ee];K===void 0&&(K=new $t,K.layers.enable(ee),K.viewport=new at,y[ee]=K),K.matrix.fromArray(me.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(me.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(He.x,He.y,He.width,He.height),ee===0&&(x.matrix.copy(K.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(K)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const ee=h.getDepthInformation(fe[0]);ee&&ee.isValid&&ee.texture&&v.init(e,ee,r.renderState)}}for(let fe=0;fe<M.length;fe++){const oe=_[fe],Ae=M[fe];oe!==null&&Ae!==void 0&&Ae.update(oe,ne,c||o)}de&&de(q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ze=new _u;ze.setAnimationLoop(be),this.setAnimationLoop=function(q){de=q},this.dispose=function(){}}}const oi=new vn,uv=new mt;function hv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,mu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,S,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ft&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ft&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=e.get(d),M=S.envMap,_=S.envMapRotation;M&&(m.envMap.value=M,oi.copy(_),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ft&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dv(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const _=M.program;i.uniformBlockBinding(S,_)}function c(S,M){let _=r[S.id];_===void 0&&(g(S),_=u(S),r[S.id]=_,S.addEventListener("dispose",m));const N=M.program;i.updateUBOMapping(S,N);const R=e.render.frame;s[S.id]!==R&&(f(S),s[S.id]=R)}function u(S){const M=h();S.__bindingPointIndex=M;const _=n.createBuffer(),N=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,N,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=r[S.id],_=S.uniforms,N=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=_.length;R<L;R++){const A=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,x=A.length;y<x;y++){const w=A[y];if(p(w,R,y,N)===!0){const E=w.__offset,C=Array.isArray(w.value)?w.value:[w.value];let D=0;for(let H=0;H<C.length;H++){const F=C[H],Y=v(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,E+D,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,D),D+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,M,_,N){const R=S.value,L=M+"_"+_;if(N[L]===void 0)return typeof R=="number"||typeof R=="boolean"?N[L]=R:N[L]=R.clone(),!0;{const A=N[L];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return N[L]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function g(S){const M=S.uniforms;let _=0;const N=16;for(let L=0,A=M.length;L<A;L++){const y=Array.isArray(M[L])?M[L]:[M[L]];for(let x=0,w=y.length;x<w;x++){const E=y[x],C=Array.isArray(E.value)?E.value:[E.value];for(let D=0,H=C.length;D<H;D++){const F=C[D],Y=v(F),B=_%N,G=B%Y.boundary,re=B+G;_+=G,re!==0&&N-re<Y.storage&&(_+=N-re),E.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=Y.storage}}}const R=_%N;return R>0&&(_+=N-R),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class fv{constructor(e={}){const{canvas:t=ef(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Yn,this.toneMappingExposure=1;const _=this;let N=!1,R=0,L=0,A=null,y=-1,x=null;const w=new at,E=new at;let C=null;const D=new qe(0);let H=0,F=t.width,Y=t.height,B=1,G=null,re=null;const de=new at(0,0,F,Y),be=new at(0,0,F,Y);let ze=!1;const q=new La;let ne=!1,fe=!1;const oe=new mt,Ae=new mt,ee=new U,me=new at,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function se(){return A===null?B:1}let I=i;function Ue(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ya}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ye,!1),I===null){const O="webgl2";if(I=Ue(O,T),I===null)throw Ue(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ae,Te,pe,Oe,Ee,P,b,V,J,ie,Q,Pe,ve,we,Je,le,Ce,ke,Ve,Re,Ke,Ye,ut,z;function _e(){ae=new _0(I),ae.init(),Ye=new iv(I,ae),Te=new d0(I,ae,e,Ye),pe=new ev(I,ae),Te.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Oe=new M0(I),Ee=new kg,P=new nv(I,ae,pe,Ee,Te,Ye,Oe),b=new p0(_),V=new v0(_),J=new Cf(I),ut=new u0(I,J),ie=new x0(I,J,Oe,ut),Q=new b0(I,ie,J,Oe),Ve=new S0(I,Te,P),le=new f0(Ee),Pe=new Og(_,b,V,ae,Te,ut,le),ve=new hv(_,Ee),we=new Hg,Je=new qg(ae),ke=new c0(_,b,V,pe,Q,p,l),Ce=new Kg(_,Q,Te),z=new dv(I,Oe,Te,pe),Re=new h0(I,ae,Oe),Ke=new y0(I,ae,Oe),Oe.programs=Pe.programs,_.capabilities=Te,_.extensions=ae,_.properties=Ee,_.renderLists=we,_.shadowMap=Ce,_.state=pe,_.info=Oe}_e();const j=new cv(_,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(F,Y,!1))},this.getSize=function(T){return T.set(F,Y)},this.setSize=function(T,O,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,Y=O,t.width=Math.floor(T*B),t.height=Math.floor(O*B),X===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(F*B,Y*B).floor()},this.setDrawingBufferSize=function(T,O,X){F=T,Y=O,B=X,t.width=Math.floor(T*X),t.height=Math.floor(O*X),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,O,X,$){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,O,X,$),pe.viewport(w.copy(de).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,O,X,$){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,O,X,$),pe.scissor(E.copy(be).multiplyScalar(B).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){pe.setScissorTest(ze=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(T=!0,O=!0,X=!0){let $=0;if(T){let k=!1;if(A!==null){const ce=A.texture.format;k=ce===Aa||ce===Ta||ce===wa}if(k){const ce=A.texture.type,Me=ce===In||ce===vi||ce===Tr||ce===Ji||ce===ba||ce===Ea,Le=ke.getClearColor(),De=ke.getClearAlpha(),Ge=Le.r,Xe=Le.g,Ie=Le.b;Me?(g[0]=Ge,g[1]=Xe,g[2]=Ie,g[3]=De,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ge,v[1]=Xe,v[2]=Ie,v[3]=De,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}O&&($|=I.DEPTH_BUFFER_BIT),X&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),we.dispose(),Je.dispose(),Ee.dispose(),b.dispose(),V.dispose(),Q.dispose(),ut.dispose(),z.dispose(),Pe.dispose(),j.dispose(),j.removeEventListener("sessionstart",Oa),j.removeEventListener("sessionend",ka),ei.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const T=Oe.autoReset,O=Ce.enabled,X=Ce.autoUpdate,$=Ce.needsUpdate,k=Ce.type;_e(),Oe.autoReset=T,Ce.enabled=O,Ce.autoUpdate=X,Ce.needsUpdate=$,Ce.type=k}function ye(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){const O=T.target;O.removeEventListener("dispose",We),_t(O)}function _t(T){Pt(T),Ee.remove(T)}function Pt(T){const O=Ee.get(T).programs;O!==void 0&&(O.forEach(function(X){Pe.releaseProgram(X)}),T.isShaderMaterial&&Pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,$,k,ce){O===null&&(O=He);const Me=k.isMesh&&k.matrixWorld.determinant()<0,Le=$u(T,O,X,$,k);pe.setMaterial($,Me);let De=X.index,Ge=1;if($.wireframe===!0){if(De=ie.getWireframeAttribute(X),De===void 0)return;Ge=2}const Xe=X.drawRange,Ie=X.attributes.position;let tt=Xe.start*Ge,ht=(Xe.start+Xe.count)*Ge;ce!==null&&(tt=Math.max(tt,ce.start*Ge),ht=Math.min(ht,(ce.start+ce.count)*Ge)),De!==null?(tt=Math.max(tt,0),ht=Math.min(ht,De.count)):Ie!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Ie.count));const ft=ht-tt;if(ft<0||ft===1/0)return;ut.setup(k,$,Le,X,De);let kt,nt=Re;if(De!==null&&(kt=J.get(De),nt=Ke,nt.setIndex(kt)),k.isMesh)$.wireframe===!0?(pe.setLineWidth($.wireframeLinewidth*se()),nt.setMode(I.LINES)):nt.setMode(I.TRIANGLES);else if(k.isLine){let Fe=$.linewidth;Fe===void 0&&(Fe=1),pe.setLineWidth(Fe*se()),k.isLineSegments?nt.setMode(I.LINES):k.isLineLoop?nt.setMode(I.LINE_LOOP):nt.setMode(I.LINE_STRIP)}else k.isPoints?nt.setMode(I.POINTS):k.isSprite&&nt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)nt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Fe=k._multiDrawStarts,yn=k._multiDrawCounts,it=k._multiDrawCount,en=De?J.get(De).bytesPerElement:1,Si=Ee.get($).currentProgram.getUniforms();for(let Gt=0;Gt<it;Gt++)Si.setValue(I,"_gl_DrawID",Gt),nt.render(Fe[Gt]/en,yn[Gt])}else if(k.isInstancedMesh)nt.renderInstances(tt,ft,k.count);else if(X.isInstancedBufferGeometry){const Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,yn=Math.min(X.instanceCount,Fe);nt.renderInstances(tt,ft,yn)}else nt.render(tt,ft)};function st(T,O,X){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,Or(T,O,X),T.side=Zn,T.needsUpdate=!0,Or(T,O,X),T.side=qt):Or(T,O,X)}this.compile=function(T,O,X=null){X===null&&(X=T),d=Je.get(X),d.init(O),M.push(d),X.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),T!==X&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();const $=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ce=k.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const Le=ce[Me];st(Le,X,k),$.add(Le)}else st(ce,X,k),$.add(ce)}),M.pop(),d=null,$},this.compileAsync=function(T,O,X=null){const $=this.compile(T,O,X);return new Promise(k=>{function ce(){if($.forEach(function(Me){Ee.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){k(T);return}setTimeout(ce,10)}ae.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Qt=null;function xn(T){Qt&&Qt(T)}function Oa(){ei.stop()}function ka(){ei.start()}const ei=new _u;ei.setAnimationLoop(xn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){Qt=T,j.setAnimationLoop(T),T===null?ei.stop():ei.start()},j.addEventListener("sessionstart",Oa),j.addEventListener("sessionend",ka),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(O),O=j.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,A),d=Je.get(T,M.length),d.init(O),M.push(d),Ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Ae),fe=this.localClippingEnabled,ne=le.init(this.clippingPlanes,fe),m=we.get(T,S.length),m.init(),S.push(m),j.enabled===!0&&j.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&Hs(ce,O,-1/0,_.sortObjects)}Hs(T,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,re),K=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,K&&ke.addToRenderList(m,T),this.info.render.frame++,ne===!0&&le.beginShadows();const X=d.state.shadowsArray;Ce.render(X,T,O),ne===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,k=m.transmissive;if(d.setupLights(),O.isArrayCamera){const ce=O.cameras;if(k.length>0)for(let Me=0,Le=ce.length;Me<Le;Me++){const De=ce[Me];Ha($,k,T,De)}K&&ke.render(T);for(let Me=0,Le=ce.length;Me<Le;Me++){const De=ce[Me];Ba(m,T,De,De.viewport)}}else k.length>0&&Ha($,k,T,O),K&&ke.render(T),Ba(m,T,O);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(_,T,O),ut.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(d=M[M.length-1],ne===!0&&le.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Hs(T,O,X,$){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){$&&me.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);const Me=Q.update(T),Le=T.material;Le.visible&&m.push(T,Me,Le,X,me.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const Me=Q.update(T),Le=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),me.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),me.copy(Me.boundingSphere.center)),me.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Le)){const De=Me.groups;for(let Ge=0,Xe=De.length;Ge<Xe;Ge++){const Ie=De[Ge],tt=Le[Ie.materialIndex];tt&&tt.visible&&m.push(T,Me,tt,X,me.z,Ie)}}else Le.visible&&m.push(T,Me,Le,X,me.z,null)}}const ce=T.children;for(let Me=0,Le=ce.length;Me<Le;Me++)Hs(ce[Me],O,X,$)}function Ba(T,O,X,$){const k=T.opaque,ce=T.transmissive,Me=T.transparent;d.setupLightsView(X),ne===!0&&le.setGlobalState(_.clippingPlanes,X),$&&pe.viewport(w.copy($)),k.length>0&&zr(k,O,X),ce.length>0&&zr(ce,O,X),Me.length>0&&zr(Me,O,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ha(T,O,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new _i(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Dr:In,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ce=d.state.transmissionRenderTarget[$.id],Me=$.viewport||w;ce.setSize(Me.z,Me.w);const Le=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(D),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),K&&ke.render(X);const De=_.toneMapping;_.toneMapping=Yn;const Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),ne===!0&&le.setGlobalState(_.clippingPlanes,$),zr(T,X,$),P.updateMultisampleRenderTarget(ce),P.updateRenderTargetMipmap(ce),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ie=0,tt=O.length;Ie<tt;Ie++){const ht=O[Ie],ft=ht.object,kt=ht.geometry,nt=ht.material,Fe=ht.group;if(nt.side===qt&&ft.layers.test($.layers)){const yn=nt.side;nt.side=Ft,nt.needsUpdate=!0,Va(ft,X,$,kt,nt,Fe),nt.side=yn,nt.needsUpdate=!0,Xe=!0}}Xe===!0&&(P.updateMultisampleRenderTarget(ce),P.updateRenderTargetMipmap(ce))}_.setRenderTarget(Le),_.setClearColor(D,H),Ge!==void 0&&($.viewport=Ge),_.toneMapping=De}function zr(T,O,X){const $=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ce=T.length;k<ce;k++){const Me=T[k],Le=Me.object,De=Me.geometry,Ge=$===null?Me.material:$,Xe=Me.group;Le.layers.test(X.layers)&&Va(Le,O,X,De,Ge,Xe)}}function Va(T,O,X,$,k,ce){T.onBeforeRender(_,O,X,$,k,ce),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,O,X,$,T,ce),k.transparent===!0&&k.side===qt&&k.forceSinglePass===!1?(k.side=Ft,k.needsUpdate=!0,_.renderBufferDirect(X,O,$,k,T,ce),k.side=Zn,k.needsUpdate=!0,_.renderBufferDirect(X,O,$,k,T,ce),k.side=qt):_.renderBufferDirect(X,O,$,k,T,ce),T.onAfterRender(_,O,X,$,k,ce)}function Or(T,O,X){O.isScene!==!0&&(O=He);const $=Ee.get(T),k=d.state.lights,ce=d.state.shadowsArray,Me=k.state.version,Le=Pe.getParameters(T,k.state,ce,O,X),De=Pe.getProgramCacheKey(Le);let Ge=$.programs;$.environment=T.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",We),Ge=new Map,$.programs=Ge);let Xe=Ge.get(De);if(Xe!==void 0){if($.currentProgram===Xe&&$.lightsStateVersion===Me)return Wa(T,Le),Xe}else Le.uniforms=Pe.getUniforms(T),T.onBeforeCompile(Le,_),Xe=Pe.acquireProgram(Le,De),Ge.set(De,Xe),$.uniforms=Le.uniforms;const Ie=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=le.uniform),Wa(T,Le),$.needsLights=Yu(T),$.lightsStateVersion=Me,$.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=Xe,$.uniformsList=null,Xe}function Ga(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=gs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Wa(T,O){const X=Ee.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function $u(T,O,X,$,k){O.isScene!==!0&&(O=He),P.resetTextureUnits();const ce=O.fog,Me=$.isMeshStandardMaterial?O.environment:null,Le=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:tr,De=($.isMeshStandardMaterial?V:b).get($.envMap||Me),Ge=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,ht=!!X.morphAttributes.color;let ft=Yn;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=_.toneMapping);const kt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nt=kt!==void 0?kt.length:0,Fe=Ee.get($),yn=d.state.lights;if(ne===!0&&(fe===!0||T!==x)){const jt=T===x&&$.id===y;le.setState($,T,jt)}let it=!1;$.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==yn.state.version||Fe.outputColorSpace!==Le||k.isBatchedMesh&&Fe.batching===!1||!k.isBatchedMesh&&Fe.batching===!0||k.isBatchedMesh&&Fe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Fe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Fe.instancing===!1||!k.isInstancedMesh&&Fe.instancing===!0||k.isSkinnedMesh&&Fe.skinning===!1||!k.isSkinnedMesh&&Fe.skinning===!0||k.isInstancedMesh&&Fe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Fe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Fe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Fe.instancingMorph===!1&&k.morphTexture!==null||Fe.envMap!==De||$.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Ge||Fe.vertexTangents!==Xe||Fe.morphTargets!==Ie||Fe.morphNormals!==tt||Fe.morphColors!==ht||Fe.toneMapping!==ft||Fe.morphTargetsCount!==nt)&&(it=!0):(it=!0,Fe.__version=$.version);let en=Fe.currentProgram;it===!0&&(en=Or($,O,k));let Si=!1,Gt=!1,rr=!1;const pt=en.getUniforms(),dn=Fe.uniforms;if(pe.useProgram(en.program)&&(Si=!0,Gt=!0,rr=!0),$.id!==y&&(y=$.id,Gt=!0),Si||x!==T){pe.buffers.depth.getReversed()?(oe.copy(T.projectionMatrix),nf(oe),rf(oe),pt.setValue(I,"projectionMatrix",oe)):pt.setValue(I,"projectionMatrix",T.projectionMatrix),pt.setValue(I,"viewMatrix",T.matrixWorldInverse);const Fn=pt.map.cameraPosition;Fn!==void 0&&Fn.setValue(I,ee.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&pt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Gt=!0,rr=!0)}if(k.isSkinnedMesh){pt.setOptional(I,k,"bindMatrix"),pt.setOptional(I,k,"bindMatrixInverse");const jt=k.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),pt.setValue(I,"boneTexture",jt.boneTexture,P))}k.isBatchedMesh&&(pt.setOptional(I,k,"batchingTexture"),pt.setValue(I,"batchingTexture",k._matricesTexture,P),pt.setOptional(I,k,"batchingIdTexture"),pt.setValue(I,"batchingIdTexture",k._indirectTexture,P),pt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&pt.setValue(I,"batchingColorTexture",k._colorsTexture,P));const sr=X.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Ve.update(k,X,en),(Gt||Fe.receiveShadow!==k.receiveShadow)&&(Fe.receiveShadow=k.receiveShadow,pt.setValue(I,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(dn.envMap.value=De,dn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),Gt&&(pt.setValue(I,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&qu(dn,rr),ce&&$.fog===!0&&ve.refreshFogUniforms(dn,ce),ve.refreshMaterialUniforms(dn,$,B,Y,d.state.transmissionRenderTarget[T.id]),gs.upload(I,Ga(Fe),dn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(gs.upload(I,Ga(Fe),dn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pt.setValue(I,"center",k.center),pt.setValue(I,"modelViewMatrix",k.modelViewMatrix),pt.setValue(I,"normalMatrix",k.normalMatrix),pt.setValue(I,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const jt=$.uniformsGroups;for(let Fn=0,zn=jt.length;Fn<zn;Fn++){const Xa=jt[Fn];z.update(Xa,en),z.bind(Xa,en)}}return en}function qu(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Yu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,X){Ee.get(T.texture).__webglTexture=O,Ee.get(T.depthTexture).__webglTexture=X;const $=Ee.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const X=Ee.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){A=T,R=O,L=X;let $=!0,k=null,ce=!1,Me=!1;if(T){const De=Ee.get(T);if(De.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(De.__hasExternalTextures)P.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ie=T.depthTexture;if(De.__boundDepthTexture!==Ie){if(Ie!==null&&Ee.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);const Xe=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?k=Xe[O][X]:k=Xe[O],ce=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[X]:k=Xe,w.copy(T.viewport),E.copy(T.scissor),C=T.scissorTest}else w.copy(de).multiplyScalar(B).floor(),E.copy(be).multiplyScalar(B).floor(),C=ze;if(pe.bindFramebuffer(I.FRAMEBUFFER,k)&&$&&pe.drawBuffers(T,k),pe.viewport(w),pe.scissor(E),pe.setScissorTest(C),ce){const De=Ee.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,De.__webglTexture,X)}else if(Me){const De=Ee.get(T.texture),Ge=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,X||0,Ge)}y=-1},this.readRenderTargetPixels=function(T,O,X,$,k,ce,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){pe.bindFramebuffer(I.FRAMEBUFFER,Le);try{const De=T.texture,Ge=De.format,Xe=De.type;if(!Te.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-$&&X>=0&&X<=T.height-k&&I.readPixels(O,X,$,k,Ye.convert(Ge),Ye.convert(Xe),ce)}finally{const De=A!==null?Ee.get(A).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,$,k,ce,Me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){const De=T.texture,Ge=De.format,Xe=De.type;if(!Te.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-$&&X>=0&&X<=T.height-k){pe.bindFramebuffer(I.FRAMEBUFFER,Le);const Ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),I.readPixels(O,X,$,k,Ye.convert(Ge),Ye.convert(Xe),0);const tt=A!==null?Ee.get(A).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,tt);const ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tf(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.deleteBuffer(Ie),I.deleteSync(ht),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,X=0){T.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-X),k=Math.floor(T.image.width*$),ce=Math.floor(T.image.height*$),Me=O!==null?O.x:0,Le=O!==null?O.y:0;P.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Me,Le,k,ce),pe.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,$=null,k=0){T.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],O=arguments[2],k=arguments[3]||0,X=null);let ce,Me,Le,De,Ge,Xe,Ie,tt,ht;const ft=T.isCompressedTexture?T.mipmaps[k]:T.image;X!==null?(ce=X.max.x-X.min.x,Me=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Ge=X.min.y,Xe=X.isBox3?X.min.z:0):(ce=ft.width,Me=ft.height,Le=ft.depth||1,De=0,Ge=0,Xe=0),$!==null?(Ie=$.x,tt=$.y,ht=$.z):(Ie=0,tt=0,ht=0);const kt=Ye.convert(O.format),nt=Ye.convert(O.type);let Fe;O.isData3DTexture?(P.setTexture3D(O,0),Fe=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Fe=I.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Fe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const yn=I.getParameter(I.UNPACK_ROW_LENGTH),it=I.getParameter(I.UNPACK_IMAGE_HEIGHT),en=I.getParameter(I.UNPACK_SKIP_PIXELS),Si=I.getParameter(I.UNPACK_SKIP_ROWS),Gt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);const rr=T.isDataArrayTexture||T.isData3DTexture,pt=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const dn=Ee.get(T),sr=Ee.get(O),jt=Ee.get(dn.__renderTarget),Fn=Ee.get(sr.__renderTarget);pe.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let zn=0;zn<Le;zn++)rr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,k,Xe+zn),T.isDepthTexture?(pt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,k,ht+zn),I.blitFramebuffer(De,Ge,ce,Me,Ie,tt,ce,Me,I.DEPTH_BUFFER_BIT,I.NEAREST)):pt?I.copyTexSubImage3D(Fe,k,Ie,tt,ht+zn,De,Ge,ce,Me):I.copyTexSubImage2D(Fe,k,Ie,tt,ht+zn,De,Ge,ce,Me);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pt?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Fe,k,Ie,tt,ht,ce,Me,Le,kt,nt,ft.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Fe,k,Ie,tt,ht,ce,Me,Le,kt,ft.data):I.texSubImage3D(Fe,k,Ie,tt,ht,ce,Me,Le,kt,nt,ft):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Ie,tt,ce,Me,kt,nt,ft.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Ie,tt,ft.width,ft.height,kt,ft.data):I.texSubImage2D(I.TEXTURE_2D,k,Ie,tt,ce,Me,kt,nt,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,yn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,it),I.pixelStorei(I.UNPACK_SKIP_PIXELS,en),I.pixelStorei(I.UNPACK_SKIP_ROWS,Si),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gt),k===0&&O.generateMipmaps&&I.generateMipmap(Fe),pe.unbindTexture()},this.copyTextureToTexture3D=function(T,O,X=null,$=null,k=0){return T.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,T=arguments[2],O=arguments[3],k=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,X,$,k)},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){R=0,L=0,A=null,pe.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class wu extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pv extends zt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new he:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new U,r=[],s=[],o=[],a=new U,l=new mt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(St(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(St(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ia extends _n{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mv extends Ia{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ua(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const as=new U,vo=new Ua,_o=new Ua,xo=new Ua;class gv extends _n{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(as.subVectors(r[0],r[1]).add(r[0]),c=as);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(as.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=as),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),vo.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,m),_o.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,m),xo.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),_o.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),xo.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(vo.calc(l),_o.calc(l),xo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zl(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function vv(n,e){const t=1-n;return t*t*e}function _v(n,e){return 2*(1-n)*n*e}function xv(n,e){return n*n*e}function Mr(n,e,t,i){return vv(n,e)+_v(n,t)+xv(n,i)}function yv(n,e){const t=1-n;return t*t*t*e}function Mv(n,e){const t=1-n;return 3*t*t*n*e}function Sv(n,e){return 3*(1-n)*n*n*e}function bv(n,e){return n*n*n*e}function Sr(n,e,t,i,r){return yv(n,e)+Mv(n,t)+Sv(n,i)+bv(n,r)}class Tu extends _n{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sr(e,r.x,s.x,o.x,a.x),Sr(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ev extends _n{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sr(e,r.x,s.x,o.x,a.x),Sr(e,r.y,s.y,o.y,a.y),Sr(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends _n{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wv extends _n{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends _n{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Mr(e,r.x,s.x,o.x),Mr(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tv extends _n{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Mr(e,r.x,s.x,o.x),Mr(e,r.y,s.y,o.y),Mr(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Zl(a,l.x,c.x,u.x,h.x),Zl(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}}var ma=Object.freeze({__proto__:null,ArcCurve:mv,CatmullRomCurve3:gv,CubicBezierCurve:Tu,CubicBezierCurve3:Ev,EllipseCurve:Ia,LineCurve:Au,LineCurve3:wv,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Tv,SplineCurve:Ru});class Av extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new ma[r.type]().fromJSON(r))}return this}}class Jl extends Av{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Au(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Cu(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Tu(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ru(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Ia(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Nr extends Vt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new U,f=new he,p=new U,g=new U,v=new U;let m=0,d=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let S=0;S<=t;S++){const M=i+S*u*r,_=Math.sin(M),N=Math.cos(M);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*_,h.y=e[R].y,h.z=e[R].x*N,o.push(h.x,h.y,h.z),f.x=S/t,f.y=R/(e.length-1),a.push(f.x,f.y);const L=l[3*R+0]*_,A=l[3*R+1],y=l[3*R+0]*N;c.push(L,A,y)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){const _=M+S*e.length,N=_,R=_+e.length,L=_+e.length+1,A=_+1;s.push(N,R,A),s.push(L,A,R)}this.setIndex(s),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.points,e.segments,e.phiStart,e.phiLength)}}class Na extends Vt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new U,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zs extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let g=0;const v=[],m=i/2;let d=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(p,2));function S(){const _=new U,N=new U;let R=0;const L=(t-e)/i;for(let A=0;A<=s;A++){const y=[],x=A/s,w=x*(t-e)+e;for(let E=0;E<=r;E++){const C=E/r,D=C*l+a,H=Math.sin(D),F=Math.cos(D);N.x=w*H,N.y=-x*i+m,N.z=w*F,h.push(N.x,N.y,N.z),_.set(H,L,F).normalize(),f.push(_.x,_.y,_.z),p.push(C,1-x),y.push(g++)}v.push(y)}for(let A=0;A<r;A++)for(let y=0;y<s;y++){const x=v[y][A],w=v[y+1][A],E=v[y+1][A+1],C=v[y][A+1];(e>0||y!==0)&&(u.push(x,w,C),R+=3),(t>0||y!==s-1)&&(u.push(w,E,C),R+=3)}c.addGroup(d,R,0),d+=R}function M(_){const N=g,R=new he,L=new U;let A=0;const y=_===!0?e:t,x=_===!0?1:-1;for(let E=1;E<=r;E++)h.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const w=g;for(let E=0;E<=r;E++){const D=E/r*l+a,H=Math.cos(D),F=Math.sin(D);L.x=y*F,L.y=m*x,L.z=y*H,h.push(L.x,L.y,L.z),f.push(0,x,0),R.x=H*.5+.5,R.y=F*.5*x+.5,p.push(R.x,R.y),g++}for(let E=0;E<r;E++){const C=N+E,D=w+E;_===!0?u.push(D,D+1,C):u.push(D+1,D,C),A+=3}c.addGroup(d,A,_===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fa extends Jl{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Jl().fromJSON(r))}return this}}const Cv={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Pu(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,f,p;if(i&&(s=Iv(n,e,s,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let g=t;g<r;g+=t)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return Cr(s,o,t,a,l,p,0),o}};function Pu(n,e,t,i,r){let s,o;if(r===Wv(n,e,t,i)>0)for(s=e;s<t;s+=i)o=Kl(s,n[s],n[s+1],o);else for(s=t-i;s>=e;s-=i)o=Kl(s,n[s],n[s+1],o);return o&&Os(o,o.next)&&(Pr(o),o=o.next),o}function xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Os(t,t.next)||vt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cr(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Ov(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Pv(n,i,r,s):Rv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Pr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Lv(xi(n),e,t),Cr(n,e,t,i,r,s,2)):o===2&&Dv(n,e,t,i,r,s):Cr(xi(n),e,t,i,r,s,1);break}}}function Rv(n){const e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,f=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Gi(r,a,s,l,o,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pv(n,e,t,i){const r=n.prev,s=n,o=n.next;if(vt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,v=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=ga(p,g,e,t,i),S=ga(v,m,e,t,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=d&&_&&_.z<=S;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gi(a,u,l,h,c,f,M.x,M.y)&&vt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Gi(a,u,l,h,c,f,_.x,_.y)&&vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gi(a,u,l,h,c,f,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Gi(a,u,l,h,c,f,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lv(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!Os(r,s)&&Lu(r,i,i.next,s)&&Rr(r,s)&&Rr(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Pr(i),Pr(i.next),i=n=s),i=i.next}while(i!==n);return xi(i)}function Dv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hv(o,a)){let l=Du(o,a);o=xi(o,o.next),l=xi(l,l.next),Cr(o,e,t,i,r,s,0),Cr(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Iv(n,e,t,i){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Pu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Bv(c));for(r.sort(Uv),s=0;s<r.length;s++)t=Nv(r[s],t);return t}function Uv(n,e){return n.x-e.x}function Nv(n,e){const t=Fv(n,e);if(!t)return e;const i=Du(t,n);return xi(i,i.next),xi(t,t.next)}function Fv(n,e){let t=e,i=-1/0,r;const s=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Gi(o<c?s:i,o,l,c,o<c?i:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Rr(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&zv(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function zv(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function Ov(n,e,t,i){let r=n;do r.z===0&&(r.z=ga(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,kv(r)}function kv(n){let e,t,i,r,s,o,a,l,c=1;do{for(t=n,n=null,s=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(o>1);return n}function ga(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gi(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Hv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vv(n,e)&&(Rr(n,e)&&Rr(e,n)&&Gv(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||Os(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Os(n,e){return n.x===e.x&&n.y===e.y}function Lu(n,e,t,i){const r=cs(vt(n,e,t)),s=cs(vt(n,e,i)),o=cs(vt(t,i,n)),a=cs(vt(t,i,e));return!!(r!==s&&o!==a||r===0&&ls(n,t,e)||s===0&&ls(n,i,e)||o===0&&ls(t,n,i)||a===0&&ls(t,e,i))}function ls(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cs(n){return n>0?1:n<0?-1:0}function Vv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rr(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function Gv(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Du(n,e){const t=new va(n.i,n.x,n.y),i=new va(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Kl(n,e,t,i){const r=new va(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function va(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Wv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class br{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return br.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Ql(e),ec(i,e);let o=e.length;t.forEach(Ql);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ec(i,t[l]);const a=Cv.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ql(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ec(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ks extends Vt{constructor(e=new Fa([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Xv;let M,_=!1,N,R,L,A;d&&(M=d.getSpacedPoints(u),_=!0,f=!1,N=d.computeFrenetFrames(u,!1),R=new U,L=new U,A=new U),f||(m=0,p=0,g=0,v=0);const y=a.extractPoints(c);let x=y.shape;const w=y.holes;if(!br.isClockWise(x)){x=x.reverse();for(let K=0,se=w.length;K<se;K++){const I=w[K];br.isClockWise(I)&&(w[K]=I.reverse())}}const C=br.triangulateShape(x,w),D=x;for(let K=0,se=w.length;K<se;K++){const I=w[K];x=x.concat(I)}function H(K,se,I){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,I)}const F=x.length,Y=C.length;function B(K,se,I){let Ue,ae,Te;const pe=K.x-se.x,Oe=K.y-se.y,Ee=I.x-K.x,P=I.y-K.y,b=pe*pe+Oe*Oe,V=pe*P-Oe*Ee;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(b),ie=Math.sqrt(Ee*Ee+P*P),Q=se.x-Oe/J,Pe=se.y+pe/J,ve=I.x-P/ie,we=I.y+Ee/ie,Je=((ve-Q)*P-(we-Pe)*Ee)/(pe*P-Oe*Ee);Ue=Q+pe*Je-K.x,ae=Pe+Oe*Je-K.y;const le=Ue*Ue+ae*ae;if(le<=2)return new he(Ue,ae);Te=Math.sqrt(le/2)}else{let J=!1;pe>Number.EPSILON?Ee>Number.EPSILON&&(J=!0):pe<-Number.EPSILON?Ee<-Number.EPSILON&&(J=!0):Math.sign(Oe)===Math.sign(P)&&(J=!0),J?(Ue=-Oe,ae=pe,Te=Math.sqrt(b)):(Ue=pe,ae=Oe,Te=Math.sqrt(b/2))}return new he(Ue/Te,ae/Te)}const G=[];for(let K=0,se=D.length,I=se-1,Ue=K+1;K<se;K++,I++,Ue++)I===se&&(I=0),Ue===se&&(Ue=0),G[K]=B(D[K],D[I],D[Ue]);const re=[];let de,be=G.concat();for(let K=0,se=w.length;K<se;K++){const I=w[K];de=[];for(let Ue=0,ae=I.length,Te=ae-1,pe=Ue+1;Ue<ae;Ue++,Te++,pe++)Te===ae&&(Te=0),pe===ae&&(pe=0),de[Ue]=B(I[Ue],I[Te],I[pe]);re.push(de),be=be.concat(de)}for(let K=0;K<m;K++){const se=K/m,I=p*Math.cos(se*Math.PI/2),Ue=g*Math.sin(se*Math.PI/2)+v;for(let ae=0,Te=D.length;ae<Te;ae++){const pe=H(D[ae],G[ae],Ue);oe(pe.x,pe.y,-I)}for(let ae=0,Te=w.length;ae<Te;ae++){const pe=w[ae];de=re[ae];for(let Oe=0,Ee=pe.length;Oe<Ee;Oe++){const P=H(pe[Oe],de[Oe],Ue);oe(P.x,P.y,-I)}}}const ze=g+v;for(let K=0;K<F;K++){const se=f?H(x[K],be[K],ze):x[K];_?(L.copy(N.normals[0]).multiplyScalar(se.x),R.copy(N.binormals[0]).multiplyScalar(se.y),A.copy(M[0]).add(L).add(R),oe(A.x,A.y,A.z)):oe(se.x,se.y,0)}for(let K=1;K<=u;K++)for(let se=0;se<F;se++){const I=f?H(x[se],be[se],ze):x[se];_?(L.copy(N.normals[K]).multiplyScalar(I.x),R.copy(N.binormals[K]).multiplyScalar(I.y),A.copy(M[K]).add(L).add(R),oe(A.x,A.y,A.z)):oe(I.x,I.y,h/u*K)}for(let K=m-1;K>=0;K--){const se=K/m,I=p*Math.cos(se*Math.PI/2),Ue=g*Math.sin(se*Math.PI/2)+v;for(let ae=0,Te=D.length;ae<Te;ae++){const pe=H(D[ae],G[ae],Ue);oe(pe.x,pe.y,h+I)}for(let ae=0,Te=w.length;ae<Te;ae++){const pe=w[ae];de=re[ae];for(let Oe=0,Ee=pe.length;Oe<Ee;Oe++){const P=H(pe[Oe],de[Oe],Ue);_?oe(P.x,P.y+M[u-1].y,M[u-1].x+I):oe(P.x,P.y,h+I)}}}q(),ne();function q(){const K=r.length/3;if(f){let se=0,I=F*se;for(let Ue=0;Ue<Y;Ue++){const ae=C[Ue];Ae(ae[2]+I,ae[1]+I,ae[0]+I)}se=u+m*2,I=F*se;for(let Ue=0;Ue<Y;Ue++){const ae=C[Ue];Ae(ae[0]+I,ae[1]+I,ae[2]+I)}}else{for(let se=0;se<Y;se++){const I=C[se];Ae(I[2],I[1],I[0])}for(let se=0;se<Y;se++){const I=C[se];Ae(I[0]+F*u,I[1]+F*u,I[2]+F*u)}}i.addGroup(K,r.length/3-K,0)}function ne(){const K=r.length/3;let se=0;fe(D,se),se+=D.length;for(let I=0,Ue=w.length;I<Ue;I++){const ae=w[I];fe(ae,se),se+=ae.length}i.addGroup(K,r.length/3-K,1)}function fe(K,se){let I=K.length;for(;--I>=0;){const Ue=I;let ae=I-1;ae<0&&(ae=K.length-1);for(let Te=0,pe=u+m*2;Te<pe;Te++){const Oe=F*Te,Ee=F*(Te+1),P=se+Ue+Oe,b=se+ae+Oe,V=se+ae+Ee,J=se+Ue+Ee;ee(P,b,V,J)}}}function oe(K,se,I){l.push(K),l.push(se),l.push(I)}function Ae(K,se,I){me(K),me(se),me(I);const Ue=r.length/3,ae=S.generateTopUV(i,r,Ue-3,Ue-2,Ue-1);He(ae[0]),He(ae[1]),He(ae[2])}function ee(K,se,I,Ue){me(K),me(se),me(Ue),me(se),me(I),me(Ue);const ae=r.length/3,Te=S.generateSideWallUV(i,r,ae-6,ae-3,ae-2,ae-1);He(Te[0]),He(Te[1]),He(Te[3]),He(Te[1]),He(Te[2]),He(Te[3])}function me(K){r.push(l[K*3+0]),r.push(l[K*3+1]),r.push(l[K*3+2])}function He(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $v(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ma[r.type]().fromJSON(r)),new ks(i,e.options)}}const Xv={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new he(s,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-h),new he(f,1-g),new he(v,1-d)]:[new he(a,1-l),new he(u,1-h),new he(p,1-g),new he(m,1-d)]}};function $v(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Nn extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new U,f=new U,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const S=[],M=d/i;let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let N=0;N<=t;N++){const R=N/t;h.x=-e*Math.cos(r+R*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+R*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(R+_,1-M),S.push(c++)}u.push(S)}for(let d=0;d<i;d++)for(let S=0;S<t;S++){const M=u[d][S+1],_=u[d][S],N=u[d+1][S],R=u[d+1][S+1];(d!==0||o>0)&&p.push(M,_,R),(d!==i-1||l<Math.PI)&&p.push(_,N,R)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fr extends Vt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const v=g/r*s,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,S=(r+1)*p+g;o.push(v,m,S),o.push(m,d,S)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class hn extends Ur{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iu extends hn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class za extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qv extends za{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yo=new mt,tc=new U,nc=new U;class Uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ic=new mt,hr=new U,Mo=new U;class Yv extends Uu{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),i.position.copy(hr),Mo.copy(i.position),Mo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Mo),i.updateMatrixWorld(),r.makeTranslation(-hr.x,-hr.y,-hr.z),ic.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic)}}class Nu extends za{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jv extends Uu{constructor(){super(new xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rc extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new jv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=sc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function sc(){return performance.now()}const oc=new mt;class Jv{constructor(e,t,i=0,r=1/0){this.ray=new hu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oc),this}intersectObject(e,t=!0,i=[]){return _a(e,this,i,t),i.sort(ac),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)_a(e[r],this,i,t);return i.sort(ac),i}}function ac(n,e){return n.distance-e.distance}function _a(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)_a(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);class Kv extends wu{constructor(){super();const e=new Un;e.deleteAttribute("uv");const t=new hn({side:Ft}),i=new hn,r=new Nu(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new rt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new rt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new rt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new rt(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new rt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new rt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new rt(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const f=new rt(e,zi(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new rt(e,zi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new rt(e,zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new rt(e,zi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new rt(e,zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new rt(e,zi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function zi(n){const e=new Mi;return e.color.setScalar(n),e}function Qv(n){const e=window.matchMedia("(max-width: 860px)").matches,t=new fv({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=Ht,t.toneMapping=Yc,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=Ma;const i=new wu,r=new fa(t);i.environment=r.fromScene(new Kv,.04).texture,i.environmentIntensity=.5,r.dispose();const s=new $t(32,1,.5,220);i.add(new qv(16777215,15327956,.95));const o=new rc(16774114,2.3);o.position.set(9,19,13),o.target.position.set(0,0,-1),o.castShadow=!0,o.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(o.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:60}),o.shadow.camera.updateProjectionMatrix(),o.shadow.radius=e?3:5,o.shadow.bias=-5e-4,o.shadow.normalBias=.035,i.add(o,o.target);const a=new rc(14477567,.55);a.position.set(-14,9,8),i.add(a);const l={w:1,h:1,aspect:1,small:e},c=()=>{const M=n.clientWidth||window.innerWidth,_=n.clientHeight||window.innerHeight;l.w=M,l.h=_,l.aspect=M/_,l.small=window.matchMedia("(max-width: 860px)").matches,t.setPixelRatio(Math.min(window.devicePixelRatio||1,l.small?1.75:2)),t.setSize(M,_,!1),s.aspect=l.aspect,s.updateProjectionMatrix(),xe.emit("resize",l)};new ResizeObserver(c).observe(n),c();const u=[],h=new Zv;let f=!1,p=!1,g=0;const v=()=>{g=requestAnimationFrame(v);const M=Math.min(h.getDelta(),.05),_=h.elapsedTime;for(let N=0;N<u.length;N++)u[N](M,_);t.render(i,s)},m=M=>{M!==f&&(f=M,cancelAnimationFrame(g),!M&&p&&(h.getDelta(),v()))},d=new Set,S=()=>m(document.hidden||d.size>0);document.addEventListener("visibilitychange",S);for(const M of["sheet","theater","photo"])xe.on(M,_=>{_?d.add(M):d.delete(M),S()});return xe.on("resize",()=>{f&&p&&!document.hidden&&t.render(i,s)}),{renderer:t,scene:i,camera:s,size:l,lights:{key:o,fill:a},onFrame:M=>u.push(M),start:()=>{p=!0,f||v(),n.classList.add("ready")}}}const dr=new U;function Jt(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;dr.copy(e),dr[i]=0,dr.normalize();const c=.5*o/(o+a),u=1-dr.angleTo(n)/l;return Math.sign(dr[t])===1?u*c:a/(o+a)+c+c*(1-u)}class e_ extends Un{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new U,l=new U,c=new U(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new U,v=.5/r;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Jt(g,l,"z","y",s,i),f[d+1]=1-Jt(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Jt(g,l,"z","y",s,i),f[d+1]=1-Jt(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[d+0]=1-Jt(g,l,"x","z",s,e),f[d+1]=Jt(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),f[d+0]=1-Jt(g,l,"x","z",s,e),f[d+1]=1-Jt(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),f[d+0]=1-Jt(g,l,"x","y",s,e),f[d+1]=1-Jt(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[d+0]=Jt(g,l,"x","y",s,e),f[d+1]=1-Jt(g,l,"y","x",s,t);break}}}const Ne={oak:14465423,metal:15856110,alu:14014684,felt:13883871,floor:15657698,bezel:2764341,key:16118766,keyGrey:11120568,kbBase:14935528,blue:3042278,green:4168546,ceramic:16579576,cork:13477748,noteY:16767078,noteP:16752309,noteB:9425151,noteG:10871712,leaf:5217629,leafDark:3899465,pot:14125666,gold:15317321,red:14242639,navy:2832981,chair:3950164,rubber:2895668},vs='ui-rounded, "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',on='ui-monospace, "SF Mono", Menlo, Consolas, monospace',So=new Map;function ct(n,{rough:e=.62,metal:t=0,clearcoat:i=0,emissive:r=0,emissiveIntensity:s=1,double:o=!1}={}){const a=[n,e,t,i,r,s,o].join("|");if(So.has(a))return So.get(a);const l=i?new Iu({color:n,roughness:e,metalness:t,clearcoat:i,clearcoatRoughness:.25}):new hn({color:n,roughness:e,metalness:t});return o&&(l.side=qt),r&&(l.emissive=new qe(r),l.emissiveIntensity=s),So.set(a,l),l}function Cs(n,e,t,i=.12,r=4){const s=Math.max(.001,Math.min(i,n/2-.001,e/2-.001,t/2-.001));return new e_(n,e,t,r,s)}const Fu=(n,e,t,i=36)=>new zs(n,e,t,i);function zu(n,e,t,i=.2,r=.02){const s=Math.min(i,n/2,e/2),o=-n/2,a=-e/2,l=new Fa;l.moveTo(o+s,a),l.lineTo(o+n-s,a),l.quadraticCurveTo(o+n,a,o+n,a+s),l.lineTo(o+n,a+e-s),l.quadraticCurveTo(o+n,a+e,o+n-s,a+e),l.lineTo(o+s,a+e),l.quadraticCurveTo(o,a+e,o,a+e-s),l.lineTo(o,a+s),l.quadraticCurveTo(o,a,o+s,a);const c=Math.min(r,t/2-.001),u=new ks(l,{depth:t-c*2,bevelEnabled:!0,bevelSize:c,bevelThickness:c,bevelSegments:2,curveSegments:8});return u.translate(0,0,-(t-c*2)/2),u}function gt(n,e,{cast:t=!0,receive:i=!0}={}){const r=new rt(n,e);return r.castShadow=t,r.receiveShadow=i,r}function Ze(n,e,t,i,{x:r=0,y:s=0,z:o=0,r:a=.12,seg:l=4,...c}={}){const u=gt(Cs(n,e,t,a,l),typeof i=="number"?ct(i,c):i);return u.position.set(r,s+e/2,o),u}function Mt(n,e,t,i,{x:r=0,y:s=0,z:o=0,seg:a=36,...l}={}){const c=gt(Fu(n,e,t,a),typeof i=="number"?ct(i,l):i);return c.position.set(r,s+t/2,o),c}function Qe(n,e=0,t=0,i=0){const r=new _r;return r.position.set(e,t,i),n&&n.add(r),r}function bt(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e;const r=i.getContext("2d");t(r,n,e);const s=new pv(i);return s.colorSpace=Ht,s.anisotropy=8,s.redraw=o=>{r.clearRect(0,0,n,e),(o||t)(r,n,e),s.needsUpdate=!0},s}function un(n,e,t,{rough:i=.7,emissive:r=!1,transparent:s=!1}={}){const o=new hn({map:t,roughness:i,transparent:s});r&&(o.emissive=new qe(16777215),o.emissiveMap=t,o.emissiveIntensity=.55);const a=new rt(new Qn(n,e),o);return a.receiveShadow=!r,a}function Nt(n,e,t,i,r,s){const o=Math.min(s,i/2,r/2);n.beginPath(),n.moveTo(e+o,t),n.arcTo(e+i,t,e+i,t+r,o),n.arcTo(e+i,t+r,e,t+r,o),n.arcTo(e,t+r,e,t,o),n.arcTo(e,t,e+i,t,o),n.closePath()}function Be(n,e,t,i,{size:r=40,weight:s=800,color:o="#1e2227",align:a="left",max:l=0,font:c=vs,base:u="alphabetic"}={}){let h=r;if(n.textAlign=a,n.textBaseline=u,n.fillStyle=o,n.font=`${s} ${h}px ${c}`,l)for(;h>10&&n.measureText(e).width>l;)h-=2,n.font=`${s} ${h}px ${c}`;return n.fillText(e,t,i),h}function lc(n,e,t,i=99){if(Ou.test(e))return r_(n,String(e),t,i);const r=[];let s="";for(const o of String(e).split(" ")){const a=s?`${s} ${o}`:o;n.measureText(a).width<=t||!s?s=a:(r.push(s),s=o)}return s&&r.push(s),r.length>i&&(r.length=i,r[i-1]=r[i-1].replace(/\s*\S*$/,"")+"…"),r}const Ou=/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]/,t_=/^[，。、：；！？）」』》〉】…%]/,n_=/[（「『《〈【]$/,cc=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("zh",{granularity:"word"}):null,i_=n=>Ou.test(n);function r_(n,e,t,i){const r=cc?Array.from(cc.segment(e),l=>l.segment):e.match(/[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]|[^\s\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]+|\s+/g)||[],s=[];for(const l of r){const c=s[s.length-1];c!==void 0&&(t_.test(l)||n_.test(c)&&!/^\s/.test(l))?s[s.length-1]=c+l:s.push(l)}const o=[];let a="";for(const l of s){const c=a+l;!a.trim()||n.measureText(c.trimEnd()).width<=t?a=c:(o.push(a.trimEnd()),a=l.trimStart())}if(a.trim()&&o.push(a.trimEnd()),o.length>i){o.length=i;let l=o[i-1];for(;l&&n.measureText(`${l}…`).width>t;)l=l.slice(0,-1);o[i-1]=`${l.replace(/[\s，、：；]+$/,"")}…`}return o}const ku=n=>"#"+n.toString(16).padStart(6,"0"),At=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),sn=(n,e,t)=>n+(e-n)*t,uc=n=>n*n*n*(n*(n*6-15)+10),Bs=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,s_=[{t:[-7.2,4.05,-4.25],az:-10,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}},{t:[-1,3.75,-2.2],az:-12,el:5,w:9.6,h:7.4,m:{t:[-1,3.9,-2.2],w:9.2,h:6.2}},{t:[-.6,.45,1.5],az:8,el:50,w:8.6,h:4.2,m:{t:[-1,.45,1.5],w:8,h:4}},{t:[5.4,5.55,-2.7],az:-13,el:3,w:3.6,h:5.4},{t:[-6.4,1.2,1.2],az:4,el:14,w:4,h:3.1},{t:[7.3,1.15,-2.8],az:26,el:20,w:5.2,h:3.3},{t:[7.45,.95,1.7],az:8,el:24,w:4,h:2.9},{t:[-7.2,4.05,-4.25],az:-6,el:3,w:4.4,h:6.3,m:{t:[-7.2,3.35,-4.25],w:3.3,h:4.5}}],hc={R:{x0:.47,x1:.98,y0:.12,y1:.92},L:{x0:.02,x1:.53,y0:.12,y1:.92},M:{x0:.03,x1:.97,y0:.085,y1:.485,cy:.235}},bo=Math.PI/180,o_={t:[0,-1.5,1.5],az:30,el:27,w:42,h:30,cy:.45,m:{w:32,cy:.46}},dc={D:{x0:.05,x1:.95,y0:.12,y1:.94},M:{x0:.04,x1:.96,y0:.1,y1:.86}},Oi=2,fc=2.2;function a_(n){const{camera:e,size:t}=n,i=[...document.querySelectorAll(".chapter")],r=Bs();let s=[],o=null;const a=()=>{const R=t.small?36:30,L=Math.tan(R*bo/2);e.fov=R;const A=(x,w)=>{const E=w.x1-w.x0,C=w.y1-w.y0,D=Math.max(x.w/(.92*2*L*t.aspect*E),x.h/(.92*2*L*C));return{t:new U(...x.t),az:x.az*bo,el:x.el*bo,dist:D,cx:(w.x0+w.x1)/2,cy:x.cy??w.cy??(w.y0+w.y1)/2}},y=x=>t.small&&x.m?{...x,...x.m}:x;s=s_.map((x,w)=>A(y(x),t.small?hc.M:hc[$n[w].side])),o=A(y(o_),t.small?dc.M:dc.D)};let l=[];const c=()=>l=i.map(R=>R.offsetTop);a(),c(),xe.on("resize",()=>(a(),c())),new ResizeObserver(c).observe(document.getElementById("story"));const u=()=>{const R=window.scrollY,L=window.innerHeight,A=l.length;if(R>=l[A-1])return A-1;for(let y=A-2;y>=0;y--)if(R>=l[y]){const x=l[y+1]-l[y],w=Math.max(0,1-.75*L/x);return y+uc(At(((R-l[y])/x-w)/(1-w)))}return 0},h={x:0,y:0,sx:0,sy:0};window.addEventListener("pointermove",R=>{R.pointerType!=="touch"&&(h.x=R.clientX/window.innerWidth*2-1,h.y=R.clientY/window.innerHeight*2-1)});const f={pos:new U,tgt:new U,cx:.5,cy:.5},p={pos:new U,tgt:new U,cx:.5,cy:.5};let g=!0,v=-1,m=window.scrollY;const d=(R,L,A)=>f.pos.set(Math.sin(R)*Math.cos(L),Math.sin(L),Math.cos(R)*Math.cos(L)).multiplyScalar(A).add(f.tgt),S={on:!r&&window.scrollY<10,t:0,pushed:!1},M={t:0,velocity:0,intro:S.on};S.on&&document.documentElement.classList.add("intro");const _=()=>{S.pushed||(S.pushed=!0,document.documentElement.classList.remove("intro"),xe.emit("intro:push"))},N=()=>{S.on&&S.t<Oi&&(S.t=Oi)};return["pointerdown","keydown","wheel","touchstart"].forEach(R=>window.addEventListener(R,N,{passive:!0})),M.update=R=>{const L=u();M.t=L,M.velocity=(window.scrollY-m)/Math.max(R,.001),m=window.scrollY;const A=1-Math.exp(-R*4);if(h.sx+=(h.x-h.sx)*A,h.sy+=(h.y-h.sy)*A,S.on&&(S.t+=R,S.t>=Oi&&_(),(window.scrollY>40||S.t>=Oi+fc)&&(_(),S.on=!1)),S.on){const w=At(S.t/Oi),E=uc(At((S.t-Oi)/fc)),C=o,D=s[0];f.tgt.lerpVectors(C.t,D.t,E),d(sn(C.az-.1*w,D.az,E),sn(C.el,D.el,E),sn(C.dist*(1-.07*w),D.dist,E)),f.cx=sn(C.cx,D.cx,E),f.cy=sn(C.cy,D.cy,E)}else{const w=Math.min(s.length-2,Math.floor(L)),E=L-w,C=s[w],D=s[w+1];f.tgt.lerpVectors(C.t,D.t,E);const H=Math.sin(Math.PI*E)*Math.min(9,C.t.distanceTo(D.t)*.38),F=t.small||r?0:1;d(sn(C.az,D.az,E)+h.sx*.045*F,sn(C.el,D.el,E)-h.sy*.025*F,sn(C.dist,D.dist,E)+H),f.cx=sn(C.cx,D.cx,E),f.cy=sn(C.cy,D.cy,E)}const y=g||r?1:1-Math.exp(-R*5.5);g=!1,p.pos.lerp(f.pos,y),p.tgt.lerp(f.tgt,y),p.cx+=(f.cx-p.cx)*y,p.cy+=(f.cy-p.cy)*y,e.position.copy(p.pos),e.lookAt(p.tgt),e.setViewOffset(t.w,t.h,(.5-p.cx)*t.w,(.5-p.cy)*t.h,t.w,t.h);const x=Math.round(L);x!==v&&(v=x,xe.emit("chapter",x))},M}const Bu=[];function Rt(n,e={}){return n.userData.hit=e,Bu.push(n),n}function l_(n){let e=n;for(;e;){if(e.userData&&e.userData.hit)return e;e=e.parent}return null}function c_(n){const{camera:e,renderer:t}=n,i=t.domElement,r=document.getElementById("tip"),s=new Jv,o=new he;let a=null,l=null,c=0;const u=m=>{const d=i.getBoundingClientRect();o.set((m.clientX-d.left)/d.width*2-1,-((m.clientY-d.top)/d.height)*2+1),s.setFromCamera(o,e);const S=s.intersectObjects(Bu,!0);for(const M of S){const _=l_(M.object);if(_)return{root:_,hit:M,h:_.userData.hit}}return null},h=()=>r.classList.remove("show"),f=(m,d,S)=>{const M=typeof m.tip=="function"?m.tip(d):m.tip;if(!M)return h();r.textContent!==M&&(r.textContent=M);const _=Math.min(S.clientX+16,window.innerWidth-r.offsetWidth-8);r.style.transform=`translate(${_}px, ${S.clientY+20}px)`,r.classList.add("show")},p=()=>{if(h(),!a)return;const m=a.userData.hit;m.jelly&&m.jelly.hover(!1),m.hover&&m.hover(!1),a=null,i.style.cursor=""};window.addEventListener("pointermove",m=>{if(m.pointerType==="touch")return;if(l){const M=m.clientX-l.x,_=m.clientY-l.y;l.x=m.clientX,l.y=m.clientY,l.moved+=Math.abs(M)+Math.abs(_),l.h.drag(M,_);return}if(m.target!==i)return p();const d=u(m),S=m.clientX-c;if(c=m.clientX,!d)return p();d.root!==a&&(p(),a=d.root,d.h.jelly&&d.h.jelly.hover(!0),d.h.hover&&d.h.hover(!0,d.hit),i.style.cursor=d.h.drag?"grab":"pointer"),d.h.move&&d.h.move(d.hit,S),f(d.h,d.hit,m)}),document.documentElement.addEventListener("pointerleave",p),window.addEventListener("scroll",h,{passive:!0});const g=()=>{if(!l)return 0;const m=l;return l=null,m.h.drop&&m.h.drop(),i.style.cursor=a?"grab":"",m.moved};let v=null;i.addEventListener("pointerdown",m=>{if(v={x:m.clientX,y:m.clientY,t:performance.now()},m.pointerType==="touch"||m.button!==0)return;const d=u(m);if(!(!d||!d.h.drag)){l={h:d.h,x:m.clientX,y:m.clientY,moved:0},m.preventDefault();try{i.setPointerCapture(m.pointerId)}catch{}d.h.grab&&d.h.grab(d.hit),i.style.cursor="grabbing",h()}}),i.addEventListener("pointerup",m=>{const d=g();if(!v)return;const S=Math.hypot(m.clientX-v.x,m.clientY-v.y),M=performance.now()-v.t<600;if(v=null,d>8||S>10||!M)return;const _=u(m);if(!_)return;const N=typeof _.h.sound=="function"?_.h.sound(_.hit):_.h.sound;_.h.click?_.h.click(_.hit):_.h.jelly&&_.h.jelly.poke(1),Yt(N===void 0?"pop":N),h(),xe.emit("poke")}),i.addEventListener("pointercancel",()=>{g(),v=null})}class lt{constructor(e=0,{k:t=170,c:i=9}={}){this.x=e,this.v=0,this.target=e,this.k=t,this.c=i}step(e){const t=Math.max(1,Math.ceil(e/.008)),i=e/t;for(let r=0;r<t;r++)this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*i,this.x+=this.v*i;return this.x}kick(e){this.v+=e}snap(e){this.x=this.target=e,this.v=0}get resting(){return Math.abs(this.v)<.001&&Math.abs(this.x-this.target)<1e-4}}const Rs=[];class Ot{constructor(e,{k:t=170,c:i=9,squash:r=1,hop:s=1,tilt:o=1,grow:a=1.07}={}){this.obj=e,this.p=e.position.clone(),this.r=e.rotation.clone(),this.s=e.scale.clone(),this.amp={squash:r,hop:s,tilt:o},this.growTo=a,this.sq=new lt(0,{k:t,c:i}),this.up=new lt(0,{k:t*.75,c:i*.9}),this.tx=new lt(0,{k:t*.6,c:i*.7}),this.tz=new lt(0,{k:t*.6,c:i*.7}),this.g=new lt(1,{k:220,c:13}),this.pop=new lt(1,{k:150,c:10}),this.wait=0,Rs.push(this)}poke(e=1){this.sq.kick(-2.6*e*this.amp.squash),this.up.kick(3.4*e*this.amp.hop),this.tz.kick((Math.random()-.5)*3.2*e*this.amp.tilt),this.tx.kick((Math.random()-.5)*2.2*e*this.amp.tilt)}arrive(){this.wait>0||(this.pop.x=.86,this.pop.v=2.5,this.sq.kick(1.4*this.amp.squash))}spawn(e){this.wait=e,this.pop.snap(1e-4)}hover(e){this.g.target=e?this.growTo:1,e&&this.sq.kick(1.3*this.amp.squash)}update(e){this.wait>0&&(this.wait-=e,this.wait<=0&&(this.pop.target=1,this.pop.kick(5)));const t=this.sq.step(e),i=this.g.step(e)*this.pop.step(e),r=Math.abs(this.up.step(e)),s=this.obj;s.scale.set(this.s.x*i*(1-t*.5),this.s.y*i*(1+t),this.s.z*i*(1-t*.5)),s.position.y=this.p.y+r,s.rotation.x=this.r.x+this.tx.step(e)*.12,s.rotation.z=this.r.z+this.tz.step(e)*.12}}function u_(n){for(let e=0;e<Rs.length;e++)Rs[e].update(n)}function h_(n){for(const e of Rs)e.spawn(n(e.obj))}const Wn=-7.25,pi=-4.45;function d_(){return bt(1024,512,(e,t,i)=>{e.fillStyle=ku(Ne.oak),e.fillRect(0,0,t,i);for(let r=0;r<70;r++){const s=Math.random()*i;e.strokeStyle=`rgba(${Math.random()>.5?"120,80,40":"255,240,215"},${.05+Math.random()*.08})`,e.lineWidth=1+Math.random()*3,e.beginPath(),e.moveTo(0,s);for(let o=0;o<=t;o+=64)e.lineTo(o,s+Math.sin(o*.01+r)*5);e.stroke()}})}function f_(){const n=bt(256,256,(e,t,i)=>{e.fillStyle=ku(Ne.felt),e.fillRect(0,0,t,i);for(let r=0;r<9e3;r++)e.fillStyle=Math.random()>.5?"rgba(255,255,255,0.10)":"rgba(70,85,100,0.08)",e.fillRect(Math.random()*t,Math.random()*i,1.5,1.5)});return n.wrapS=n.wrapT=ws,n.repeat.set(7,3),n}function p_(){return bt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(70,60,50,0.30)"),i.addColorStop(.55,"rgba(70,60,50,0.12)"),i.addColorStop(1,"rgba(70,60,50,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function m_(n){const e=Qe(n,3.2,Wn,8.4);e.rotation.y=Math.PI+.5;const t=ct(Ne.rubber,{rough:.5});for(let l=0;l<5;l++){const c=Qe(e);c.rotation.y=l/5*Math.PI*2,c.add(Ze(.36,.24,2.5,t,{y:.34,z:1.2,r:.1}));const u=gt(new Nn(.24,16,12),t);u.position.set(0,.24,2.35),c.add(u)}e.add(Mt(.17,.22,3.3,Ne.alu,{y:.45,rough:.3,metal:.6}));const i=Qe(e),r=ct(Ne.chair,{rough:.9});i.add(Ze(4.5,.8,4.3,r,{y:3.7,r:.36}));const s=Ze(4.3,4.7,.7,r,{y:5.2,z:-2.15,r:.34});s.rotation.x=-.1,i.add(s),i.add(Ze(.6,2.4,.34,t,{y:3.4,z:-2.3,r:.1}));for(const l of[-1,1])i.add(Ze(.34,1.6,.34,t,{x:l*2.35,y:4.1,z:-.5,r:.1})),i.add(Ze(.6,.34,2.5,t,{x:l*2.35,y:5.6,z:-.2,r:.15}));const o=new Ot(e,{tilt:.5,hop:.6}),a=new lt(0,{k:26,c:5.2});return Rt(e,{jelly:o,click:()=>{a.target+=Math.PI*2,o.poke(.8)},drag:l=>a.target+=l*.012,tip:()=>Z("tipChair"),sound:"whoosh"}),{root:e,jelly:o,update:l=>i.rotation.y=a.step(l)}}function g_(n){const e=Qe(n),t=gt(Cs(18,.5,8.5,.22,5),new hn({map:d_(),roughness:.58}));t.position.y=-.25,e.add(t);const i=ct(Ne.metal,{rough:.45,metal:.1});for(const u of[-1,1]){for(const h of[-1,1])e.add(Ze(.5,6.4,.5,i,{x:u*8,y:-6.9,z:h*3.3,r:.12}));e.add(Ze(.56,.4,7.9,i,{x:u*8,y:Wn,z:0,r:.16})),e.add(Ze(.5,.4,7.1,i,{x:u*8,y:-.9,z:0,r:.12}))}e.add(Ze(15.6,1.3,.2,i,{y:-2.6,z:-3.5,r:.08}));const r=new hn({map:f_(),roughness:.96}),s=gt(Cs(19.4,8.6,.45,.1,3),r);s.position.set(0,2.9,pi-.225),e.add(s);const o=ct(Ne.alu,{rough:.35,metal:.55});e.add(Ze(19.9,.3,.62,o,{y:7.15,z:pi-.225,r:.12}));for(const u of[-1,1])e.add(Ze(.3,8.75,.62,o,{x:u*9.8,y:-1.45,z:pi-.225,r:.12})),e.add(Ze(.34,5.9,.5,o,{x:u*9.1,y:Wn,z:pi-.225,r:.1})),e.add(Ze(.5,.3,2.6,o,{x:u*9.1,y:Wn,z:pi-.225,r:.12}));e.add(Mt(15.2,15.4,.4,Ne.floor,{y:Wn-.5,z:1.4,seg:80,rough:.9})),e.add(Mt(15,15.2,.1,Ne.floor,{y:Wn-.1,z:1.4,seg:80,rough:.9}));const a=Mt(6.4,6.4,.06,14147818,{x:1.2,y:Wn,z:5.6,seg:64,rough:1});a.castShadow=!1,e.add(a);const l=new rt(new Qn(52,52),new Mi({map:p_(),transparent:!0,depthWrite:!1,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,Wn-.56,1.4),l.renderOrder=-1,e.add(l);const c=m_(e);return{root:e,chair:c,update:c.update}}const Hu=""+new URL("badge-photo-DxchB4Ep.jpg",import.meta.url).href,ci=new U(-7.2,6.6,pi+.16),yt=750,Er=1050,pc=9,v_=$n.length-1,__=()=>({band:"#2e6be6",line1:Z("workPass"),line2:ue.status,facts:ue.facts.slice(0,2),no:ue.staffNo}),x_=()=>({band:"#3f9b62",line1:ue.next.company,line2:Z("newHirePass"),facts:ue.next.facts.slice(0,2),no:"No. — — — —"}),An=new Image;function Vu(n,e){Nt(n,0,0,yt,Er,58),n.clip(),n.fillStyle=e,n.fillRect(0,0,yt,Er)}function mc(n,e){n.save(),Vu(n,"#ffffff"),n.fillStyle=e.band,n.fillRect(0,0,yt,300),n.fillStyle="rgba(0,20,40,0.42)",Nt(n,yt/2-74,40,148,30,15),n.fill(),Be(n,e.line1,yt/2,138,{size:42,color:"#fff",align:"center",max:640}),Be(n,e.line2,yt/2,188,{size:28,weight:700,color:"rgba(255,255,255,0.86)",align:"center",max:600});const t=yt/2,i=372;if(n.fillStyle="#fff",n.beginPath(),n.arc(t,i,146,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(t,i,130,0,Math.PI*2),n.clip(),An.complete&&An.naturalWidth){const o=Math.min(An.naturalWidth,An.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(An,(An.naturalWidth-o)/2,(An.naturalHeight-o)/2,o,o,t-130,i-130,260,260)}else n.fillStyle="#dfe7f4",n.fillRect(t-140,i-140,280,280),n.fillStyle="#9db0cd",n.beginPath(),n.arc(t,i-26,50,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(t,i+112,100,72,0,0,Math.PI*2),n.fill();n.restore(),Be(n,ue.name,yt/2,640,{size:92,color:"#1e2227",align:"center",max:660}),Be(n,ue.title,yt/2,712,{size:46,color:e.band,align:"center",max:640}),n.strokeStyle="rgba(30,34,39,0.16)",n.lineWidth=3,n.setLineDash([10,10]),n.beginPath(),n.moveTo(60,766),n.lineTo(yt-60,766),n.stroke(),n.setLineDash([]),e.facts.forEach((o,a)=>{const l=a?yt*.72:yt*.28;Be(n,o.k.toUpperCase(),l,818,{size:25,weight:700,color:"#8b929c",align:"center"}),Be(n,o.v,l,868,{size:40,color:"#1e2227",align:"center",max:300})});let r=7,s=64;for(n.fillStyle="#1e2227";s<400;){r=(r*9301+49297)%233280;const o=3+r%4*3;n.fillRect(s,922,o,74),s+=o+5+r%3*3}Be(n,e.no,yt-64,972,{size:32,weight:700,color:"#4c5460",align:"right",font:on}),n.restore()}function y_(n,e,t){n.globalAlpha=.92,n.strokeStyle="#d9534f",n.lineWidth=10,Nt(n,14,14,e-28,t-28,22),n.stroke(),Be(n,ue.next.stamp,e/2,t/2+4,{size:48,color:"#d9534f",align:"center",base:"middle",max:e-76})}function M_(n){n.save(),Vu(n,"#f7f8fa"),n.fillStyle="#2e6be6",n.fillRect(0,0,yt,26),Be(n,Z("getInTouch"),66,150,{size:64,color:"#1e2227",max:440}),Be(n,Z("contactCaps"),yt-66,146,{size:28,weight:700,color:"#8b929c",align:"right"}),Ds().slice(0,4).forEach((o,a)=>{const l=250+a*116;Be(n,o.label.toUpperCase(),66,l,{size:25,weight:700,color:"#8b929c"}),Be(n,o.value,66,l+52,{size:42,color:"#1e2227",max:620})});const e=9,t=23,i=yt/2-t*e/2,r=730;n.fillStyle="#fff",Nt(n,i-18,r-18,t*e+36,t*e+36,18),n.fill();let s=11;n.fillStyle="#1e2227";for(let o=0;o<t;o++)for(let a=0;a<t;a++){s=(s*9301+49297)%233280;const l=a<7&&o<7||a>t-8&&o<7||a<7&&o>t-8,c=a<7?a:a-(t-7),u=o<7?o:o-(t-7),h=c===0||c===6||u===0||u===6||c>1&&c<5&&u>1&&u<5;(l?h:s%5<2)&&n.fillRect(i+a*e,r+o*e,e,e)}Be(n,Z("qrPlaceholder"),yt/2,1e3,{size:26,weight:700,color:"#8b929c",align:"center",max:660}),n.restore()}function S_(n){const e=Qe(n,ci.x,ci.y,pi),t=Mt(.05,.05,.3,Ne.alu,{metal:.7,rough:.3});t.rotation.x=Math.PI/2,t.position.set(0,0,.12),e.add(t);const i=gt(new Nn(.2,20,14),ct(Ne.red,{rough:.3}));i.position.z=.3,e.add(i);const r=Qe(n,ci.x,ci.y,ci.z),s=new hn({color:Ne.blue,roughness:.8});for(const G of[-1,1]){const re=Ze(.2,1.62,.035,s,{r:.015});re.position.set(G*.1,-.78,G*.02),re.rotation.z=G*.075,r.add(re)}const o=Qe(r,0,-1.5,.02),a=Qe(o),l=Qe(a,0,-1.85,0);a.add(Ze(.34,.5,.1,Ne.alu,{y:-.36,metal:.7,rough:.3,r:.045})),l.add(gt(zu(2.5,3.5,.09,.22),ct(16777215,{rough:.25,clearcoat:.6})));const c=bt(yt,Er,G=>mc(G,__())),u=bt(yt,Er,G=>mc(G,x_()));An.onload=()=>{c.redraw(),u.redraw()},An.src=Hu;const h=un(2.5,3.5,c,{rough:.35,transparent:!0});h.position.z=.052;const f=bt(yt,Er,M_),p=un(2.5,3.5,f,{rough:.35,transparent:!0});p.position.z=-.052,p.rotation.y=Math.PI,l.add(h,p);const g=bt(420,140,y_),v=un(1.26,.42,g,{rough:.6,transparent:!0});v.position.set(.39,.18,.058),v.rotation.z=.24,v.visible=!1,l.add(v);const m=new lt(1,{k:300,c:19});let d=!1,S=!1;const M=new Ot(a,{hop:0,tilt:.4,squash:.7,grow:1.05}),_=new lt(0,{k:34,c:1.5}),N=new lt(0,{k:70,c:4}),R=new lt(0,{k:46,c:2.6}),L=new lt(0,{k:60,c:6.5}),A=new lt(0,{k:120,c:22});_.kick(2.2);const y={root:r,jelly:M,nudge:G=>_.kick(G),onSwap:null,onStamp:null},x=Bs();let w="old",E="old",C=!1;const D=()=>{const G=w!==E;w=E,h.material.map=w==="new"?u:c,v.visible=w==="new"&&d,s.color.setHex(w==="new"?Ne.green:Ne.blue),Math.round(L.target/Math.PI)%2&&(L.target+=Math.PI),G&&y.onSwap&&y.onSwap(w)},H=G=>{if(E=G,!(E===w&&!C)){if(x)return D();C||(C=!0,Yt("whoosh",{vol:.7}),A.x=Math.abs(A.x),A.k=120,A.c=22,A.target=pc)}};xe.on("chapter",G=>H(G===v_?"new":"old")),xe.on("lang",()=>[c,u,f,g].forEach(G=>G.redraw()));let F=!1,Y=0,B=0;return Rt(o,{jelly:M,click:()=>{if(w==="new"&&!d&&!C){d=!0,S=!0,v.visible=!0,m.x=x?1:2.8,m.v=0;return}L.target+=Math.PI,R.kick(2.6),_.kick((Math.random()>.5?1:-1)*1.6),M.poke(.6)},move:(G,re)=>_.kick(At(re*.035,-1.2,1.2)),grab:()=>{F=!0,Y=0,B=0},drag:G=>{const re=G*.0035;_.x=At(_.x+re,-1,1),Y+=re},drop:()=>{F=!1,_.v=At(B,-9,9)},tip:()=>Z(w==="new"?d?"tipBadgeFlip":"tipBadgeStamp":"tipBadgeSwing"),sound:()=>w==="new"&&!d&&!C?"":"flip"}),y.update=(G,re)=>{let de;if(F?(B+=(Y/Math.max(G,.001)-B)*.35,Y=0,_.v=0,de=_.x):(_.target=Math.sin(re*.8)*.025,de=At(_.step(G),-.9,.9)),r.rotation.z=de,N.target=F?-B*.04:-_.v*.07,o.rotation.z=N.step(G),v.visible){const q=m.step(G);v.scale.setScalar(Math.max(.9,q)),v.material.opacity=At(1.25-(q-1)*.5),S&&q<=1.06&&(S=!1,Yt("stamp"),Yt("sparkle",{delay:.12}),M.sq.kick(-2.2),R.kick(3),_.kick((Math.random()>.5?1:-1)*.9),y.onStamp&&y.onStamp(),xe.emit("stamped"))}o.rotation.x=-Math.abs(R.step(G))*.16;const be=L.step(G);l.rotation.y=be,l.position.z=Math.abs(Math.sin(be))*1.35;let ze=A.step(G);C&&ze>pc-.5&&(C=!1,D(),A.k=70,A.c=10,A.target=0,_.kick((Math.random()>.5?1:-1)*2.2),R.kick(2.2)),C||(ze=Math.abs(ze)),r.position.y=ci.y+ze},y}function b_(n,e){const t=[Ne.noteY,Ne.noteP,Ne.noteB,Ne.noteG,Ne.blue,Ne.red],i=new Qn(.2,.12),r=Array.from({length:56},(c,u)=>{const h=new rt(i,new Mi({color:t[u%t.length],side:qt,transparent:!0}));return h.visible=!1,n.add(h),{m:h,v:new U,w:new U,life:0,g:9}}),s=Bs(),o=Math.random;return{burst:({origin:c=e,wall:u=!0,scale:h=1}={})=>{if(!s)for(const f of r)u?(f.m.position.set(c.x+(o()-.5)*2.6,c.y-.4+o()*1.2,c.z+.5+o()*.6),f.v.set((o()-.5)*5,2.5+o()*4.5,.4+o()*2.2)):(f.m.position.set(c.x+(o()-.5)*.5*h,c.y+(o()-.5)*.4*h,c.z+(o()-.5)*.5*h),f.v.set((o()-.5)*9,2+o()*6.5,(o()-.5)*5).multiplyScalar(h)),f.w.set(o()*10-5,o()*10-5,o()*10-5),f.g=9*h,f.life=1.9+o()*1.1,f.m.scale.setScalar(h),f.m.material.opacity=1,f.m.visible=!0},update:c=>{for(const u of r)u.life<=0||(u.life-=c,u.v.y-=u.g*c,u.v.multiplyScalar(Math.max(0,1-1.5*c)),u.m.position.addScaledVector(u.v,c),u.m.rotation.x+=u.w.x*c,u.m.rotation.y+=u.w.y*c,u.m.rotation.z+=u.w.z*c,u.m.material.opacity=At(u.life/.5),u.life<=0&&(u.m.visible=!1))}}}const Dn={x:0,y:0,active:!1},Gu=new Set,E_=n=>Gu.add(n);window.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&(Dn.x=n.clientX/window.innerWidth*2-1,Dn.y=n.clientY/window.innerHeight*2-1,Dn.active=!0)},{passive:!0});window.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&Gu.forEach(e=>e())},{passive:!0});const w_={c:"#6b7689",k:"#c792ea",v:"#82aaff",p:"#d6deeb",s:"#c3e88d",n:"#f78c6c"},Eo=()=>ue.about.code.reduce((n,e)=>n+e.reduce((t,i,r)=>t+(r%2?i.length:0),0),0);function T_(n,e,t,i,r){const s=e/1640;n.fillStyle="#1b1f27",n.fillRect(0,0,e,t),n.fillStyle="#272c38",n.fillRect(0,0,e,84*s),["#ff5f57","#febc2e","#28c840"].forEach((c,u)=>{n.fillStyle=c,n.beginPath(),n.arc((46+u*42)*s,42*s,13*s,0,Math.PI*2),n.fill()}),n.fillStyle="#1b1f27",Nt(n,196*s,18*s,310*s,80*s,16*s),n.fill(),Be(n,"about.me.js",226*s,64*s,{size:31*s,weight:600,color:"#d6deeb",font:on});const o=74*s;let a=i,l=null;if(ue.about.code.forEach((c,u)=>{const h=180*s+u*o;Be(n,String(u+1),100*s,h,{size:34*s,weight:500,color:"#4a5263",align:"right",font:on});let f=150*s;n.textAlign="left",n.font=`600 ${44*s}px ${on}`;for(let p=0;p<c.length&&a>0;p+=2){const g=c[p+1].slice(0,a);a-=g.length,n.fillStyle=w_[c[p]],n.fillText(g,f,h),f+=n.measureText(g).width,l={x:f,y:h}}}),r){n.fillStyle="#d6deeb";const c=l||{x:150*s,y:180*s};n.fillRect(c.x+5*s,c.y-40*s,20*s,50*s)}n.fillStyle="#2e6be6",n.fillRect(0,t-64*s,e,64*s),Be(n,`● ${ue.status}`,36*s,t-21*s,{size:30*s,weight:800,color:"#fff"}),Be(n,`UTF-8  ·  ${ue.title}`,e-36*s,t-21*s,{size:28*s,weight:700,color:"#dbe6ff",align:"right",max:e*.5})}function A_(n,{small:e}){const t=Qe(n,-1,0,-2.2),i=ct(Ne.alu,{rough:.3,metal:.6});t.add(Ze(3.4,.18,2.1,i,{r:.09})),t.add(Ze(.8,2.6,.3,i,{y:.1,z:-.35,r:.1})),t.add(Ze(8.6,5.1,.4,Ne.bezel,{y:1.5,r:.18,rough:.4}));const r=e?820:1640,s=e?470:940;let o=Eo(),a=!0;const l=bt(r,s,(E,C,D)=>T_(E,C,D,o,a)),c=un(8.2,4.7,l,{rough:.3,emissive:!0});c.position.set(0,4.05,.206),t.add(c);const u=bt(64,64,E=>{E.beginPath(),[[8,4],[8,50],[20,39],[29,58],[37,54],[28,36],[44,36]].forEach(([C,D],H)=>H?E.lineTo(C,D):E.moveTo(C,D)),E.closePath(),E.lineJoin="round",E.lineWidth=5,E.strokeStyle="#111",E.stroke(),E.fillStyle="#fff",E.fill()}),h=new rt(new Qn(.44,.44),new Mi({map:u,transparent:!0,toneMapped:!1}));h.visible=!1,t.add(h);const f=new lt(0,{k:300,c:30}),p=new lt(0,{k:300,c:30}),g=gt(Fu(.15,.15,4.8,20),ct(Ne.bezel,{rough:.35}));g.rotation.z=Math.PI/2,g.position.set(0,6.82,.42),t.add(g),t.add(Ze(.9,.4,.8,Ne.bezel,{y:6.56,z:.05,r:.12,rough:.35}));const v=new hn({color:16773584,emissive:16765834,emissiveIntensity:1.6,roughness:.4}),m=gt(new Un(4.4,.05,.14),v,{cast:!1,receive:!1});m.position.set(0,6.68,.48),t.add(m);const d=new Nu(16768942,0,16,1.7);d.position.set(0,6.3,1.4),t.add(d);const S=new lt(1,{k:90,c:9});let M=!0;const _=new Ot(t,{squash:.5,hop:.5,tilt:.5,grow:1.03});let N=!1,R=0,L=0,A=!1,y=!1;const x=()=>{N=!0,R=0,o=0};return xe.on("lang",()=>{if(A)return x();N=!1,o=Eo(),l.redraw()}),xe.on("chapter",E=>{A=E===1,A&&!y&&(y=!0,x())}),Rt(c,{jelly:_,click:()=>{_.poke(.7),x()},tip:()=>Z("tipRetype"),sound:"tick"}),Rt(g,{click:()=>{M=!M,S.target=M?1:0,_.poke(.4)},tip:()=>Z(M?"tipLightOff":"tipLightOn"),sound:"switch"}),{root:t,jelly:_,update:E=>{const C=Math.max(0,S.step(E));if(d.intensity=22*C,v.emissiveIntensity=.05+1.6*C,Dn.active&&(h.visible=!0,f.target=Dn.x*3.85,p.target=-Dn.y*2.05,h.position.set(f.step(E)+.165,4.05+p.step(E)-.19,.216)),N){R+=E*85;const D=Eo(),H=Math.min(D,Math.floor(R));(H-o>=2||H===D)&&(o=H,a=!0,l.redraw(),Yt("type")),H===D&&(N=!1)}else A&&(L+=E,L>.55&&(L=0,a=!a,l.redraw()))}}}const gc={Escape:"Esc",Tab:"Tab",CapsLock:"Caps",ShiftLeft:"⇧",ShiftRight:"⇧",Backspace:"⌫",Enter:"↵",ArrowUp:"↑",ArrowLeft:"←",ArrowDown:"↓",ArrowRight:"→",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"⌘",MetaRight:"⌘"},ui=.7,wo=.3,C_=ue.skills.length,Wu=C_+2,vc=Wu*ui,_c={violet:9074912,blue:5211370,green:5812346,amber:15904846};function R_(n,e){return bt(128,128,(t,i,r)=>{Be(t,n,i/2,r/2+4,{size:46,weight:800,color:e,align:"center",base:"middle",max:i-26})})}function P_(n,e,t){const r=Math.round(320/t);return bt(320,r,s=>{const o=n(),a=o.length>8?o.indexOf(" "):-1,l=a>0?[o.slice(0,a),o.slice(a+1)]:[o],c=l.length>1?r*.36:Math.min(r*.46,64);l.forEach((u,h)=>{const f=l.length>1?r*(.31+h*.4):r/2+2;Be(s,u,320/2,f,{size:c,weight:800,color:e,align:"center",base:"middle",max:294})})})}function L_(n){const e=Qe(n,-1,0,1.5),t=Qe(e);t.rotation.x=.06,t.add(Ze(7.45,.34,vc+.4,Ne.kbBase,{r:.16,rough:.5}));const i=[],r={},s=(w,E,C,D,{legend:H,ink:F="#69717c",skill:Y=-1,tex:B,texSize:G}={})=>{const re=C*ui-.1,de=ui-.1,be=gt(Cs(re,wo,de,.1,3),ct(D,{rough:.42}));if(be.position.set(-3.5+(w+C/2)*ui,.34+wo/2-.05,-vc/2+(E+.5)*ui),be.userData.key=i.length,H){r[H]=i.length;const ze=C>1,[q,ne]=G||(ze?[re*.92,re*.92*.4]:[de*.9,de*.9]),fe=un(q,ne,B||R_(H,F),{transparent:!0,rough:.5});fe.rotation.x=-Math.PI/2,fe.position.y=wo/2+.004,be.add(fe)}t.add(be),i.push({mesh:be,y0:be.position.y,s:new lt(0,{k:420,c:15}),skill:Y,delay:w*.045+E*.03,fired:!0})};["Esc","F1","F2","F3","F4","F5","F6","F7","F8","F9"].forEach((w,E)=>s(E,0,1,E?Ne.key:Ne.red,{legend:w,ink:E?"#69717c":"#fff"}));const o=w=>ue.skills.flatMap(E=>E.items)[w],a=[],l=["Tab","⇧","Caps","Fn"],c=["⌫","↵","↑","⌥"],u=[];let h=0,f=0;ue.skills.forEach((w,E)=>{const C=w.items.length,D=C>4,H=D?10/C:2,F=w.tone==="amber"?"#4a3200":"#fff",Y=(H*ui-.1)*.92,B=Math.min((ui-.1)*.86,Y*.5);D||s(0,E+1,1,Ne.keyGrey,{legend:l[f],ink:"#fff"});for(let G=0;G<(D?C:4);G++){const re=w.items[G],de=(D?0:1)+G*H;if(re){u[h]=i.length;const be=P_(()=>(({key:ze,name:q})=>ze||q)(ue.skills[E].items[G]),F,Y/B);a.push(be),s(de,E+1,H,_c[w.tone]||_c.blue,{legend:re.key||re.name,ink:F,skill:h,tex:be,texSize:[Y,B]}),h++}else s(de,E+1,H,Ne.key)}D||s(9,E+1,1,Ne.keyGrey,{legend:c[f++],ink:"#fff"})});const p=Wu-1;s(0,p,1,Ne.keyGrey,{legend:"Ctrl",ink:"#fff"}),s(1,p,1,Ne.keyGrey,{legend:"⌘",ink:"#fff"});const g=i.length;s(2,p,5,Ne.key),["←","↓","→"].forEach((w,E)=>s(7+E,p,1,Ne.keyGrey,{legend:w,ink:"#fff"}));const v=new Ot(e,{squash:.35,hop:.4,tilt:.3,grow:1.02});let m=-1,d=-1,S=!1,M=!1,_=-1,N=0;const R=(w,E=1)=>i[w]&&i[w].s.kick(-3.4*E),L=w=>{let E=w.object;for(;E&&E.userData.key===void 0;)E=E.parent;return E?E.userData.key:-1},A=w=>{w!==m&&(m=w,xe.emit("key:hover",w>=0?i[w].skill:-1))};Rt(e,{hover:(w,E)=>A(w?L(E):-1),move:w=>A(L(w)),click:w=>{const E=L(w);if(E<0)return v.poke(.5);R(E,1.2),i[E].skill>=0&&xe.emit("key:poke",i[E].skill)},tip:w=>{const E=L(w),C=E>=0?o(i[E].skill):null;return C?C.name:""},sound:w=>L(w)>=0?"key":"pop"});const y=u.filter(w=>w!==void 0);return window.addEventListener("keydown",w=>{if(w.repeat||!w.code)return;let E=-1;if(w.code==="Space")E=g;else if(/^F[1-9]$/.test(w.code))E=r[w.code];else if(gc[w.code])E=r[gc[w.code]];else if(y.length){let C=0;for(let D=0;D<w.code.length;D++)C=C*31+w.code.charCodeAt(D)>>>0;E=y[C%y.length]}E>=0&&(R(E,1.1),M&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&!/^(Meta|Control|Alt|Shift)/.test(w.code)&&Yt("key"))}),xe.on("lang",()=>a.forEach(w=>w.redraw())),xe.on("skill:hover",w=>d=w>=0&&u[w]!==void 0?u[w]:-1),xe.on("skill:poke",w=>u[w]!==void 0&&R(u[w],1.4)),xe.on("chapter",w=>{const E=S;S=w===2,M=w===1||w===2,S&&!E&&(_=0,i.forEach(C=>C.fired=!1))}),{root:e,jelly:v,update:w=>{if(_>=0){_+=w;let E=0;for(const C of i)!C.fired&&_>=C.delay&&(C.fired=!0,C.s.kick(-2.6)),C.fired||E++;E||(_=-1)}else S&&(N+=w,N>.9&&(N=Math.random()*.5,R(Math.floor(Math.random()*i.length),.7)));for(let E=0;E<i.length;E++){const C=i[E];C.s.target=E===m?-.07:E===d?.16:0,C.mesh.position.y=C.y0+Math.max(-.15,C.s.step(w))}}}}function D_(n){n.add(Ze(2.9,.05,2.5,4015442,{x:4.35,z:1.75,r:.02,rough:.95}));const e=Qe(n,4.3,.05,1.8);e.rotation.y=-.18,e.add(Ze(.98,.44,1.55,Ne.key,{r:.22,seg:6,rough:.35})),e.add(Ze(.04,.03,.7,Ne.keyGrey,{y:.43,z:-.4,r:.01})),e.add(Ze(.14,.14,.3,Ne.rubber,{y:.37,z:-.42,r:.06}));const t=new Ot(e,{hop:.8});Rt(e,{jelly:t,sound:"tick"});const i=new lt(0,{k:120,c:16}),r=new lt(0,{k:120,c:16});return E_(()=>t.sq.kick(-.9)),{root:e,jelly:t,update:o=>{Dn.active&&(i.target=Dn.x*.72,r.target=Dn.y*.42,e.position.x=4.3+i.step(o),e.position.z=1.8+r.step(o))}}}const Bt=810,Ps=600;function xc(n,e){const t=ue.experience[e],i=ue.experience.length;n.save(),Nt(n,0,0,Bt,Ps,26),n.clip(),n.fillStyle="#fffdf8",n.fillRect(0,0,Bt,Ps),n.fillStyle="#d9534f",n.fillRect(0,0,Bt,150),Be(n,t.period,Bt/2,104,{size:62,color:"#fff",align:"center",max:Bt-80}),Be(n,t.short||t.company,Bt/2,290,{size:84,color:"#1e2227",align:"center",max:Bt-80}),Be(n,[t.role,t.place].filter(Boolean).join(" · "),Bt/2,372,{size:44,color:"#2e6be6",align:"center",max:Bt-100}),n.strokeStyle="rgba(30,34,39,0.14)",n.lineWidth=3,n.beginPath(),n.moveTo(60,446),n.lineTo(Bt-60,446),n.stroke(),Be(n,Z("roleOf",{i:e+1,n:i}),70,528,{size:40,weight:700,color:"#8b929c",max:Bt-140-i*44});for(let r=0;r<i;r++)n.fillStyle=r===e?"#d9534f":"rgba(30,34,39,0.16)",n.beginPath(),n.arc(Bt-80-(i-1-r)*44,514,r===e?15:11,0,Math.PI*2),n.fill();n.restore()}function I_(n){const e=Qe(n,-6.4,0,1.2);e.rotation.y=.16;const t=new Fa;t.moveTo(-.75,0),t.lineTo(.75,0),t.lineTo(0,2.3),t.closePath();const i=new ks(t,{depth:3,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});i.translate(0,0,-1.5),i.rotateY(-Math.PI/2),e.add(gt(i,ct(15196888,{rough:.85})));const r=new Fr(.12,.028,8,18),s=ct(Ne.rubber,{rough:.35,metal:.5});for(let S=0;S<7;S++){const M=gt(r,s);M.rotation.y=Math.PI/2,M.position.set(-1.2+S*.4,2.3,0),e.add(M)}let o=0;const a=bt(Bt,Ps,S=>xc(S,o)),l=un(2.7,2,a,{rough:.85,transparent:!0}),c=Qe(e,0,2.3,0);c.rotation.x=-.315,l.position.set(0,-1.2,.07),c.add(l);let u=0;const h=bt(Bt,Ps,S=>xc(S,u)),f=un(2.7,2,h,{rough:.85,transparent:!0});f.material.side=qt,f.position.set(0,-1.2,.1);const p=Qe(e,0,2.3,0);p.add(f),p.visible=!1;const g=new lt(0,{k:46,c:7.5}),v=new Ot(e,{hop:.9}),m=S=>{const M=ue.experience.length;S=(S%M+M)%M,S!==o&&(u=o,o=S,Yt("page",{vol:.7}),h.redraw(),a.redraw(),p.visible=!0,g.snap(0),g.target=2.6,g.kick(5),v.sq.kick(1.2))};return xe.on("job",m),xe.on("lang",()=>{a.redraw(),h.redraw()}),Rt(e,{jelly:v,click:()=>{m(o+1),v.poke(.7)},tip:()=>Z("tipNextRole"),sound:""}),{root:e,jelly:v,update:S=>{if(!p.visible)return;const M=g.step(S);p.rotation.x=-.315-Math.min(2.5,Math.max(0,M)),M>=2.5&&(p.visible=!1)}}}const fr=new U(5.4,5.55,-2.7),To=-.28,U_=3,yc=4.9,N_=2.76,Mc=4.66,_s=840,xa=1420,Sc=["#ffd866","#ff9eb5","#8fd0ff","#a5e3a0"],pn=3,xs=112,ys=1206,Xu=28,Hi=72,Ms=xa-52;function F_(n,e){const t=Xu*e,i=Math.max(1,Math.min(n,pn)),r=(ys*e-t*(i-1))/i;return Array.from({length:n},(s,o)=>({x:112*e,y:xs*e+o*(r+t),w:688*e,h:r}))}function z_(n,e,t,i=t){const r=lc(n,e,t,2);if(r.length<2)return r;if(i_(e)){const o=n.measureText(e).width;let a=null;for(const l of e.matchAll(/[，、；：]/g)){const c=e.slice(0,l.index+1),u=e.slice(l.index+1).trim(),h=n.measureText(c).width,f=n.measureText(u).width;!u||h>t||f>t||Math.min(h,f)<o*.25||(!a||Math.abs(h-f)<a.d)&&(a={d:Math.abs(h-f),lines:[c,u]})}if(a)return a.lines}const s=lc(n,e,Math.min(i,Math.max(t*.5,n.measureText(e).width*.56)));return s.length===2?s:r}const pr=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()};function O_(n,e,t,i,r,s){const o=e/_s,a=i.length,l=Math.max(1,Math.min(a,pn)),{active:c,prog:u,scroll:h,max:f,pitch:p}=s,g=f?Math.max(0,Math.min(a-pn,Math.round(h/p))):0;n.fillStyle="#141922",n.fillRect(0,0,e,t),n.fillStyle="#1c2330",n.fillRect(0,0,e,72*o),["#ff5f57","#febc2e","#28c840"].forEach((L,A)=>{n.fillStyle=L,pr(n,(38+A*36)*o,36*o,11*o)}),Be(n,"timeline",150*o,46*o,{size:27*o,weight:600,color:"#c5cfdd",font:on});const v=f?`${g+1}–${g+pn} / ${a}`:Z("projectCount",{n:a});Be(n,v,e-36*o,46*o,{size:23*o,weight:600,color:"#6f7c90",align:"right",font:on}),n.save(),n.beginPath(),n.rect(0,Hi*o,e,(Ms-Hi)*o),n.clip(),n.translate(0,-h);const m=r[a-1]||{y:xs*o,h:ys*o},d=64*o,S=96*o,M=m.y+m.h+10*o,_=Math.max(S,h+Hi*o),N=Math.min(M,h+(xs+ys)*o),R=u>=.999?M:_+(N-_)*u;n.lineCap="round",n.strokeStyle="#3a4658",n.lineWidth=6*o,n.beginPath(),n.moveTo(d,S),n.lineTo(d,R),n.stroke(),n.fillStyle="#2b3545";for(let L=S+48*o;L<R-10*o;L+=96*o)n.fillRect(d-9*o,L-1.5*o,18*o,3*o);if(n.fillStyle="#3a4658",pr(n,d,S,7*o),R>=M-1&&(n.beginPath(),n.moveTo(d,M+26*o),n.lineTo(d-14*o,M),n.lineTo(d+14*o,M),n.closePath(),n.fill(),Be(n,"now",d+24*o,M+22*o,{size:22*o,weight:600,color:"#6f7c90",font:on})),r.forEach((L,A)=>{if(L.y+L.h-h<Hi*o||L.y-h>Ms*o)return;const y=i[A],x=y.color||Sc[A%Sc.length],w=L.y+56*o,E=At((R-w)/(150*o));if(E<=0)return;const C=A===c,D=L.x+(1-E)*40*o;n.globalAlpha=E,n.strokeStyle=x,n.lineWidth=4*o,n.beginPath(),n.moveTo(d,w),n.lineTo(D+6*o,w),n.stroke(),n.fillStyle="#141922",pr(n,d,w,28*o),n.fillStyle=x,pr(n,d,w,(C?23:18)*o),n.save(),Nt(n,D,L.y,L.w,L.h,24*o),n.fillStyle=C?"#263142":"#1d2532",n.fill(),n.clip(),n.fillStyle=x,n.fillRect(D,L.y,12*o,L.h),n.restore(),C&&(Nt(n,D,L.y,L.w,L.h,24*o),n.strokeStyle=x,n.lineWidth=5*o,n.stroke());const H=l<=2?1:.8,F=oe=>oe*H*o,Y=D+40*o,B=L.w-74*o,G=L.y;y.period&&Be(n,y.period,Y,G+F(62),{size:F(34),weight:700,color:x,font:on,max:B-F(80)}),Be(n,String(A+1).padStart(2,"0"),D+L.w-30*o,G+F(64),{size:F(40),weight:700,color:"rgba(255,255,255,0.13)",align:"right",font:on}),Be(n,y.name,Y,G+F(158),{size:F(92),color:"#f2f5fa",max:B}),n.font=`700 ${F(32)}px ${vs}`;const re=Math.min(B-F(46),n.measureText(y.tag).width);n.fillStyle="rgba(255,255,255,0.09)",Nt(n,Y,G+F(184),re+F(46),F(56),F(28)),n.fill(),Be(n,y.tag,Y+F(23),G+F(222),{size:F(32),weight:700,color:x,max:re}),n.font=`800 ${F(34)}px ${vs}`,n.fillStyle=x,n.textAlign="left",n.textBaseline="alphabetic";const de=z_(n,y.what,B,L.w-46*o);de.forEach((oe,Ae)=>n.fillText(oe,Y,G+F(296)+Ae*F(44)));const be=G+F(296)+(de.length-1)*F(44)+F(22),ze=F(48),q=G+L.h-20*o-ze,ne=y.steps||[];if(ne.length&&l<=2){const oe=F(44),Ae=be+F(30),ee=Math.max(1,Math.floor((q-F(16)-Ae)/oe)+1),me=ne.length>ee?[...ne.slice(0,ee-1),`+${ne.length-ee+1} more`]:ne,He=Y+F(12);me.length>1&&(n.strokeStyle="#3a4658",n.lineWidth=F(4),n.beginPath(),n.moveTo(He,Ae),n.lineTo(He,Ae+(me.length-1)*oe),n.stroke()),me.forEach((K,se)=>{n.fillStyle=x,pr(n,He,Ae+se*oe,F(10)),Be(n,K,He+F(28),Ae+se*oe+F(11),{size:F(32),weight:600,color:"#c5cfdd",max:B-F(44)})})}else ne.length&&be+F(40)<q&&Be(n,ne.join(" → "),Y,be+F(30),{size:F(27),weight:600,color:"#9aa6b8",max:B});n.font=`700 ${F(28)}px ${vs}`,n.textAlign="left",n.textBaseline="alphabetic";let fe=Y;for(let oe=0;oe<y.keywords.length;oe++){const Ae=y.keywords[oe],ee=n.measureText(Ae).width+F(32),me=y.keywords.length-oe;if(fe+ee>Y+B-(me>1?F(60):0)){n.fillStyle="#9aa6b8",n.fillText(`+${me}`,fe+F(6),q+ze*.7);break}n.fillStyle="#2a3446",Nt(n,fe,q,ee,ze,ze/2),n.fill(),n.fillStyle="#c5cfdd",n.fillText(Ae,fe+F(16),q+ze*.7),fe+=ee+F(10)}n.globalAlpha=1}),n.restore(),f){const L=(C,D,H)=>{n.fillStyle="#141922",n.fillRect(0,C*o,e,(D-C)*o),Be(n,H,456*o,(D-9)*o,{size:22*o,weight:600,color:"#8fa0b8",align:"center",font:on})};h>1&&g>0&&L(Hi,104,Z("moreAbove",{n:g})),h<f-1&&a-pn-g>0&&L(1330,Ms,Z("moreBelow",{n:a-pn-g}));const A=816*o,y=8*o,x=xs*o,w=ys*o,E=w*pn/a;n.fillStyle="#232c3a",Nt(n,A,x,y,w,y/2),n.fill(),n.fillStyle="#6f7c90",Nt(n,A,x+(w-E)*At(h/f),y,E,y/2),n.fill()}n.fillStyle="#2e6be6",n.fillRect(0,t-52*o,e,52*o),Be(n,"● projects.timeline",30*o,t-17*o,{size:24*o,weight:800,color:"#fff",font:on}),Be(n,s.hint,e-30*o,t-17*o,{size:23*o,weight:700,color:"#dbe6ff",align:"right"})}function k_(n,{small:e},t){const i=ue.projects.length,r=e?_s/2:_s,s=e?xa/2:xa,o=r/_s,a=F_(i,o),l=a.length?a[0].h+Xu*o:0,c=Math.max(0,i-pn),u=c*l,h=ct(Ne.alu,{rough:.3,metal:.6}),f=ct(Ne.rubber,{rough:.45}),p=new U(8.75,fr.y,-4.05);n.add(Ze(.6,.95,.5,h,{x:p.x,y:-.7,z:-4.12,r:.08})),n.add(Mt(.11,.11,p.y+.2,h,{x:p.x,y:.2,z:p.z})),n.add(Mt(.19,.19,.44,f,{x:p.x,y:p.y-.22,z:p.z}));const g=new U(-Math.sin(To),0,Math.cos(To)),v=fr.clone().addScaledVector(g,-.34),m=v.clone().sub(p),d=gt(new Un(m.length(),.2,.22),h);d.position.copy(p).addScaledVector(m,.5),d.rotation.y=Math.atan2(-m.z,m.x),n.add(d);const S=gt(new Nn(.17,16,12),f);S.position.copy(v),n.add(S);const M=Qe(n,fr.x,fr.y,fr.z);M.rotation.y=To;const _=Ze(U_,yc,.3,Ne.bezel,{y:-yc/2,r:.14,rough:.4});M.add(_),M.add(Ze(.95,.95,.16,f,{y:-.475,z:-.21,r:.05}));let N=[];const R=u&&!e,L=()=>N.some(Boolean)?Z(R?"screenDragPlay":"screenPlay"):Z(R?"screenDragOpen":"screenOpen"),A={active:-1,prog:1,scroll:0,max:u,pitch:l,hint:L()},y=bt(r,s,ee=>O_(ee,r,s,ue.projects,a,A)),x=un(N_,Mc,y,{rough:.3,emissive:!0});x.position.z=.156,M.add(x);const w=new Ot(M,{squash:.4,hop:.3,tilt:.35,grow:1.02}),E=new lt(0,{k:150,c:17}),C=ee=>{if(!ee||!ee.uv||ee.object!==x)return-1;const me=ee.uv.x*r,He=(1-ee.uv.y)*s;if(He<Hi*o||He>Ms*o)return-1;const K=He+E.x;return a.findIndex(se=>me>=26*o&&me<=se.x+se.w&&K>=se.y&&K<=se.y+se.h)};let D=-1,H=-1,F=-1,Y=!1,B=-1,G=null;const re=()=>{const ee=D>=0?D:H>=0?H:F;ee!==A.active&&(A.active=ee,Y=!0)},de=ee=>{if(!u||G||ee<0||ee>=i)return;const me=Math.round(E.target/l);ee<me?E.target=ee*l:ee>me+pn-1&&(E.target=(ee-pn+1)*l)},be=new U,ze=new U,q=ee=>!t||!ee||!ee.point?2.5*o:(t.getWorldDirection(be),2*ze.copy(ee.point).sub(t.position).dot(be)*Math.tan(t.fov*Math.PI/360)/window.innerHeight*(s/Mc)),ne=ee=>{ee!==D&&(D=ee,re(),xe.emit("timeline:hover",ee))},fe={hover:(ee,me)=>ne(ee?C(me):-1),move:ee=>ne(C(ee)),click:ee=>{const me=C(ee);w.poke(.3),me>=0&&xe.emit("timeline:poke",me)},tip:ee=>{const me=C(ee);return me>=0?Z(N[me]?"tipPlayDemo":"tipOpen",{name:ue.projects[me].name}):R?Z("tipDragScroll"):""},sound:ee=>C(ee)>=0?"tick":"pop"};return u&&(fe.grab=ee=>{G={scale:q(ee),v:0,t:performance.now()},E.v=0,E.target=E.x},fe.drag=(ee,me)=>{if(!G)return;const He=performance.now();let K=-me*G.scale;const se=E.x<0&&K<0?-E.x:E.x>u&&K>0?E.x-u:-1;se>=0&&(K*=.35/(1+se/(45*o))),E.x+=K,E.target=E.x,G.v=G.v*.5+K/Math.max(He-G.t,4)*500,G.t=He},fe.drop=()=>{if(!G)return;const ee=performance.now()-G.t>140?0:Math.max(-3200*o,Math.min(3200*o,G.v));G=null,E.target=Math.max(0,Math.min(c,Math.round((E.x+ee*.2)/l)))*l,E.v=ee,ne(-1)}),Rt(x,fe),Rt(_,{jelly:w}),xe.on("project:hover",ee=>{H=ee,re(),de(ee)}),xe.on("project:poke",ee=>{H=ee,re(),de(ee),w.poke(.45)}),xe.on("project:read",ee=>{F=ee,re(),de(ee)}),xe.on("demos",ee=>{N=ee,A.hint=L(),Y=!0}),xe.on("lang",()=>{A.hint=L(),Y=!0}),{root:M,jelly:w,update:ee=>{if(u){G||(E.step(ee),Math.abs(E.v)<2*o&&Math.abs(E.x-E.target)<.3*o&&E.snap(E.target));const me=!G&&E.v===0&&E.x===E.target;Math.abs(E.x-A.scroll)>(me?0:.05)&&(A.scroll=E.x,Y=!0)}if(B>=0){B+=ee;const me=At(B/1.3);A.prog=1-Math.pow(1-me,3),Y=!1,y.redraw(),me>=1&&(B=-1,u&&!G&&E.target===0&&Math.abs(E.x)<1&&E.kick(1800*o))}else Y&&(Y=!1,y.redraw())},arrive:()=>{w.arrive(),B=0}}}const B_=[Ne.navy,11093055,4160858];function H_(n){return bt(840,132,(e,t,i)=>{const[r,s]=n();Be(e,r,30,i/2+2,{size:58,color:"#f6e7bd",base:"middle",max:500}),Be(e,s,t-30,i/2+2,{size:40,weight:700,color:"rgba(246,231,189,0.75)",align:"right",base:"middle",max:270})})}function V_(n,e,t,i,r,s){const o=Qe(n,r,e,0);o.rotation.y=i;const a=ct(t,{rough:.7});o.add(Ze(3,.07,2.1,a,{y:0,r:.03})),o.add(Ze(3,.07,2.1,a,{y:.48,r:.03})),o.add(Ze(3,.55,.1,a,{y:0,z:1,r:.04})),o.add(Ze(2.88,.42,1.96,16052194,{y:.065,z:-.04,r:.02,rough:.95}));const l=H_(s),c=un(2.8,.44,l,{rough:.7,transparent:!0});return c.position.set(0,.275,1.056),o.add(c),l}function G_(n,e){const t=Qe(n,.1,e,-.05);t.rotation.y=.5;const i=ct(2369583,{rough:.75});t.add(Mt(.66,.74,.44,i)),t.add(Ze(1.9,.09,1.9,i,{y:.42,r:.035}));const r=gt(new Nn(.1,14,10),i);r.position.y=.53,t.add(r);const s=ct(Ne.gold,{rough:.45,metal:.3});t.add(Ze(.05,.04,.95,s,{y:.515,z:.47,r:.015}));const o=Qe(t,0,.52,.95);return o.add(Mt(.03,.03,.3,s,{y:-.3})),o.add(Mt(.07,.11,.24,s,{y:-.5})),{cap:t,tassel:o}}function W_(n){const e=Qe(n,2.05,0,-.35),t=ct(Ne.gold,{rough:.22,metal:.9});e.add(Ze(1,.36,1,5979434,{r:.08,rough:.5})),e.add(Mt(.2,.34,.14,t,{y:.36})),e.add(Mt(.1,.14,.5,t,{y:.48}));const i=[[.1,0],[.3,.06],[.5,.3],[.6,.66],[.63,1],[.56,1],[.52,.66],[.42,.34],[.2,.14],[0,.12]].map(([a,l])=>new he(a,l)),r=gt(new Nr(i,40),ct(Ne.gold,{rough:.22,metal:.9,double:!0}));r.position.y=.95,e.add(r);for(const a of[-1,1]){const l=gt(new Fr(.25,.05,10,20,Math.PI),t);l.rotation.z=-a*Math.PI/2,l.position.set(a*.6,1.52,0),e.add(l)}const s=bt(430,120,(a,l,c)=>{a.fillStyle="#e9b949",a.fillRect(0,0,l,c),Be(a,ue.awards[0]?ue.awards[0].short||ue.awards[0].name:Z("award"),l/2,c/2+2,{size:44,color:"#4a3200",align:"center",base:"middle",max:l-30})}),o=un(.86,.24,s,{rough:.4});return o.position.set(0,.18,.505),e.add(o),{trophy:e,plateTex:s}}function X_(n){const e=Qe(n,6.3,0,-2.7),t=d=>d.replace(/\s*[（(].*[)）]\s*$/,""),i=[()=>{const d=ue.education;return[d[0]?d[0].school:"[University]",d[0]?t(d[0].period):""]},()=>{const d=ue.education;return[d[0]?t(d[0].degree):"[Degree]",d[1]?d[1].school:""]},()=>[Z("honorsBook"),Z("itemCount",{n:ue.awards.length})]],r=Qe(e),s=i.map((d,S)=>V_(r,S*.56,B_[S],[.06,-.09,.04][S],[0,.12,-.08][S],d)),{cap:o,tassel:a}=G_(e,3*.56+.01),{trophy:l,plateTex:c}=W_(e);xe.on("lang",()=>[...s,c].forEach(d=>d.redraw()));const u=new Ot(r,{hop:.5,tilt:.4,squash:.6,grow:1.03}),h=new Ot(o,{hop:1.6,tilt:1.4}),f=new Ot(l,{hop:1.1}),p=new lt(.5,{k:30,c:5}),g=new lt(0,{k:30,c:1.6});return Rt(r,{jelly:u,tip:()=>{const d=ue.education;return d[0]?`${d[0].school} · ${d[0].degree}`:""},sound:"thud"}),Rt(o,{jelly:h,click:()=>{h.poke(1.1),p.target+=Math.PI*2,g.kick(5)},tip:()=>Z("tipTossCap"),sound:"whoosh"}),Rt(l,{jelly:f,click:()=>{f.poke(1);const d=ue.awards[0];d&&d.photo&&setTimeout(()=>xe.emit("photo:open",0),220)},tip:()=>{const d=ue.awards[0];return d?d.photo?Z("tipSeeAward",{name:d.name}):d.name:""},sound:"ding"}),{root:e,update:d=>{o.rotation.y=p.step(d),a.rotation.x=g.step(d)*.25},arrive:()=>{u.arrive(),setTimeout(()=>(h.poke(.9),g.kick(4)),160),setTimeout(()=>f.poke(.8),300)}}}const Cn=new Image;function $_(){return bt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);i.addColorStop(0,"#6a4026"),i.addColorStop(.8,"#55301b"),i.addColorStop(1,"#c79a6a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ecd6b4",n.beginPath(),n.moveTo(128,196),n.bezierCurveTo(30,130,70,50,128,100),n.bezierCurveTo(186,50,226,130,128,196),n.fill()})}function q_(n){n.add(Mt(1,1,.07,Ne.cork,{x:6.8,z:2.3,rough:.9}));const e=Qe(n,6.8,.07,2.3);e.rotation.y=-.35;const t=Qe(e),i=[[0,0],[.58,0],[.68,.1],[.68,1.24],[.645,1.32],[.6,1.32],[.57,1.24],[.57,.18],[0,.18]].map(([v,m])=>new he(v,m));t.add(gt(new Nr(i,48),ct(Ne.ceramic,{rough:.2,clearcoat:.7,double:!0})));const r=gt(new Fr(.3,.085,12,24,Math.PI),ct(Ne.ceramic,{rough:.2,clearcoat:.7}));r.rotation.z=-Math.PI/2,r.position.set(.68,.68,0),t.add(r);const s=new rt(new Na(.572,40),new hn({map:$_(),roughness:.25}));s.rotation.x=-Math.PI/2,s.rotation.z=.35,s.position.y=1.12,t.add(s);const o=bt(512,288,(v,m,d)=>{Be(v,Z("mugCoffee"),m/2,150,{size:112,color:"#4e2d1a",align:"center",max:m-40}),Be(v,Z("mugChat"),m/2,214,{size:40,weight:700,color:"#b98a5e",align:"center",max:m-40})});xe.on("lang",()=>o.redraw());const a=new rt(new zs(.687,.687,.62,32,1,!0,.35-.8,1.6),new hn({map:o,transparent:!0,roughness:.3}));a.position.y=.68,t.add(a);const l=[];for(let v=0;v<5;v++){const m=new Mi({color:13485755,transparent:!0,opacity:0,depthWrite:!1}),d=new rt(new Nn(.15,12,10),m);d.raycast=()=>{},e.add(d),l.push(d)}const c=new Ot(e,{hop:1.1}),u=4;let h=0;const f=new lt(1,{k:70,c:9}),p=new lt(0,{k:80,c:9});return Rt(e,{jelly:c,click:()=>{h<u?(h++,c.poke(.7),p.kick(3.2)):(h=0,c.arrive()),f.target=1-h/u},tip:()=>Z(h<u?"tipSip":"tipRefill"),sound:()=>h<u?"sip":"pour"}),{root:e,jelly:c,update:(v,m)=>{const d=At(f.step(v),0,1.04);s.position.y=.2+d*.92,s.visible=d>.03,t.rotation.x=Math.max(0,p.step(v))*.9;const S=Math.min(1,d*1.3);l.forEach((M,_)=>{const N=(m*.32+_/l.length)%1;M.position.set(Math.sin(N*6+_*2)*.13*(.4+N),1.25+N*1.5,Math.cos(N*5+_)*.08),M.scale.setScalar(.5+N*1.2),M.material.opacity=Math.sin(Math.PI*N)*.5*S})}}}const Ao=()=>Math.floor(Date.now()/6e4);function Y_(){const n=new Date;return`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`}function j_(n,e,t){ue.contact,n.fillStyle="#f3f5f9",n.fillRect(0,0,e,t),Be(n,Y_(),34,52,{size:26,color:"#1e2227"}),n.fillStyle="#1e2227",Nt(n,e-82,30,48,24,7),n.fill();const i=e/2,r=176;if(Cn.complete&&Cn.naturalWidth){n.fillStyle="#fff",n.beginPath(),n.arc(i,r,74,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(i,r,66,0,Math.PI*2),n.clip();const s=Math.min(Cn.naturalWidth,Cn.naturalHeight);n.imageSmoothingQuality="high",n.drawImage(Cn,(Cn.naturalWidth-s)/2,(Cn.naturalHeight-s)/2,s,s,i-66,r-66,132,132),n.restore()}else n.fillStyle="#2e6be6",n.beginPath(),n.arc(i,r,74,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(i,158,26,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(i,226,46,30,0,Math.PI,0),n.fill();Be(n,ue.name,e/2,318,{size:46,color:"#1e2227",align:"center",max:e-50}),Be(n,ue.title,e/2,360,{size:26,color:"#2e6be6",align:"center",max:e-60}),Ds().slice(0,3).forEach((s,o)=>{const a=404+o*110;n.fillStyle="#fff",Nt(n,26,a,e-52,94,24),n.fill(),Be(n,s.label,50,a+36,{size:21,weight:700,color:"#8b929c"}),Be(n,s.value,50,a+74,{size:29,color:"#1e2227",max:e-100})}),n.fillStyle="#3f9b62",Nt(n,26,742,e-52,56,28),n.fill(),Be(n,Z("getInTouch"),e/2,780,{size:27,color:"#fff",align:"center",max:e-90})}function Z_(n){const e=Qe(n,8.15,0,1);e.rotation.y=-.3;const t=ct(Ne.alu,{rough:.3,metal:.6});e.add(Ze(1.3,.12,1.8,t,{z:-.3,r:.05})),e.add(Ze(1.3,.24,.16,t,{y:.1,z:.5,r:.07}));const i=Qe(e,0,.14,.36);i.rotation.x=-.7;const r=Ze(.9,1.5,.1,t,{y:.05,z:-.13,r:.04});i.add(r);const s=gt(zu(1.08,2.15,.13,.17),ct(2303790,{rough:.3}));s.position.y=1.075,i.add(s);const o=bt(392,820,j_);Cn.onload=()=>o.redraw(),xe.on("lang",()=>o.redraw()),Cn.src=Hu;const a=un(.98,2.05,o,{rough:.25,emissive:!0});a.position.set(0,1.075,.068),i.add(a);const l=new Ot(e,{hop:.9,tilt:.6}),c=new lt(0,{k:1400,c:9});Rt(e,{jelly:l,click:()=>{l.poke(.7),c.kick(9)},tip:()=>Z("tipBuzz"),sound:"buzz"});let u=Ao();return{root:e,jelly:l,update:p=>{i.rotation.z=c.step(p)*.12,Ao()!==u&&(u=Ao(),o.redraw())},ring:()=>{c.kick(11),Yt("buzz",{vol:.55})}}}function J_(n){const e=q_(n),t=Z_(n);return{update:(i,r)=>{e.update(i,r),t.update(i)},arrive:()=>{e.jelly.arrive(),setTimeout(()=>(t.jelly.poke(.6),t.ring()),220)}}}function K_(n){const e=Qe(n,-8.05,0,2.9),t=ct(Ne.pot,{rough:.8});e.add(Mt(.6,.56,.07,t)),e.add(Mt(.66,.48,.86,t,{y:.07})),e.add(Mt(.73,.73,.18,t,{y:.84})),e.add(Mt(.64,.64,.04,4863528,{y:1,rough:1}));const i=new Nn(1,18,12),r=[],s=(c,u,h,f)=>{for(let p=0;p<c;p++){const g=Qe(e,0,1,0);g.rotation.y=f+p/c*Math.PI*2;const v=u+p%2*.12;g.rotation.z=v;const m=gt(i,ct(p%2?Ne.leaf:Ne.leafDark,{rough:.55}));m.scale.set(.075,h,.3),m.position.y=h*.92,g.add(m),r.push({pivot:g,t:v,s:new lt(0,{k:42,c:2.4}),ph:Math.random()*6})}};s(4,.2,.86,.4),s(5,.62,.74,0);const o=new Ot(e,{hop:.7,tilt:.5,grow:1.04}),a=c=>r.forEach(u=>u.s.kick((Math.random()-.5)*c));return Rt(e,{jelly:o,sound:"rustle",hover:c=>c&&a(2.2),click:()=>{o.poke(.8),a(6)}}),{root:e,jelly:o,update:(c,u)=>{for(const h of r)h.s.target=Math.sin(u*1.1+h.ph)*.12,h.pivot.rotation.z=h.t+h.s.step(c)*.2}}}function Q_(n){const e=Qe(n,4,0,-3);e.add(Mt(.44,.38,1.05,7438479,{rough:.5})),[[Ne.noteY,-.14,.1,.16],[Ne.blue,.12,-.08,-.2],[Ne.red,.02,.16,.06]].forEach(([r,s,o,a])=>{const l=Qe(e,s,.3,o);l.rotation.z=a,l.rotation.x=a*.6,l.add(Mt(.055,.055,1.25,r,{rough:.45})),l.add(Mt(.012,.055,.16,15323046,{y:1.25,rough:.7}))});const i=new Ot(e,{hop:1});return Rt(e,{jelly:i}),{root:e,jelly:i}}function ex(n){const e=K_(n);return Q_(n),{plant:e,update:e.update}}const Co=new U(5,0,-.55),mr=new U(0,.05,0),tx=4;function nx(){const r=[0,.24,.5,.74,1.001],s=r.length-2,o=.022,a=.028,l=.04,c=M=>.15*(1-.66*Math.pow(M,1.3)),u=M=>M>.9?Math.sqrt(Math.max(0,1-((M-.9)/.1)**2)):1,h=new qe(16112032),f=new qe(14918985),p=new qe(11034398),g=new qe,v=[],m=[],d=[];for(let M=0;M<=150;M++){const _=M/150*2-1,N=Math.abs(_),R=_<0?-1:1,L=_*1.38,A=.6*Math.sin(L),y=.6*(1-Math.cos(L)),x=Math.sin(L),w=-Math.cos(L),E=.5*(c(N)+o*s*(1-N))*u(N);for(let C=0;C<=32;C++){const D=-Math.PI/2+C/32*Math.PI*2,H=D-Math.PI/2,F=Math.min(1,Math.abs(N+l*H*R));let Y=0;for(;Y<s&&F>=r[Y+1];)Y++;const B=At((F-r[Y])/(r[Y+1]-r[Y])),G=Math.pow(Math.sin(Math.PI*B),.7),re=(c(N)+o*(s-Y)+a*G)*u(N),de=Math.cos(D),be=Math.sin(D),ze=re*1.12*de,q=re*(be>0?.95:.5)*be;v.push(A+x*ze,E+q,y+w*ze);const ne=Y>0?Math.exp(-B/.14):0,fe=At(.3+.38*Math.max(0,be)+.22*G+.3*N*N-.6*ne-(be<0?.25:0)+.05*Math.sin(F*110));fe<.5?g.copy(h).lerp(f,fe/.5):g.copy(f).lerp(p,(fe-.5)/.5),m.push(g.r,g.g,g.b)}}for(let M=0;M<150;M++)for(let _=0;_<32;_++){const N=M*33+_,R=N+32+1;d.push(N,N+1,R,N+1,R+1,R)}const S=new Vt;return S.setAttribute("position",new dt(v,3)),S.setAttribute("color",new dt(m,3)),S.setIndex(d),S.computeVertexNormals(),S.translate(0,0,-.108),S}function ix(n,e){const t=Qe(n,Co.x,Co.y,Co.z),i=[[0,0],[.58,0],[.74,.02],[.97,.1],[1,.105],[.98,.125],[.72,.05],[0,.035]].map(([A,y])=>new he(A,y));t.add(gt(new Nr(i,56),ct(Ne.ceramic,{rough:.2,clearcoat:.7,double:!0})));const r=new Nn(1,8,6);[[.1,.62],[-.62,.34],[.5,.52],[-.2,-.6],[.66,-.18],[-.44,.58]].forEach(([A,y],x)=>{const w=gt(r,ct(x%2?15318122:14129733,{rough:.7}));w.scale.set(.045,.012,.03),w.rotation.y=x*1.3,w.position.set(A,.056,y),t.add(w)});const s=Qe(t,mr.x,mr.y,mr.z),o=Qe(s);o.rotation.y=.35,o.scale.setScalar(1.08);const a=new Iu({vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,side:qt});o.add(gt(nx(),a));const l=new Ot(o,{hop:1.3,tilt:1.1,grow:1.1}),c={root:t,jelly:l,onReveal:null},u=Bs(),h=new lt(0,{k:60,c:9.5}),f={x:0,y:.08};xe.on("egg:target",A=>Object.assign(f,A));let p=!1,g=!1,v=0,m=.5;Rt(t,{jelly:l,click:()=>{g=!0,l.poke(.9),xe.emit("egg:open"),!u&&(p=!0,h.target=1,m=window.matchMedia("(max-width: 860px)").matches?.4:.5,setTimeout(()=>p&&c.onReveal&&c.onReveal(s.getWorldPosition(new U)),430))},tip:()=>Z(g?"tipCroissant":"tipCroissantHmm"),sound:"whoosh"}),xe.on("egg:close",()=>{p&&(p=!1,h.target=0,setTimeout(()=>l.poke(1.1),360))});const d=new U,S=new U,M=new U,_=new jn,N=new jn,R=new jn,L=new U(0,1,0);return c.update=A=>{const y=h.step(A);if(!p&&Math.abs(y)<.002&&h.resting){s.position.copy(mr),s.quaternion.identity(),s.scale.setScalar(1);return}const x=At(y);d.set(f.x,f.y,.5).unproject(e),S.copy(d).sub(e.position).normalize(),M.copy(e.position).addScaledVector(S,tx).sub(t.position),s.position.lerpVectors(mr,M,y),s.position.y+=Math.sin(Math.PI*x)*.6,v+=A*1.2*x,d.copy(L).lerp(S.negate(),.62).normalize(),_.setFromUnitVectors(L,d).multiply(N.setFromAxisAngle(L,v)),s.quaternion.copy(R).slerp(_,x),s.scale.setScalar(sn(1,m,x))},c}Wc();Bh();xe.on("lang",()=>{Wc(),kh()});function rx(){const n=Qv(document.getElementById("stage")),{scene:e}=n,t=g_(e),i=S_(e),r=A_(e,n.size),s=L_(e),o=D_(e),a=I_(e),l=k_(e,n.size,n.camera),c=X_(e),u=J_(e),h=ex(e),f=ix(e,n.camera),p=b_(e,ci);i.onStamp=()=>p.burst(),f.onReveal=S=>p.burst({origin:S,wall:!1,scale:.32});const g=a_(n);if(c_(n),g.intro){e.updateMatrixWorld(!0);const S=new U;h_(M=>.3+Qd.clamp((M.getWorldPosition(S).x+9)/18,0,1)*.95),xe.on("intro:push",()=>i.nudge(1.8))}const v=[()=>(i.jelly.arrive(),i.nudge(1.3)),()=>r.jelly.arrive(),()=>s.jelly.arrive(),l.arrive,()=>a.jelly.arrive(),c.arrive,u.arrive];let m=!1;xe.on("chapter",S=>{m&&Yt("whoosh",{vol:.45}),m=!0,v[S]&&v[S]()});const d=[t,i,r,s,o,a,l,c,u,h,f,p].map(S=>S.update).filter(Boolean);n.onFrame((S,M)=>{g.update(S),g.t<.8&&g.velocity&&i.nudge(At(g.velocity*S*.004,-.2,.2));for(let _=0;_<d.length;_++)d[_](S,M);u_(S)}),n.start()}try{rx()}catch(n){console.error("[3D] init failed — falling back to the text-only résumé:",n),document.documentElement.classList.add("no-webgl")}Xh();Yh();Zh();lh();
