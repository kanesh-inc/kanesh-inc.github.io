/* ==========================================================================
   Kanesh Interactive Logic & Bilingual (EN / 繁體中文) Engine
   Zero external dependencies — ready for static GitHub Pages deployment.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Full Bilingual Dictionary (Default: EN, Toggle: zh-TW)
     ------------------------------------------------------------------------ */
  var I18N = {
    en: {
      "strip.pill": "EU REGISTRY ACC · TESTING",
      "strip.text": "Active integration with the official EU DPP Registry testing environment & eIDAS QTSP signing.",
      "strip.cta": "Inspect the API →",

      "nav.sub": "DPP Infrastructure",
      "nav.problem": "Why DPP Stalls",
      "nav.how": "How It Works",
      "nav.api": "Embedded API",
      "nav.industries": "Batteries & Textiles",
      "nav.faq": "FAQ",
      "nav.cta": "Start a Pilot",

      "hero.badge": "EU ESPR · Batteries (Feb 2027) & Textiles (2028–29)",
      "hero.h1a": "Compliance infrastructure for the physical world.",
      "hero.h1b": "Verify everything. Reveal nothing.",
      "hero.sub": "The embedded EU Digital Product Passport engine for battery and textile supply chains. Collect multi-tier factory data without ERP overhauls, prove regulatory compliance without exposing suppliers or recipes, and bind passports straight into physical labels and RFID carriers.",
      "hero.ctaPrimary": "Start a Pilot →",
      "hero.ctaSecondary": "Explore Embedded API",
      "hero.m1": "0 ERP replacements",
      "hero.m2": "3-Tier Disclosure + ZKP",
      "hero.m3": "EU DPP Registry (ACC) & eIDAS QTSP",

      "console.title": "KANESH PROTOCOL ENGINE · MULTI-TIER PROVENANCE PIPELINE",
      "console.status": "EU REGISTRY ACC · CONNECTED",
      "console.colSources": "Ingested Sources",
      "console.colGraph": "Provenance & Privacy Graph",
      "console.colTel": "Verification Output",
      "console.src1": "Tier-2 cathode & cell lot records",
      "console.src2": "Mill chemical & recycled fiber ratio",
      "console.src3": "Private supplier & formulation proof",
      "console.src4": "GS1 Digital Link / RFID carrier batch",
      "console.st1t": "Overlay factory collection",
      "console.st1d": "Excel, PDF, manual web upload, or API—zero ERP rip-and-replace.",
      "console.st2t": "Prove compliance, hide secrets",
      "console.st2d": "3-tier EU disclosure + ZKP prevents supplier leaks and disintermediation.",
      "console.st3t": "Seal, register & bind label",
      "console.st3d": "QTSP signature, direct EU Registry sync, and live QR/RFID carrier binding.",

      "prob.eyebrow": "Why Supply Chains Stall",
      "prob.title": "The bottleneck is never the QR code.\nIt is trustworthy factory data.",
      "prob.lead": "Most DPP vendors sell brand-facing marketing pages or bloated ERP modules. Neither survives the reality of Asian multi-tier manufacturing.",
      "prob.c1t": "ERP rip-and-replace",
      "prob.c1d": "Factories cannot pause production to retrain staff on rigid European ERP suites. Compliance has to meet existing workflows.",
      "prob.c2t": "Fear of disintermediation",
      "prob.c2d": "Suppliers refuse to share raw BOMs and Tier-2 names because exposing cost structures invites bypassing and price squeezing.",
      "prob.c3t": "Multi-tier granularity gap",
      "prob.c3d": "No single factory holds the complete passport. Model, batch, and item data must stitch cleanly across independent tiers.",
      "prob.c4t": "Audit fatigue",
      "prob.c4d": "Manufacturers already submit overlapping spreadsheets for ESG, carbon, and certifications. Siloed tools multiply labor.",
      "prob.c5t": "Marketing QR vs. EU law",
      "prob.c5d": "Static storytelling pages fail customs checks. Legal DPPs demand JSON Schema validation, QTSP signatures, and Registry sync.",

      "walk.eyebrow": "How Kanesh Works",
      "walk.title": "From messy factory inputs to EU-verified passports.",
      "walk.lead": "Three architectural layers designed for real factory floors, cryptographic confidentiality, and direct European protocol compliance.",
      "walk.s1t": "Ingest from every supplier tier—as they are",
      "walk.s1d": "Supports single exporters, multi-tier manual web forms, Excel/PDF extraction, and automated ERP webhooks. Each factory submits only its segment; Kanesh stitches Model, Batch, and Item records automatically.",
      "walk.s2t": "Selective disclosure that blocks supplier leaks",
      "walk.s2d": "Enforces EU JRC three-tier access control (Public, Legitimate Interest, Authorities) backed by zero-knowledge proofs—verifying chemical and recycled-content thresholds without revealing formulations or Tier-2 margins.",
      "walk.s3t": "Protocol-native sealing and Registry registration",
      "walk.s3d": "Validates payloads against official EU JSON Schemas & contentSpecificationIds, signs with eIDAS QTSP (QES/PAdES), registers unique identifiers in the EU DPP Registry, and serves access-controlled endpoints via our Resource Server.",

      "tier.public": "Public",
      "tier.legit": "Legitimate Interest",
      "tier.auth": "EU Authorities",

      "api.eyebrow": "Beyond Traditional SaaS · Embedded Infrastructure",
      "api.title": "The compliance API embedded inside labels, RFID carriers, and legacy ERPs.",
      "api.lead": "Instead of forcing every factory onto another subscription dashboard, Kanesh operates as usage-based infrastructure—turning existing physical carriers and software platforms into instant EU-compliant passport issuers.",
      "api.ch1Tag": "01 · PHYSICAL CARRIERS",
      "api.ch1Title": "Wash Labels, Hangtags & RFID / NFC Converters",
      "api.ch1Desc": "Drop Kanesh into print-queue pipelines. Every woven care label, battery laser-mark, or NFC inlay minted automatically receives a registered GS1 Digital Link, QTSP seal, and hosted 3-tier endpoint.",
      "api.ch2Tag": "02 · LEGACY ERP & PLM",
      "api.ch2Title": "Drop-in EU Compliance Engine for Existing ERPs",
      "api.ch2Desc": "Manufacturing ERP vendors do not need to hire cryptography and EU-regulation teams. Plug in our RESTful compliance layer to add instant EU DPP Registry support to decades-old factory software.",
      "api.ch3Tag": "03 · TRADE & SOURCING HUBS",
      "api.ch3Title": "Embedded Backend for Textile & Supply-Chain Platforms",
      "api.ch3Desc": "Power B2B sourcing portals and trade intermediaries with a white-label multi-tier compliance spine—while partners retain brand relationships and factory communication.",
      "api.runBtn": "▶ Simulate Mint",

      "spine.t1": "01 · ONE DATA SPINE",
      "spine.h1": "EU DPP + Carbon Footprint / CBAM",
      "spine.p1": "Collect supply-chain evidence once; automatically compile EU DPP JSON-LD, product carbon footprints, and brand audit packages.",
      "spine.t2": "02 · USAGE-BASED ECONOMICS",
      "spine.h2": "Aligned with Production Volume",
      "spine.p2": "No bloated enterprise seat licenses. Price per registered batch, minted SKU, or carrier tag—scaling effortlessly from pilot to millions of units.",
      "spine.t3": "03 · LONG-TERM PERSISTENCE",
      "spine.h3": "Built for ESPR Backup Continuity",
      "spine.p3": "Open-format JSON-LD portability and cryptographically sealed snapshots architected for ESPR Article 10(4) multi-year backup mandates.",

      "ind.eyebrow": "Target Sectors · Dual Beachhead",
      "ind.title": "Built first for Batteries & Textiles.",
      "ind.lead": "One shared compliance protocol serving Europe's two highest-urgency manufacturing mandates—from immediate 2027 battery serialization to 2028–29 multi-tier textile rollouts.",
      "ind.batBadge1": "MANDATORY FEB 2027",
      "ind.batBadge2": "ITEM-LEVEL GRANULARITY",
      "ind.batTitle": "Batteries & E-Mobility",
      "ind.batDesc": "EV, e-bike, LMT, and industrial battery packs (>2 kWh). Item-level serialization linking cell-lot provenance, recycled cobalt/lithium shares, carbon footprint classes, and disassembly specs while shielding proprietary pack formulas.",
      "ind.texBadge1": "DELEGATED ACT 2027 Q4 · 2028–29",
      "ind.texBadge2": "MODEL / BATCH-LEVEL",
      "ind.texTitle": "Textiles & Technical Apparel",
      "ind.texDesc": "Functional fabrics, outdoor technical garments, and multi-tier Asian mills supplying European brands. Unifies yarn, weaving, dyeing, and assembly data—proving REACH/PFAS and recycled content without exposing sub-suppliers.",

      "tl.eyebrow": "EU Regulatory Window",
      "tl.title": "Prepare once during the test window—ship uninterrupted when enforcement hits.",
      "tl.s1h": "EU Registry Testing",
      "tl.s1p": "Official DPP Registry ACC environment live. Kanesh actively verifies QTSP signing & schema pipelines.",
      "tl.s2h": "Batteries Mandate",
      "tl.s2p": "Mandatory item-level Battery Passports take legal effect across EV, e-bike, and industrial packs.",
      "tl.s3h": "Textiles Delegated Act",
      "tl.s3p": "European Commission finalizes textile data schemas, disclosure tiers, and physical carrier rules.",
      "tl.s4h": "18-Month Readiness Wave",
      "tl.s4p": "EU brands enforce supplier readiness across active catalogs and label production lines.",
      "tl.s5h": "Full EU Enforcement",
      "tl.s5p": "No valid DPP, no EU customs clearance—expanding across steel, aluminum, electronics & CBAM.",

      "cred.eyebrow": "Why Kanesh",
      "cred.title": "Engineered where production security meets European protocol standards.",
      "cred.lead": "Bridging the gap between strict Brussels technical specifications and high-volume Asian manufacturing floors.",
      "cred.c1t": "Enterprise-grade security DNA",
      "cred.c1d": "Architected by endpoint-security and distributed-systems engineers who build and operate real-world production software—not academic prototypes.",
      "cred.c2t": "Verifiable privacy by design",
      "cred.c2d": "Combines role-scoped access tokens (OAuth 2.0 / JWT), tamper-evident sealing, and zero-knowledge proofs so compliance never compromises trade secrets.",
      "cred.c3t": "Tested directly against EU infrastructure",
      "cred.c3d": "Built directly against the EU DPP Registry testing environment (ACC), eIDAS QTSP qualified signatures (QES/PAdES), and emerging CEN/CENELEC standards.",
      "cred.stdLabel": "Aligned Technical Standards & Interfaces",

      "pilot.eyebrow": "Pilot & API Access",
      "pilot.title": "Start with one product line—or one carrier integration.",
      "pilot.desc": "Validate EU DPP compliance on real production data before enforcement deadlines compress your schedule. Zero disruption to existing factory systems.",
      "pilot.b1": "One battery SKU, textile line, or label print queue to start",
      "pilot.b2": "Live registration test against the EU DPP Registry (ACC) sandbox",
      "pilot.b3": "Compliance data-gap report & 3-tier disclosure blueprint",
      "pilot.b4": "Your raw BOM, pricing, and sub-supplier data stay strictly under your control",
      "pilot.direct": "Prefer direct contact?",

      "form.emailLabel": "Work email *",
      "form.companyLabel": "Company / Organization *",
      "form.sectorLabel": "Sector & role",
      "form.optBat": "Batteries & E-Mobility Manufacturer (2027)",
      "form.optTex": "Textiles & Apparel Factory / Exporter (2028–29)",
      "form.optCar": "Wash Label / Hangtag / RFID Carrier Converter",
      "form.optErp": "ERP / PLM / Trade Platform Vendor",
      "form.optBrand": "EU Brand / Importer",
      "form.trackLabel": "Integration track",
      "form.trPilot": "Direct Pilot (One Product Line)",
      "form.trApi": "Embedded Compliance API / Carrier Binding",
      "form.trRev": "EU DPP Registry Technical Architecture Review",
      "form.optToggle": "Additional details (optional)",
      "form.notesLabel": "Target EU deadline, annual SKU/label volume, or questions",
      "form.submit": "Open pre-filled email →",
      "form.copy": "Copy summary",
      "form.note": "Static zero-tracking form: launches your mail client addressed to kanesh.inc@gmail.com or copies the structured brief.",

      "faq.eyebrow": "FAQ",
      "faq.title": "Common questions.",
      "faq.lead": "Clear answers on ERP impact, trade-secret protection, embedded API economics, and our EU Registry integration status.",
      "faq.q1": "Do factories need to replace their existing ERP or workflow?",
      "faq.a1": "No. Kanesh works as a lightweight overlay alongside whatever your factories already use—from Excel sheets and PDF certificates to manual web uploads and automated ERP webhooks. We adapt to the factory floor rather than forcing a 12-month ERP migration.",
      "faq.q2": "How do you prevent EU brands or competitors from seeing our sub-suppliers and recipes?",
      "faq.a2": "We combine EU three-tier role-based disclosure (Public, Legitimate Interest, Authorities) with zero-knowledge cryptographic proofs. Brands and regulators verify that chemical limits, recycled content, or battery sourcing rules are met—while proprietary formulas, margins, and Tier-2 vendor identities stay locked.",
      "faq.q3": "How does the Embedded Compliance API work for label/RFID makers and ERP vendors?",
      "faq.a3": "Label converters, RFID/NFC makers, and legacy ERP vendors integrate a single REST API endpoint into their print or production queues. Whenever a batch or tag is issued, Kanesh handles EU schema validation, QTSP signing, EU Registry sync, and carrier URI generation—priced on transparent usage rather than per-seat software fees.",
      "faq.q4": "Why not just print a normal QR code linking to a product webpage?",
      "faq.a4": "Under EU ESPR and the Battery Regulation, a static webpage is legally non-compliant. Real DPPs require machine-readable JSON-LD matching official schemas and contentSpecificationIds, qualified electronic sealing (QTSP), official EU DPP Registry registration, granular access control, and multi-year persistence.",
      "faq.q5": "What is Kanesh's current progress with the official EU DPP Registry?",
      "faq.a5": "Our Economic Operator Resource Server is actively under test alongside the official EU DPP Registry testing environment (ACC), including EU Login service-account integration, eIDAS QTSP qualified signature verification (QES/PAdES), and three-tier access enforcement.",
      "faq.q6": "Why focus on both Batteries (2027) and Textiles (2028–29)?",
      "faq.a6": "Both sectors share the exact same underlying compliance architecture—multi-tier provenance, schema validation, QTSP sealing, privacy shielding, and physical carrier binding—while spanning different enforcement timelines. Supporting Batteries delivers immediate 2027 compliance while Textiles builds deep multi-tier supply-chain scale into 2028–29.",

      "footer.tag": "Privacy-preserving EU Digital Product Passport infrastructure for batteries, textiles, and physical data carriers.",
      "footer.col1": "Platform",
      "footer.col2": "Sectors",
      "footer.col3": "Connect",
      "footer.sec": "Security & Standards",
      "footer.bat": "Batteries & E-Mobility (2027)",
      "footer.tex": "Textiles & Apparel (2028–29)",
      "footer.car": "Wash Labels & RFID Carriers",
      "footer.disclaimer": "Console telemetry & API responses show illustrative EU DPP Registry (ACC) test-environment payloads."
    },

    "zh-TW": {
      "strip.pill": "EU REGISTRY 測試網對接中",
      "strip.text": "伺服器已對接歐盟官方 DPP Registry 測試環境（ACC）並驗證 eIDAS QTSP 電子簽章流程。",
      "strip.cta": "查看嵌入式 API →",

      "nav.sub": "歐盟 DPP 合規基礎設施",
      "nav.problem": "產業痛點",
      "nav.how": "運作方式",
      "nav.api": "嵌入式 API",
      "nav.industries": "電池與紡織",
      "nav.faq": "常見問題",
      "nav.cta": "預約試點",

      "hero.badge": "EU ESPR · 電池（2027/02 強制）與紡織（2028–29）",
      "hero.h1a": "為實體供應鏈打造的合規基礎設施。",
      "hero.h1b": "驗證每一項合規，不洩漏任何機密。",
      "hero.sub": "專為電池與紡織供應鏈設計的嵌入式歐盟數位產品護照（DPP）引擎。不需汰換既有 ERP 即可安全蒐集多層工廠數據，以密碼學與三層權限防止配方與供應商外洩，並直接綁定至實體洗標、雷雕條碼與 RFID 載體。",
      "hero.ctaPrimary": "啟動試點合作 →",
      "hero.ctaSecondary": "探索嵌入式 API",
      "hero.m1": "零 ERP 汰換陣痛",
      "hero.m2": "三層揭露權限 ＋ ZKP 零知識證明",
      "hero.m3": "直連 EU DPP Registry（ACC）與 QTSP 簽章",

      "console.title": "KANESH 協議引擎 · 多層供應鏈溯源與隱私管線",
      "console.status": "EU REGISTRY ACC · 測試串接中",
      "console.colSources": "工廠端多源資料輸入",
      "console.colGraph": "多粒度拼圖與三層揭露圖譜",
      "console.colTel": "即時協議驗證輸出",
      "console.src1": "二階電芯材料與批次紀錄",
      "console.src2": "染整廠化學與再生纖維比例",
      "console.src3": "防跳單供應商與配方隱私證明",
      "console.src4": "GS1 Digital Link / RFID 洗標排程",
      "console.st1t": "不換 ERP、無痛採集",
      "console.st1d": "兼容 Excel、PDF、網頁手動上傳與 API，貼合真實工廠步調。",
      "console.st2t": "證明合規、鎖死商業機密",
      "console.st2d": "歐盟三層揭露權限＋ZKP，防堵配方外流與品牌跳單。",
      "console.st3t": "簽章、註冊並綁定載體",
      "console.st3d": "完成 QTSP 簽章、直連 EU Registry，自動輸出洗標／RFID 合規網址。",

      "prob.eyebrow": "為什麼供應鏈卡關",
      "prob.title": "DPP 最難的從來不是掃 QR Code，\n而是安全拿到可信的工廠數據。",
      "prob.lead": "市面上的方案不是只做漂亮的行銷網頁，就是要求工廠重換整套歐洲 ERP——兩者都跨不過亞洲多層製造現場的真實障礙。",
      "prob.c1t": "被迫汰換 ERP 的高門檻",
      "prob.c1d": "傳統工廠無法停工花一年重訓員工適應僵化的歐洲 ERP 模組；合規工具必須無痛外掛在現有流程之上。",
      "prob.c2t": "交出數據怕被跳單與殺價",
      "prob.c2d": "代工廠最抗拒的不是填表，而是交出 BOM 表、配方與二三階供應商名單後，被品牌看光成本結構直接跳單。",
      "prob.c3t": "跨階層多粒度斷鏈",
      "prob.c3d": "單一工廠根本生不出完整護照，必須將上游 Batch（批次）與終端 Item / Model（單件／型號）自動拼接串聯。",
      "prob.c4t": "多重法規的稽核疲勞",
      "prob.c4d": "工廠每年已疲於應付 GRS、OEKO-TEX、碳盤查與 CBAM，再多一套孤島系統只會讓現場人力崩潰。",
      "prob.c5t": "行銷型網頁過不了歐盟海關",
      "prob.c5d": "靜態品牌故事頁不具法律效力；真正的 DPP 必須通過 JSON Schema、QTSP 簽章與歐盟官方 Registry 驗證。",

      "walk.eyebrow": "運作方式",
      "walk.title": "從混亂的工廠表單，直達歐盟官方認可的合規護照。",
      "walk.lead": "三層核心架構，專為低數位化製造現場、嚴格商業機密隔離與歐盟標準協議而生。",
      "walk.s1t": "無痛採集各階層資料，維持既有作業方式",
      "walk.s1d": "同時支援單一出口商、多廠商手動網頁上傳、Excel/PDF 自動萃取與 ERP 自動化串接。每家上游只需提交自己負責的片段，系統自動完成 Model / Batch / Item 跨廠拼圖。",
      "walk.s2t": "三層權限控管 ＋ ZKP 零知識防跳單盾",
      "walk.s2d": "嚴格落實歐盟 JRC 三層揭露分級（大眾、利害關係人、歐盟監管機關），結合零知識證明——讓品牌與海關確認符合化學與再生料規範，但永遠看不到你的獨家配方與上游名單。",
      "walk.s3t": "原生歐盟協議簽章與 Registry 註冊",
      "walk.s3d": "自動比對歐盟官方 JSON Schema 與 contentSpecificationIds，透過 eIDAS QTSP 完成 QES/PAdES 合格電子簽章，寫入 EU DPP Registry 並由高安全 Resource Server 提供權限解析。",

      "tier.public": "大眾（消費者）",
      "tier.legit": "利害關係人（品牌／回收）",
      "tier.auth": "歐盟監管機關",

      "api.eyebrow": "跳脫傳統 SaaS · 嵌入式合規過路費基礎設施",
      "api.title": "嵌入洗標、RFID 載體與老牌 ERP 的歐盟合規 API 引擎。",
      "api.lead": "不強迫每家工廠多買一套月租軟體。Kanesh 以「嵌入式基礎設施」運作，直接賦能既有輔料印製廠、傳統 ERP 與外貿平台，讓每一張出貨載體天生具備歐盟法定合規能力。",
      "api.ch1Tag": "01 · 綁定實體載體",
      "api.ch1Title": "洗標、吊牌、RFID / NFC 輔料印製廠",
      "api.ch1Desc": "直接串入印刷排程軟體。每印出一張布標、電池雷雕碼或 NFC 晶片，背景自動完成 EU Schema 驗證、QTSP 簽章與 Registry 註冊，按發證／標籤量計費。",
      "api.ch2Tag": "02 · 既有 ERP / PLM 外掛",
      "api.ch2Title": "老牌製造業 ERP 的即插即用合規核心",
      "api.ch2Desc": "傳統 ERP 廠商無需重養資安與歐盟法規團隊，透過單一 RESTful API 即可為既有客戶加上直連 EU DPP Registry 與隱私保護的合規模組。",
      "api.ch3Tag": "03 · 外貿與供應鏈協作平台",
      "api.ch3Title": "白牌底層引擎，賦能外貿與品牌服務商",
      "api.ch3Desc": "合作夥伴專注工廠溝通與品牌商務，Kanesh 退居後端負責高門檻的歐盟協議演進、資安權限與密碼學存證。",
      "api.runBtn": "▶ 模擬 API 發證",

      "spine.t1": "01 · 一份數據骨幹，多重合規複利",
      "spine.h1": "EU DPP ＋ 碳足跡 ／ CBAM 同步產出",
      "spine.p1": "供應鏈證據只需蒐集一次，即可自動轉換為歐盟 DPP JSON-LD、產品碳足跡報告與品牌稽核包。",
      "spine.t2": "02 · 跟著出貨量成長的彈性計費",
      "spine.h2": "按批次／按載體發證計費，告別高昂月費",
      "spine.p2": "不收僵化的軟體人頭月費，直接攤入批次出貨或標籤 BOM 成本，從單一試點無痛放大至千萬件規模。",
      "spine.t3": "03 · 面向法規長存續架構",
      "spine.h3": "提前佈局 ESPR 法定獨立備份機制",
      "spine.p3": "採用開放 JSON-LD 格式與防篡改快照，為 ESPR 第 10(4) 條長達數至十餘年的資料存續與獨立備份做好準備。",

      "ind.eyebrow": "目標賽道 · 雙核心切入",
      "ind.title": "率先鎖定「電池」與「紡織」兩大歐盟急迫賽道。",
      "ind.lead": "以同一套可插拔合規底層，同時接軌 2027 年即刻上路的電池強制令，以及 2028–29 年龐大的亞洲多層紡織供應鏈。",
      "ind.batBadge1": "2027 年 2 月強制實施",
      "ind.batBadge2": "ITEM 單件級粒度",
      "ind.batTitle": "電池與電動移動（Batteries & E-Mobility）",
      "ind.batDesc": "涵蓋電動車、電動輔助自行車（E-bike）與 >2 kWh 工業電池模組。支援單件序號級溯源、鋰／鈷再生料比例、碳足跡分級與拆解資訊，同時鎖死電池包配方機密。",
      "ind.texBadge1": "2027 Q4 細則定案 · 2028–29 強制",
      "ind.texBadge2": "MODEL / BATCH 批次級粒度",
      "ind.texTitle": "紡織與機能服飾（Textiles & Technical Apparel）",
      "ind.texDesc": "深入供應歐洲戶外與機能品牌的亞洲紗線、織布、染整與成衣多層供應鏈。無縫串接跨廠批次資料，驗證 REACH/PFAS 與再生纖維合規而不洩漏上游名單。",

      "tl.eyebrow": "歐盟法規時間窗",
      "tl.title": "趁測試窗口完成底座串接，強制上路時零卡關出貨。",
      "tl.s1h": "官方測試網對接",
      "tl.s1p": "EU DPP Registry ACC 測試環境已開放，Kanesh 正持續完成簽章與協議壓測。",
      "tl.s2h": "電池護照強制實施",
      "tl.s2p": "電動車、E-bike 與工業電池單件級數位護照正式成為進入歐盟市場的法定門檻。",
      "tl.s3h": "紡織授權法（DA）定案",
      "tl.s3p": "歐盟執委會正式公布紡織品必報欄位、三層揭露細則與載體規範。",
      "tl.s4h": "18 個月品牌搶裝緩衝期",
      "tl.s4p": "歐洲品牌全面要求亞洲供應鏈與洗標輔料廠完成系統串接與測試。",
      "tl.s5h": "全面海關強制執法",
      "tl.s5p": "無合格 DPP 即無法通關，並持續擴展至鋼鐵、鋁材、電子與 CBAM 碳關稅。",

      "cred.eyebrow": "為什麼是 Kanesh",
      "cred.title": "將業界級資安與密碼學，直接帶進歐盟合規基礎設施。",
      "cred.lead": "歐洲軟體商不了解亞洲中小工廠的混亂現場，傳統外包商看不懂歐盟 EN 標準——我們專為這個斷層而生。",
      "cred.c1t": "實戰營運級資安基因",
      "cred.c1d": "核心架構源自端點資安與分散式系統工程實戰，從第一天就以真實營運環境的安全性與可靠度打造，絕非實驗室概念作品。",
      "cred.c2t": "預設隱私的密碼學防線",
      "cred.c2d": "結合 OAuth 2.0 / JWT 細粒度權限、防篡改存證與零知識證明（ZKP），讓合規查核與商業機密保護不再二選一。",
      "cred.c3t": "直連歐盟官方協議標準",
      "cred.c3d": "直接依循歐盟 DPP Registry 測試環境（ACC）、eIDAS QTSP 合格簽章（QES/PAdES）與 CEN/CENELEC 技術規範實作。",
      "cred.stdLabel": "對齊之歐盟標準與技術介面",

      "pilot.eyebrow": "試點與 API 合作",
      "pilot.title": "從一條產品線，或一支洗標／ERP API 開始。",
      "pilot.desc": "趁法規緩衝期以真實產品資料跑通歐盟測試環境，不影響既有產線，提前取得 2027–2029 歐盟大單門票。",
      "pilot.b1": "單一電池型號、一條紡織產線，或一條標籤印製排程即可啟動",
      "pilot.b2": "實際於歐盟官方 DPP Registry（ACC）測試環境完成註冊演練",
      "pilot.b3": "交付「合規資料缺口報告」與「三層揭露權限架構藍圖」",
      "pilot.b4": "即使在試點期間，您的原始 BOM、報價與上游名單依然完全由您掌控",
      "pilot.direct": "想直接聯繫？",

      "form.emailLabel": "公司信箱 *",
      "form.companyLabel": "公司／機構名稱 *",
      "form.sectorLabel": "所屬產業與角色",
      "form.optBat": "電池與電動移動製造商（2027 急迫）",
      "form.optTex": "紡織與成衣工廠／外貿出口商（2028–29）",
      "form.optCar": "洗標／吊牌／RFID 標籤載體製造商",
      "form.optErp": "ERP / PLM / 外貿平台軟體商",
      "form.optBrand": "歐洲品牌商／進口商",
      "form.trackLabel": "希望討論的合作模式",
      "form.trPilot": "單一產品線試點（Direct Pilot）",
      "form.trApi": "嵌入式合規 API ／實體載體綁定合作",
      "form.trRev": "歐盟 DPP Registry 技術架構諮詢",
      "form.optToggle": "補充說明（選填）",
      "form.notesLabel": "目標出貨歐盟時程、年標籤／SKU 規模或想詢問的問題",
      "form.submit": "開啟預填信件寄出 →",
      "form.copy": "複製申請摘要",
      "form.note": "零追蹤純靜態表單：點擊後將自動帶入內容開啟信箱寄至 kanesh.inc@gmail.com，或一鍵複製摘要貼給我們。",

      "faq.eyebrow": "常見問題",
      "faq.title": "合作前最常問的六件事。",
      "faq.lead": "關於 ERP 影響、商業機密保護、嵌入式過路費模式，以及我們對接歐盟官方 Registry 的最新進度。",
      "faq.q1": "工廠導入 Kanesh 需要更換現有的 ERP 或作業流程嗎？",
      "faq.a1": "完全不需要。Kanesh 採用輕量外掛架構（Overlay），相容工廠原本的 Excel、PDF 報告、網頁手動上傳或 ERP 自動串接，讓供應鏈在不中斷生產、不花一年重訓員工的前提下完成合規。",
      "faq.q2": "你們如何防止歐盟品牌或競爭對手看到我們的二三階供應商與獨家配方？",
      "faq.a2": "我們結合歐盟標準的三層角色揭露權限（大眾、利害關係人、歐盟監管機關）與零知識證明（ZKP）。品牌與海關可以驗證這批貨符合化學、再生比例或電池溯源法規，但原始配方、成本結構與上游廠商名單全程加密不外洩。",
      "faq.q3": "嵌入式合規 API 對洗標／RFID 廠商或老牌 ERP 商有什麼好處？",
      "faq.a3": "洗標／RFID 輔料廠與傳統 ERP 商只需串接單一 REST API，不需自建資安與歐盟法規團隊，就能立刻賣出「原生符合歐盟 DPP 規範」的智慧標籤或外掛模組；計費採發證／標籤用量拆帳，取代阻力高的人頭月費。",
      "faq.q4": "為什麼不能直接印一個普通 QR Code 連到公司網頁就好？",
      "faq.a4": "歐盟 ESPR 與電池法規明確要求機器可讀的標準 JSON-LD 格式（含 contentSpecificationIds）、合格電子簽章（eIDAS QTSP）、正式寫入歐盟官方 DPP Registry，以及依法分級的權限控管與多年存續性——一般行銷網頁無法通過海關查驗。",
      "faq.q5": "Kanesh 目前與歐盟官方 DPP Registry 的整合進度到哪裡了？",
      "faq.a5": "我們的 Economic Operator Resource Server 正在持續測試中，並已實際對接歐盟官方 DPP Registry 測試環境（ACC），包含 EU Login Service Account、eIDAS QTSP（QES/PAdES）電子簽章驗證與三層揭露權限實作。",
      "faq.q6": "為什麼同時鎖定「電池（2027）」與「紡織（2028–29）」兩個產業？",
      "faq.a6": "兩者共用同一套底層協議架構（多層溯源、Schema 驗證、QTSP 簽章、隱私保護與載體綁定），且法規時間點完美互補：電池將於 2027 年 2 月強制上路提供即刻實戰需求，紡織則將於 2028–29 帶來龐大的多層供應鏈與實體洗標規模。" ,

      "footer.tag": "專為電池、紡織與實體載體打造的隱私保護型歐盟數位產品護照基礎設施。",
      "footer.col1": "核心平台",
      "footer.col2": "目標賽道",
      "footer.col3": "聯繫我們",
      "footer.sec": "資安與歐盟標準",
      "footer.bat": "電池與電動移動（2027）",
      "footer.tex": "紡織與機能服飾（2028–29）",
      "footer.car": "洗標與 RFID 載體 API",
      "footer.disclaimer": "頁面主控台與 API 回應內容為依據歐盟 DPP Registry（ACC）測試環境規範設計之示意資料。"
    }
  };

  /* ------------------------------------------------------------------------
     2. Interactive Data States (Console, Walkthrough, Embedded API)
     ------------------------------------------------------------------------ */
  var CONSOLE_STATES = [
    {
      litNodes: ["gNode1", "gNode2"],
      sealedNodes: [],
      caption: {
        en: "Step 01 · Heterogeneous factory files normalized into EU schema without changing existing ERPs.",
        "zh-TW": "步驟 01 · 免換既有 ERP，自動將多廠 Excel、PDF 與表單轉為標準歐盟資料模型。"
      },
      metric: { en: "4 sources → 1 JSON-LD", "zh-TW": "4 類來源 → 1 份標準 JSON-LD" },
      schema: { en: "EN 18216 · Schema Parsing", "zh-TW": "EN 18216 · 自動解析驗證中" },
      shield: { en: "Staging in isolated factory vault", "zh-TW": "隔離於工廠端專屬安全空間" },
      seal: { en: "Pending cryptographic seal", "zh-TW": "等待觸發 QTSP 簽章流程" },
      uri: "id.kanesh.io/staging/batch-27"
    },
    {
      litNodes: ["gNode3"],
      sealedNodes: ["gNode3"],
      caption: {
        en: "Step 02 · ZKP circuit verifies REACH / recycled-material compliance while redacting Tier-2 suppliers & costs.",
        "zh-TW": "步驟 02 · 透過 ZKP 與三層權限驗證化學與再生料合規，同時徹底隱藏二階供應商與成本。"
      },
      metric: { en: "0 trade secrets exposed", "zh-TW": "0 筆商業機密外洩" },
      schema: { en: "EN 18216 · PASS (Strict)", "zh-TW": "EN 18216 · 驗證通過" },
      shield: { en: "3-Tier RBAC + ZK-Proof Ready", "zh-TW": "三層權限 ＋ ZKP 證明已生成" },
      seal: { en: "Integrity hash committed", "zh-TW": "防篡改雜湊摘要已鎖定" },
      uri: "id.kanesh.io/zkp/proof-9f3a8c"
    },
    {
      litNodes: ["gNode4", "gNode5"],
      sealedNodes: ["gNode3", "gNode4", "gNode5"],
      caption: {
        en: "Step 03 · Sealed with eIDAS QTSP, registered in EU DPP Registry (ACC), and bound to live QR / RFID carrier.",
        "zh-TW": "步驟 03 · 完成 eIDAS QTSP 電子簽章、註冊至 EU DPP Registry，並寫入洗標／RFID 實體載體。"
      },
      metric: { en: "EU Registry ACC · 200 OK", "zh-TW": "EU Registry ACC · 200 OK" },
      schema: { en: "contentSpecificationIds: v2026", "zh-TW": "contentSpecificationIds: v2026" },
      shield: { en: "Public / Legit / Auth Scoped", "zh-TW": "三層存取權限即時生效" },
      seal: { en: "eIDAS PAdES-QES · Verified", "zh-TW": "eIDAS PAdES-QES · 簽章有效" },
      uri: "id.kanesh.io/01/04710082/10/B27"
    }
  ];

  var WALK_VIEWS = {
    0: {
      label: { en: "STEP 01 · MULTI-TIER OVERLAY INGESTION", "zh-TW": "步驟 01 · 跨廠無痛資料採集（不換 ERP）" },
      footLeft: { en: "Granularity stitched: Batch → Item", "zh-TW": "多粒度自動拼圖：Batch → Item" },
      footRight: { en: "0 factory ERP modifications", "zh-TW": "工廠既有系統零更動" },
      rows: {
        en: [
          { k: "tier_2_cathode_mill.xlsx", v: "Parsed · 42 batch attributes", cls: "" },
          { k: "tier_1_dye_house_cert.pdf", v: "Extracted · OEKO-TEX / REACH", cls: "" },
          { k: "factory_web_portal_form", v: "Submitted · Manual fallback OK", cls: "" },
          { k: "kanesh_graph_stitcher", v: "Merged → EN 18216 JSON-LD", cls: "zk" }
        ],
        "zh-TW": [
          { k: "二階正極／紗線廠 .xlsx", v: "已解析 · 42 項批次屬性", cls: "" },
          { k: "染整廠檢驗報告 .pdf", v: "已萃取 · OEKO-TEX / REACH", cls: "" },
          { k: "協力廠網頁手動上傳", v: "已收齊 · 支援低數位化工廠", cls: "" },
          { k: "Kanesh 多粒度拼圖引擎", v: "已合成 → EN 18216 JSON-LD", cls: "zk" }
        ]
      }
    },
    1: {
      label: { en: "STEP 02 · LIVE 3-TIER DISCLOSURE INSPECTOR", "zh-TW": "步驟 02 · 即時三層揭露權限檢視器" },
      footLeft: { en: "Toggle roles above to inspect live redaction", "zh-TW": "點擊上方角色按鈕，即時檢視權限隔離效果" },
      footRight: { en: "Anti-disintermediation protection", "zh-TW": "徹底防止品牌跳單與配方外流" },
      tiers: {
        public: {
          en: [
            { k: "product_composition", v: "82% Recycled Nylon · 18% Elastane", cls: "" },
            { k: "carbon_footprint_class", v: "Class B · 4.2 kg CO₂e / unit", cls: "" },
            { k: "chemical_compliance", v: "ZK-PROVEN · REACH & PFAS-FREE ✓", cls: "zk" },
            { k: "tier2_sub_supplier_id", v: "LOCKED · PUBLIC SCOPE DENIED", cls: "locked" },
            { k: "dye_formulation_cost", v: "REDACTED · TRADE SECRET SHIELD", cls: "locked" }
          ],
          "zh-TW": [
            { k: "產品材質組成", v: "82% 再生尼龍 · 18% 彈性纖維", cls: "" },
            { k: "產品碳足跡等級", v: "Class B · 4.2 kg CO₂e / 件", cls: "" },
            { k: "化學安全合規驗證", v: "ZKP 驗證通過 · 符合 REACH & 無 PFAS ✓", cls: "zk" },
            { k: "二階供應商名單", v: "已鎖定 · 大眾層級無權存取", cls: "locked" },
            { k: "染整配方與成本結構", v: "已遮罩 · 商業機密防跳單保護", cls: "locked" }
          ]
        },
        legitimate: {
          en: [
            { k: "disassembly_recycling_guide", v: "Monomaterial trim · Thermal-sep ready", cls: "" },
            { k: "recycled_ratio_proof", v: "ZK-PROVEN · >= 80% GRS Verified ✓", cls: "zk" },
            { k: "battery_soh_endpoint", v: "96.4% SoH · 118 cycles (if pack)", cls: "" },
            { k: "tier2_sub_supplier_id", v: "REDACTED · SUPPLIER PRIVACY SHIELD", cls: "locked" },
            { k: "unit_bom_margin", v: "NEVER TRANSMITTED TO BRANDS", cls: "locked" }
          ],
          "zh-TW": [
            { k: "拆解與再生回收指引", v: "單一材質輔料 · 支援熱分離回收", cls: "" },
            { k: "再生料比例合規證明", v: "ZKP 驗證通過 · >= 80% GRS 達標 ✓", cls: "zk" },
            { k: "電池健康度（適用電池）", v: "96.4% SoH · 118 次充放電循環", cls: "" },
            { k: "二階供應商名單", v: "已遮罩 · 供應鏈防跳單保護", cls: "locked" },
            { k: "工廠原料報價與毛利", v: "永不傳送給品牌端", cls: "locked" }
          ]
        },
        authorities: {
          en: [
            { k: "eu_registry_unique_id", v: "urn:eu:dpp:acc:2026-kanesh-88412", cls: "zk" },
            { k: "qtsp_qualified_seal", v: "eIDAS PAdES-B-LT · TrustPro Valid ✓", cls: "zk" },
            { k: "substance_of_concern_audit", v: "Authorized Customs Token Granted", cls: "" },
            { k: "economic_operator_eori", v: "EORI / Verified Legal Signer Attached", cls: "" },
            { k: "audit_trail_hash", v: "sha256:9f3a8c...e41d (Immutable)", cls: "" }
          ],
          "zh-TW": [
            { k: "歐盟 Registry 唯一識別碼", v: "urn:eu:dpp:acc:2026-kanesh-88412", cls: "zk" },
            { k: "QTSP 合格電子簽章", v: "eIDAS PAdES-B-LT · 驗證有效 ✓", cls: "zk" },
            { k: "關注化學物質（SoC）稽核", v: "已核發歐盟海關／監管機構專用授權", cls: "" },
            { k: "經濟營運商與法定簽署人", v: "已綁定 EORI 與實名驗證識別資訊", cls: "" },
            { k: "不可篡改存證雜湊", v: "sha256:9f3a8c...e41d（防篡改鎖定）", cls: "" }
          ]
        }
      }
    },
    2: {
      label: { en: "STEP 03 · EU DPP REGISTRY & QTSP PIPELINE", "zh-TW": "步驟 03 · 歐盟 DPP Registry 註冊與 QTSP 簽章管線" },
      footLeft: { en: "Tested on registry.acc.product-passport.ec.europa.eu", "zh-TW": "實測對接 EU DPP Registry ACC 官方測試環境" },
      footRight: { en: "Protocol-ready for 2027–2029", "zh-TW": "完整就緒 2027–2029 法規上路" },
      rows: {
        en: [
          { k: "1. JSON Schema Check", v: "contentSpecificationIds validated ✓", cls: "zk" },
          { k: "2. QTSP eIDAS Signing", v: "QES / PAdES embedded signature ✓", cls: "zk" },
          { k: "3. EU DPP Registry Sync", v: "Unique ID registered (ACC 200 OK)", cls: "" },
          { k: "4. Resource Server Host", v: "OAuth 2.0 + JWT 3-tier endpoint live", cls: "" }
        ],
        "zh-TW": [
          { k: "1. JSON Schema 驗證", v: "已通過 contentSpecificationIds 校驗 ✓", cls: "zk" },
          { k: "2. QTSP eIDAS 電子簽章", v: "已完成 QES / PAdES 鑲嵌簽章 ✓", cls: "zk" },
          { k: "3. 寫入 EU DPP Registry", v: "唯一識別碼註冊成功（ACC 200 OK）", cls: "" },
          { k: "4. Resource Server 託管", v: "OAuth 2.0 + JWT 三層權限端點上線", cls: "" }
        ]
      }
    }
  };

  var API_CHANNELS = {
    carrier: {
      path: "/v1/passports/carrier-batch-mint",
      title: {
        en: "Physical Carrier Binding · GS1 Digital Link + NFC/RFID",
        "zh-TW": "實體載體綁定 · 洗標 QR Code ＋ RFID / NFC 晶片"
      },
      desc: {
        en: "Metered per-passport or per-batch issuance priced directly into label BOMs—eliminating per-seat SaaS friction.",
        "zh-TW": "直接融入標籤／洗標印製 BOM 成本，按發證量或標籤量抽過路費，無需向工廠推銷月租軟體。"
      },
      req: [
        "<span class='c-cmt'>// Triggered automatically inside label / RFID printer queue</span>",
        "{",
        "  <span class='c-key'>\"partner_type\"</span>: <span class='c-str'>\"label_rfid_converter\"</span>,",
        "  <span class='c-key'>\"sector\"</span>: <span class='c-str'>\"textiles_apparel\"</span>,",
        "  <span class='c-key'>\"granularity\"</span>: <span class='c-str'>\"batch\"</span>,",
        "  <span class='c-key'>\"carrier_format\"</span>: [<span class='c-str'>\"GS1_DIGITAL_LINK_QR\"</span>, <span class='c-str'>\"NFC_NDEF\"</span>],",
        "  <span class='c-key'>\"units\"</span>: <span class='c-num'>100000</span>,",
        "  <span class='c-key'>\"privacy_mode\"</span>: <span class='c-str'>\"zkp_hide_tier2_suppliers\"</span>",
        "}"
      ].join("\n"),
      res: [
        "<span class='c-cmt'>// 200 OK · Registered in EU DPP Registry (ACC) · 184ms</span>",
        "{",
        "  <span class='c-key'>\"registry_id\"</span>: <span class='c-str'>\"urn:eu:dpp:acc:tex-2027-09184\"</span>,",
        "  <span class='c-key'>\"carrier_uri\"</span>: <span class='c-str'>\"https://id.kanesh.io/01/04710012345678/10/B27\"</span>,",
        "  <span class='c-key'>\"qtsp_seal\"</span>: <span class='c-str'>\"eIDAS-PAdES-VERIFIED\"</span>,",
        "  <span class='c-key'>\"zkp_compliance_proof\"</span>: <span class='c-str'>\"0x9f3a...c821 (REACH_OK)\"</span>,",
        "  <span class='c-key'>\"billing_event\"</span>: <span class='c-str'>\"metered_carrier_mint\"</span>",
        "}"
      ].join("\n")
    },
    erp: {
      path: "/v1/erp/sync-and-seal",
      title: {
        en: "Drop-in ERP / PLM Compliance Middleware",
        "zh-TW": "老牌 ERP / PLM 即插即用歐盟合規外掛引擎"
      },
      desc: {
        en: "Adds EU DPP Registry connectivity, QTSP sealing, and battery/textile schemas to legacy ERPs in days.",
        "zh-TW": "讓傳統製造業 ERP 商免養資安與歐盟法規團隊，數日內為既有客戶升級歐盟電池與紡織 DPP 功能。"
      },
      req: [
        "<span class='c-cmt'>// Webhook from existing factory ERP production release</span>",
        "{",
        "  <span class='c-key'>\"partner_type\"</span>: <span class='c-str'>\"legacy_manufacturing_erp\"</span>,",
        "  <span class='c-key'>\"sector\"</span>: <span class='c-str'>\"industrial_ev_battery\"</span>,",
        "  <span class='c-key'>\"granularity\"</span>: <span class='c-str'>\"item\"</span>,",
        "  <span class='c-key'>\"pack_serial\"</span>: <span class='c-str'>\"TW-LFP-2027-004918\"</span>,",
        "  <span class='c-key'>\"carbon_footprint_kg\"</span>: <span class='c-num'>64.8</span>,",
        "  <span class='c-key'>\"disclosure_policy\"</span>: <span class='c-str'>\"eu_3tier_strict\"</span>",
        "}"
      ].join("\n"),
      res: [
        "<span class='c-cmt'>// 200 OK · Battery Passport Item Sealed · 210ms</span>",
        "{",
        "  <span class='c-key'>\"registry_id\"</span>: <span class='c-str'>\"urn:eu:dpp:acc:bat-2027-004918\"</span>,",
        "  <span class='c-key'>\"schema_spec\"</span>: <span class='c-str'>\"EU-2023-1542-v1.4\"</span>,",
        "  <span class='c-key'>\"laser_qr_payload\"</span>: <span class='c-str'>\"https://id.kanesh.io/01/04719920/21/004918\"</span>,",
        "  <span class='c-key'>\"qtsp_seal\"</span>: <span class='c-str'>\"eIDAS-QES-VALID\"</span>,",
        "  <span class='c-key'>\"escrow_snapshot\"</span>: <span class='c-str'>\"sha256:4a12...f90c\"</span>",
        "}"
      ].join("\n")
    },
    trade: {
      path: "/v1/platforms/multi-tier-stitch",
      title: {
        en: "White-Label Engine for Trade & Sourcing Platforms",
        "zh-TW": "外貿與供應鏈協作平台的白牌合規底層"
      },
      desc: {
        en: "Partners own brand & factory relationships; Kanesh handles multi-tier data stitching, privacy proofs, and EU Registry ops.",
        "zh-TW": "通路夥伴專注業務與工廠溝通，Kanesh 負責最硬核的多廠拼圖、防洩密權限與歐盟官方系統維運。"
      },
      req: [
        "<span class='c-cmt'>// Multi-factory aggregation via partner sourcing portal</span>",
        "{",
        "  <span class='c-key'>\"partner_type\"</span>: <span class='c-str'>\"b2b_trade_platform\"</span>,",
        "  <span class='c-key'>\"tier_submissions\"</span>: [<span class='c-str'>\"yarn_lot_88\"</span>, <span class='c-str'>\"dye_batch_14\"</span>, <span class='c-str'>\"cut_sew_03\"</span>],",
        "  <span class='c-key'>\"target_brand_scope\"</span>: <span class='c-str'>\"legitimate_interest\"</span>,",
        "  <span class='c-key'>\"cbam_export\"</span>: <span class='c-num'>true</span>",
        "}"
      ].join("\n"),
      res: [
        "<span class='c-cmt'>// 200 OK · 3 Factory Tiers Stitched & Sealed · 195ms</span>",
        "{",
        "  <span class='c-key'>\"dpp_status\"</span>: <span class='c-str'>\"REGISTERED_EU_ACC\"</span>,",
        "  <span class='c-key'>\"brand_view_url\"</span>: <span class='c-str'>\"https://id.kanesh.io/v/legit/lot-88-14\"</span>,",
        "  <span class='c-key'>\"hidden_tiers_verified\"</span>: <span class='c-num'>3</span>,",
        "  <span class='c-key'>\"carbon_report_ready\"</span>: <span class='c-num'>true</span>",
        "}"
      ].join("\n")
    }
  };

  /* ------------------------------------------------------------------------
     3. State & Render Functions
     ------------------------------------------------------------------------ */
  var state = {
    lang: "en",
    consoleStep: 0,
    walkStep: 1, // Default to Step 02 (3-Tier Disclosure Inspector) or Step 01? Let's start at Step 01 (0) and show interactive switcher smoothly!
    tier: "public",
    channel: "carrier",
    apiSimulated: false
  };

  // Start walkthrough on Step 02 (index 1) so the 3-tier disclosure switcher is immediately active, or keep 0 and let user click?
  // Starting at index 0 matches the active card in HTML — let's keep state.walkStep = 0 and dynamically toggle tierTabs visibility.
  state.walkStep = 0;

  function applyLanguage(lang) {
    state.lang = lang === "zh-TW" ? "zh-TW" : "en";
    document.documentElement.lang = state.lang;
    try { localStorage.setItem("kanesh_lang", state.lang); } catch (e) {}

    var dict = I18N[state.lang];
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].indexOf("\n") !== -1) {
          el.innerHTML = dict[key].replace(/\n/g, "<br />");
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update page title & placeholders
    document.title = state.lang === "zh-TW"
      ? "Kanesh — 歐盟數位產品護照（DPP）合規基礎設施"
      : "Kanesh — EU Digital Product Passport Compliance Infrastructure";

    var fCompany = document.getElementById("fCompany");
    var fNotes = document.getElementById("fNotes");
    if (fCompany) {
      fCompany.placeholder = state.lang === "zh-TW"
        ? "例如：長溢實業 / XX 電池科技 / XX 輔料印製"
        : "e.g., Pacific Technical Mills / VoltPack";
    }
    if (fNotes) {
      fNotes.placeholder = state.lang === "zh-TW"
        ? "可填寫預計出口歐盟時間、年產量或想串接的系統類型..."
        : "Optional context about your products or integration goals...";
    }

    // Update lang toggle active state
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });

    renderConsole();
    renderWalkthrough();
    renderApiBox();
  }

  function renderConsole() {
    var s = CONSOLE_STATES[state.consoleStep];
    var lang = state.lang;

    // Stepper active states
    document.querySelectorAll("[data-console-step]").forEach(function (btn) {
      var idx = parseInt(btn.getAttribute("data-console-step"), 10);
      var active = idx === state.consoleStep;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Source highlighting
    document.querySelectorAll("#consoleSources .source-item").forEach(function (item) {
      var match = parseInt(item.getAttribute("data-step-match"), 10);
      item.classList.toggle("active", match === state.consoleStep);
    });

    // SVG Node highlights
    ["gNode1", "gNode2", "gNode3", "gNode4", "gNode5"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle("lit", s.litNodes.indexOf(id) !== -1);
      el.classList.toggle("sealed", s.sealedNodes.indexOf(id) !== -1);
    });

    document.getElementById("consoleCaption").textContent = s.caption[lang];
    document.getElementById("consoleMetric").textContent = s.metric[lang];
    document.getElementById("telSchema").textContent = s.schema[lang];
    document.getElementById("telShield").textContent = s.shield[lang];
    document.getElementById("telSeal").textContent = s.seal[lang];
    document.getElementById("telUri").textContent = s.uri;
  }

  function renderWalkthrough() {
    var lang = state.lang;
    var step = state.walkStep;
    var cfg = WALK_VIEWS[step];

    document.querySelectorAll("[data-walk-step]").forEach(function (btn) {
      var idx = parseInt(btn.getAttribute("data-walk-step"), 10);
      var active = idx === step;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var tierTabs = document.getElementById("tierTabs");
    if (tierTabs) {
      tierTabs.style.display = step === 1 ? "inline-flex" : "none";
    }

    document.getElementById("walkStageLabel").textContent = cfg.label[lang];
    document.getElementById("walkFootLeft").textContent = cfg.footLeft[lang];
    document.getElementById("walkFootRight").textContent = cfg.footRight[lang];

    var rows = step === 1 ? cfg.tiers[state.tier][lang] : cfg.rows[lang];
    var viewport = document.getElementById("walkViewport");
    viewport.innerHTML = rows.map(function (r) {
      return (
        '<div class="data-row">' +
          '<span class="dk">' + r.k + "</span>" +
          '<span class="dv ' + r.cls + '">' + r.v + "</span>" +
        "</div>"
      );
    }).join("");

    document.querySelectorAll("[data-tier]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tier") === state.tier);
    });
  }

  function renderApiBox() {
    var ch = API_CHANNELS[state.channel];
    var lang = state.lang;

    document.querySelectorAll("[data-channel]").forEach(function (btn) {
      var active = btn.getAttribute("data-channel") === state.channel;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.getElementById("apiPath").textContent = ch.path;
    document.getElementById("apiCode").innerHTML = state.apiSimulated ? ch.res : ch.req;
    document.getElementById("carrierTitle").textContent = ch.title[lang];
    document.getElementById("carrierDesc").textContent = ch.desc[lang];

    var runBtn = document.getElementById("runApiBtn");
    if (runBtn) {
      if (state.apiSimulated) {
        runBtn.textContent = lang === "zh-TW" ? "↺ 查看請求 JSON" : "↺ View Request";
      } else {
        runBtn.textContent = I18N[lang]["api.runBtn"];
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. Event Listeners & UX Polish
     ------------------------------------------------------------------------ */
  function init() {
    // Sticky nav scroll morph
    var nav = document.getElementById("siteNav");
    function onScroll() {
      nav.classList.toggle("stuck", window.scrollY > 30);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile nav toggle
    var menuBtn = document.getElementById("mobileMenuBtn");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("menu-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.querySelectorAll(".nav-links a").forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("menu-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Language switcher
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    // Hero Console stepper
    document.querySelectorAll("[data-console-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.consoleStep = parseInt(btn.getAttribute("data-console-step"), 10);
        renderConsole();
      });
    });

    // Walkthrough steps
    document.querySelectorAll("[data-walk-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.walkStep = parseInt(btn.getAttribute("data-walk-step"), 10);
        renderWalkthrough();
      });
    });

    // Walkthrough 3-tier disclosure tabs
    document.querySelectorAll("[data-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tier = btn.getAttribute("data-tier");
        renderWalkthrough();
      });
    });

    // Embedded API channel tabs
    document.querySelectorAll("[data-channel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.channel = btn.getAttribute("data-channel");
        state.apiSimulated = false;
        renderApiBox();
      });
    });

    // Simulate API Mint toggle
    var runApiBtn = document.getElementById("runApiBtn");
    if (runApiBtn) {
      runApiBtn.addEventListener("click", function () {
        state.apiSimulated = !state.apiSimulated;
        renderApiBox();
      });
    }

    // FAQ Accordion
    document.querySelectorAll(".faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.parentElement;
        var isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach(function (el) {
          el.classList.remove("open");
          el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Pilot Form progressive disclosure + mailto/copy builder
    var optToggle = document.getElementById("optionalToggle");
    var optWrap = document.getElementById("optionalWrap");
    var optPlus = document.getElementById("optPlus");
    if (optToggle && optWrap) {
      optToggle.addEventListener("click", function () {
        var open = optWrap.classList.toggle("open");
        optToggle.setAttribute("aria-expanded", open ? "true" : "false");
        optPlus.textContent = open ? "−" : "+";
      });
    }

    function buildInquiryText() {
      var email = (document.getElementById("fEmail").value || "").trim();
      var company = (document.getElementById("fCompany").value || "").trim();
      var sectorEl = document.getElementById("fSector");
      var trackEl = document.getElementById("fTrack");
      var notes = (document.getElementById("fNotes").value || "").trim();

      var sector = sectorEl.options[sectorEl.selectedIndex].text;
      var track = trackEl.options[trackEl.selectedIndex].text;

      return {
        subject: "[Kanesh Inquiry] " + (company || "Pilot / API") + " — " + track,
        body: [
          "Hello Kanesh team,",
          "",
          "Work Email: " + (email || "(not provided)"),
          "Organization: " + (company || "(not provided)"),
          "Sector & Role: " + sector,
          "Integration Track: " + track,
          notes ? ("Additional Details:\n" + notes) : "",
          "",
          "Sent via kanesh.io landing page"
        ].filter(function (line, i, arr) {
          return !(line === "" && arr[i - 1] === "");
        }).join("\n")
      };
    }

    var form = document.getElementById("pilotForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = buildInquiryText();
        var href = "mailto:kanesh.inc@gmail.com?subject=" + encodeURIComponent(msg.subject) + "&body=" + encodeURIComponent(msg.body);
        window.location.href = href;
      });
    }

    var copyBtn = document.getElementById("copyInquiryBtn");
    var feedback = document.getElementById("formFeedback");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var msg = buildInquiryText();
        var full = "To: kanesh.inc@gmail.com\nSubject: " + msg.subject + "\n\n" + msg.body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(full).then(function () {
            feedback.textContent = state.lang === "zh-TW"
              ? "已複製結構化合作摘要，可直接貼上寄至 kanesh.inc@gmail.com。"
              : "Copied structured brief to clipboard — paste directly into an email to kanesh.inc@gmail.com.";
            feedback.style.color = "var(--teal)";
          });
        }
      });
    }

    // Scroll reveal observer
    var rvs = document.querySelectorAll(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
      rvs.forEach(function (el) { io.observe(el); });
      setTimeout(function () {
        rvs.forEach(function (el) { el.classList.add("in"); });
      }, 2200);
    } else {
      rvs.forEach(function (el) { el.classList.add("in"); });
    }

    // Initial language detection (URL param ?lang=zh-TW overrides; default EN)
    var params = new URLSearchParams(window.location.search);
    var initLang = params.get("lang") === "zh-TW" ? "zh-TW" : "en";
    applyLanguage(initLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
