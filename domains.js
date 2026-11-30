/* Educational scam-domain watchlist for ScamIntel risk scanner (~500)
   Pattern-based lookalikes / high-risk lure domains — not a live C2 feed. */
(function () {
  var brands = [
    "usps", "ups", "fedex", "dhl", "amazon", "apple", "icloud", "microsoft", "paypal", "netflix",
    "spotify", "irs", "hmrc", "crypto", "binance", "metamask", "wallet", "coinbase", "ledger", "trustwallet",
    "bank", "chase", "wellsfargo", "hsbc", "citibank", "revolut", "wise", "alipay", "wechatpay", "whatsapp",
    "telegram", "instagram", "facebook", "tiktok", "google", "gmail", "outlook", "docusign", "adobe", "dropbox",
    "steam", "epic", "roblox", "ebay", "aliexpress", "shopee", "lazada", "grab", "uber", "airbnb",
    "customs", "tax", "refund", "support", "secure", "verify", "login", "update", "account", "helpdesk"
  ];
  var verbs = [
    "pay", "fee", "tax", "duty", "claim", "refund", "verify", "secure", "login", "unlock",
    "unfreeze", "recover", "airdrop", "mint", "stake", "yield", "bonus", "gift", "prize", "delivery",
    "redelivery", "tracking", "support", "help", "auth", "confirm", "update", "reset", "wallet", "connect"
  ];
  var mids = [
    "official", "secure", "online", "portal", "center", "service", "global", "fast", "express", "safe",
    "trust", "verify", "auth", "app", "web", "cloud", "mail", "sms", "alert", "notice"
  ];
  var tlds = [
    "tk", "ml", "ga", "cf", "gq", "xyz", "top", "icu", "buzz", "club", "online", "site", "click", "link",
    "rest", "work", "shop", "store", "fun", "live", "info", "biz", "cc", "pw", "ws", "vip", "cfd", "sbs",
    "cyou", "lol", "monster", "quest", "help", "cam", "bond", "hair", "makeup", "boats"
  ];
  var cats = ["Phishing", "Smishing", "Crypto", "Bank", "Parcel", "TechSupport", "Airdrop", "Recovery"];
  var risks = ["HIGH", "HIGH", "CRITICAL", "MEDIUM", "HIGH"];

  var curated = [
    "usps-redelivery-fee.xyz", "usps-rediivery.help", "dhl-tax-pay.net", "fedex-duty-online.tk",
    "amazon-account-verify.xyz", "apple-icloud-secure.top", "microsoft-support-alert.icu",
    "paypal-limited-access.xyz", "irs-tax-refund-claim.tk", "hmrc-rebate-pay.xyz",
    "mining-pool-official.tk", "wallet-connect-claim.xyz", "airdrop-whitelist-mint.top",
    "metamask-restore-seed.icu", "binance-unfreeze-tax.xyz", "safe-account-bank.tk",
    "chase-secure-login.xyz", "whatsapp-verify-code.top", "telegram-premium-gift.xyz",
    "anydesk-security-fix.icu", "teamviewer-unlock.help", "customs-parcel-duty.xyz",
    "ezpass-toll-pay.tk", "netflix-billing-update.xyz", "spotify-payment-failed.top",
    "recovery-asset-fund.xyz", "interpol-case-bail.tk", "embassy-bond-pay.xyz",
    "pig-butcher-trade.app", "fx-robot-daily-yield.icu", "gold-dubai-invest.xyz",
    "loan-instant-approve.tk", "job-task-bonus.xyz", "nft-whitelist-mint.top",
    "setapproval-drain.xyz", "connect-wallet-stake.icu", "claim-usdt-reward.tk"
  ];

  var set = {};
  var list = [];

  function add(domain, cat, risk) {
    domain = String(domain).toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").trim();
    if (!domain || set[domain]) return;
    set[domain] = 1;
    list.push({
      domain: domain,
      cat: cat || cats[list.length % cats.length],
      risk: risk || risks[list.length % risks.length]
    });
  }

  curated.forEach(function (d, i) {
    add(d, cats[i % cats.length], i % 5 === 0 ? "CRITICAL" : "HIGH");
  });

  for (var i = 0; i < brands.length && list.length < 520; i++) {
    for (var j = 0; j < verbs.length && list.length < 520; j++) {
      var b = brands[i];
      var v = verbs[j];
      var m = mids[(i + j) % mids.length];
      var t = tlds[(i * 3 + j) % tlds.length];
      var patterns = [
        b + "-" + v + "." + t,
        b + "-" + m + "-" + v + "." + t,
        v + "-" + b + "-" + m + "." + t,
        b + v + m + "." + t,
        "www-" + b + "-" + v + "." + t,
        b + "-" + v + "-" + (100 + ((i * 7 + j * 3) % 900)) + "." + t
      ];
      for (var p = 0; p < patterns.length && list.length < 520; p++) {
        var cat = /crypto|wallet|airdrop|mint|stake|binance|metamask|coin|nft|yield|usdt/i.test(patterns[p]) ? "Crypto"
          : /usps|ups|fedex|dhl|parcel|delivery|customs|ezpass|toll|tracking/i.test(patterns[p]) ? "Parcel"
          : /bank|paypal|chase|wise|revolut|alipay|refund|tax|irs|hmrc/i.test(patterns[p]) ? "Bank"
          : /recover|unfreeze|bail|embassy|interpol/i.test(patterns[p]) ? "Recovery"
          : /support|microsoft|anydesk|teamviewer|verify|login|update/i.test(patterns[p]) ? "TechSupport"
          : "Phishing";
        add(patterns[p], cat, /seed|drain|bail|safe-account|unfreeze/i.test(patterns[p]) ? "CRITICAL" : "HIGH");
      }
    }
  }

  window.SI_SCAM_DOMAINS = list.slice(0, 500);
})();
