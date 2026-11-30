/* ScamIntel Global — content pack (1–2 min case reads) */
window.SI_ALERTS = [
  { tag: "CRITICAL", text: { "zh-CN": "香港 Arup 式 AI 换脸会议骗局仍在亚太复制：伪造 CFO 指令跨境转账", "en": "Arup-style deepfake CFO meetings still spreading across APAC" } },
  { tag: "FTC", text: { "zh-CN": "美国 FTC：2025 年消费者举报诈骗损失约 $13.8B，投资与冒充类仍居高位", "en": "FTC: ~$13.8B U.S. reported fraud losses in 2025; investment & imposters still lead" } },
  { tag: "NASC", text: { "zh-CN": "澳洲 NASC：2025 年合计举报损失约 A$2.1B 量级，投资与远程协助仍高发", "en": "Australia NASC: ~A$2.1B-scale combined scam losses in 2025; investment & remote-access stay high" } },
  { tag: "UK", text: { "zh-CN": "英国 UK Finance：2025 年支付欺诈约 £1.2B+；APP / 安全账户冒充仍是重点", "en": "UK Finance: ~£1.2B+ payment fraud in 2025; APP / safe-account spoofs remain key" } },
  { tag: "SEA", text: { "zh-CN": "新加坡 SPF 2025 诈骗损失约 S$0.9B 量级；马来西亚 PDRM 网骗损失仍处高位", "en": "Singapore SPF 2025 scam losses ~S$0.9B-scale; Malaysia PDRM online scams stay elevated" } }
];

window.SI_REGIONS = [
  { id: "na", flag: "🌎", name: { "zh-CN": "北美", "en": "North America" }, focus: { "zh-CN": "快递/高速欠费短信、政府冒充、投资骗局", "en": "Smishing, gov imposters, investment fraud" }, tip: { "zh-CN": "FTC 报告损失 $12.5B", "en": "FTC reported $12.5B losses" } },
  { id: "eu", flag: "🌍", name: { "zh-CN": "欧洲", "en": "Europe" }, focus: { "zh-CN": "“安全账户”银行冒充、APP 授权推送欺诈", "en": "Safe-account bank spoofs & APP fraud" }, tip: { "zh-CN": "UK Finance £1.17B", "en": "UK Finance £1.17B" } },
  { id: "sea", flag: "🌏", name: { "zh-CN": "东南亚", "en": "Southeast Asia" }, focus: { "zh-CN": "恶意 APK、杀猪盘、假投资 App", "en": "Malware APKs, pig-butchering, fake apps" }, tip: { "zh-CN": "新马泰印高发", "en": "SG / MY / TH / ID hotspots" } },
  { id: "ea", flag: "🏯", name: { "zh-CN": "东亚", "en": "East Asia" }, focus: { "zh-CN": "AI 换脸转账、兼职垫资、语音克隆", "en": "Deepfake wires, job-deposit, voice clone" }, tip: { "zh-CN": "含港日韩与跨境华侨", "en": "HK / JP / KR + diaspora" } },
  { id: "oc", flag: "🦘", name: { "zh-CN": "大洋洲", "en": "Oceania" }, focus: { "zh-CN": "投资与远程协助、身份盗用", "en": "Investment & remote-access scams" }, tip: { "zh-CN": "NASC A$2.03B", "en": "NASC A$2.03B" } },
  { id: "me", flag: "🕌", name: { "zh-CN": "中东·非洲·拉美", "en": "MENA · Africa · LatAm" }, focus: { "zh-CN": "加密空投、跨境汇款、假客服", "en": "Crypto airdrops, remittance, fake support" }, tip: { "zh-CN": "跨境团伙协同作案", "en": "Cross-border syndicate ops" } }
];

window.SI_RANKING = [
  { rank: "#1", flag: "🇺🇸", country: "USA", amount: "$13.8B", meta: "FTC Consumer Sentinel 2025" },
  { rank: "#2", flag: "🇦🇺", country: "Australia", amount: "A$2.1B", meta: "NASC Targeting Scams 2025" },
  { rank: "#3", flag: "🇬🇧", country: "United Kingdom", amount: "£1.22B", meta: "UK Finance Fraud Report 2025" },
  { rank: "#4", flag: "🇲🇾", country: "Malaysia", amount: "RM1.65B", meta: "PDRM CCID online scams 2025" },
  { rank: "#5", flag: "🇸🇬", country: "Singapore", amount: "S$0.91B", meta: "SPF scam losses 2025" },
  { rank: "#6", flag: "🇭🇰", country: "Hong Kong", amount: "HK$200M+", meta: "Arup deepfake case (single incident)" },
  { rank: "#7", flag: "🇯🇵", country: "Japan", amount: "¥72.1B", meta: "NPA special fraud reference" },
  { rank: "#8", flag: "🇰🇷", country: "South Korea", amount: "₩854B", meta: "KNPA voice-phishing reference" },
  { rank: "#9", flag: "🇨🇦", country: "Canada", amount: "C$638M", meta: "CAFC reported losses ref." },
  { rank: "#10", flag: "🇮🇳", country: "India", amount: "₹10,000Cr+", meta: "Cybercrime / I4C trend ref." },
  { rank: "#11", flag: "🇧🇷", country: "Brazil", amount: "R$ billions", meta: "PIX / banking fraud surge" },
  { rank: "#12", flag: "🇳🇬", country: "Nigeria / W.Africa", amount: "Cross-border", meta: "BEC & romance hub reports" }
];

window.SI_CASES = [
  {
    id: 1, continent: "Asia-Pacific", category: "AI Deepfake", region: "Hong Kong / Global", risk: "CRITICAL", date: "2024-01",
    readMin: 2, source: "HK Police / FT / Arup confirmation 2024",
    title: {
      "zh-CN": "香港 Arup 案：多人 AI 换脸视频会议骗走约 HK$2 亿",
      "en": "Hong Kong Arup Case: Multi-Person Deepfake Meeting Steals ~HK$200M"
    },
    summary: {
      "zh-CN": "2024 年 1 月，英国工程咨询巨头 Arup 香港办公室财务人员被骗，在“多人视频会议”中按伪造 CFO 指示完成约 15 笔转账，损失约 HK$2 亿（约 US$25.6M）。这是全球最广为人知的企业 Deepfake 转账案例之一。",
      "en": "In Jan 2024, an Arup Hong Kong finance staffer authorized ~15 transfers after a multi-person deepfake meeting impersonating the UK CFO—losing about HK$200M (~US$25.6M)."
    },
    script: {
      "zh-CN": "典型话术：“这是总部机密跨境交易，董事会成员都在线上，请按邮件指示立刻划款到托管账户，不要向其他部门透露。”",
      "en": "Script: 'Confidential HQ transaction—board members are on this call. Wire to the escrow accounts now and do not tell other departments.'"
    },
    detail: {
      "zh-CN": "【背景】香港警方通报：职员先收到看似英国总部 CFO 的钓鱼信息，谈到“保密交易”；随后加入视频会议，画面中多名“同事/高管”均由公开影像素材深度伪造。职员按指示向 5 个本地账户完成约 15 笔转账后，向总部核实才发现全是假人。Arup 其后向媒体确认遭遇欺诈，并称内部系统未被入侵。\n\n【手法要点】1）先用邮件/即时通讯建立“机密项目”框架；2）用多人 Deepfake 会议制造从众压力；3）要求绕过常规审批、分批快速出款。\n\n【防范】大额转账必须用通讯录原号码带外回拨；双人会签；任何“保密所以不能告诉别人”的资金指令一律高危。视频会议可要求对方做侧脸遮挡等即时动作测试。",
      "en": "【Background】HK Police: a staffer got a spoofed UK CFO message about a secret deal, joined a multi-person video call where every other participant was deepfaked from public footage, then made ~15 transfers to five local accounts before verifying with HQ. Arup later confirmed the fraud; systems were not compromised.\n\n【Playbook】Confidential framing → multi-person deepfake social proof → rush wires outside normal controls.\n\n【Defense】Out-of-band callbacks from saved numbers; dual approval; treat secrecy-to-bypass-controls as critical risk. Ask for live gesture challenges on video."
    }
  },
  {
    id: 2, continent: "North America", category: "Investment", region: "USA", risk: "CRITICAL", date: "2024",
    readMin: 2, source: "FTC Consumer Sentinel Data Book 2024",
    title: {
      "zh-CN": "美国 FTC：$12.5B 诈骗损失背后的投资与冒充骗局",
      "en": "FTC $12.5B: Investment & Imposter Scams Driving U.S. Losses"
    },
    summary: {
      "zh-CN": "美国联邦贸易委员会（FTC）Consumer Sentinel 显示：2024 年消费者举报诈骗损失达创纪录 $12.5B（同比约 +25%）。其中投资类损失约 $5.7B 最高，冒充类约 $2.95B 次之。支付路径上银行转账与加密货币占比突出。",
      "en": "FTC Sentinel: record $12.5B reported U.S. fraud losses in 2024 (~+25% YoY). Investment ~$5.7B tops categories; imposters ~$2.95B. Bank transfers and crypto dominate payment methods."
    },
    script: {
      "zh-CN": "典型话术：“官方合作量化盘，保底月收益 15%，现在入金还能锁定创世额度——错过这波就是错过财富自由。”",
      "en": "Script: 'Official quant desk, 15% monthly guaranteed—genesis allocation closing now or miss generational wealth.'"
    },
    detail: {
      "zh-CN": "【背景】FTC 2024 Data Book：全年逾 650 万条消费者报告；欺诈报告约 260 万。投资骗局人均损失高，常结合社交媒体广告、假券商 App、杀猪盘式培养信任。冒充骗局含政府、企业高管、亲属与技术支持等多形态。\n\n【手法】高收益承诺 + 紧迫倒计时 + 要求加密货币/电汇等难追回渠道；成功后再以“税/解冻费”二次收割。\n\n【防范】核实牌照与独立监管查询；拒绝“保本高息”；不通过社交私信入金。已转账立即联系银行/交易所冻结并在 ReportFraud.ftc.gov 举报。",
      "en": "【Background】FTC 2024: 6.5M+ reports; ~2.6M fraud. Investment scams hit high median losses via ads, clone broker apps, and long-game trust building. Imposters span government, execs, family, and tech support.\n\n【Playbook】Guaranteed yield + urgency + irreversible rails, then fake tax/unfreeze fees.\n\n【Defense】Check licenses independently; reject guaranteed high returns; never fund via DMs. Freeze with bank/exchange and file at ReportFraud.ftc.gov."
    }
  },
  {
    id: 3, continent: "Oceania", category: "Investment", region: "Australia", risk: "HIGH", date: "2024",
    readMin: 1, source: "NASC Targeting Scams Report 2024",
    title: {
      "zh-CN": "澳洲 NASC：合计举报损失 A$2.03B，投资骗局仍是重灾区",
      "en": "Australia NASC: A$2.03B Combined Losses — Investment Still Dominant"
    },
    summary: {
      "zh-CN": "澳大利亚国家反诈中心（NASC）整合 Scamwatch、ReportCyber、AFCX、IDCARE、ASIC 数据：2024 年合计举报约 49.5 万次，损失约 A$2.03B，较 2023 的 A$2.7B 下降约 25.9%，但绝对金额仍极高。",
      "en": "NASC combined data (Scamwatch/ReportCyber/AFCX/IDCARE/ASIC): ~494k reports and A$2.03B losses in 2024 (−25.9% from A$2.7B), still severe."
    },
    script: {
      "zh-CN": "典型话术：“ASIC 监管海外量化账户，先小额盈利给你看提现，再加仓就能翻倍。”",
      "en": "Script: 'ASIC-regulated offshore quant—small profit then withdraw proof, scale up to double.'"
    },
    detail: {
      "zh-CN": "【背景】NASC Targeting Scams 报告强调多源数据合并后更接近真实规模；Scamwatch 单独损失只是其中一部分。投资、身份盗用与远程协助类仍常见。\n\n【手法】假投资平台先放小额出金建立信任，随后以“升级账户/缴税”锁死资金。\n\n【防范】只通过银行/持牌渠道投资；在 scamwatch.gov.au 核查与举报；启用银行 App 安全提醒，怀疑即停转。",
      "en": "【Background】NASC stresses multi-source totals; Scamwatch alone understates national harm. Investment, ID theft, and remote-access remain common.\n\n【Playbook】Tiny successful withdrawals, then lock funds with upgrade/tax fees.\n\n【Defense】Licensed channels only; check/report on scamwatch.gov.au; pause transfers at first doubt."
    }
  },
  {
    id: 4, continent: "Europe", category: "Impersonation", region: "UK / EU", risk: "HIGH", date: "2024",
    readMin: 2, source: "UK Finance Fraud Report 2025 (2024 data)",
    title: {
      "zh-CN": "英国支付欺诈 £1.17B：银行“安全账户”仍是经典杀招",
      "en": "UK £1.17B Payment Fraud: The Persistent 'Safe Account' Bank Spoof"
    },
    summary: {
      "zh-CN": "UK Finance 统计：2024 年未授权与授权类支付欺诈合计超 £1.17B。其中授权推送支付（APP）欺诈约 £450.7M；约 70% APP 案件始于线上平台。冒充银行/警方要求转入“安全账户”仍是高危剧本。",
      "en": "UK Finance: >£1.17B payment fraud in 2024. APP fraud ~£450.7M; ~70% of APP cases start online. Spoofed bank/police 'safe account' scripts remain high risk."
    },
    script: {
      "zh-CN": "典型话术：“我是银行反诈部门，账户正被盗刷。请立刻把钱转到我们为你开设的临时安全账户，并勿告知柜员真实原因。”",
      "en": "Script: 'Bank fraud team—your account is being drained. Move funds to our temporary safe account and do not tell the teller why.'"
    },
    detail: {
      "zh-CN": "【背景】英国 APP 欺诈中投资型损失上升明显；国际汇出占比也在提高。骗子用改号显示银行来电，并结合泄露个人信息增强可信度。\n\n【手法】制造紧迫感 → 隔离受害者（禁止告诉家人/柜员）→ 引导向骗子控制账户转账。\n\n【防范】银行永远不会让你转到所谓安全账户。挂断后用卡背面官方电话回拨；可向 Action Fraud（0300 123 2040）报案。",
      "en": "【Background】UK APP investment losses rose; international payouts increased. Caller-ID spoofing plus leaked personal data builds credibility.\n\n【Playbook】Urgency → isolate victim → push transfer to mule account.\n\n【Defense】Banks never use 'safe accounts'. Hang up; call the number on your card; report to Action Fraud 0300 123 2040."
    }
  },
  {
    id: 5, continent: "Southeast Asia", category: "Malware APK", region: "Malaysia / Indonesia / Thailand", risk: "CRITICAL", date: "2024",
    readMin: 2, source: "PDRM CCID 2024 online scam stats",
    title: {
      "zh-CN": "马来西亚网骗损失约 RM1.57B：恶意 APK 凌晨掏空网银",
      "en": "Malaysia ~RM1.57B Online Scams: Overnight APK Banking Takeovers"
    },
    summary: {
      "zh-CN": "马来西亚皇家警察商业犯罪调查部（CCID）披露：2024 年网骗案件约 3.5 万宗，损失约 RM1.57B（较 2023 显著上升）。东南亚常见路径是诱骗安装第三方 APK，授予无障碍/读短信权限后远程转账。",
      "en": "PDRM CCID: ~35k online scam cases and ~RM1.57B losses in 2024. A common SEA path: sideloaded APKs with Accessibility/SMS rights enabling remote bank drains."
    },
    script: {
      "zh-CN": "典型话术：“家政/请柬/补贴 App 苹果商店在维护，点这个安装包就能看价目表，一定要开无障碍才能正常显示。”",
      "en": "Script: 'App Store is down—install this APK catalog and enable Accessibility so prices display correctly.'"
    },
    detail: {
      "zh-CN": "【背景】骗子经 WhatsApp/Telegram 发送 APK，伪装成服务、招聘或政府补助。木马读取短信 OTP，可在受害者睡觉时自动操作银行 App。\n\n【手法】未知来源安装 → 无障碍权限 → 拦截验证码 → 凌晨转账。\n\n【防范】绝不安装聊天传来的 APK；仅用官方商店；定期检查无障碍与短信权限；异常立刻联系银行冻结。报警可打 999 或咨询 CCID 渠道。",
      "en": "【Background】APKs arrive via messaging apps as services, jobs, or aid. Trojans harvest OTPs and automate banking while victims sleep.\n\n【Playbook】Sideload → Accessibility → OTP intercept → overnight transfer.\n\n【Defense】No chat APKs; official stores only; audit Accessibility/SMS; freeze with bank immediately. Call 999 / CCID channels."
    }
  },
  {
    id: 6, continent: "Southeast Asia", category: "Job / Investment", region: "Singapore / SEA", risk: "HIGH", date: "2024-2025",
    readMin: 1, source: "Singapore Police Force Annual Scam Brief",
    title: {
      "zh-CN": "新加坡年损失约十亿新元级：假投资与假兼职持续冲击",
      "en": "Singapore ~S$1B-class Annual Losses: Fake Investing & Job Tasks"
    },
    summary: {
      "zh-CN": "新加坡警方数据显示 2024 年诈骗损失约 S$1.11B；2025 年案件与损失有所回落（约 S$913M），但加密货币损失占比仍高。假投资平台与“点赞/刷单兼职”仍是常见入口。",
      "en": "SPF: ~S$1.11B scam losses in 2024; 2025 fell to ~S$913M, yet crypto share stays high. Fake investment platforms and task/job scams remain top funnels."
    },
    script: {
      "zh-CN": "典型话术：“先做两单点赞任务领佣金，进 VIP 群可接商家垫付单，本金加佣金 10 分钟到账。”",
      "en": "Script: 'Two like-tasks for commission—VIP prepaid merchant jobs return principal + fee in 10 minutes.'"
    },
    detail: {
      "zh-CN": "【背景】新加坡 Anti-Scam Command 强调拦截与劝阻可显著减少损失，但受害者仍常因“先小后大”加码。\n\n【手法】小额打款建立信任 → 要求垫资做连单 → 以违规/冻结为由继续收钱。\n\n【防范】正规工作不会让你先垫资。安装 ScamShield；向警方或银行求助；保留聊天与转账记录。",
      "en": "【Background】ASCom interventions cut losses, but escalation after small wins remains common.\n\n【Playbook】Micro-payout trust → prepaid combo tasks → freeze fees.\n\n【Defense】Real jobs never require deposits. Use ScamShield; contact police/bank; keep evidence."
    }
  },
  {
    id: 7, continent: "Global", category: "Crypto / Romance", region: "Global Social Apps", risk: "CRITICAL", date: "2024-2026",
    readMin: 2, source: "FTC / global pig-butchering advisories",
    title: {
      "zh-CN": "杀猪盘 2.0：情感培养 + 假 DeFi 无限授权盗币",
      "en": "Pig Butchering 2.0: Romance Trust + Unlimited Token Approvals"
    },
    summary: {
      "zh-CN": "传统杀猪盘要求把币转入假交易所；升级版强调“币在你自己钱包更安全”，诱骗连接钓鱼 DApp 并签署 USDT 等无限授权，数秒内被转空。",
      "en": "Classic pig-butchering moves coins to fake exchanges; 2.0 keeps funds 'in your wallet' then drains via unlimited token approvals on phishing DApps."
    },
    script: {
      "zh-CN": "典型话术：“不用转给我，钱放你 MetaMask 里！打开这个官方节点质押，日收益 1.8%，随时可撤。”",
      "en": "Script: 'Don't send me coins—keep USDT in your wallet! Stake on this official pool for 1.8% daily, withdraw anytime.'"
    },
    detail: {
      "zh-CN": "【背景】骗子在交友/商务社交长期培养信任，再引入“稳赚”链上理财。受害者误以为未转出资产即安全。\n\n【手法】假官网/假挖矿页 → Approve / Increase Allowance → 一键清空。\n\n【防范】拒绝陌生授权；定期用 Revoke.cash 等工具撤销；任何固定日息承诺视为庞氏/盗币信号。主钱包不参与陌生空投。",
      "en": "【Background】Long social grooming precedes 'safe self-custody yield'. Victims think unsent funds are safe.\n\n【Playbook】Fake mining UI → unlimited Approve → instant drain.\n\n【Defense】Never approve unknown contracts; revoke regularly; treat fixed daily yield as a trap; keep cold storage offline from airdrops."
    }
  },
  {
    id: 8, continent: "North America", category: "Phishing SMS", region: "USA / Canada", risk: "HIGH", date: "2024-2026",
    readMin: 1, source: "FTC / carrier smishing advisories",
    title: {
      "zh-CN": "北美快递与 E-ZPass 伪短信：小额钓鱼换走 Apple Pay",
      "en": "U.S./Canada Smishing: Tiny USPS/E-ZPass Fees Feeding Apple Pay Theft"
    },
    summary: {
      "zh-CN": "骗子发送“包裹改址费 $0.35 / 高速欠费”短信，诱导在仿冒站输入卡号与 OTP。后台可同步把卡绑定到骗子手机钱包并立刻盗刷。",
      "en": "Fake delivery/toll texts ask for tiny fees, harvest card data + OTPs, then provision wallets for instant tap-to-pay fraud."
    },
    script: {
      "zh-CN": "典型话术：“【USPS】地址不详无法派送，12 小时内点链接支付 $0.35，否则退回。”",
      "en": "Script: '[USPS] Incomplete address—pay $0.35 within 12h or parcel returned.'"
    },
    detail: {
      "zh-CN": "【背景】极小金额降低警惕；域名常仿冒官方但细看有拼写差异。\n\n【手法】短链钓鱼页 → 盗卡 + 截获“添加钱包”类验证码 → 海外消费。\n\n【防范】不点陌生快递/欠费链接；只在官网或官方 App 查件；若短信验证码提及 Apple Pay/Google Pay 绑定，立即拒绝并联系发卡行。",
      "en": "【Background】Tiny fees lower suspicion; lookalike domains differ by a character.\n\n【Playbook】Phish page → card + wallet-provision OTP → overseas spend.\n\n【Defense】No unexpected fee links; track on official sites/apps; refuse wallet-binding OTPs and call your issuer."
    }
  },
  {
    id: 9, continent: "Europe", category: "Tech Support", region: "UK / USA / AU", risk: "MEDIUM", date: "2024-2026",
    readMin: 1, source: "Microsoft / consumer protection advisories",
    title: {
      "zh-CN": "全屏“系统中毒”弹窗：诱骗远程控制与礼品卡",
      "en": "Fullscreen 'Virus' Lock Screens Pushing Remote Access & Gift Cards"
    },
    summary: {
      "zh-CN": "恶意网页滥用浏览器全屏 API 伪装系统警报，播放警笛声并显示假客服电话，诱导安装 AnyDesk/TeamViewer 或购买礼品卡。",
      "en": "Malicious pages abuse fullscreen APIs to mimic OS alerts, push fake support numbers, remote tools, or gift-card payments."
    },
    script: {
      "zh-CN": "典型话术：“警告：电脑已中木马，银行密码外泄。勿关机，立即拨打屏幕上的微软/苹果支持热线。”",
      "en": "Script: 'CRITICAL: PC infected, bank logins leaking. Do not shut down—call the Microsoft/Apple number on screen.'"
    },
    detail: {
      "zh-CN": "【背景】这不是真正的蓝屏，只是网页。远程接入后骗子可改页面制造“多退款”假象再索要礼品卡。\n\n【防范】按 Esc 退出全屏，或强制结束浏览器；微软/苹果不会在弹窗留电话。不要安装陌生人发来的远程软件。",
      "en": "【Background】Not a real OS lock—just a webpage. After remote access, scammers fake over-refunds to demand gift cards.\n\n【Defense】Esc or force-quit browser; vendors never put support numbers in popups; refuse unexpected remote-tool installs."
    }
  },
  {
    id: 10, continent: "Asia-Pacific", category: "AI Voice", region: "Global Family Calls", risk: "HIGH", date: "2024-2026",
    readMin: 2, source: "Law-enforcement voice-clone warnings",
    title: {
      "zh-CN": "3–5 秒语音克隆：突发车祸/手术费打击家中长辈",
      "en": "3–5s Voice Clones: Fake Accident Calls Targeting Parents"
    },
    summary: {
      "zh-CN": "骗子从短视频提取亲友原声，合成哭泣求救音频，用陌生号码联系父母，要求紧急转手术押金或保释金。",
      "en": "Scammers clone a relative’s voice from short clips, then call parents from unknown numbers demanding urgent hospital or bail money."
    },
    script: {
      "zh-CN": "典型话术：“爸/妈，我出事了，手机坏了借朋友号，医院要押金，快转到这个账户！”",
      "en": "Script: 'Mom/Dad—accident, phone broke, using a friend’s number. Wire the hospital deposit now!'"
    },
    detail: {
      "zh-CN": "【背景】现代语音合成只需数秒样本即可逼真复刻音色，并常加背景噪音掩盖瑕疵。作案时段多选子女上课、开会或夜间。\n\n【防范】家庭约定安全暗号；接到陌生号码“亲人求救”先打回原号码视频确认；紧急转账至少冷静并告知另一位家人。",
      "en": "【Background】Modern TTS clones timbre from seconds of audio, often with noise to hide artifacts. Calls hit when kids are in class/asleep.\n\n【Defense】Family safe word; call the original number back on video; delay wires and tell another relative."
    }
  },
  {
    id: 11, continent: "Asia-Pacific", category: "Impersonation", region: "Overseas Students", risk: "CRITICAL", date: "2024-2026",
    readMin: 2, source: "Embassy / police public warnings",
    title: {
      "zh-CN": "冒充使领馆与“国际刑警”：留学生洗钱恐吓骗局",
      "en": "Fake Embassy & Interpol: Money-Laundering Threats to Students"
    },
    summary: {
      "zh-CN": "骗子谎称护照/电话卡涉跨境洗钱，要求 24 小时视频监控并缴纳“保证金证明清白”，甚至诱导拍摄假绑架视频向国内家人勒索。",
      "en": "Scammers claim a passport/SIM is tied to laundering, demand 24/7 video monitoring and 'bail' deposits—sometimes staging fake kidnap clips to extort families."
    },
    script: {
      "zh-CN": "典型话术：“这里是驻外使领馆，国内协查你的护照涉案，立刻保持通话转接专案组，不得挂断。”",
      "en": "Script: 'This is the consulate—your passport is under investigation. Stay on the line for the task force; do not hang up.'"
    },
    detail: {
      "zh-CN": "【背景】利用留学生担心签证/学业的心理，伪造通缉令网页与公检法口吻。\n\n【关键事实】真正的使领馆与警方不会通过社交软件办案，更不会要求转账自证清白。\n\n【防范】直接挂断；通过官方网站公布的电话回拨使馆；告知同学/家人；向当地警察报警。",
      "en": "【Background】Exploits visa/academic fear with fake warrant pages and official-sounding scripts.\n\n【Fact】Real embassies/police do not investigate via chat apps or demand transfers to prove innocence.\n\n【Defense】Hang up; call embassy numbers from official sites; tell friends/family; contact local police."
    }
  },
  {
    id: 12, continent: "Asia-Pacific", category: "Job Scam", region: "East Asia Online", risk: "HIGH", date: "2024-2026",
    readMin: 1, source: "Regional cybercrime notices",
    title: {
      "zh-CN": "短视频点赞与酒店刷单：复合连单垫资兼职骗局",
      "en": "Like-for-Pay & Hotel Review Scams: Prepaid Combo-Task Traps"
    },
    summary: {
      "zh-CN": "先发小额红包建立信任，再拉群诱导垫付“商家冲量任务”，以超时/操作失误冻结提现并要求加钱解冻。",
      "en": "Tiny payouts build trust, then group chats push prepaid merchant tasks that freeze withdrawals until victims pay more."
    },
    script: {
      "zh-CN": "典型话术：“截图点赞一单 15 元日结；进 VIP 做垫资单，本金加 25% 十分钟返还。”",
      "en": "Script: '$2 per like screenshot daily; VIP prepaid tasks return principal + 25% in ten minutes.'"
    },
    detail: {
      "zh-CN": "【手法】群内托儿晒假收益；受害者加码后平台改数据，称联单失败需再补资金。\n\n【铁律】要你先掏钱才能拿工资的兼职 = 诈骗。立即停转、留证、向平台与警方举报。",
      "en": "【Playbook】Shills post fake earnings; after big deposits, data flips and more 'unlock' fees are demanded.\n\n【Rule】Any job requiring upfront payment is a scam. Stop, keep evidence, report."
    }
  },
  {
    id: 13, continent: "Global", category: "Crypto", region: "X / Telegram", risk: "HIGH", date: "2024-2026",
    readMin: 1, source: "Exchange & chain-security advisories",
    title: {
      "zh-CN": "盗号蓝标空投：2 小时限时连接钱包被掏空",
      "en": "Hijacked Verified Airdrops: Two-Hour Wallet-Drain Links"
    },
    summary: {
      "zh-CN": "黑客盗取认证账号发假空投，关闭评论区，诱导签署 Permit 等离线签名，无需高 Gas 即可转走资产。",
      "en": "Compromised verified accounts post fake airdrops, disable replies, and push gasless Permit signatures that drain wallets."
    },
    script: {
      "zh-CN": "典型话术：“主网上线限时 2 小时创世空投，前 5000 名连接钱包领 $3000 代币。”",
      "en": "Script: 'Genesis airdrop live 2 hours—first 5000 wallet connects claim $3000.'"
    },
    detail: {
      "zh-CN": "【识别】突然改名改头像、关评论、只有短链、催你立刻签名。\n\n【防范】空投用隔离小号钱包；跨官方 Discord/网站交叉验证；主资金永不连陌生站。",
      "en": "【Tells】Renamed handle, closed comments, only a short link, urgent signatures.\n\n【Defense】Burner wallets for claims; cross-check official channels; never connect cold storage."
    }
  },
  {
    id: 14, continent: "Europe", category: "Phishing", region: "EU / Global", risk: "MEDIUM", date: "2024-2026",
    readMin: 1, source: "Brand phishing reports",
    title: {
      "zh-CN": "Netflix / Spotify / iCloud 假账单：更新付款钓鱼",
      "en": "Fake Netflix/Spotify/iCloud Bills Harvesting Cards & Passwords"
    },
    summary: {
      "zh-CN": "高仿邮件称续费失败，24 小时内暂停服务，诱导到仿冒域名更新卡号与密码，并用于撞库。",
      "en": "Lookalike billing emails claim payment failed within 24h, harvest credentials/cards on spoofed domains, then credential-stuff elsewhere."
    },
    script: {
      "zh-CN": "典型话术：“自动续费失败，点击更新付款信息以免失去观看记录。”",
      "en": "Script: 'Auto-renew failed—update billing to keep your watch history.'"
    },
    detail: {
      "zh-CN": "【识别】发件域有字母替换；紧迫倒计时；索要完整卡信息。\n\n【防范】打开手机官方 App 查订阅，不点邮件按钮；开启密码管理器与二次验证。",
      "en": "【Tells】Lookalike domains, countdown urgency, full card asks.\n\n【Defense】Check status in the official app; use a password manager + 2FA."
    }
  },
  {
    id: 15, continent: "Global", category: "Romance", region: "Cross-Border Dating", risk: "HIGH", date: "2024-2026",
    readMin: 2, source: "FTC romance scam guidance",
    title: {
      "zh-CN": "军官/海员/工程师人设：海关清关连环情感诈骗",
      "en": "Soldier/Engineer Personas: Customs Clearance Romance Scams"
    },
    summary: {
      "zh-CN": "在交友软件长期示爱后，声称贵重包裹被海关扣留，反复索要清关费、保险费与律师费。",
      "en": "After weeks of online romance, scammers claim a valuable parcel is stuck in customs and repeatedly demand clearance, insurance, and legal fees."
    },
    script: {
      "zh-CN": "典型话术：“亲爱的，我把积蓄寄给你保管，转运港扣件了，先帮我垫付清关费。”",
      "en": "Script: 'My love, I shipped my savings to you—customs held it; please advance the clearance fee.'"
    },
    detail: {
      "zh-CN": "【背景】常拒绝对时视频，照片来自盗图；清关网站为假。\n\n【防范】未见过面不转账；涉及金钱/代收包裹立即止损拉黑；向平台与警方举报。",
      "en": "【Background】Avoids live video; stolen photos; fake courier sites.\n\n【Defense】No money before meeting IRL; cut contact on money/parcel asks; report."
    }
  },
  {
    id: 16, continent: "Global", category: "Broker App", region: "Global Ads", risk: "CRITICAL", date: "2024-2026",
    readMin: 2, source: "Regulator clone-app warnings",
    title: {
      "zh-CN": "山寨券商 App：虚增盈利后收取“解冻税”",
      "en": "Clone Broker Apps: Fake Profits Then 'Unfreeze Tax' Demands"
    },
    summary: {
      "zh-CN": "钓鱼广告引导下载非官方商店 App，账面快速盈利诱使加仓；提现时称风控冻结，要先交资本利得税/保证金。",
      "en": "Ad-driven sideloaded clone apps show rapid fake profits, then block withdrawals until victims pay fabricated tax or margin fees."
    },
    script: {
      "zh-CN": "典型话术：“账户已盈利 326%，缴 18% 税即可立即提现到银行卡。”",
      "en": "Script: 'Up 326%—pay 18% capital gains tax to unlock bank withdrawal.'"
    },
    detail: {
      "zh-CN": "【识别】非官方商店下载；客服只在 App 内；盈利曲线异常完美。\n\n【防范】只从官方商店与牌照名单下载；“先交税才能出金”=骗局；立刻停充并报警。",
      "en": "【Tells】Sideload only, in-app support, perfect equity curve.\n\n【Defense】Official stores + license checks; pay-tax-to-withdraw is always a scam; stop funding and report."
    }
  },
  {
    id: 17, continent: "Africa", category: "BEC", region: "Global Business Email", risk: "HIGH", date: "2024-2026",
    readMin: 1, source: "FBI IC3 / BEC advisories",
    title: {
      "zh-CN": "商务邮件入侵（BEC）：改一个字母骗走货款",
      "en": "BEC: One Altered Character Redirects Supplier Payments"
    },
    summary: {
      "zh-CN": "黑客入侵或仿冒供应商邮箱，在对账单中替换收款账户；财务按“更新后的账户”付款即被骗。",
      "en": "Attackers compromise or spoof supplier email and swap payment details on invoices—finance pays the mule account."
    },
    script: {
      "zh-CN": "典型话术：“我们财务系统升级，请把之后货款打到新账户，附件是盖章通知。”",
      "en": "Script: 'Banking upgrade—send all future payments to the new account; stamped notice attached.'"
    },
    detail: {
      "zh-CN": "【防范】任何改账户必须用已知电话带外确认；启用 DMARC；大额支付双人复核。",
      "en": "【Defense】Out-of-band confirm every account change; enable DMARC; dual-control large payments."
    }
  },
  {
    id: 18, continent: "Latin America", category: "PIX / Banking", region: "Brazil / LatAm", risk: "HIGH", date: "2024-2026",
    readMin: 1, source: "Regional bank fraud reports",
    title: {
      "zh-CN": "拉美即时支付骗局：假客服诱导 PIX/即时转账",
      "en": "LatAm Instant-Pay Scams: Fake Support Pushing PIX Transfers"
    },
    summary: {
      "zh-CN": "骗子冒充银行或电商客服，称订单异常/退款需要“验证转账”，利用即时支付不可逆特点迅速转移资金。",
      "en": "Fake bank/e-commerce support claims refund verification via instant payments—irreversible rails move money in seconds."
    },
    script: {
      "zh-CN": "典型话术：“系统要验证账户，请先转一笔到安全码账户，验证完立刻退回。”",
      "en": "Script: 'System verification—transfer once to the secure code account; it reverses automatically.'"
    },
    detail: {
      "zh-CN": "【防范】银行不会让你先转一笔来“验证”。挂断后打官方客服；开启转账限额与延时。",
      "en": "【Defense】Banks never ask for verification outbound transfers. Call official support; enable limits/delays."
    }
  }
];

window.SI_MEDIA = [
  { id: 1, cat: "AI Deepfake", title: { "zh-CN": "警惕 AI 换脸视频会议转账", "en": "Beware Deepfake Wire Meetings" }, tip: { "zh-CN": "大额必须带外确认", "en": "Out-of-band for large wires" } },
  { id: 2, cat: "Crypto", title: { "zh-CN": "不要签署陌生钱包授权", "en": "Never Sign Unknown Approvals" }, tip: { "zh-CN": "日息承诺=陷阱", "en": "Fixed daily yield = trap" } },
  { id: 3, cat: "SMS", title: { "zh-CN": "快递欠费短信别点链接", "en": "Ignore Delivery Fee Texts" }, tip: { "zh-CN": "官网查询包裹", "en": "Official tracking only" } },
  { id: 4, cat: "APK", title: { "zh-CN": "勿安装聊天传来的 APK", "en": "No APKs from Chat Apps" }, tip: { "zh-CN": "只用官方商店", "en": "Official stores only" } },
  { id: 5, cat: "Bank", title: { "zh-CN": "银行不会要你转安全账户", "en": "No Bank Safe Account" }, tip: { "zh-CN": "挂断后回拨官号", "en": "Call number on card" } },
  { id: 6, cat: "Job", title: { "zh-CN": "兼职垫资 100% 是诈骗", "en": "Prepaid Jobs = Scam" }, tip: { "zh-CN": "正规工作先发工资", "en": "Jobs pay you first" } },
  { id: 7, cat: "Romance", title: { "zh-CN": "网恋涉及金钱立即止损", "en": "Stop Romance Money Asks" }, tip: { "zh-CN": "未见过面不转账", "en": "No meet = no money" } },
  { id: 8, cat: "Tech", title: { "zh-CN": "弹窗报警是假的按 Esc", "en": "Popup Alarms Are Fake" }, tip: { "zh-CN": "强制退出浏览器", "en": "Force-quit browser" } },
  { id: 9, cat: "Airdrop", title: { "zh-CN": "蓝标空投也可能盗号", "en": "Verified ≠ Safe Airdrop" }, tip: { "zh-CN": "用小号钱包交互", "en": "Use burner wallet" } },
  { id: 10, cat: "Family", title: { "zh-CN": "亲人求救先打原号核实", "en": "Call Family Back First" }, tip: { "zh-CN": "约定家庭安全暗号", "en": "Set a safe word" } },
  { id: 11, cat: "Embassy", title: { "zh-CN": "使领馆不会电话办案", "en": "Embassies Don't Call Cases" }, tip: { "zh-CN": "拒绝保证金转账", "en": "Refuse bail transfers" } },
  { id: 12, cat: "Tax", title: { "zh-CN": "退税短信链接不要点", "en": "Ignore Tax Refund SMS" }, tip: { "zh-CN": "走官方渠道查询", "en": "Use official portals" } },
  { id: 13, cat: "FTC", title: { "zh-CN": "美国投资骗局损失最高", "en": "U.S. Investment Scams Top Losses" }, tip: { "zh-CN": "FTC $12.5B / 2024", "en": "FTC $12.5B / 2024" } },
  { id: 14, cat: "UK", title: { "zh-CN": "英国 APP 欺诈超四亿镑", "en": "UK APP Fraud Hundreds of Millions" }, tip: { "zh-CN": "UK Finance 数据", "en": "UK Finance data" } },
  { id: 15, cat: "QR", title: { "zh-CN": "陌生收款码别扫", "en": "Don't Scan Strange QR Codes" }, tip: { "zh-CN": "贴纸覆盖真实码很常见", "en": "Sticker overlays are common" } },
  { id: 16, cat: "SIM", title: { "zh-CN": "手机突然没信号先查换卡", "en": "No Signal? Check for SIM Swap" }, tip: { "zh-CN": "OTP 被截获会盗空账户", "en": "Stolen OTP can empty accounts" } },
  { id: 17, cat: "Recovery", title: { "zh-CN": "付费追回赃款全是二次骗", "en": "Paid Recovery = Second Scam" }, tip: { "zh-CN": "警方不会先收费追赃", "en": "Police never charge to recover" } },
  { id: 18, cat: "WhatsApp", title: { "zh-CN": "验证码绝不发给任何人", "en": "Never Share Your Chat OTP" }, tip: { "zh-CN": "盗号后向通讯录借钱", "en": "Hijack then borrow from contacts" } },
  { id: 19, cat: "BEC", title: { "zh-CN": "供应商改账户必须回拨", "en": "Callback Any Supplier Bank Change" }, tip: { "zh-CN": "发票欺诈专打财务习惯", "en": "Invoice fraud targets habits" } },
  { id: 20, cat: "Pig", title: { "zh-CN": "杀猪盘：先恋爱再带盘", "en": "Pig-Butchering: Romance then Trade" }, tip: { "zh-CN": "小盈后大额无法出金", "en": "Small wins then locked withdrawals" } }
];

window.SI_GUIDES = [
  {
    id: 1, icon: "🔐", color: "linear-gradient(135deg,#0E7490,#67E8F9)",
    badge: { "zh-CN": "资金安全", "en": "Money Safety" },
    title: { "zh-CN": "大额转账带外验证手册（防 Deepfake）", "en": "Out-of-Band Verification vs Deepfakes" },
    summary: { "zh-CN": "用通讯录回拨、双人审批与延迟窗口挡住换脸会议与伪邮件。", "en": "Callbacks, dual approval, and delay windows against deepfake meetings." },
    body: {
      "zh-CN": "参考香港 Arup 案教训：多人视频看起来再真，也不能替代独立验证。\n1. 财务通讯录只存官方号码，不用邮件签名新号。\n2. 超阈值转账必须第二人确认。\n3. “保密并购/别告诉别人”默认高危。\n4. 可要求视频对象做随机动作测试。",
      "en": "Lesson from Arup HK: realistic multi-person video is not verification.\n1. Save official numbers only.\n2. Dual-approve over-threshold wires.\n3. Secrecy-to-bypass-controls = high risk.\n4. Request live random gestures on video."
    }
  },
  {
    id: 2, icon: "📱", color: "linear-gradient(135deg,#9A3412,#FBBF24)",
    badge: { "zh-CN": "手机防护", "en": "Phone Hygiene" },
    title: { "zh-CN": "全球版 Android/iOS 防木马清单", "en": "Global Android/iOS Anti-Trojan Checklist" },
    summary: { "zh-CN": "针对东南亚 APK 与北美短信钓鱼的通用手机加固。", "en": "Hardening against SEA APKs and NA smishing." },
    body: {
      "zh-CN": "1. 关闭未知来源安装。\n2. 审查无障碍/短信/通知权限。\n3. 银行 OTP 不进陌生网页。\n4. 只从官方商店装金融 App。",
      "en": "1. Disable unknown installs.\n2. Audit Accessibility/SMS permissions.\n3. Never type bank OTPs into odd sites.\n4. Finance apps from official stores only."
    }
  },
  {
    id: 3, icon: "🧬", color: "linear-gradient(135deg,#6D28D9,#C4B5FD)",
    badge: { "zh-CN": "AI 时代", "en": "AI Era" },
    title: { "zh-CN": "家庭语音克隆防骗约定", "en": "Family Voice-Clone Defense Pact" },
    summary: { "zh-CN": "暗号 + 回拨原号 + 延迟转账。", "en": "Safe word + callback + delayed wires." },
    body: {
      "zh-CN": "1. 约定只有家人知道的问题。\n2. 陌生号“亲人求救”先打回原号。\n3. 紧急汇款冷静并告知另一位家人。",
      "en": "1. Private challenge question.\n2. Call original number back first.\n3. Delay urgent wires; tell another relative."
    }
  },
  {
    id: 4, icon: "🪙", color: "linear-gradient(135deg,#065F46,#34D399)",
    badge: { "zh-CN": "加密资产", "en": "Crypto" },
    title: { "zh-CN": "假空投与无限授权自查", "en": "Fake Airdrops & Allowance Hygiene" },
    summary: { "zh-CN": "识别 Permit 签名、盗号蓝标与日息盘。", "en": "Spot Permit drains, hijacked verified posts, yield traps." },
    body: {
      "zh-CN": "1. 拒绝陌生无限 Approve。\n2. 空投用隔离钱包。\n3. 定期撤销授权。\n4. 固定日息 = 红旗。",
      "en": "1. Reject unknown unlimited Approves.\n2. Burner wallets for airdrops.\n3. Revoke regularly.\n4. Fixed daily yield is a red flag."
    }
  },
  {
    id: 5, icon: "☎️", color: "linear-gradient(135deg,#9F1239,#FB7185)",
    badge: { "zh-CN": "求助", "en": "Report" },
    title: { "zh-CN": "被骗后 30 分钟全球处置", "en": "Global First-30-Minutes Response" },
    summary: { "zh-CN": "冻结、留证、找银行与当地反诈渠道。", "en": "Freeze, evidence, bank + local anti-fraud channels." },
    body: {
      "zh-CN": "1. 立刻联系银行/交易所冻结。\n2. 截图聊天、地址、TxID。\n3. 向当地热线报案（见本页热线列表）。\n4. 提醒亲友防连环诈骗。",
      "en": "1. Freeze bank/exchange access.\n2. Screenshot chats, addresses, TxIDs.\n3. Report via local hotlines listed in-app.\n4. Warn family about follow-on scams."
    }
  },
  {
    id: 6, icon: "🌐", color: "linear-gradient(135deg,#1E3A8A,#38BDF8)",
    badge: { "zh-CN": "全球数据", "en": "Global Data" },
    title: { "zh-CN": "如何读懂各国官方损失统计", "en": "How to Read Official Loss Statistics" },
    summary: { "zh-CN": "FTC、NASC、UK Finance、SPF、PDRM 口径不同，不能直接横比货币数字。", "en": "FTC, NASC, UK Finance, SPF, PDRM differ—don’t compare raw currencies blindly." },
    body: {
      "zh-CN": "美国 FTC $12.5B、澳洲 NASC A$2.03B、英国 UK Finance £1.17B、新加坡约 S$1.11B（2024）、马来西亚网骗约 RM1.57B，均为“举报/成员机构统计”，真实损失通常更高。阅读时关注：统计范围、是否含未授权盗刷、币种与年份。",
      "en": "FTC $12.5B, NASC A$2.03B, UK Finance £1.17B, Singapore ~S$1.11B (2024), Malaysia online ~RM1.57B are reported/member stats—true harm is higher. Check scope, unauthorized vs APP, currency, and year."
    }
  }
];

window.SI_HOTLINES = [
  { flag: "🇨🇳", name: "China · 国家反诈中心", phone: "96110", note: "App / Hotline" },
  { flag: "🇭🇰", name: "Hong Kong · Anti-Scam Helpline", phone: "18222", note: "Police" },
  { flag: "🇺🇸", name: "USA · FTC ReportFraud", phone: "reportfraud.ftc.gov", note: "FTC" },
  { flag: "🇨🇦", name: "Canada · CAFC", phone: "1-888-495-8501", note: "CAFC" },
  { flag: "🇬🇧", name: "UK · Action Fraud", phone: "0300 123 2040", note: "Action Fraud" },
  { flag: "🇮🇪", name: "Ireland · Garda Fraud", phone: "garda.ie", note: "An Garda" },
  { flag: "🇦🇺", name: "Australia · Scamwatch", phone: "scamwatch.gov.au", note: "ACCC / NASC" },
  { flag: "🇳🇿", name: "New Zealand · CERT NZ", phone: "cert.govt.nz", note: "CERT NZ" },
  { flag: "🇸🇬", name: "Singapore · Police / ScamShield", phone: "999 / 1800-733-0000", note: "SPF" },
  { flag: "🇲🇾", name: "Malaysia · PDRM CCID", phone: "999 / 03-2610 1559", note: "CCID" },
  { flag: "🇹🇭", name: "Thailand · Police Hotline", phone: "191 / 1155", note: "RTP" },
  { flag: "🇮🇩", name: "Indonesia · Patroli Siber", phone: "patrolisiber.id", note: "Polri" },
  { flag: "🇵🇭", name: "Philippines · PNP ACG", phone: "pnp.gov.ph", note: "ACG" },
  { flag: "🇻🇳", name: "Vietnam · Cybercrime Police", phone: "113", note: "MPS" },
  { flag: "🇯🇵", name: "Japan · Police Consultation", phone: "#9110", note: "NPA" },
  { flag: "🇰🇷", name: "Korea · Cyber Bureau", phone: "182", note: "KNPA" },
  { flag: "🇮🇳", name: "India · Cybercrime", phone: "cybercrime.gov.in", note: "I4C" },
  { flag: "🇦🇪", name: "UAE · eCrime", phone: "999 / ecrme.ae", note: "Dubai Police" },
  { flag: "🇿🇦", name: "South Africa · SABRIC", phone: "sabric.co.za", note: "SABRIC" },
  { flag: "🇳🇬", name: "Nigeria · EFCC", phone: "efcc.gov.ng", note: "EFCC" },
  { flag: "🇧🇷", name: "Brazil · Consumer / Police", phone: "190 / consumidor.gov.br", note: "Procon" },
  { flag: "🇲🇽", name: "Mexico · Condusef", phone: "condusef.gob.mx", note: "Condusef" },
  { flag: "🇩🇪", name: "Germany · Police", phone: "110 / polizei.de", note: "Polizei" },
  { flag: "🇫🇷", name: "France · Perceval / Police", phone: "17 / service-public.fr", note: "Perceval" },
  { flag: "🇪🇸", name: "Spain · Policía", phone: "091 / policia.es", note: "Policía Nacional" },
  { flag: "🇮🇹", name: "Italy · Polizia Postale", phone: "113 / commissariatodips.it", note: "Polizia Postale" },
  { flag: "🇳🇱", name: "Netherlands · Fraudehelpdesk", phone: "fraudehelpdesk.nl", note: "Helpdesk" },
  { flag: "🇸🇪", name: "Sweden · Police", phone: "114 14", note: "Polisen" },
  { flag: "🇨🇭", name: "Switzerland · NCSC", phone: "ncsc.admin.ch", note: "NCSC" },
  { flag: "🇹🇼", name: "Taiwan · 165 Anti-Fraud", phone: "165", note: "165" }
];

window.SI_SAMPLES = [
  { label: "USPS $0.35", text: "[USPS] Your package could not be delivered. Pay $0.35 storage fee within 12 hours: http://usps-redelivery-fee.xyz/pay" },
  { label: "Safe Account", text: "我是银行反诈中心，你的账户正在被盗刷，请马上把钱转到安全账户。" },
  { label: "Crypto Yield", text: "不用转账给任何人！连接钱包质押即可日赚 1.8% 无风险收益：https://mining-pool-official.tk" },
  { label: "Family Voice", text: "妈，我出事了，手机坏了借朋友号打的，医院要押金，快转这个账户！" },
  { label: "Arup-style", text: "This is a confidential HQ M&A transfer. All board members are on the video call—wire immediately and do not inform other departments." }
];

window.SI_RISK_RULES = [
  { re: /(safe account|安全账户|监管账户|保证金|取保候审)/i, w: 35, tip: "Authority / safe-account transfer language" },
  { re: /(usps|dhl|fedex|parcel|包裹|快递|ezpass|toll).{0,40}(http|pay|点击|链接)/i, w: 30, tip: "Delivery / toll fee phishing pattern" },
  { re: /(apk|安装包|未知来源|accessibility|无障碍)/i, w: 35, tip: "Malicious APK / Accessibility lure" },
  { re: /(approve|授权|质押|日息|日赚|airdrop|空投|connect wallet|连接钱包)/i, w: 30, tip: "Crypto drain / fake yield signals" },
  { re: /(医院|手术|车祸|借朋友|押金|wire|urgent).{0,30}(转|account|账户)/i, w: 28, tip: "Family emergency money request" },
  { re: /(netflix|spotify|icloud|退税|refund).{0,40}(http|update|更新|点击)/i, w: 25, tip: "Billing / tax phishing" },
  { re: /(gift.?card|礼品卡|itunes|steam card)/i, w: 25, tip: "Gift-card payment demand" },
  { re: /(anydesk|teamviewer|remote|远程)/i, w: 30, tip: "Remote-access tooling request" },
  { re: /(confidential|机密|并购|board members|董事会).{0,40}(wire|转账|transfer)/i, w: 32, tip: "Deepfake / BEC confidential wire pattern" },
  { re: /https?:\/\/[^\s]+/i, w: 8, tip: "Contains external URL" }
];
