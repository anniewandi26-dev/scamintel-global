/* Expands ScamIntel: real photos, 35 cases, 100+ hotlines */
(function () {
  var IMG = {
    deepfake: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=1200&q=80",
    invest: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    phone: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    crypto: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1200&q=80",
    bank: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    laptop: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    romance: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
    family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
    job: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    parcel: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    nft: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80",
    remote: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    smsphone: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=1200&q=80",
    police: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    student: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    africa: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
    brazil: "https://images.unsplash.com/photo-1483729558449-99ef03a8a265?auto=format&fit=crop&w=1200&q=80",
    server: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    voice: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
    email: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80",
    tax: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    airdrop: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80",
    hacker: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    money: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=1200&q=80",
    social: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    elderly: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1200&q=80",
    card: "https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=1200&q=80",
    airport: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    wedding: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    gold: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80",
    qr: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
    vpn: "https://images.unsplash.com/photo-1558494949-ef526b064dea?auto=format&fit=crop&w=1200&q=80",
    news: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    handshake: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    alert: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
    shop: "https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1200&q=80"
  };

  function T(zh, en) { return { "zh-CN": zh, en: en }; }
  function C(o) {
    return {
      id: o.id, continent: o.continent, category: o.category, region: o.region, risk: o.risk, date: o.date,
      readMin: o.readMin || 2, img: o.img, source: o.source,
      title: T(o.tz, o.te), summary: T(o.sz, o.se), script: T(o.kz, o.ke), detail: T(o.dz, o.de)
    };
  }

  var imgById = {
    1: IMG.deepfake, 2: IMG.invest, 3: IMG.money, 4: IMG.bank, 5: IMG.phone, 6: IMG.job,
    7: IMG.romance, 8: IMG.smsphone, 9: IMG.alert, 10: IMG.voice, 11: IMG.student, 12: IMG.job,
    13: IMG.airdrop, 14: IMG.email, 15: IMG.wedding, 16: IMG.laptop, 17: IMG.office, 18: IMG.brazil,
    28: IMG.nft, 33: IMG.remote
  };
  var imgByCat = {
    "AI Deepfake": IMG.deepfake, Investment: IMG.invest, "Phishing SMS": IMG.phone, Phishing: IMG.email,
    "Malware APK": IMG.phone, "Job Scam": IMG.job, "Crypto Romance": IMG.romance, "Tech Support": IMG.alert,
    "AI Voice": IMG.voice, Impersonation: IMG.police, "Crypto Airdrop": IMG.airdrop, Romance: IMG.romance,
    "Broker App": IMG.laptop, BEC: IMG.office, "PIX / Banking": IMG.brazil, "IRS Imposter": IMG.tax,
    "CEO Fraud": IMG.handshake, "QR Code": IMG.qr, "Elder Fraud": IMG.elderly, "SIM Swap": IMG.card,
    "Fake Charity": IMG.news, "Loan Scam": IMG.money, "NFT Phishing": IMG.nft, Employment: IMG.job,
    "Invoice Fraud": IMG.email, "Customs Parcel": IMG.airport, "WhatsApp Hijack": IMG.social,
    "Remote Access": IMG.remote, "Public Wi-Fi": IMG.city, Crypto: IMG.crypto,
    "Recovery Scam": IMG.hacker, "Phishing SMS": IMG.smsphone
  };
  (window.SI_CASES || []).forEach(function (c) {
    if (imgById[c.id]) c.img = imgById[c.id];
    else if (imgByCat[c.category]) c.img = imgByCat[c.category];
  });

  var extra = [
    C({ id: 19, continent: "North America", category: "IRS Imposter", region: "USA", risk: "HIGH", date: "2024-2026", img: IMG.tax, source: "IRS Tax Scam Alerts",
      tz: "冒充 IRS：恐吓逮捕索要礼品卡/加密货币", te: "IRS Imposters: Arrest Threats for Gift Cards/Crypto",
      sz: "骗子声称欠税将被逮捕，要求购买礼品卡或加密货币立刻缴纳。美国国税局不会这样收费。", se: "Scammers threaten arrest for unpaid taxes and demand gift cards or crypto—IRS never collects this way.",
      kz: "“你的社保号涉案，一小时内用比特币缴清否则逮捕。”", ke: "SSN flagged—pay Bitcoin within one hour or face arrest.",
      dz: "【背景】IRS 明确：不会要求礼品卡、加密货币或预付卡缴税，也不会用威胁逮捕的来电催缴。\n\n【手法】恐吓+倒计时+不可逆支付。\n\n【防范】挂断；只通过 irs.gov 查询；永不向来电者购卡。", de: "Background: IRS never demands gift cards/crypto. Defense: hang up; use irs.gov only." }),
    C({ id: 20, continent: "Europe", category: "CEO Fraud", region: "Germany / France / EU", risk: "HIGH", date: "2024-2026", img: IMG.handshake, source: "Europol BEC advisories",
      tz: "欧洲 CEO 欺诈：假老板邮件紧急并购付款", te: "EU CEO Fraud: Fake Boss Emails for Urgent M&A Wires",
      sz: "仿冒 CEO 在周末/深夜要求财务保密支付律师费或收购定金。", se: "Spoofed CEO emails demand confidential lawyer/M&A deposits on weekends or late nights.",
      kz: "“我在飞机上，立刻付顾问费，此事保密。”", ke: "On a plane—pay the advisor fee now, keep confidential.",
      dz: "【手法】伪造发件显示名+紧迫+保密绕过审批。\n\n【防范】二次通道确认；大额延迟执行；核对真实邮箱域名。", de: "Verify via second channel; delay unusual wires; check real email domains." }),
    C({ id: 21, continent: "Asia-Pacific", category: "QR Code", region: "China / SEA / Global", risk: "HIGH", date: "2024-2026", img: IMG.qr, source: "Police QR-code advisories",
      tz: "假收款码/停车码：扫码瞬间被盗刷", te: "Fake Payment/Parking QR: Instant Drain on Scan",
      sz: "公共场所贴纸覆盖真实收款码，或诱导扫描“异常登录验证”码授权支付。", se: "Stickers overlay real QR codes or lure scans of fake login-verify codes that authorize payments.",
      kz: "“包裹滞留，扫码补运费即可放行。”", ke: "Parcel held—scan to pay shipping to release.",
      dz: "【防范】认准官方 App 内码；小额异常也要警惕；不扫来路不明贴纸。", de: "Prefer in-app official codes; treat tiny QR asks as suspicious." }),
    C({ id: 22, continent: "Global", category: "Investment", region: "UAE / Gulf / Global", risk: "HIGH", date: "2024-2026", img: IMG.gold, source: "Regional investment scam alerts",
      tz: "海湾高收益黄金/外汇盘：社交私信引流", te: "Gulf Gold/FX Yield Pitches via Social DMs",
      sz: "社交平台展示豪车盈利截图，诱导入金“黄金盘/外汇机器人”，随后无法出金。", se: "Luxury lifestyle posts push gold/FX robot deposits; withdrawals then blocked.",
      kz: "“迪拜监管量化，月稳 20%，先入 5000 美金体验。”", ke: "Dubai-regulated quant—20% monthly—start with $5,000.",
      dz: "【防范】查官方牌照名单；拒绝私信投资；不信保本高息。", de: "Check official license registers; never invest via DMs." }),
    C({ id: 23, continent: "Africa", category: "Romance", region: "West Africa / Global", risk: "HIGH", date: "2024-2026", img: IMG.africa, source: "Interpol romance scam notices",
      tz: "跨国情感诈骗：军饷/石油合同诱饵", te: "Romance Scams: Military Pay & Oil-Contract Baits",
      sz: "长期聊天后以军饷、遗产或石油合同需手续费为由反复要钱。", se: "After long chats, military pay, inheritance, or oil contracts need repeated processing fees.",
      kz: "“合同保证金你先垫，到账后十倍回报。”", ke: "Advance the contract bond—tenfold return on arrival.",
      dz: "【防范】未见过面不汇款；向本地警方/反诈机构举报。", de: "No remittance before meeting; report to local anti-fraud bodies." }),
    C({ id: 24, continent: "North America", category: "Elder Fraud", region: "USA / Canada", risk: "HIGH", date: "2024-2026", img: IMG.elderly, source: "FTC elder fraud reports",
      tz: "针对长辈：孙子绑架/律师保密汇款骗局", te: "Elder Fraud: Grandparent Kidnap & Secret Lawyer Scripts",
      sz: "声称孙子出事，律师要求保密汇款保释，阻止受害人询问其他家人。", se: "Claim a grandchild is in trouble; a lawyer demands secret bail wires and blocks family checks.",
      kz: "“别告诉你儿子，先打款我们才能保释。”", ke: "Do not tell your son—wire bail first so we can help.",
      dz: "【防范】家庭约定：任何紧急汇款必须打给其他亲人确认。", de: "Family rule: any urgent wire must be verified with another relative." }),
    C({ id: 25, continent: "Europe", category: "SIM Swap", region: "UK / EU", risk: "HIGH", date: "2024-2026", img: IMG.card, source: "Telecom / bank SIM-swap alerts",
      tz: "SIM 卡劫持：接管短信验证码盗空账户", te: "SIM Swap: OTP Takeover Empties Accounts",
      sz: "骗子社工运营商转移号码，截获银行 OTP，重置密码转走资金。", se: "Social-engineer carriers to port numbers, intercept bank OTPs, reset passwords and drain funds.",
      kz: "（受害人侧）突然无信号，随后收到“换卡成功”通知。", ke: "Sudden no-service then a SIM-change confirmation SMS.",
      dz: "【防范】运营商设置转移 PIN；重要账户开 App 令牌而非短信 OTP。", de: "Set carrier port PIN; prefer app tokens over SMS OTP." }),
    C({ id: 26, continent: "Global", category: "Fake Charity", region: "Global Disaster Appeals", risk: "MEDIUM", date: "2024-2026", img: IMG.news, source: "Charity regulator warnings",
      tz: "灾难假慈善：盗用新闻照片募款跑路", te: "Fake Disaster Charity: Stolen News Photos for Donations",
      sz: "重大灾害后迅速建立假捐款页，盗用新闻图博同情，私人账户收款。", se: "After disasters, fake donation pages reuse news photos and collect via personal accounts.",
      kz: "“官方救援通道拥堵，扫码直接援助灾民。”", ke: "Official channels jammed—scan to aid victims directly.",
      dz: "【防范】只通过知名慈善官网/官方指定账户捐。", de: "Donate only via known charity official sites/accounts." }),
    C({ id: 27, continent: "Southeast Asia", category: "Loan Scam", region: "Malaysia / Indonesia / Philippines", risk: "HIGH", date: "2024-2026", img: IMG.money, source: "ASEAN cyber loan-scam advisories",
      tz: "假贷款 App：先交手续费再爆通讯录催收", te: "Fake Loan Apps: Upfront Fees then Contact Harassment",
      sz: "承诺无抵押秒批贷款，收取验证费后不放款，并滥用通讯录骚扰亲友。", se: "No-collateral instant loans charge verification fees, never disburse, then harass contacts.",
      kz: "“额度已批，先付开通费即可放款。”", ke: "Approved—pay activation fee to disburse.",
      dz: "【防范】正规贷款不收提前开通费；勿给通讯录权限。", de: "Legit lenders do not charge activation fees; deny contact access." }),
    C({ id: 28, continent: "Global", category: "NFT Phishing", region: "Global Crypto Twitter", risk: "MEDIUM", date: "2024-2026", img: IMG.nft, source: "Platform NFT phishing advisories / chain explorers",
      tz: "假 NFT 铸造网站：签名授权卷走资产", te: "Fake NFT Mint Sites: Signature Drains",
      sz: "热门项目名被仿冒，连接钱包 mint 时请求危险签名，一次授权即可清空 NFT 与代币。", se: "Lookalike mint sites for hot drops request malicious signatures—one approval can drain NFTs and tokens.",
      kz: "“白名单通道开放 30 分钟，连接钱包 mint。官方已验证蓝标转发。”", ke: "Whitelist open 30 minutes—connect wallet to mint. Verified blue-check reposted it.",
      dz: "【背景】热门 mint 前，骗子批量注册近似域名、克隆官网 UI，并买假互动把钓鱼链接刷进时间线。受害人以为在白名单 mint，实际签的是 setApprovalForAll 或无限授权，随后资产被瞬间搬走。\n\n【手法】1. 仿冒项目名与倒计时；2. 诱导连接钱包；3. 弹出危险签名却写成“铸造确认”；4. 授权后自动转走 NFT/代币。\n\n【真实案例特征】域名多 1 个字母；URL 不在项目 Discord/官网置顶；签名权限包含“管理全部资产/无限额度”。\n\n【防范】只从官网/官方 Discord 置顶链接进入；用硬件钱包与小额热钱包隔离；签名前读清权限，拒绝 setApprovalForAll 给陌生合约；中招后立刻 revoke 授权并报警。",
      de: "Background: Before hot mints, scammers clone sites and push phishing links. Victims think they mint a whitelist drop but sign setApprovalForAll / unlimited approvals and get drained.\n\nPlaybook: Lookalike domains → connect wallet → malicious signature labeled as mint → automated drain.\n\nDefense: Official links only; hardware + burner wallets; refuse unknown setApprovalForAll; revoke and report if hit." }),
    C({ id: 29, continent: "North America", category: "Employment", region: "USA / Remote Work", risk: "HIGH", date: "2024-2026", img: IMG.job, source: "FTC fake job warnings",
      tz: "假远程工作：寄设备收费与支票骗局", te: "Fake Remote Jobs: Equipment Fees & Fake Checks",
      sz: "录用后寄“设备支票”让受害者先垫税或买设备，支票随后退票。", se: "Job offers send fake equipment checks; victims pay fees/tax then the check bounces.",
      kz: "“先用支票购电脑，多余部分汇回财务部。”", ke: "Buy the laptop with this check—wire surplus back to finance.",
      dz: "【防范】雇主不应让你先汇钱；查公司独立官网招聘页。", de: "Employers should not ask you to wire money; verify careers pages independently." }),
    C({ id: 30, continent: "Europe", category: "Invoice Fraud", region: "Nordics / EU SMEs", risk: "HIGH", date: "2024-2026", img: IMG.email, source: "Nordic police invoice fraud alerts",
      tz: "北欧中小企业：供应商改账号发票欺诈", te: "Nordic SME Invoice Redirect Fraud",
      sz: "一封“财务换账户”邮件夹在正常账单中，会计按习惯付款即损失。", se: "A bank-change email arrives amid normal invoices; habitual payment causes loss.",
      kz: "“审计要求更新收款信息，附件是新账户。”", ke: "Audit requires updated banking—new account attached.",
      dz: "【防范】账户变更必须电话向已知号码核实；双人审批。", de: "Mandatory callback checklist for any bank detail change." }),
    C({ id: 31, continent: "Asia-Pacific", category: "Customs Parcel", region: "Global Travelers", risk: "MEDIUM", date: "2024-2026", img: IMG.airport, source: "Customs / courier scam alerts",
      tz: "假海关：跨境包裹税费钓鱼链接", te: "Fake Customs: Cross-Border Parcel Duty Phishing",
      sz: "冒充海关/快递发“补税”短信，链接盗取护照与支付信息。", se: "Fake customs/courier duty texts steal passport and payment data via links.",
      kz: "“您的国际包裹待补税，24 小时未付将拍卖。”", ke: "International parcel needs duty—pay in 24h or auction.",
      dz: "【防范】用运单号在官方站点查询，不点短信链接。", de: "Track with official sites using the AWB number; no SMS links." }),
    C({ id: 32, continent: "Latin America", category: "WhatsApp Hijack", region: "LatAm / Global", risk: "HIGH", date: "2024-2026", img: IMG.social, source: "WhatsApp security advisories",
      tz: "WhatsApp 验证码诈骗：盗号后向通讯录借钱", te: "WhatsApp Code Scam: Hijack then Borrow from Contacts",
      sz: "骗取 6 位验证码接管账号，再向受害者亲友紧急借钱。", se: "Steal 6-digit codes to take over accounts, then ask contacts for urgent loans.",
      kz: "“给我发 WhatsApp 码，我帮你关异常登录。”", ke: "Send me the WhatsApp code—I will close the suspicious login.",
      dz: "【防范】验证码绝不告诉任何人；开启两步验证。", de: "Never share codes; enable WhatsApp two-step verification." }),
    C({ id: 33, continent: "Oceania", category: "Remote Access", region: "Australia / NZ", risk: "HIGH", date: "2024-2026", img: IMG.remote, source: "Scamwatch / ACCC remote access warnings",
      tz: "远程协助诈骗：假微软改密码并转“安全账户”", te: "Remote Access: Fake Microsoft then Safe-Account Wires",
      sz: "弹窗或来电冒充微软/Telstra，远程操控电脑后引导把钱转到所谓“安全账户”。", se: "Fake Microsoft/Telstra popups or calls gain remote control, then coach transfers to a so-called safe account.",
      kz: "“检测到黑客正在盗刷，马上安装 AnyDesk，把余额转到央行安全户暂时保管。”", ke: "Hackers are draining you—install AnyDesk now and move balances to a central-bank safe account.",
      dz: "【背景】澳洲 Scamwatch 长期警示：技术支持/远程协助骗局损失巨大。骗子用全屏“病毒警报”网页或改号来电冒充微软、苹果、银行、电信公司，要求安装 AnyDesk/TeamViewer。拿到控制权后，一边演戏“查黑客”，一边打开网银，把钱转到他们控制的“安全账户”。\n\n【手法】1. 恐吓弹窗/来电；2. 安装远程软件；3. 伪造退款或安全转移；4. 要求保密、切断家人核实。\n\n【防范】微软/银行绝不会用弹窗里的电话主动联系你；不装聊天或弹窗传来的远程工具；立刻强制退出浏览器；向 scamwatch.gov.au 举报；若已转账马上通知银行冻结。",
      de: "Background: Scamwatch flags tech-support remote-access scams as high-loss. Popups or spoofed calls push AnyDesk/TeamViewer, then coach 'safe account' wires.\n\nPlaybook: Fear → remote tool → fake refund/safe transfer → secrecy.\n\nDefense: Vendors never put support numbers in popups; refuse remote tools from cold contacts; force-quit browser; report via scamwatch.gov.au; freeze with bank if paid." }),
    C({ id: 34, continent: "Global", category: "Recovery Scam", region: "Global Victims", risk: "CRITICAL", date: "2024-2026", img: IMG.hacker, source: "Law-enforcement recovery-scam alerts",
      tz: "二次收割：假“追回资产公司”再骗受害人", te: "Recovery Scam: Fake Asset-Recovery Firms Re-Victimizing",
      sz: "已受害者被“特工/律师/链上追回团队”联系，要求先付手续费才能拿回钱。", se: "Prior victims are contacted by fake agents/lawyers demanding fees to recover funds.",
      kz: "“我们已冻结骗子钱包，先付手续费即可返还。”", ke: "We froze the scammer wallet—pay a fee to release funds.",
      dz: "【防范】警方不会先收费追赃；只走官方报案渠道。", de: "Police do not charge upfront recovery fees; use official reporting only." }),
    C({ id: 35, continent: "Asia-Pacific", category: "Public Wi-Fi", region: "Airports / Cafés Global", risk: "MEDIUM", date: "2024-2026", img: IMG.city, source: "CERT public Wi-Fi advisories",
      tz: "机场假 Wi-Fi：中间人窃取网银会话", te: "Fake Airport Wi-Fi: Man-in-the-Middle Banking Theft",
      sz: "设立同名热点或恶意门户，窃取凭据或注入钓鱼页。", se: "Lookalike hotspots or evil portals steal credentials or inject phishing pages.",
      kz: "“Free_Airport_WiFi 登录领取 1 小时高速。”", ke: "Free_Airport_WiFi—login for 1 hour high speed.",
      dz: "【防范】用个人热点/VPN；公共网不登网银。", de: "Use personal hotspot/VPN; never bank on public Wi-Fi." })
  ];

  window.SI_CASES = (window.SI_CASES || []).concat(extra);

  // Enrich short case details so open pages feel substantial
  (window.SI_CASES || []).forEach(function (c) {
    var d = c.detail || {};
    var zh = d["zh-CN"] || "";
    var en = d.en || "";
    if (zh.length < 180) {
      d["zh-CN"] = zh +
        "\n【背景补充】此类骗局在多国反复出现，往往结合公开个人信息、改号显示与社交媒体素材，让受害人觉得“对方很像官方/熟人”。" +
        "\n【手法拆解】1. 先建立信任或制造恐慌；2. 切断你向第三方核实的意愿；3. 引导你使用难追回的支付方式。" +
        "\n【如果已经转账】立刻联系银行/支付机构申请拦截，保存聊天记录、收款账户与交易编号，向当地反诈热线或警方报案，并提防“付费追回”二次诈骗。";
    }
    if (en.length < 180) {
      d.en = en +
        "\n[Context] These plays recur worldwide, often mixing leaked personal data, caller-ID spoofing, and public social media clips so the contact feels official or familiar." +
        "\n[Breakdown] 1) Build trust or panic; 2) Block third-party verification; 3) Push irreversible payment rails." +
        "\n[If you already paid] Contact your bank/payment provider to freeze funds, save chats and receipts, report to local anti-fraud/police, and ignore paid 'recovery' offers.";
    }
    c.detail = d;
    c.flagsZh = c.flagsZh || ["对方制造极度紧迫或要求保密", "不让你告诉家人、柜员或同事", "要求电汇 / 加密货币 / 礼品卡 / 陌生二维码付款"];
    c.flagsEn = c.flagsEn || ["Urgent deadline or secrecy pressure", "Told not to inform family, tellers, or colleagues", "Payment via wire, crypto, gift card, or unknown QR"];
    c.actionsZh = c.actionsZh || ["立刻停下来，用官方公开号码/App 核实", "拒绝安装聊天传来的 APK，不给无障碍/短信权限", "若已转账：马上冻结账户并报案，提防“付费追回”二次诈骗"];
    c.actionsEn = c.actionsEn || ["Stop and verify via official published numbers/apps", "Never install chat APKs or grant Accessibility/SMS access", "If paid: freeze accounts, report officially, ignore paid recovery offers"];
  });

  // Expand ranking board with more countries + USD index for animated bars
  // All amounts shown in USD (approx. converted from official local-currency reports)
  window.SI_RANKING = [
    { rank: "#1", flag: "🇺🇸", country: "USA", amount: "$12.5B", usd: 12500, meta: "FTC 2024 · USD", focus: "Investment, imposters, smishing" },
    { rank: "#2", flag: "🇬🇧", country: "United Kingdom", amount: "$1.48B", usd: 1480, meta: "UK Finance 2024 · ≈ USD", focus: "APP fraud, safe-account spoofs" },
    { rank: "#3", flag: "🇦🇺", country: "Australia", amount: "$1.35B", usd: 1350, meta: "NASC 2024 · ≈ USD", focus: "Investment platforms, remote access" },
    { rank: "#4", flag: "🇮🇳", country: "India", amount: "$1.20B", usd: 1200, meta: "I4C trend ref. · ≈ USD", focus: "OTP fraud, fake apps, investments" },
    { rank: "#5", flag: "🇧🇷", country: "Brazil", amount: "$900M", usd: 900, meta: "PIX fraud surge · ≈ USD", focus: "PIX social engineering" },
    { rank: "#6", flag: "🇸🇬", country: "Singapore", amount: "$820M", usd: 820, meta: "SPF 2024 · ≈ USD", focus: "Job tasks, investment apps, crypto" },
    { rank: "#7", flag: "🇰🇷", country: "South Korea", amount: "$620M", usd: 620, meta: "KNPA ref. · ≈ USD", focus: "Voice phishing, loan scams" },
    { rank: "#8", flag: "🇩🇪", country: "Germany", amount: "$520M", usd: 520, meta: "BKA banking fraud · ≈ USD", focus: "CEO fraud, invoice redirect" },
    { rank: "#9", flag: "🇯🇵", country: "Japan", amount: "$480M", usd: 480, meta: "NPA special fraud · ≈ USD", focus: "Voice phishing, remittance fraud" },
    { rank: "#10", flag: "🇫🇷", country: "France", amount: "$480M", usd: 480, meta: "Perceval / Police · ≈ USD", focus: "Bank spoofs, phishing" },
    { rank: "#11", flag: "🇨🇦", country: "Canada", amount: "$470M", usd: 470, meta: "CAFC · ≈ USD", focus: "Investment, romance, phishing" },
    { rank: "#12", flag: "🇮🇹", country: "Italy", amount: "$390M", usd: 390, meta: "Polizia Postale · ≈ USD", focus: "Phishing, fake support" },
    { rank: "#13", flag: "🇪🇸", country: "Spain", amount: "$360M", usd: 360, meta: "Policía Nacional · ≈ USD", focus: "Investment, romance" },
    { rank: "#14", flag: "🇲🇾", country: "Malaysia", amount: "$350M", usd: 350, meta: "PDRM CCID 2024 · ≈ USD", focus: "APK malware, fake investments" },
    { rank: "#15", flag: "🇳🇱", country: "Netherlands", amount: "$310M", usd: 310, meta: "Fraudehelpdesk · ≈ USD", focus: "Bank helpdesk spoofs" },
    { rank: "#16", flag: "🇦🇪", country: "UAE", amount: "$280M", usd: 280, meta: "eCrime advisories · ≈ USD", focus: "Investment / gold yield pitches" },
    { rank: "#17", flag: "🇳🇬", country: "Nigeria / W.Africa", amount: "$260M", usd: 260, meta: "EFCC / BEC hubs · ≈ USD", focus: "BEC, romance, recovery scams" },
    { rank: "#18", flag: "🇭🇰", country: "Hong Kong", amount: "$256M", usd: 256, meta: "Arup deepfake case · ≈ USD", focus: "Deepfake meetings, investment" },
    { rank: "#19", flag: "🇿🇦", country: "South Africa", amount: "$240M", usd: 240, meta: "SABRIC / SAPS · ≈ USD", focus: "SIM swap, banking fraud" },
    { rank: "#20", flag: "🇲🇽", country: "Mexico", amount: "$220M", usd: 220, meta: "Condusef · ≈ USD", focus: "Phishing, fake support" },
    { rank: "#21", flag: "🇮🇩", country: "Indonesia", amount: "$210M", usd: 210, meta: "Patroli Siber · ≈ USD", focus: "Loan apps, phishing" },
    { rank: "#22", flag: "🇹🇭", country: "Thailand", amount: "$200M", usd: 200, meta: "RTP cybercrime · ≈ USD", focus: "Call center / mule accounts" },
    { rank: "#23", flag: "🇵🇭", country: "Philippines", amount: "$190M", usd: 190, meta: "PNP ACG · ≈ USD", focus: "Investment, job scams" },
    { rank: "#24", flag: "🇳🇿", country: "New Zealand", amount: "$160M", usd: 160, meta: "CERT NZ · ≈ USD", focus: "Investment, remote access" }
  ];

  // Media images (topic-matched; no random stock toys)
  var mediaImgs = [IMG.deepfake, IMG.nft, IMG.smsphone, IMG.phone, IMG.bank, IMG.job, IMG.romance, IMG.alert, IMG.airdrop, IMG.family, IMG.student, IMG.tax, IMG.invest, IMG.money];
  (window.SI_MEDIA || []).forEach(function (m, i) { m.img = mediaImgs[i % mediaImgs.length]; });
  // Enrich SMS poster #3 into a full real case-style briefing
  (window.SI_MEDIA || []).forEach(function (m) {
    if (m.id !== 3) return;
    m.img = IMG.smsphone;
    m.title = T("快递欠费短信别点链接", "Ignore Delivery Fee Texts");
    m.tip = T("真实案例：假 USPS/DHL 小额钓鱼盗刷 · 官网查件", "Real case: fake USPS/DHL fee smishing · official tracking only");
    m.summary = T(
      "北美与全球高发：骗子群发“包裹欠运费/地址不全/关税待缴”短信，诱导点击仿冒快递站，盗取银行卡并绑定 Apple Pay / Google Pay 异地盗刷。金额常只有零点几美元以降低警惕。",
      "Worldwide smishing: mass texts claim unpaid shipping, bad address, or customs duty. Fake courier pages steal card data and bind Apple/Google Pay for overseas spend. Tiny amounts ($0.xx) lower suspicion."
    );
    m.script = T(
      "【短信原文示例】\nUSPS: Your parcel is held due to incomplete address. Pay $0.79 redelivery fee within 12 hours or it will be returned: https://usps-rediivery.help/xx\n\nDHL: 海关税费未付，包裹将退回。立即补缴：https://dhl-tax-pay.net/xx\n\n【客服话术】“系统显示你点开过链接，为保护账户请提供短信验证码完成解冻。”",
      "[Sample SMS]\nUSPS: Parcel held—incomplete address. Pay $0.79 redelivery in 12h or it returns: https://usps-rediivery.help/xx\n\nDHL: Customs duty unpaid—parcel will return. Pay now: https://dhl-tax-pay.net/xx\n\n[Follow-up] 'Our system shows you opened the link—send the SMS code to unfreeze your account.'"
    );
    m.detail = T(
      "【背景】FTC 与各大运营商持续警示 smishing（短信钓鱼）。骗子购买大宗短信通道，伪造 USPS、UPS、FedEx、DHL、Amazon、E-ZPass 等品牌，用短链跳转到高度仿真的“补运费/补关税”页。页面索要卡号、有效期、CVV，随后发起小额验证或直接绑走数字钱包。\n\n【真实作案链路】1. 群发欠费/退件恐吓短信；2. 仿冒官网收卡；3. 截获银行/Apple Pay 添加设备验证码；4. 境外快速消费或转卖卡数据；5. 二次来电冒充银行风控再骗一次验证码。\n\n【如何一眼识破】官方不会用陌生短链收运费；运单号应在官网输入查询，而不是点短信；域名常有拼写错误（如 rediivery、usps-support-pay）；任何“先付几毛钱否则退件”都要高度怀疑。\n\n【如果已经点过/输过卡】立刻在银行 App 冻结卡片并换卡；关闭并重新设置 Apple Pay / Google Pay；修改邮箱与购物网站密码；向 FTC ReportFraud 或当地反诈热线报案；提防“帮你追回损失先付手续费”的二次诈骗。\n\n【日常防护】关闭不明短链预览；快递只走官方 App；家庭群约定：收到欠费短信先互相提醒；对长辈手机开启短信过滤与防诈提醒。",
      "Background: FTC and carriers warn about courier smishing. Scammers spoof USPS/UPS/FedEx/DHL/Amazon/E-ZPass with short links to fake fee pages that harvest cards and push digital-wallet binding.\n\nKill chain: Mass fear SMS → clone site → steal card → intercept wallet-add OTPs → overseas spend → optional second 'bank fraud desk' call.\n\nSpot it: Official brands do not collect shipping via random short links; track on the real site with the tracking number; watch typo domains; treat 'pay cents or returned' as hostile.\n\nIf you tapped/entered a card: freeze/replace the card, reset Apple/Google Pay, change passwords, report to FTC/local anti-fraud, ignore paid recovery offers.\n\nHabit: no SMS links; official courier apps only; warn family elders; enable SMS filters."
    );
    m.flagsZh = ["短信里有短链/陌生域名要你付运费或关税", "金额特别小（几毛到几美元）催你马上付", "域名拼写接近官方但多个字母或乱后缀", "随后又来电索要银行/钱包绑定验证码"];
    m.flagsEn = ["SMS short link demands shipping/customs fee", "Tiny amount with urgent deadline", "Lookalike domain with typos or odd TLD", "Follow-up call asks for bank/wallet OTP"];
    m.actionsZh = ["不要点击，打开官网或官方 App 用运单号自查", "已输入卡号：马上冻结换卡并解绑数字钱包", "保存短信与链接截图，向银行与反诈渠道报案", "提醒家人：快递欠费短信默认当诈骗处理"];
    m.actionsEn = ["Do not tap—track in the official app/site only", "If card entered: freeze/replace and reset digital wallets", "Screenshot SMS/URL; report to bank and anti-fraud", "Tell family: treat fee texts as scam by default"];
    m.source = "FTC smishing / carrier advisories / courier brand warnings";
  });
  (window.SI_GUIDES || []).forEach(function (g, i) {
    var gi = [IMG.laptop, IMG.phone, IMG.voice, IMG.crypto, IMG.police, IMG.news];
    g.img = gi[i % gi.length];
  });
  (window.SI_REGIONS || []).forEach(function (r) {
    if (!r.brief) {
      r.brief = r.tip;
    }
  });

  function H(flag, name, phone, note) {
    return {
      flag: flag, name: name, phone: phone, note: note,
      tip: {
        "zh-CN": name + " 官方反诈/报警求助渠道。遇诈骗先冻结账户，再通过官方入口报案。不要向陌生来电者转账或提供验证码。",
        en: name + " official anti-fraud/police channel. Freeze accounts first, then report via this official contact. Never transfer money or share OTPs with cold callers."
      }
    };
  }

  window.SI_HOTLINES = [
    H("🇨🇳","China · National Anti-Fraud","96110","App/Hotline"), H("🇭🇰","Hong Kong · Anti-Scam","18222","Police"),
    H("🇲🇴","Macao · Judiciary Police","993","PJ"), H("🇹🇼","Taiwan · 165","165","165"),
    H("🇺🇸","USA · FTC ReportFraud","reportfraud.ftc.gov","FTC"), H("🇺🇸","USA · FBI IC3","ic3.gov","FBI"),
    H("🇨🇦","Canada · CAFC","1-888-495-8501","CAFC"), H("🇲🇽","Mexico · Condusef","condusef.gob.mx","Condusef"),
    H("🇬🇹","Guatemala · Police","110","PNC"), H("🇭🇳","Honduras · Police","911","Police"),
    H("🇸🇻","El Salvador · Police","911","PNC"), H("🇳🇮","Nicaragua · Police","118","Police"),
    H("🇨🇷","Costa Rica · 911","911","911"), H("🇵🇦","Panama · Police","104","Police"),
    H("🇨🇺","Cuba · Police","106","PNR"), H("🇩🇴","Dominican Republic · Police","*212","Police"),
    H("🇯🇲","Jamaica · Police","119","JCF"), H("🇹🇹","Trinidad and Tobago · Police","999","TTPS"),
    H("🇧🇧","Barbados · Police","211","RBPF"), H("🇧🇸","Bahamas · Police","919","RBPF"),
    H("🇬🇧","UK · Action Fraud","0300 123 2040","Action Fraud"), H("🇮🇪","Ireland · Garda","garda.ie","Garda"),
    H("🇫🇷","France · Police","17","Police"), H("🇩🇪","Germany · Police","110","Polizei"),
    H("🇪🇸","Spain · Policía","091","Policía"), H("🇵🇹","Portugal · Police","112","PSP"),
    H("🇮🇹","Italy · Polizia Postale","113","Polizia"), H("🇨🇭","Switzerland · NCSC","ncsc.admin.ch","NCSC"),
    H("🇦🇹","Austria · Police","133","Polizei"), H("🇧🇪","Belgium · Police","101","Police"),
    H("🇳🇱","Netherlands · Fraudehelpdesk","fraudehelpdesk.nl","Helpdesk"), H("🇱🇺","Luxembourg · Police","113","Police"),
    H("🇩🇰","Denmark · Police","114","Politi"), H("🇸🇪","Sweden · Police","114 14","Polisen"),
    H("🇳🇴","Norway · Police","02800","Politiet"), H("🇫🇮","Finland · Police","112","Poliisi"),
    H("🇮🇸","Iceland · Police","112","Police"), H("🇵🇱","Poland · Police","997","Policja"),
    H("🇨🇿","Czechia · Police","158","Policie"), H("🇸🇰","Slovakia · Police","158","Polícia"),
    H("🇭🇺","Hungary · Police","112","Police"), H("🇷🇴","Romania · Police","112","Poliția"),
    H("🇧🇬","Bulgaria · Police","112","Police"), H("🇬🇷","Greece · Police","100","Police"),
    H("🇨🇾","Cyprus · Police","112","Police"), H("🇲🇹","Malta · Police","112","Police"),
    H("🇸🇮","Slovenia · Police","113","Policija"), H("🇭🇷","Croatia · Police","192","Policija"),
    H("🇷🇸","Serbia · Police","192","Policija"), H("🇧🇦","Bosnia · Police","122","Police"),
    H("🇦🇱","Albania · Police","129","Police"), H("🇲🇰","North Macedonia · Police","192","Police"),
    H("🇺🇦","Ukraine · Police","102","Police"), H("🇲🇩","Moldova · Police","902","Police"),
    H("🇧🇾","Belarus · Police","102","Militia"), H("🇷🇺","Russia · Police","102","MVD"),
    H("🇪🇪","Estonia · Police","112","Police"), H("🇱🇻","Latvia · Police","110","Police"),
    H("🇱🇹","Lithuania · Police","112","Police"), H("🇦🇺","Australia · Scamwatch","scamwatch.gov.au","ACCC"),
    H("🇳🇿","New Zealand · CERT NZ","cert.govt.nz","CERT NZ"), H("🇫🇯","Fiji · Police","917","Police"),
    H("🇵🇬","Papua New Guinea · Police","000","RPNGC"), H("🇸🇬","Singapore · Police/ScamShield","999 / 1800-733-0000","SPF"),
    H("🇲🇾","Malaysia · PDRM CCID","999 / 03-2610 1559","CCID"), H("🇹🇭","Thailand · Police","191 / 1155","RTP"),
    H("🇮🇩","Indonesia · Patroli Siber","patrolisiber.id","Polri"), H("🇵🇭","Philippines · PNP ACG","pnp.gov.ph","ACG"),
    H("🇻🇳","Vietnam · Police","113","MPS"), H("🇰🇭","Cambodia · Police","117","Police"),
    H("🇱🇦","Laos · Police","1191","Police"), H("🇲🇲","Myanmar · Police","199","Police"),
    H("🇧🇳","Brunei · Police","993","RBPF"), H("🇹🇱","Timor-Leste · Police","112","PNTL"),
    H("🇯🇵","Japan · Police Consultation","#9110","NPA"), H("🇰🇷","Korea · Cyber Bureau","182","KNPA"),
    H("🇲🇳","Mongolia · Police","102","Police"), H("🇮🇳","India · Cybercrime","cybercrime.gov.in","I4C"),
    H("🇵🇰","Pakistan · FIA","fia.gov.pk","FIA"), H("🇧🇩","Bangladesh · Police","999","Police"),
    H("🇱🇰","Sri Lanka · Police","119","Police"), H("🇳🇵","Nepal · Police","100","Police"),
    H("🇧🇹","Bhutan · Police","113","RBP"), H("🇲🇻","Maldives · Police","119","Police"),
    H("🇦🇫","Afghanistan · Police","119","Police"), H("🇦🇪","UAE · Police","999","Police"),
    H("🇸🇦","Saudi Arabia · Police","999","Police"), H("🇶🇦","Qatar · Police","999","Police"),
    H("🇰🇼","Kuwait · Police","112","Police"), H("🇧🇭","Bahrain · Police","999","Police"),
    H("🇴🇲","Oman · Police","9999","ROP"), H("🇯🇴","Jordan · Police","911","PSD"),
    H("🇱🇧","Lebanon · Police","112","ISF"), H("🇮🇱","Israel · Police","100","Police"),
    H("🇵🇸","Palestine · Police","100","Police"), H("🇮🇶","Iraq · Police","104","Police"),
    H("🇮🇷","Iran · Police","110","Police"), H("🇹🇷","Turkiye · Police","155","Police"),
    H("🇪🇬","Egypt · Police","122","Police"), H("🇲🇦","Morocco · Police","19","DGSN"),
    H("🇩🇿","Algeria · Police","17","Police"), H("🇹🇳","Tunisia · Police","197","Police"),
    H("🇱🇾","Libya · Police","1515","Police"), H("🇸🇩","Sudan · Police","999","Police"),
    H("🇪🇹","Ethiopia · Police","991","Police"), H("🇰🇪","Kenya · Police","999 / 112","Police"),
    H("🇹🇿","Tanzania · Police","112","Police"), H("🇺🇬","Uganda · Police","112","Police"),
    H("🇷🇼","Rwanda · Police","112","Police"), H("🇳🇬","Nigeria · EFCC","efcc.gov.ng","EFCC"),
    H("🇬🇭","Ghana · Police","191 / 18555","GPS"), H("🇨🇮","Cote dIvoire · Police","170 / 110","Police"),
    H("🇸🇳","Senegal · Police","17","Police"), H("🇨🇲","Cameroon · Police","117","Police"),
    H("🇿🇦","South Africa · Police","10111","SAPS"), H("🇳🇦","Namibia · Police","10111","Police"),
    H("🇧🇼","Botswana · Police","999","BPS"), H("🇿🇼","Zimbabwe · Police","995","ZRP"),
    H("🇿🇲","Zambia · Police","991","Police"), H("🇲🇿","Mozambique · Police","119","PRM"),
    H("🇦🇴","Angola · Police","113","Police"), H("🇨🇩","DR Congo · Police","112","Police"),
    H("🇧🇷","Brazil · Police","190","Policia"), H("🇦🇷","Argentina · Police","911","Policia"),
    H("🇨🇱","Chile · Carabineros","133","Carabineros"), H("🇵🇪","Peru · Police","105","PNP"),
    H("🇨🇴","Colombia · Police","123","Policia"), H("🇻🇪","Venezuela · Police","911","Policia"),
    H("🇪🇨","Ecuador · ECU 911","911","ECU 911"), H("🇧🇴","Bolivia · Police","110","Policia"),
    H("🇵🇾","Paraguay · Police","911","Policia"), H("🇺🇾","Uruguay · Police","911","Policia"),
    H("🇬🇾","Guyana · Police","911","Police"), H("🇸🇷","Suriname · Police","115","Police"),
    H("🇰🇿","Kazakhstan · Police","102","Police"), H("🇺🇿","Uzbekistan · Police","102","Police"),
    H("🇰🇬","Kyrgyzstan · Police","102","Police"), H("🇹🇯","Tajikistan · Police","102","Police"),
    H("🇹🇲","Turkmenistan · Police","102","Police"), H("🇦🇿","Azerbaijan · Police","102","Police"),
    H("🇦🇲","Armenia · Police","102","Police"), H("🇬🇪","Georgia · Police","112","Police"),
    H("🇪🇺","EU · Consumer Protection","europa.eu","EU CPC")
  ];
})();
