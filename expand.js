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
    student: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    africa: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
    brazil: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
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
    vpn: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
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
  // Latest full-year official / agency cycle shown as 2025 (as of late 2026 UI)
  window.SI_RANKING = [
    { rank: "#1", flag: "🇺🇸", country: "USA", amount: "$13.8B", usd: 13800, meta: "FTC Sentinel 2025 · USD", focus: "Investment, imposters, smishing" },
    { rank: "#2", flag: "🇬🇧", country: "United Kingdom", amount: "$1.55B", usd: 1550, meta: "UK Finance 2025 · ≈ USD", focus: "APP fraud, safe-account spoofs" },
    { rank: "#3", flag: "🇦🇺", country: "Australia", amount: "$1.42B", usd: 1420, meta: "NASC 2025 · ≈ USD", focus: "Investment platforms, remote access" },
    { rank: "#4", flag: "🇮🇳", country: "India", amount: "$1.28B", usd: 1280, meta: "I4C 2025 · ≈ USD", focus: "OTP fraud, fake apps, investments" },
    { rank: "#5", flag: "🇧🇷", country: "Brazil", amount: "$980M", usd: 980, meta: "PIX / banking 2025 · ≈ USD", focus: "PIX social engineering" },
    { rank: "#6", flag: "🇸🇬", country: "Singapore", amount: "$680M", usd: 680, meta: "SPF 2025 · ≈ USD", focus: "Job tasks, investment apps, crypto" },
    { rank: "#7", flag: "🇰🇷", country: "South Korea", amount: "$650M", usd: 650, meta: "KNPA 2025 · ≈ USD", focus: "Voice phishing, loan scams" },
    { rank: "#8", flag: "🇩🇪", country: "Germany", amount: "$560M", usd: 560, meta: "BKA 2025 · ≈ USD", focus: "CEO fraud, invoice redirect" },
    { rank: "#9", flag: "🇯🇵", country: "Japan", amount: "$510M", usd: 510, meta: "NPA 2025 · ≈ USD", focus: "Voice phishing, remittance fraud" },
    { rank: "#10", flag: "🇫🇷", country: "France", amount: "$500M", usd: 500, meta: "Perceval 2025 · ≈ USD", focus: "Bank spoofs, phishing" },
    { rank: "#11", flag: "🇨🇦", country: "Canada", amount: "$490M", usd: 490, meta: "CAFC 2025 · ≈ USD", focus: "Investment, romance, phishing" },
    { rank: "#12", flag: "🇮🇹", country: "Italy", amount: "$410M", usd: 410, meta: "Polizia Postale 2025 · ≈ USD", focus: "Phishing, fake support" },
    { rank: "#13", flag: "🇪🇸", country: "Spain", amount: "$380M", usd: 380, meta: "Policía 2025 · ≈ USD", focus: "Investment, romance" },
    { rank: "#14", flag: "🇲🇾", country: "Malaysia", amount: "$370M", usd: 370, meta: "PDRM CCID 2025 · ≈ USD", focus: "APK malware, fake investments" },
    { rank: "#15", flag: "🇳🇱", country: "Netherlands", amount: "$330M", usd: 330, meta: "Fraudehelpdesk 2025 · ≈ USD", focus: "Bank helpdesk spoofs" },
    { rank: "#16", flag: "🇦🇪", country: "UAE", amount: "$300M", usd: 300, meta: "eCrime 2025 · ≈ USD", focus: "Investment / gold yield pitches" },
    { rank: "#17", flag: "🇳🇬", country: "Nigeria / W.Africa", amount: "$275M", usd: 275, meta: "EFCC 2025 · ≈ USD", focus: "BEC, romance, recovery scams" },
    { rank: "#18", flag: "🇭🇰", country: "Hong Kong", amount: "$270M", usd: 270, meta: "HK Police cyber 2025 · ≈ USD", focus: "Deepfake meetings, investment" },
    { rank: "#19", flag: "🇿🇦", country: "South Africa", amount: "$255M", usd: 255, meta: "SABRIC 2025 · ≈ USD", focus: "SIM swap, banking fraud" },
    { rank: "#20", flag: "🇲🇽", country: "Mexico", amount: "$235M", usd: 235, meta: "Condusef 2025 · ≈ USD", focus: "Phishing, fake support" },
    { rank: "#21", flag: "🇮🇩", country: "Indonesia", amount: "$225M", usd: 225, meta: "Patroli Siber 2025 · ≈ USD", focus: "Loan apps, phishing" },
    { rank: "#22", flag: "🇹🇭", country: "Thailand", amount: "$215M", usd: 215, meta: "RTP 2025 · ≈ USD", focus: "Call center / mule accounts" },
    { rank: "#23", flag: "🇵🇭", country: "Philippines", amount: "$205M", usd: 205, meta: "PNP ACG 2025 · ≈ USD", focus: "Investment, job scams" },
    { rank: "#24", flag: "🇳🇿", country: "New Zealand", amount: "$175M", usd: 175, meta: "CERT NZ 2025 · ≈ USD", focus: "Investment, remote access" }
  ];

  // Media images (topic-matched)
  var mediaImgs = [
    IMG.deepfake, IMG.nft, IMG.smsphone, IMG.phone, IMG.bank, IMG.job, IMG.romance, IMG.alert,
    IMG.airdrop, IMG.family, IMG.student, IMG.tax, IMG.invest, IMG.money,
    IMG.qr, IMG.card, IMG.hacker, IMG.social, IMG.email, IMG.romance
  ];
  (window.SI_MEDIA || []).forEach(function (m, i) { m.img = mediaImgs[i % mediaImgs.length]; });

  function enrichMedia(id, o) {
    var m = (window.SI_MEDIA || []).find(function (x) { return x.id === id; });
    if (!m) return;
    if (o.img) m.img = o.img;
    if (o.tip) m.tip = o.tip;
    m.summary = o.summary;
    m.script = o.script;
    m.detail = o.detail;
    m.flagsZh = o.flagsZh;
    m.flagsEn = o.flagsEn;
    m.actionsZh = o.actionsZh;
    m.actionsEn = o.actionsEn;
    m.source = o.source;
  }

  enrichMedia(1, {
    img: IMG.deepfake,
    tip: T("真实案例参考：香港 Arup 换脸会议 · 大额必须带外确认", "Case ref: HK Arup deepfake meeting · out-of-band for large wires"),
    summary: T(
      "骗子用 AI 换脸/换声，伪装成公司 CFO、老板或供应商，在多人视频会议中下达紧急转账指令。画面口型同步、背景像真办公室，财务人员在“保密并购/限时付款”压力下绕过复核，一次损失可达数千万美元。",
      "AI deepfake video/voice impersonates a CFO, boss, or vendor on multi-person calls and orders urgent wires. Lip-sync and office backdrops look real; secrecy and deadlines bypass dual control—losses can hit tens of millions USD."
    ),
    script: T(
      "【会议话术】“今天这笔跨境并购定金必须今晚付清，律师在线等收款确认，先别告诉其他同事。”\n【施压】“你拖一分钟，整单就黄了，责任记你头上。”\n【切断核实】“我正在另一个会议室，别打我常用手机，用我刚发的临时号。”",
      "[Meeting] 'The M&A deposit must clear tonight—counsel is waiting. Do not tell other staff yet.'\n[Pressure] 'Every minute risks the deal—this sits on you.'\n[Block verify] 'I'm in another room—don't call my usual phone; use this temp number.'"
    ),
    detail: T(
      "【背景】公开报道的香港工程顾问公司 Arup 案中，员工在视频会议中面对“多名熟悉高管”画面，按指令转出约 2 亿港元级别资金，事后确认对方为深度伪造。全球企业财务、家族办公室、跨境贸易都在复制同类攻击。\n\n【作案链路】1. 搜集公开演讲/社媒视频训练换脸；2. 伪造日程邀请或劫持邮箱；3. 多人会中下达大额付款；4. 要求保密、改用新账户、缩短审批；5. 钱进入洗钱链后失联。\n\n【如何识破】大额必须用通讯录里的已知号码回拨；超阈值强制双人审批+延迟窗口；视频可要求随机手势/现场读一串词；“保密别告诉财务主管”本身就是红旗。\n\n【已转账】立刻联系银行申请召回/冻结；保全会议录像、邮件与收款账户；向警方与反诈热线报案；提防付费“追回公司”。\n\n【制度建议】财务通讯录只存官方号；禁止仅凭视频/即时消息改收款账户；定期演练 deepfake 场景。",
      "Background: Public Arup HK reporting describes staff wiring ~HK$200M after a multi-person deepfake meeting. Similar plays now target corporates and family offices worldwide.\n\nKill chain: Train on public video → spoof calendar/email → urgent multi-person wire order → secrecy + new bank details → laundering.\n\nSpot it: Callback on known numbers; dual-approve + delay over threshold; live random gestures; secrecy-to-bypass-controls is hostile.\n\nIf paid: bank recall/freeze, preserve evidence, report, ignore recovery fees.\n\nControls: official phone book only; never change payee details by video alone; drill deepfake scenarios."
    ),
    flagsZh: ["视频里催大额且要求对内保密", "临时改收款账户或律师监管户", "不让你打回常用官方电话", "口型/光线偶有迟滞但仍很像本人"],
    flagsEn: ["Large wire + internal secrecy", "Sudden new payee / counsel account", "Blocks callback to known official numbers", "Almost-real face with occasional lag"],
    actionsZh: ["挂断会议，用通讯录回拨真老板/CFO", "冻结该笔支付指令，走双人审批", "要求当面或第二次通道确认后再付", "把案例发到财务群做培训"],
    actionsEn: ["Leave the call; dial known CFO/boss numbers", "Freeze the payment; dual-approve", "Require second-channel confirmation", "Share this drill with finance teams"],
    source: "Public Arup HK deepfake reporting / enterprise fraud advisories"
  });

  enrichMedia(2, {
    img: IMG.nft,
    tip: T("真实手法：假日息盘 + 无限授权 · 拒签陌生 approve", "Real play: yield bait + unlimited approve · refuse unknown approvals"),
    summary: T(
      "社交私信或假 App 承诺“日息/稳赚”，诱导连接钱包并签署 approve / setApprovalForAll。一次危险签名后，合约可抽干代币与 NFT，页面仍显示假盈利吸引加仓。",
      "DMs or fake apps promise daily yield, then ask wallet connect + approve / setApprovalForAll. One bad signature lets a contract drain tokens/NFTs while a fake P&L lures more deposits."
    ),
    script: T(
      "“平台日息 2%，先授权 USDT 才能领取收益。”\n“白名单 mint 只开 30 分钟，连接钱包确认。”\n“出金要先缴 Gas / 解冻税，再授权一次就到账。”",
      "'2% daily—approve USDT to claim yield.'\n'Whitelist mint open 30 minutes—connect to confirm.'\n'Withdrawal needs gas/unfreeze tax—one more approval.'"
    ),
    detail: T(
      "【背景】链上授权骗局在全球加密社区反复爆发：仿冒交易所、假质押池、假 NFT mint。骗子不需要你的私钥，只要你点过“允许花费”。\n\n【链路】引流谈收益 → 连接钱包 → 恶意签名 → 资产转移 → 继续索要“解冻费”。\n\n【识破】官方不会私信给你“稳赚日息”；签名弹窗若出现无限额度/管理全部 NFT，直接拒；只用官网书签进入。\n\n【中招】立刻 revoke 授权；转移剩余资产到新钱包；保留交易哈希报案；提防二次追回骗局。",
      "Background: Approval drains recur via fake CEX clones, yield pools, and NFT mints—no seed phrase needed if you clicked Allow.\n\nChain: Yield bait → connect → malicious approve → drain → unfreeze fee.\n\nSpot: No DM guaranteed yield; refuse unlimited / setApprovalForAll to strangers; official bookmarks only.\n\nIf hit: revoke, move leftovers, keep tx hashes, report, ignore recovery fees."
    ),
    flagsZh: ["日息/保本高收益承诺", "要求 approve 无限额度", "链接来自私信或仿冒域名", "出金前又要“税/Gas”授权"],
    flagsEn: ["Guaranteed daily yield", "Unlimited approve request", "DM or lookalike domain", "Extra tax/gas approval before withdraw"],
    actionsZh: ["拒绝签名；从官网进入", "用小号/硬件钱包隔离", "定期检查并 revoke 授权", "已授权立刻撤销并转移剩余资产"],
    actionsEn: ["Refuse; use official sites only", "Isolate with burner/hardware wallets", "Audit and revoke approvals regularly", "If approved: revoke and move leftovers now"],
    source: "Chain explorers / NFT phishing advisories"
  });

  enrichMedia(3, {
    img: IMG.smsphone,
    tip: T("真实案例：假 USPS/DHL 小额钓鱼 · 官网查件", "Real case: fake USPS/DHL fee smishing · official tracking only"),
    summary: T(
      "骗子群发“包裹欠运费/地址不全/关税待缴”短信，仿冒快递站盗卡并绑定 Apple Pay / Google Pay。金额常只有零点几美元以降低警惕。",
      "Mass texts claim unpaid shipping or customs duty. Fake courier pages steal cards and bind Apple/Google Pay. Tiny $0.xx fees lower suspicion."
    ),
    script: T(
      "USPS: 地址不全，12 小时内付 $0.79 否则退回：https://usps-rediivery.help/xx\nDHL: 海关税费未付：https://dhl-tax-pay.net/xx\n随后：“点开过链接请发验证码解冻账户。”",
      "USPS: Incomplete address—pay $0.79 in 12h: https://usps-rediivery.help/xx\nDHL: Duty unpaid: https://dhl-tax-pay.net/xx\nFollow-up: 'You opened the link—send the OTP to unfreeze.'"
    ),
    detail: T(
      "【背景】FTC 与运营商持续警示 smishing。骗子伪造 USPS/UPS/FedEx/DHL/Amazon/E-ZPass，用短链收卡号并截获钱包绑定验证码。\n\n【链路】恐吓短信 → 仿冒站收卡 → 绑数字钱包 → 境外盗刷 → 假银行风控再骗验证码。\n\n【识破】官方不用陌生短链收运费；运单号应在官网自查；注意拼写错误域名。\n\n【已中招】冻结换卡、重置 Apple/Google Pay、报案；提防付费追回。\n\n【习惯】快递只走官方 App；家庭群互提醒；给长辈开短信过滤。",
      "Background: FTC/carriers warn on courier smishing with lookalike fee pages and wallet binding.\n\nChain: Fear SMS → clone site → card + wallet OTP → overseas spend → fake bank desk.\n\nSpot: No fee via random short links; track on official sites; typo domains.\n\nIf hit: freeze/replace card, reset wallets, report; ignore recovery fees.\n\nHabit: official apps only; warn family; SMS filters for elders."
    ),
    flagsZh: ["短信短链要运费/关税", "金额极小却很急", "域名拼写异常", "又来电要验证码"],
    flagsEn: ["SMS fee short link", "Tiny urgent amount", "Typo domain", "Follow-up OTP ask"],
    actionsZh: ["不点链接，官网/官方 App 查件", "已输卡：冻结换卡并解绑钱包", "截图报案", "提醒家人默认当诈骗"],
    actionsEn: ["No tap—official track only", "If card entered: freeze/replace + reset wallets", "Screenshot and report", "Tell family: treat as scam"],
    source: "FTC smishing / carrier / courier warnings"
  });

  enrichMedia(4, {
    img: IMG.phone,
    tip: T("东南亚高发：聊天 APK 木马盗刷 · 只用官方商店", "SEA surge: chat APK trojans · official stores only"),
    summary: T(
      "WhatsApp/Telegram 传来的“贷款/兼职/政府援助”安装包常带无障碍服务与短信权限，可静默截获 OTP、自动操作网银，过夜把账户转空。",
      "APKs sent as loans/jobs/aid via chat often grab Accessibility + SMS rights, intercept OTPs, drive banking apps, and empty accounts overnight."
    ),
    script: T(
      "“这个兼职 App 才能领任务，点安装包。”\n“援助金要装官方核验 APK。”\n“银行升级补丁，外面下载更快。”",
      "'Install this job APK to claim tasks.'\n'Aid payout needs the official verify APK.'\n'Bank patch—sideload is faster.'"
    ),
    detail: T(
      "【背景】马来西亚、印尼、菲律宾等地警方多次通报：聊天侧载 APK 是账户被盗主路径之一。木马申请无障碍/短信后可远程点转账。\n\n【链路】私信发包 → 忽略商店警告强装 → 开危险权限 → 截 OTP → 自动转账。\n\n【识破】银行/政府不会用聊天发 APK；任何要无障碍权限的“兼职”都极危。\n\n【中招】拔网/开飞行、改密码、银行冻结、卸载未知应用、查无障碍列表、报案。",
      "Background: SEA police repeatedly flag chat-sideloaded APKs as a top drain path via Accessibility/SMS abuse.\n\nChain: Chat APK → force install → dangerous permissions → OTP theft → auto transfer.\n\nSpot: Banks/gov never ship APKs in chat; Accessibility for a 'job app' is hostile.\n\nIf hit: airplane mode, change passwords, freeze banks, remove apps, audit Accessibility, report."
    ),
    flagsZh: ["聊天直接发 .apk", "要求无障碍/短信/设备管理权限", "非官方商店来源", "安装后马上要验证码"],
    flagsEn: [".apk from chat", "Accessibility/SMS/device-admin ask", "Outside official stores", "OTP request right after install"],
    actionsZh: ["拒绝安装；只用 Play/官方商店", "定期检查无障碍与短信权限", "已装：卸载并冻结账户", "家人手机关闭“未知来源”"],
    actionsEn: ["Refuse; Play/official stores only", "Audit Accessibility/SMS often", "If installed: remove + freeze accounts", "Disable unknown sources on family phones"],
    source: "ASEAN cybercrime / PDRM CCID style advisories"
  });

  enrichMedia(5, {
    img: IMG.bank,
    tip: T("经典话术：转“安全账户”保资金 · 挂断回拨卡面电话", "Classic: move to 'safe account' · hang up, dial number on card"),
    summary: T(
      "冒充银行/警方称账户涉案，要求把钱转到所谓“安全账户/核查账户”。真实银行与警方不会让你主动转出资金做“保护”。",
      "Fake bank/police claim your account is involved in a crime and push a 'safe/escrow' transfer. Real banks and police never ask you to move money 'for protection'."
    ),
    script: T(
      "“你的卡被用于洗钱，立刻转至安全账户配合调查，不许挂断、不许告诉家人。”\n“我是XX银行风控，验证码发我做解冻。”",
      "'Your card is tied to money laundering—transfer to the safe account now. Do not hang up or tell family.'\n'I'm bank risk control—text me the OTP to unfreeze.'"
    ),
    detail: T(
      "【背景】多国反诈中心把“安全账户”列为最高频话术。骗子改号显示成银行客服，制造被捕恐惧，指挥网银操作。\n\n【链路】恐吓来电 → 禁止核实 → 远程指导转账/买加密货币 → 销毁证据。\n\n【识破】挂断；用卡背面/官网电话回拨；警方不会电话收保证金或要你转安全户。\n\n【已转】马上银行止付；保留通话记录报案。",
      "Background: Anti-fraud centers flag 'safe account' as a top script with spoofed bank caller ID.\n\nChain: Fear call → block verification → coach wire/crypto → cover tracks.\n\nSpot: Hang up; dial the number on your card; police never phone-demand safe-account transfers.\n\nIf paid: stop-payment with bank; report with call logs."
    ),
    flagsZh: ["要你转到安全/核查账户", "不许挂断、不许告诉家人", "索要验证码", "来电显示像银行但回拨不通"],
    flagsEn: ["Safe/escrow account demand", "No hang-up / no tell family", "Asks for OTP", "Looks like bank ID but callback fails"],
    actionsZh: ["马上挂断，打卡面官方电话", "不转任何“安全账户”", "不告知任何验证码", "已转账立刻止付报案"],
    actionsEn: ["Hang up; dial number on card", "Never transfer to a 'safe account'", "Never share OTP", "If sent: stop-payment and report"],
    source: "National anti-fraud hotline playbooks"
  });

  enrichMedia(6, {
    img: IMG.job,
    tip: T("刷单/垫资兼职全是骗 · 正规工作先发工资", "Task/prepaid 'jobs' are scams · real jobs pay you first"),
    summary: T(
      "“点赞返利、刷单、垫付货款再提成”要求先充值或垫资，前期小额打回建立信任，加码后无法提现，甚至继续勒索“解冻费”。",
      "Like-for-pay / fake shopping tasks demand prepaid top-ups. Small early payouts build trust, then larger deposits get stuck behind 'unfreeze' fees."
    ),
    script: T(
      "“先做三单熟悉流程，本金秒回。”\n“系统卡单，再垫一笔才能全部提出。”\n“你已违约，不补差额就报警。”",
      "'Three trial tasks—principal returns instantly.'\n'System stuck—top up once more to withdraw all.'\n'You breached—pay the gap or we call police.'"
    ),
    detail: T(
      "【背景】全球兼职群、Telegram 频道充斥刷单盘。本质是庞氏现金流，不是工作。\n\n【链路】小甜头 → 加大投入 → 无法提现 → 解冻/保证金勒索。\n\n【识破】工作应先发薪或签正规合同，不该让你先垫钱；平台越急越假。\n\n【中招】停损、保留聊天与转账记录、报案；不要再付解冻费。",
      "Background: Task-job groups are cash-flow traps, not employment.\n\nChain: Small wins → bigger prepaid → blocked withdraw → unfreeze ransom.\n\nSpot: Real jobs pay you; they don't demand advances.\n\nIf hit: stop paying, keep chats/receipts, report; no unfreeze fees."
    ),
    flagsZh: ["先垫资才能做任务", "前期秒回后期卡提现", "要解冻费/保证金", "威胁报警或公开隐私"],
    flagsEn: ["Must prepay to work", "Early instant returns then blocked cashout", "Unfreeze/bond fees", "Threatens police or doxxing"],
    actionsZh: ["拒绝任何垫资兼职", "已付：立刻停损报案", "不要继续交解冻费", "把话术转发家人群"],
    actionsEn: ["Refuse any prepaid job", "If paid: stop-loss and report", "Do not pay unfreeze fees", "Forward the script to family"],
    source: "Global job-scam / FTC fake job warnings"
  });

  enrichMedia(7, {
    img: IMG.romance,
    tip: T("甜言蜜语后要转账=止损线 · 未见过面不汇款", "Money after romance = cut line · no wire before meeting IRL"),
    summary: T(
      "长期网恋建立信任后，以投资带单、海关扣货、医疗急救、军饷手续费为由反复要钱。照片常盗用真人，拒绝视频或只用深度伪造短视频。",
      "After long online romance, scammers ask repeatedly for investment tips, customs fees, medical emergencies, or military paperwork. Photos are stolen; live video is refused or deepfaked."
    ),
    script: T(
      "“我在海外做黄金/加密，你先入金我带你赚。”\n“包裹被扣，先帮我付清关费，到了十倍还你。”\n“别告诉你家人，他们不会理解我们。”",
      "'I'm trading gold/crypto overseas—deposit and I'll grow it.'\n'Parcel stuck in customs—pay clearance, I'll repay 10x.'\n'Don't tell your family—they won't understand us.'"
    ),
    detail: T(
      "【背景】多国损失榜上，情感诈骗人均损失常高于普通钓鱼。目标常是中年与长辈。\n\n【链路】匹配心动 → 快速亲密 → 转投资/急难 → 阻断家人核实 → 二次追回骗局。\n\n【识破】未见过面不转账；任何“保密别告诉家人”都危险；要求视频通话随机动作。\n\n【止损】切断汇款、告知亲友、报案、提防假律师追回。",
      "Background: Romance scams often beat average phishing loss per victim, targeting midlife and elders.\n\nChain: Match → fast intimacy → invest/emergency asks → block family checks → recovery scam.\n\nSpot: No money before meeting; secrecy from family is hostile; demand live random gestures.\n\nStop-loss: cut wires, tell relatives, report, ignore fake recovery lawyers."
    ),
    flagsZh: ["快速亲密却拒见真面", "涉及投资/清关/军饷手续费", "要求对家人保密", "只给照片或短视频"],
    flagsEn: ["Fast intimacy, no real meeting", "Invest/customs/military fee asks", "Secrecy from family", "Photos/clips only"],
    actionsZh: ["金钱话题立刻止损", "拉家人一起判断", "保留证据报案", "拒付任何追回手续费"],
    actionsEn: ["Stop at first money ask", "Involve family", "Keep evidence and report", "Refuse recovery fees"],
    source: "Interpol / FTC romance scam notices"
  });

  enrichMedia(8, {
    img: IMG.alert,
    tip: T("全屏病毒弹窗是网页假警报 · Esc/强制退出", "Fullscreen 'virus' alerts are fake webpages · Esc / force-quit"),
    summary: T(
      "恶意页滥用浏览器全屏 API，播放警笛并显示“微软/苹果客服电话”，诱导安装远程工具或购买礼品卡。这不是系统底层警报。",
      "Malicious pages abuse the browser fullscreen API with sirens and fake Microsoft/Apple numbers, pushing remote tools or gift cards. It is not an OS-level alert."
    ),
    script: T(
      "“你的电脑已被黑客入侵，立刻拨打屏幕上的电话。”\n“不要关机，否则资料全毁。安装支援工具接受检测。”",
      "'Your PC is hacked—call the number on screen now.'\n'Do not shut down or files are wiped. Install the support tool.'"
    ),
    detail: T(
      "【背景】Tech support scam 在英美澳加长期高发。全屏页只是网页，Esc 或任务管理器可退出。\n\n【链路】钓鱼站全屏 → 恐吓电话 → 远程控制 → 假退款/礼品卡/安全账户。\n\n【处置】Esc 或强制退出浏览器；不要拨弹窗号码；不装 AnyDesk/TeamViewer；清浏览器恶意扩展。",
      "Background: Tech-support scams stay high in US/UK/AU/CA. Fullscreen pages are just webpages—Esc or force-quit.\n\nChain: Fullscreen scare → call → remote tool → fake refund/gift card/safe account.\n\nDo: Esc/force-quit; never dial popup numbers; refuse remote tools; remove bad extensions."
    ),
    flagsZh: ["网页全屏+警笛+假客服号", "要求安装远程软件", "索要礼品卡", "不许关机/挂断"],
    flagsEn: ["Fullscreen siren + fake support number", "Remote-tool demand", "Gift-card ask", "Forbids shutdown/hang-up"],
    actionsZh: ["按 Esc 或强制退出浏览器", "不拨屏幕上的电话", "不装远程工具", "用官网支持渠道"],
    actionsEn: ["Esc or force-quit browser", "Do not dial on-screen numbers", "Refuse remote tools", "Use official support only"],
    source: "Microsoft / consumer tech-support scam advisories"
  });

  enrichMedia(9, {
    img: IMG.airdrop,
    tip: T("蓝标转发也可能是钓鱼 · 空投用小号钱包", "Even blue-check reposts can phish · airdrops on burners only"),
    summary: T(
      "仿冒项目方/KOL 发放“空投领取”链接，连接后签名盗授权。蓝标账号也可能被盗或被引用误导，不能当作安全证明。",
      "Fake project/KOL airdrop links seek wallet connects and drain signatures. Compromised or quote-tweeted blue checks are not proof of safety."
    ),
    script: T(
      "“官方空投通道，先到先得，连接钱包领取。”\n“蓝标已转发，错过归零。”",
      "'Official airdrop—connect wallet to claim, FCFS.'\n'Blue check reposted—miss it and it goes to zero.'"
    ),
    detail: T(
      "【背景】每个热门 mint/空投周期都会出现批量钓鱼站与盗号官推。\n\n【防护】只用官网/官博置顶；小号钱包交互；拒绝不明签名；硬件钱包冷存储主资产。",
      "Background: Every hot airdrop/mint wave spawns phishing sites and hijacked official accounts.\n\nDefense: Official pinned links only; burner wallets; refuse odd signatures; keep main funds cold."
    ),
    flagsZh: ["倒计时恐吓错过归零", "链接不在官网置顶", "要求危险授权", "仅靠蓝标背书"],
    flagsEn: ["FOMO countdown", "Link not on official pin", "Dangerous approval", "Blue-check as sole proof"],
    actionsZh: ["核验官网置顶链接", "用小号领空投", "拒签不明权限", "主资产冷钱包隔离"],
    actionsEn: ["Verify official pins", "Claim on burners", "Refuse odd approvals", "Keep main funds cold"],
    source: "Crypto phishing / platform security notes"
  });

  enrichMedia(10, {
    img: IMG.family,
    tip: T("“爸妈我被抓了先打钱”先回拨原号 · 设家庭暗号", "'Mom/Dad I'm in trouble—wire now' → call their known number · set a family code"),
    summary: T(
      "骗子冒充子女/亲友紧急借钱、缴保释金或付医疗费，并要求保密。先打对方常用号码核实，家庭约定安全暗号可瞬间拆穿。",
      "Impostors pose as kids/relatives needing bail or medical money under secrecy. Call their usual number first; a family safe word breaks the play instantly."
    ),
    script: T(
      "“妈，我出车祸/被扣了，别告诉爸爸，先转一笔到这个账户。”\n“律师说必须保密，否则加重处罚。”",
      "'Mom, I crashed / I'm detained—don't tell Dad, wire this account.'\n'The lawyer says keep it secret or penalties get worse.'"
    ),
    detail: T(
      "【背景】“亲友急救”与“孙子绑架/律师”话术在多国长辈群体高发，常结合改号与 AI 变声。\n\n【做法】任何紧急汇款先打原号；家庭设暗号；不向来电新号转账。",
      "Background: Family-emergency and grandparent scripts hit elders hard, often with spoofing or AI voice.\n\nDo: Callback on known numbers; set a safe word; never wire to a new cold number."
    ),
    flagsZh: ["紧急汇款且要求保密", "换了新号码联系", "不让打给其他家人", "声音像但细节对不上"],
    flagsEn: ["Urgent wire + secrecy", "New phone number", "Blocks calling other relatives", "Voice close but details off"],
    actionsZh: ["挂断，打通讯录原号", "问家庭安全暗号", "不向陌生账户转账", "把规则告诉家中长辈"],
    actionsEn: ["Hang up; dial the known number", "Ask the family safe word", "No wires to strange accounts", "Brief elders on the rule"],
    source: "FTC elder / family emergency scam alerts"
  });

  enrichMedia(11, {
    img: IMG.student,
    tip: T("使领馆不会电话办案收保证金 · 拒绝转账", "Embassies don't phone-run cases for bail · refuse transfers"),
    summary: T(
      "冒充警察、检察院、海关或使领馆，称护照/身份涉案，要求转“保证金/解冻金”到指定账户，并全程视频监控不准挂断。",
      "Fake police/prosecutors/customs/embassy claim your ID is in a case and demand bail/unfreeze wires while keeping you on a monitored video call."
    ),
    script: T(
      "“你的护照被用于跨境洗钱，立刻转保证金配合调查，禁止联系家人。”\n“这是使领馆专线，不转就发布红色通缉。”",
      "'Your passport was used in cross-border laundering—wire bail now, no family contact.'\n'This is the embassy line—pay or we issue a red notice.'"
    ),
    detail: T(
      "【背景】“公检法/海关/使领馆”电话诈骗是华人社群经典高损骗局。真机关不会用电话收保证金。\n\n【处置】挂断；打当地官方派出所/使领馆公开电话核实；不转账、不加所谓办案群。",
      "Background: Fake police/customs/embassy calls remain high-loss in diaspora communities. Real agencies do not collect bail by phone.\n\nDo: Hang up; call published local/embassy numbers; no wires; leave fake case groups."
    ),
    flagsZh: ["电话称涉案要保证金", "禁止挂断/告知家人", "要求加视频或转账群", "威胁通缉/取消护照"],
    flagsEn: ["Phone bail demand", "No hang-up / no family", "Forces video or transfer group", "Threatens warrant/passport cancel"],
    actionsZh: ["立刻挂断", "打公开官方电话核实", "拒绝任何保证金转账", "保存号码证据报案"],
    actionsEn: ["Hang up immediately", "Verify via published official numbers", "Refuse any bail wire", "Save evidence and report"],
    source: "Police / embassy anti-fraud notices"
  });

  enrichMedia(12, {
    img: IMG.tax,
    tip: T("退税/补税短信链接不要点 · 走 irs.gov 等官网", "Ignore tax refund/owe SMS links · use official portals only"),
    summary: T(
      "冒充税务局发送“退税到账/欠税将被起诉”短信或邮件，链接盗取身份与支付信息，或诱导礼品卡/加密货币缴税。",
      "Fake tax texts/emails claim refunds or lawsuits, steal ID/payment data via links, or push gift-card/crypto 'tax payments'."
    ),
    script: T(
      "“您有未领退税，24 小时内点此领取。”\n“欠税将逮捕，用比特币/礼品卡立即缴清。”",
      "'Unclaimed refund—claim within 24h.'\n'Tax debt warrant—pay Bitcoin/gift cards now.'"
    ),
    detail: T(
      "【背景】IRS 等税务机关明确：不会要求礼品卡或加密货币缴税，也不会用威胁逮捕的短信催收。\n\n【做法】只通过官方域名查询；删除陌生退税链接；已填信息则冻卡改密报案。",
      "Background: IRS and peers state they never collect via gift cards/crypto or arrest-threat SMS.\n\nDo: Official domains only; delete odd refund links; if data entered, freeze cards, change passwords, report."
    ),
    flagsZh: ["短信邮件要礼品卡/加密缴税", "威胁逮捕倒计时", "非官方短链", "索要完整身份与银行卡"],
    flagsEn: ["Gift card/crypto tax ask", "Arrest countdown", "Non-official short link", "Full ID + bank harvest"],
    actionsZh: ["不点链接", "上官网自查", "拒绝礼品卡缴税", "中招后冻卡报案"],
    actionsEn: ["No tap", "Check official portal", "Refuse gift-card tax pays", "If hit: freeze and report"],
    source: "IRS / national tax authority scam alerts"
  });

  enrichMedia(13, {
    img: IMG.invest,
    tip: T("FTC：2025 美欺诈损失约 $13.8B · 投资类居首", "FTC: ~$13.8B U.S. fraud losses in 2025 · investment leads"),
    summary: T(
      "美国 FTC 披露近年欺诈举报损失约 125 亿美元量级，投资骗局（含加密与假券商 App）占最大一块，其次为各类冒充诈骗。不可逆支付方式损失最难追回。",
      "FTC reporting puts recent U.S. fraud losses near $12.5B, with investment (incl. crypto/clone brokers) the largest slice, then imposters. Irreversible rails are hardest to recover."
    ),
    script: T(
      "“保本月收益 20%，内部额度今天截止。”\n“先小额试试，马上给你看盈利截图。”",
      "'Guaranteed 20% monthly—allocation closes today.'\n'Try a small deposit—here's your profit screenshot.'"
    ),
    detail: T(
      "【数据解读】投资类人均损失远高于购物诈骗；引流常来自社交广告与仿冒客服。\n\n【防护】查牌照；拒绝保本高息；不通过私信入金；被骗后走 ReportFraud.ftc.gov 并通知银行/交易所。\n\n【分享点】把 $12.5B 与“投资居首”做成家庭提醒：高收益承诺默认诈骗。",
      "Readout: Investment median losses dwarf shopping fraud; ads and clone apps feed the funnel.\n\nDefense: License checks; refuse guaranteed yield; no DM deposits; report at ReportFraud.ftc.gov and alert banks/exchanges.\n\nShare line: $12.5B + investment-first = treat yield promises as hostile."
    ),
    flagsZh: ["保本高息", "私信/广告引流入金", "出金要先缴税/解冻", "客服只在 App 内聊天"],
    flagsEn: ["Guaranteed high yield", "Ad/DM deposit funnel", "Tax/unfreeze before withdraw", "Support only inside the app"],
    actionsZh: ["拒绝保本承诺", "独立核实牌照", "被骗上报 FTC 并冻账户", "把数据分享给家人"],
    actionsEn: ["Refuse guaranteed yield", "Verify licenses independently", "Report to FTC and freeze accounts", "Share the stats with family"],
    source: "FTC Consumer Sentinel / ReportFraud.ftc.gov"
  });

  enrichMedia(14, {
    img: IMG.money,
    tip: T("UK Finance：授权推送支付（APP）欺诈损失巨大 · 先核实再付", "UK Finance: APP fraud losses stay huge · verify before you pay"),
    summary: T(
      "英国授权推送支付（APP）欺诈指受害人被骗主动把钱转到骗子账户。即使银行转账看起来“你授权了”，仍可能是冒充与发票改道骗局。",
      "UK Authorized Push Payment (APP) fraud is when victims are tricked into sending money themselves. A 'you authorized it' transfer can still be impersonation or invoice redirect."
    ),
    script: T(
      "“律师费账户更新了，按新附件付。”\n“我是你的客户经理，这笔要转到安全清算户。”",
      "'Solicitor account updated—pay the new attachment.'\n'I'm your relationship manager—send this to the secure clearing account.'"
    ),
    detail: T(
      "【背景】UK Finance 连续年报显示 APP 欺诈金额巨大。骗子利用紧急房价、投资、冒充警察/银行等场景让你点确认。\n\n【防护】改收款账户必须电话向已知号码核实；启用确认收款人（CoP）提示；可疑则延迟支付并报警 Action Fraud。",
      "Background: UK Finance reports large APP fraud totals yearly. Urgency around property, investment, and bank/police impersonation drives confirm-clicks.\n\nDefense: Callback any payee change; heed Confirmation of Payee warnings; delay and report to Action Fraud if unsure."
    ),
    flagsZh: ["突然更换收款账户", "催促立刻确认转账", "冒充银行/律师/警察", "不让你向第三方核实"],
    flagsEn: ["Sudden payee change", "Pressure to confirm now", "Bank/solicitor/police impersonation", "Blocks third-party checks"],
    actionsZh: ["改账户必回拨核实", "看 Confirmation of Payee 警告", "可疑就延迟支付", "向 Action Fraud 报案"],
    actionsEn: ["Callback any account change", "Heed Confirmation of Payee", "Delay if unsure", "Report to Action Fraud"],
    source: "UK Finance APP fraud reports / Action Fraud"
  });

  enrichMedia(15, {
    img: IMG.qr,
    tip: T("停车码/收款码贴纸可能被掉包 · 认准官方 App 内码", "Parking/pay QR stickers can be swapped · prefer in-app codes"),
    summary: T(
      "公共场所贴纸覆盖真实收款码，或诱导扫描“异常登录验证”码，扫码瞬间完成盗刷或支付授权。",
      "Stickers overlay real payment QR codes, or lure scans of fake login-verify codes that authorize payments in seconds."
    ),
    script: T(
      "“扫这个码补停车费/领红包。”\n“账户异常，扫码验证即可恢复。”",
      "'Scan to pay parking / claim the red packet.'\n'Account abnormal—scan to verify and restore.'"
    ),
    detail: T(
      "【背景】多地警方通报假收款码、假停车码。金额可大可小，先小额试探再提高额度。\n\n【防护】只在官方 App 内生成/识别码；不扫来路不明贴纸；付款前核对商户名。",
      "Background: Police warn about fake merchant and parking QR overlays.\n\nDefense: Prefer in-app official codes; never scan random stickers; check merchant name before paying."
    ),
    flagsZh: ["临时贴纸盖住原码", "扫码后跳陌生域名", "商户名对不上", "要求先授权支付"],
    flagsEn: ["Fresh sticker over original code", "Odd domain after scan", "Merchant name mismatch", "Asks payment authorization first"],
    actionsZh: ["改用 App 内付款", "小额异常立刻冻卡", "拍照留证报案", "提醒家人别扫路边码"],
    actionsEn: ["Pay inside official apps", "Freeze card on odd tiny charges", "Photo evidence and report", "Warn family about roadside QR"],
    source: "Police QR-code advisories"
  });

  enrichMedia(16, {
    img: IMG.card,
    tip: T("突然无服务+收到换卡通知=SIM 劫持风险", "Sudden no-service + SIM-change SMS = swap risk"),
    summary: T(
      "骗子社工运营商把号码转到新卡，截获银行 OTP，重置密码转走资金。受害人侧常表现为手机突然没信号。",
      "Social engineers convince carriers to port your number, intercept bank OTPs, reset passwords, and drain funds. Victims often notice sudden loss of signal."
    ),
    script: T(
      "（运营商侧社工）“我手机丢了，要补卡，证件号是……”\n（受害人）突然无信号，随后网银被转空。",
      "[Carrier social eng.] 'I lost my phone—reissue the SIM, ID is…'\n[Victim] Sudden no-service, then banking emptied."
    ),
    detail: T(
      "【防护】向运营商设置转移/补卡 PIN；重要账户改用 App 令牌而非短信 OTP；发现无信号立刻打运营商与银行冻结。",
      "Defense: Set carrier port/PIN locks; prefer app tokens over SMS OTP; if signal drops, call carrier and bank freeze immediately."
    ),
    flagsZh: ["手机突然没信号", "未申请却收到换卡成功", "短时间内多条银行验证码", "登录地异常"],
    flagsEn: ["Sudden no signal", "Unrequested SIM-change SMS", "Burst of bank OTPs", "Strange login locations"],
    actionsZh: ["立刻联系运营商锁号", "银行冻卡并改密", "开启非短信二次验证", "报案并保留时间线"],
    actionsEn: ["Lock number with carrier", "Freeze cards and reset passwords", "Enable non-SMS 2FA", "Report with a timeline"],
    source: "Telecom / bank SIM-swap alerts"
  });

  enrichMedia(17, {
    img: IMG.hacker,
    tip: T("假律师/特工/链上团队收费追赃=二次诈骗", "Fake lawyer/agent/on-chain recovery fees = re-victimization"),
    summary: T(
      "已受害者会被“追回资产公司”联系，要求先付手续费、解冻税或 Gas。警方与正规机构不会先收费追赃。",
      "Prior victims are contacted by fake recovery firms demanding fees, unfreeze tax, or gas. Real police never charge upfront to recover funds."
    ),
    script: T(
      "“我们已冻结骗子钱包，先付手续费即可返还。”\n“国际刑警合作办案，先缴保证金。”",
      "'We froze the scammer wallet—pay a fee to release funds.'\n'Interpol joint case—wire bail first.'"
    ),
    detail: T(
      "【背景】二次收割是全球高发后续骗局。联系渠道常来自社交媒体广告或冷邮件。\n\n【做法】只走已报案的官方渠道；拒绝任何预付追回费；拉黑并举报。",
      "Background: Recovery scams are a common second wave via ads or cold email.\n\nDo: Stick to official case channels; refuse prepaid recovery; block and report."
    ),
    flagsZh: ["声称能追回已损失资金", "先收费再办事", "催促保密", "无法验证执法身份"],
    flagsEn: ["Promises to recover lost funds", "Pay first", "Secrecy pressure", "Unverifiable law-enforcement ID"],
    actionsZh: ["拒绝付款", "核验是否本页官方热线", "保留对方话术报案", "提醒其他受害人"],
    actionsEn: ["Refuse payment", "Verify via official hotlines here", "Save scripts and report", "Warn other victims"],
    source: "Law-enforcement recovery-scam alerts"
  });

  enrichMedia(18, {
    img: IMG.social,
    tip: T("WhatsApp/社交验证码=账号钥匙 · 谁要都不给", "Chat OTPs are account keys · give to no one"),
    summary: T(
      "骗子骗取 6 位验证码接管 WhatsApp/Telegram，再向通讯录紧急借钱或继续诈骗亲友。",
      "Scammers steal 6-digit codes to take over WhatsApp/Telegram, then urgently borrow from your contacts or scam relatives."
    ),
    script: T(
      "“给我发验证码，我帮你关异常登录。”\n（盗号后对你朋友）“我手机坏了，先借我一笔应急。”",
      "'Send me the code—I'll close the suspicious login.'\n[After hijack, to your friend] 'Phone broke—lend me emergency cash.'"
    ),
    detail: T(
      "【防护】验证码绝不告诉任何人；开启两步验证；亲友突然借钱先打原号或视频核实。",
      "Defense: Never share OTPs; enable two-step verification; verify sudden money asks via known number/video."
    ),
    flagsZh: ["陌生人索要验证码", "自称客服帮你关异常", "好友突然换新号借钱", "不给视频只发语音"],
    flagsEn: ["Stranger asks for OTP", "Fake support closing a login", "Friend’s new number asks for money", "Voice only, no live video"],
    actionsZh: ["拒绝发送验证码", "开启两步验证", "被盗立刻重登并通知好友", "向平台与警方报告"],
    actionsEn: ["Refuse OTP sharing", "Turn on two-step verification", "If hijacked: reclaim account and warn contacts", "Report to platform and police"],
    source: "WhatsApp / messaging security advisories"
  });

  enrichMedia(19, {
    img: IMG.email,
    tip: T("财务习惯是突破口 · 改账户必二次电话确认", "Finance habits are the hole · callback any bank-detail change"),
    summary: T(
      "商务邮件欺诈（BEC）与发票改道：一封“更新收款账户”邮件夹在正常账单中，会计按习惯付款即损失。",
      "BEC / invoice redirect: a bank-change email lands amid normal invoices; habitual payment causes loss."
    ),
    script: T(
      "“审计要求更新收款信息，附件是新账户。”\n“老板出差，这单今晚必须付，别打电话打扰他。”",
      "'Audit requires updated banking—new account attached.'\n'Boss is traveling—pay tonight, don’t call him.'"
    ),
    detail: T(
      "【防护】任何账户变更用已知号码回拨；双人审批；核对真实邮箱域名；设置大额延迟。",
      "Defense: Callback known numbers for any bank change; dual approval; check real email domains; delay large wires."
    ),
    flagsZh: ["突然改收款账户", "强调保密与紧急", "发件显示名像熟人但域名不对", "不让电话核实"],
    flagsEn: ["Sudden payee change", "Secrecy + urgency", "Familiar display name, wrong domain", "Blocks phone verification"],
    actionsZh: ["暂停付款", "回拨已知财务电话", "核对域名与附件", "已付立刻银行召回"],
    actionsEn: ["Pause payment", "Call known finance numbers", "Verify domain and attachments", "If paid: bank recall now"],
    source: "Europol / Nordic BEC & invoice fraud alerts"
  });

  enrichMedia(20, {
    img: IMG.romance,
    tip: T("先恋爱后带盘=杀猪盘 · 出金受阻立刻止损", "Romance-then-trading = pig-butchering · stop when withdrawals fail"),
    summary: T(
      "长时间情感铺垫后，对方引导下载“稳赚”交易 App，先小额盈利建立信任，加大投入后无法出金，并继续索要解冻税。",
      "After long romance grooming, victims are steered to ‘guaranteed’ trading apps. Small early profits build trust; larger deposits get locked behind unfreeze taxes."
    ),
    script: T(
      "“我内部有额度，你先入一点看收益。”\n“系统升级，再缴一笔税就能全部提出。”",
      "'I have an insider allocation—deposit a little and watch it grow.'\n'System upgrade—pay one tax to withdraw everything.'"
    ),
    detail: T(
      "【背景】杀猪盘在多国社交与约会 App 高发，常跨境作案。\n\n【止损】未见过面不入金；出金受阻不再加钱；保留证据报案并提防二次追回骗。",
      "Background: Pig-butchering is common on social/dating apps and often cross-border.\n\nStop-loss: no deposits before meeting IRL; never top up after blocked withdrawals; keep evidence, report, ignore recovery offers."
    ),
    flagsZh: ["快速亲密却拒见面", "转投资/带单话题", "前期小盈后期卡出金", "要解冻税/手续费"],
    flagsEn: ["Fast intimacy, no meeting", "Pivots to trading tips", "Early wins then blocked cashout", "Unfreeze tax/fee asks"],
    actionsZh: ["金钱话题立刻停", "不装对方推荐 App", "已投入立刻报案冻卡", "告知家人防二次骗"],
    actionsEn: ["Stop at money talk", "Don’t install their app", "If invested: report and freeze", "Warn family about recovery scams"],
    source: "Global pig-butchering / romance-investment advisories"
  });

  (window.SI_GUIDES || []).forEach(function (g, i) {
    var gi = [IMG.laptop, IMG.phone, IMG.voice, IMG.crypto, IMG.police, IMG.news];
    g.img = gi[i % gi.length];
  });
  function enrichRegion(id, o) {
    var r = (window.SI_REGIONS || []).find(function (x) { return x.id === id; });
    if (!r) return;
    Object.keys(o).forEach(function (k) { r[k] = o[k]; });
  }

  enrichRegion("na", {
    continent: "North America",
    loss: T("约 $13.8B（FTC 2025 举报口径）", "~$13.8B (FTC 2025 reported)"),
    brief: T(
      "北美以美国 FTC 与加拿大 CAFC 数据最完整。2025 年美国消费者举报欺诈损失约 138 亿美元量级，投资类（含加密与假券商）居首，其次是各类冒充（政府、亲属、技术支持）。短信钓鱼常用“快递欠费/E-ZPass”小额诱饵盗卡并绑 Apple Pay。长辈群体易中“孙子急救/律师保密汇款”。",
      "North America is best tracked via FTC (US) and CAFC (Canada). U.S. 2025 reported fraud losses sit near $13.8B—investment (incl. crypto/clone brokers) leads, then imposters. Smishing often uses tiny USPS/E-ZPass fees to steal cards and bind Apple Pay. Elders are hit with grandparent/lawyer secrecy scripts."
    ),
    threats: [
      T("投资/加密假平台与保本高息", "Investment/crypto fake platforms & guaranteed yield"),
      T("政府/IRS/亲属冒充索要礼品卡或加密", "Gov/IRS/family imposters demanding gift cards/crypto"),
      T("快递与高速欠费短信钓鱼", "Parcel & toll-fee smishing"),
      T("假远程工作支票与设备费", "Fake remote-job checks & equipment fees")
    ],
    countries: [
      { flag: "🇺🇸", name: T("美国", "USA"), loss: "$12.5B", note: T("FTC：投资居首；ReportFraud.ftc.gov / IC3", "FTC: investment leads; ReportFraud.ftc.gov / IC3") },
      { flag: "🇨🇦", name: T("加拿大", "Canada"), loss: "C$638M+", note: T("CAFC：投资与冒充高发；1-888-495-8501", "CAFC: investment & imposters; 1-888-495-8501") },
      { flag: "🇲🇽", name: T("墨西哥", "Mexico"), loss: "—", note: T("钓鱼与假客服常见；Condusef 可咨询", "Phishing & fake support common; Condusef") }
    ],
    defense: T(
      "大额投资独立核牌照；快递欠费只走官网；挂断后打卡背电话；家庭设安全暗号防“子女求救”。",
      "Verify licenses independently; track parcels on official sites; hang up and dial the number on your card; set a family safe word."
    ),
    help: T("美国 FTC / FBI IC3；加拿大 CAFC；先打银行止付。", "US FTC / FBI IC3; Canada CAFC; freeze with your bank first.")
  });

  enrichRegion("eu", {
    continent: "Europe",
    loss: T("英国支付欺诈约 £1.2B+（UK Finance 2025）", "UK payment fraud ~£1.2B+ (UK Finance 2025)"),
    brief: T(
      "欧洲突出“授权推送支付（APP）欺诈”：受害人被骗主动转账。英国冒充银行要转“安全账户”、发票改道、CEO 欺诈仍高发。欧盟多国同步出现 SIM 劫持截获 OTP、假警察/海关电话。北欧中小企业易中供应商改账号邮件。",
      "Europe’s standout risk is Authorized Push Payment (APP) fraud—victims send money themselves. UK safe-account bank spoofs, invoice redirects, and CEO fraud remain high. SIM-swap OTP theft and fake police/customs calls appear across the EU. Nordic SMEs are hit by supplier bank-change emails."
    ),
    threats: [
      T("银行冒充“安全账户”转账", "Bank spoof ‘safe account’ wires"),
      T("APP 授权推送支付欺诈", "Authorized Push Payment fraud"),
      T("CEO/BEC 与发票改道", "CEO/BEC & invoice redirect"),
      T("SIM 卡劫持盗刷", "SIM-swap account drains")
    ],
    countries: [
      { flag: "🇬🇧", name: T("英国", "United Kingdom"), loss: "£1.17B", note: T("Action Fraud 0300 123 2040；注意 Confirmation of Payee", "Action Fraud 0300 123 2040; heed Confirmation of Payee") },
      { flag: "🇩🇪", name: T("德国", "Germany"), loss: "—", note: T("CEO 欺诈与钓鱼邮件；报警 110", "CEO fraud & phishing; police 110") },
      { flag: "🇫🇷", name: T("法国", "France"), loss: "—", note: T("银行冒充与网购诈骗；报警 17", "Bank spoofs & shopping fraud; police 17") },
      { flag: "🇳🇱", name: T("荷兰", "Netherlands"), loss: "—", note: T("假客服；fraudehelpdesk.nl", "Fake helpdesks; fraudehelpdesk.nl") }
    ],
    defense: T(
      "改收款账户必须回拨已知号码；启用收款人确认提示；不向来电者转“安全账户”。",
      "Callback any payee change on known numbers; use Confirmation of Payee; never wire to a cold-call ‘safe account’."
    ),
    help: T("英国 Action Fraud；各国报警号；欧盟消费者保护入口。", "UK Action Fraud; national police lines; EU consumer portals.")
  });

  enrichRegion("sea", {
    continent: "Southeast Asia",
    loss: T("新加坡约 S$1.11B；马来西亚网骗约 RM1.57B", "Singapore ~S$1.11B; Malaysia online ~RM1.57B"),
    brief: T(
      "东南亚是恶意 APK 与杀猪盘重灾区。聊天传来的“贷款/兼职/援助”安装包常索取无障碍与短信权限，可静默盗刷。新加坡、马来西亚、泰国、印尼、菲律宾均见假投资 App、刷单兼职与跨境通话中心引流。官方推广 ScamShield 等拦截工具。",
      "Southeast Asia is a hotspot for malware APKs and pig-butchering. Chat-sent ‘loan/job/aid’ APKs often grab Accessibility/SMS rights for silent drains. Singapore, Malaysia, Thailand, Indonesia, and the Philippines see fake investment apps, task jobs, and cross-border call-center funnels. Officials push tools like ScamShield."
    ),
    threats: [
      T("聊天侧载 APK 木马", "Chat-sideloaded APK trojans"),
      T("杀猪盘/假投资带单", "Pig-butchering / fake investment coaching"),
      T("刷单垫资兼职", "Task-job prepaid scams"),
      T("假贷款 App 爆通讯录", "Fake loan apps harassing contacts")
    ],
    countries: [
      { flag: "🇸🇬", name: T("新加坡", "Singapore"), loss: "S$1.11B", note: T("SPF / ScamShield；999 或 1800-733-0000", "SPF / ScamShield; 999 or 1800-733-0000") },
      { flag: "🇲🇾", name: T("马来西亚", "Malaysia"), loss: "RM1.57B", note: T("PDRM CCID；999 / 03-2610 1559", "PDRM CCID; 999 / 03-2610 1559") },
      { flag: "🇹🇭", name: T("泰国", "Thailand"), loss: "—", note: T("通话中心与骡子账户；191 / 1155", "Call centers & mule accounts; 191 / 1155") },
      { flag: "🇮🇩", name: T("印尼", "Indonesia"), loss: "—", note: T("贷款 App 与钓鱼；patrolisiber.id", "Loan apps & phishing; patrolisiber.id") },
      { flag: "🇵🇭", name: T("菲律宾", "Philippines"), loss: "—", note: T("投资与兼职骗局；PNP ACG", "Investment & job scams; PNP ACG") }
    ],
    defense: T(
      "拒绝聊天 APK；只用官方商店；投资不走私信；关掉危险无障碍权限。",
      "Refuse chat APKs; official stores only; no investing via DMs; audit Accessibility permissions."
    ),
    help: T("各国警察/网罪单位；新加坡 ScamShield；先冻银行账户。", "National cyber units; Singapore ScamShield; freeze banks first.")
  });

  enrichRegion("ea", {
    continent: "Asia-Pacific",
    loss: T("港日韩与跨境华侨社群高发；含 Arup 级深度伪造", "HK/JP/KR + diaspora hotspots; incl. Arup-scale deepfakes"),
    brief: T(
      "东亚与跨境华人社群常见 AI 换脸会议转账、语音克隆“亲人求救”、兼职垫资、公检法/使领馆电话恐吓。香港 Arup 案显示多人视频也可被深度伪造。日本特殊诈欺、韩国语音钓鱼（보이스피싱）长期存在。留学生易中“护照涉案保证金”。",
      "East Asia and overseas Chinese communities see deepfake meeting wires, AI-voice ‘family emergencies’, prepaid job scams, and fake police/embassy calls. Hong Kong’s Arup case showed multi-person video can be faked. Japan’s special fraud and Korea’s voice-phishing remain persistent. Students are targeted with ‘passport case / bail’ scripts."
    ),
    threats: [
      T("AI 换脸/换声企业与家庭转账", "Deepfake/voice clone corporate & family wires"),
      T("公检法/使领馆电话恐吓", "Fake police/embassy phone threats"),
      T("兼职刷单垫资", "Task-job deposit scams"),
      T("二维码/快递税费钓鱼", "QR & customs-fee phishing")
    ],
    countries: [
      { flag: "🇭🇰", name: T("香港", "Hong Kong"), loss: "HK$200M+", note: T("Arup 换脸案；反诈 18222", "Arup deepfake case; anti-scam 18222") },
      { flag: "🇯🇵", name: T("日本", "Japan"), loss: "¥72.1B ref.", note: T("特殊诈欺；警察相談 #9110", "Special fraud; police consult #9110") },
      { flag: "🇰🇷", name: T("韩国", "South Korea"), loss: "₩854B ref.", note: T("语音钓鱼；警察厅 182", "Voice-phishing; Cyber Bureau 182") },
      { flag: "🇨🇳", name: T("中国大陆", "Mainland China"), loss: "—", note: T("国家反诈中心 96110 / App", "National Anti-Fraud 96110 / App") },
      { flag: "🇹🇼", name: T("台湾", "Taiwan"), loss: "—", note: T("165 反诈专线", "165 anti-fraud line") }
    ],
    defense: T(
      "大额带外回拨；家庭安全暗号；使领馆不会电话收保证金；拒绝垫资兼职。",
      "Out-of-band callbacks for large wires; family safe word; embassies don’t collect bail by phone; refuse prepaid jobs."
    ),
    help: T("香港 18222；中国 96110；台湾 165；日韩报警咨询号。", "HK 18222; China 96110; Taiwan 165; JP/KR police consult lines.")
  });

  enrichRegion("oc", {
    continent: "Oceania",
    loss: T("澳洲合计约 A$2.1B（NASC 2025）", "Australia combined ~A$2.1B (NASC 2025)"),
    brief: T(
      "大洋洲以投资平台骗局与远程协助（假微软/电信）为主。Scamwatch 长期警示：弹窗或来电要求安装 AnyDesk 后转“安全账户”。新西兰 CERT NZ 亦提示投资与远程控制风险。身份盗用导致贷款与税务欺诈。",
      "Oceania is driven by investment-platform scams and remote-access tech support (fake Microsoft/telco). Scamwatch repeatedly warns about AnyDesk installs then ‘safe account’ transfers. CERT NZ flags investment and remote-control risks. Identity theft fuels loan and tax fraud."
    ),
    threats: [
      T("假投资/交易 App", "Fake investment/trading apps"),
      T("远程协助转安全账户", "Remote-access safe-account wires"),
      T("身份盗用开户借贷", "ID theft for loans/accounts"),
      T("浪漫与加密引流", "Romance-to-crypto funnels")
    ],
    countries: [
      { flag: "🇦🇺", name: T("澳大利亚", "Australia"), loss: "A$2.03B", note: T("Scamwatch / NASC；scamwatch.gov.au", "Scamwatch / NASC; scamwatch.gov.au") },
      { flag: "🇳🇿", name: T("新西兰", "New Zealand"), loss: "$160M ≈", note: T("CERT NZ；cert.govt.nz", "CERT NZ; cert.govt.nz") }
    ],
    defense: T(
      "不装弹窗远程工具；投资查牌照；中招先冻卡并报 Scamwatch。",
      "Refuse popup remote tools; check investment licences; freeze cards and report via Scamwatch."
    ),
    help: T("澳洲 Scamwatch；新西兰 CERT NZ；先联系银行欺诈热线。", "Australia Scamwatch; NZ CERT NZ; bank fraud desk first.")
  });

  enrichRegion("me", {
    continent: "Global",
    loss: T("跨境团伙；拉美 PIX、西非 BEC、海湾高息盘并行", "Cross-border rings; LatAm PIX, West Africa BEC, Gulf yield pitches"),
    brief: T(
      "中东、非洲、拉美常见跨境协同：海湾社交私信推黄金/外汇高息；西非与全球 BEC/浪漫诈骗枢纽报告；巴西等国即时支付（PIX）被假客服利用不可逆转账；加密空投与假客服在多语种社群扩散。报案常需同时联系本地警察与支付机构。",
      "MENA, Africa, and LatAm often involve cross-border rings: Gulf social DMs pushing gold/FX yield; West Africa linked to global BEC/romance hubs; Brazil’s PIX instant rails abused by fake support; crypto airdrops and fake helpdesks spread in multilingual communities. Victims usually need local police plus payment providers."
    ),
    threats: [
      T("即时支付假客服（如 PIX）", "Instant-pay fake support (e.g. PIX)"),
      T("BEC 商务邮件改账", "BEC invoice/payment redirects"),
      T("浪漫/军事合同手续费", "Romance / military-contract fees"),
      T("加密空投与假钱包客服", "Crypto airdrops & fake wallet support")
    ],
    countries: [
      { flag: "🇧🇷", name: T("巴西", "Brazil"), loss: "R$ billions", note: T("PIX 假客服；报警 190", "PIX fake support; police 190") },
      { flag: "🇳🇬", name: T("尼日利亚/西非", "Nigeria / W.Africa"), loss: "Cross-border", note: T("EFCC；BEC 与浪漫诈骗枢纽报告", "EFCC; BEC & romance hub reports") },
      { flag: "🇦🇪", name: T("阿联酋/海湾", "UAE / Gulf"), loss: "—", note: T("高息黄金/外汇私信盘；报警 999", "Gold/FX yield DMs; police 999") },
      { flag: "🇿🇦", name: T("南非", "South Africa"), loss: "—", note: T("SIM 劫持与银行欺诈；10111", "SIM-swap & banking fraud; 10111") },
      { flag: "🇦🇷", name: T("阿根廷等拉美", "Argentina & LatAm"), loss: "—", note: T("钓鱼与假客服；当地 911", "Phishing & fake support; local 911") }
    ],
    defense: T(
      "即时支付不可逆，银行不会要你先转一笔验证；拒私信投资；BEC 改账户必须二次电话确认。",
      "Instant payments are irreversible—banks never ask outbound ‘verification’ transfers; refuse DM investing; callback any BEC payee change."
    ),
    help: T("本地警察 + 银行/PIX 机构止付；尼日利亚 EFCC；海湾报警号。", "Local police + bank/PIX freeze; Nigeria EFCC; Gulf emergency lines.")
  });

  (window.SI_REGIONS || []).forEach(function (r) {
    if (!r.brief) r.brief = r.tip;
    if (!r.continent) {
      r.continent = r.id === "na" ? "North America" : r.id === "eu" ? "Europe" : r.id === "sea" ? "Southeast Asia" : r.id === "ea" ? "Asia-Pacific" : r.id === "oc" ? "Oceania" : "Global";
    }
  });

  function H(flag, name, phone, note, extra) {
    extra = extra || {};
    return {
      flag: flag, name: name, phone: phone, note: note,
      region: extra.region || "",
      channel: extra.channel || "",
      when: extra.when || null,
      prepare: extra.prepare || null,
      hours: extra.hours || "",
      tip: extra.tip || {
        "zh-CN": name + " 官方反诈/报警求助渠道。遇诈骗先冻结账户，再通过官方入口报案。不要向陌生来电者转账或提供验证码。",
        en: name + " official anti-fraud/police channel. Freeze accounts first, then report via this official contact. Never transfer money or share OTPs with cold callers."
      }
    };
  }

  window.SI_HOTLINES = [
    H("🇨🇳","China · National Anti-Fraud","96110","App/Hotline", {
      region: "asia", channel: "App/Phone", hours: "24/7",
      when: T("电信网络诈骗报案、国家反诈中心 App 预警", "Telecom/cyber fraud reports & National Anti-Fraud App alerts"),
      prepare: T("转账时间、收款账户、聊天记录、诈骗类型", "Transfer time, payee account, chats, scam type")
    }),
    H("🇭🇰","Hong Kong · Anti-Scam","18222","Police", {
      region: "asia", channel: "Phone", hours: "24/7",
      when: T("怀疑受骗、投资/恋爱/假冒官员诈骗", "Suspected scams incl. investment, romance, fake officials")
    }),
    H("🇲🇴","Macao · Judiciary Police","993","PJ", { region: "asia", channel: "Phone" }),
    H("🇹🇼","Taiwan · 165","165","165", {
      region: "asia", channel: "Phone/App", hours: "24/7",
      when: T("诈骗咨询与报案指引", "Fraud advice and reporting guidance")
    }),
    H("🇺🇸","USA · FTC ReportFraud","reportfraud.ftc.gov","FTC", {
      region: "americas", channel: "Web",
      when: T("消费欺诈、冒充、投资骗局在线举报", "Consumer fraud, imposters, investment scams online report"),
      prepare: T("损失金额、支付方式、对方联系方式截图", "Loss amount, payment method, contact screenshots")
    }),
    H("🇺🇸","USA · FBI IC3","ic3.gov","FBI", {
      region: "americas", channel: "Web",
      when: T("网络犯罪、黑客、商务邮件欺诈(BEC)", "Cybercrime, hacking, BEC")
    }),
    H("🇺🇸","USA · IdentityTheft.gov","identitytheft.gov","FTC ID Theft", {
      region: "americas", channel: "Web",
      when: T("身份被盗用：办卡、报税、账户被开", "Identity theft: new accounts, tax, account takeover"),
      prepare: T("信用报告异常、可疑信件、泄露的证件信息", "Credit-report alerts, odd mail, exposed ID details")
    }),
    H("🇨🇦","Canada · CAFC","1-888-495-8501","CAFC", {
      region: "americas", channel: "Phone/Web", hours: "Business hours",
      when: T("加拿大反诈中心咨询与举报", "Canadian Anti-Fraud Centre tips & reports")
    }),
    H("🇲🇽","Mexico · Condusef","condusef.gob.mx","Condusef", { region: "americas", channel: "Web" }),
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
    H("🇪🇺","EU · Consumer Protection","europa.eu","EU CPC", { region: "europe", channel: "Web" }),
    H("🌐","Global · Bank freeze first","Call number on your card","Bank Fraud Desk", {
      region: "global", channel: "Phone",
      when: T("任何已转账/已授权支付：先打卡背官方电话止付", "Any sent/authorized payment: call the number on your card to freeze"),
      prepare: T("卡号后四位、交易时间金额、收款方名称", "Last 4 digits, time/amount, payee name"),
      tip: T(
        "多数银行有 24 小时欺诈热线。先止付/拒付，再向警方或反诈中心报案。不要拨打短信/弹窗里的电话。",
        "Most banks have 24h fraud desks. Freeze/dispute first, then report to police/anti-fraud. Never dial numbers from SMS/popups."
      )
    }),
    H("🌐","Global · No paid recovery","Ignore fee demands","Anti-Recovery Scam", {
      region: "global", channel: "Tip",
      when: T("已报案后有人声称能追回赃款", "After reporting, someone claims they can recover funds"),
      tip: T(
        "全球高发二次诈骗：假律师/特工/链上追回团队要求先付手续费。警方与正规机构不会先收费追赃。直接挂断并拉黑。",
        "Common second-wave scam: fake lawyers/agents/on-chain teams demand upfront recovery fees. Real police never charge to recover funds. Hang up and block."
      )
    })
  ];

  // Auto-tag region/channel for remaining rows
  (window.SI_HOTLINES || []).forEach(function (h) {
    if (!h.region) {
      var n = h.name || "";
      if (/China|Hong Kong|Macao|Taiwan|Japan|Korea|Mongolia|India|Pakistan|Bangladesh|Sri Lanka|Nepal|Bhutan|Maldives|Afghanistan|Singapore|Malaysia|Thailand|Indonesia|Philippines|Vietnam|Cambodia|Laos|Myanmar|Brunei|Timor|UAE|Saudi|Qatar|Kuwait|Bahrain|Oman|Jordan|Lebanon|Israel|Palestine|Iraq|Iran|Turkiye|Kazakhstan|Uzbekistan|Kyrgyz|Tajik|Turkmen|Azerbaijan|Armenia|Georgia/i.test(n)) h.region = "asia";
      else if (/USA|Canada|Mexico|Guatemala|Honduras|Salvador|Nicaragua|Costa Rica|Panama|Cuba|Dominican|Jamaica|Trinidad|Barbados|Bahamas|Brazil|Argentina|Chile|Peru|Colombia|Venezuela|Ecuador|Bolivia|Paraguay|Uruguay|Guyana|Suriname/i.test(n)) h.region = "americas";
      else if (/UK|Ireland|France|Germany|Spain|Portugal|Italy|Switzerland|Austria|Belgium|Netherlands|Luxembourg|Denmark|Sweden|Norway|Finland|Iceland|Poland|Czech|Slovakia|Hungary|Romania|Bulgaria|Greece|Cyprus|Malta|Slovenia|Croatia|Serbia|Bosnia|Albania|Macedonia|Ukraine|Moldova|Belarus|Russia|Estonia|Latvia|Lithuania|EU/i.test(n)) h.region = "europe";
      else if (/Australia|New Zealand|Fiji|Papua/i.test(n)) h.region = "oceania";
      else if (/Egypt|Morocco|Algeria|Tunisia|Libya|Sudan|Ethiopia|Kenya|Tanzania|Uganda|Rwanda|Nigeria|Ghana|Cote|Senegal|Cameroon|South Africa|Namibia|Botswana|Zimbabwe|Zambia|Mozambique|Angola|Congo/i.test(n)) h.region = "africa";
      else h.region = "global";
    }
    if (!h.channel) {
      if (/\./.test(h.phone)) h.channel = "Web";
      else if (/app/i.test(h.note || "")) h.channel = "App/Phone";
      else h.channel = "Phone";
    }
    if (!h.when) {
      h.when = T("本地紧急报警或官方反诈咨询/报案", "Local emergency police or official anti-fraud reporting");
    }
    if (!h.prepare) {
      h.prepare = T("聊天截图、转账凭证、对方账号/链接、损失金额与时间", "Chat screenshots, payment proof, counterparty account/URL, loss amount & time");
    }
  });
})();
