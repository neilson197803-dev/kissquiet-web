/* Kiss Quiet Where-to-Buy & Global Sales Network — Full 7-Language Localization */
(function () {
  "use strict";

  const WTB_TITLES = {
    zh: "全球銷售據點 Global Sales Locations | Kiss Quiet 凱斯克",
    en: "Where to Buy · Global Sales Network | Kiss Quiet",
    ja: "販売拠点・正規代理店一覧 | Kiss Quiet",
    de: "Bezugsquellen · Globales Vertriebsnetz | Kiss Quiet",
    fr: "Où Acheter · Réseau Mondial | Kiss Quiet",
    es: "Dónde Comprar · Red Global de Ventas | Kiss Quiet",
    it: "Dove Acquistare · Rete Vendita Globale | Kiss Quiet"
  };

  const UI = {
    en: {
      h1: "Where to Buy",
      sub: "Select a continent and country/region to explore Kiss Quiet authorized online stores, retail partners, and regional export desks.",
      regions: ["Asia", "Europe", "Americas", "Africa", "Oceania"],
      countries: {
        tw: "Taiwan", kr: "South Korea", jp: "Japan",
        hk: "Hong Kong & Macau", sg: "Singapore", my: "Malaysia", th: "Thailand", vn: "Vietnam", "ph-id": "Philippines & Indonesia", "in": "India",
        sea: "Southeast Asia & APAC",
        de: "Germany", "eu-west": "Western Europe (UK/FR/ES/NL)",
        na: "North America (US/CA)", latam: "Latin America",
        af: "Africa", anz: "Australia & New Zealand"
      },
      twHeads: ["① Authorized Distributors (Taiwan)", "② Authorized Physical Retail Stores (Taiwan)", "③ Online Shopping Platforms (Taiwan)"],
      twDist: [
        ["TAIWAN DISTRIBUTOR", "Krone Tech (立光科技)", "Authorized Taiwan PC component & PSU distributor offering genuine Kiss Quiet stock and after-sales support.", "Visit Krone Tech →"],
        ["TAIWAN DISTRIBUTOR", "AIBO / Jinlan Enterprise (鈞嵐企業)", "Authorized Taiwan PC peripheral & PSU distributor providing nationwide retail coverage for genuine Kiss Quiet products.", "Visit AIBO Official →"]
      ],
      twRetail: [
        ["PHYSICAL RETAIL · NATIONWIDE", "Sinya Digital (欣亞數位)", "Order online or visit Sinya Digital retail stores across Taiwan for genuine Kiss Quiet power supplies."],
        ["PHYSICAL RETAIL · AUTHORIZED", "YOYO 3C", "Authorized Taiwan 3C & PC component store offering Kiss Quiet PSU consultation and custom PC builds."],
        ["PHYSICAL RETAIL · DIY SPECIALIST", "XiaoBai Workshop (小白的生活工場)", "Renowned Taiwan PC DIY & cooling specialist with physical pickup and online ordering."],
        ["PHYSICAL RETAIL · AUTHORIZED", "OCPC DIY (超頻電腦)", "Professional gaming PC & DIY store offering in-store consultation and online ordering."],
        ["PHYSICAL RETAIL · AUTHORIZED", "DeYuan Computer (德源電腦)", "Established Taiwan PC DIY store and online configurator carrying genuine Kiss Quiet PSUs."],
        ["PHYSICAL RETAIL · TAICHUNG", "YiAn Info (逸安資訊)", "Taichung PC DIY & 3C retail partner offering Kiss Quiet PSU stock and assembly service."],
        ["PHYSICAL RETAIL · AUTHORIZED", "LianTai Computer (聯太電腦)", "Authorized Taiwan hardware & system integration partner carrying genuine Kiss Quiet PSUs."]
      ],
      twOnline: [
        ["Shopee Taiwan", "Official & Authorized Stores", "Direct online purchase of SILENT G3 / GX3 Gold PSUs and full-series ECO LED lighting.", "Shop on Shopee →"],
        ["Coupang Taiwan", "Rocket Delivery Channel", "Fast delivery on ATX 3.1 Gold PSUs (Silent G3 / GX3 Black & White) and LED lighting.", "Shop on Coupang →"],
        ["momo Shopping", "momo Authorized Store", "Full range of Kiss Quiet power supplies and LED luminaires with seasonal promotions.", "Shop on momo →"],
        ["ETMall (東森購物)", "ETMall Authorized Channel", "Authorized online storefront for ATX 3.1 PSUs and energy-saving LED fixtures.", "Shop on ETMall →"],
        ["PChome 24h", "PChome Taiwan Authorized", "24-hour express shipping across Taiwan with official manufacturer warranty.", "Shop on PChome 24h →"],
        ["PXBox (全電商)", "PXMart Official Online", "PXMart official e-commerce platform carrying Kiss Quiet ECO LED lighting and PSUs.", "Shop on PXBox →"],
        ["OCPC Online", "OCPC Online Store", "Online DIY configurator and nationwide delivery for Kiss Quiet power supplies.", "Shop at OCPC →"],
        ["DeYuan Online", "DeYuan Online Store", "Fast-shipping online catalog for genuine Kiss Quiet power supplies.", "Shop at DeYuan →"],
        ["PC Mall (速易購)", "PC Mall Online Platform", "Taiwan 3C & PC hardware e-commerce platform offering genuine Kiss Quiet PSUs.", "Shop on PC Mall →"]
      ]
    },
    ja: {
      h1: "販売拠点・正規代理店",
      sub: "地域と国・エリアを選択して、Kiss Quiet 正規販売代理店・公式オンラインストア・輸出窓口をご確認ください。",
      regions: ["アジア", "ヨーロッパ", "アメリカ大陸", "アフリカ", "オセアニア"],
      countries: {
        tw: "台湾", kr: "韓国", jp: "日本",
        hk: "香港・マカオ", sg: "シンガポール", my: "マレーシア", th: "タイ", vn: "ベトナム", "ph-id": "フィリピン・インドネシア", "in": "インド",
        sea: "東南アジア・APAC",
        de: "ドイツ", "eu-west": "西欧（英・仏・西・蘭）",
        na: "北米（米国・カナダ）", latam: "中南米",
        af: "アフリカ", anz: "オーストラリア・NZ"
      },
      twHeads: ["① 台湾正規代理店（Authorized Distributors）", "② 台湾正規実店舗（Authorized Retail Stores）", "③ 台湾オンラインストア（Online Platforms）"]
    },
    de: {
      h1: "Bezugsquellen",
      sub: "Wählen Sie Kontinent und Land, um autorisierte Händler, Online-Shops und Export-Ansprechpartner von Kiss Quiet zu finden.",
      regions: ["Asien", "Europa", "Amerika", "Afrika", "Ozeanien"],
      countries: {
        tw: "Taiwan", kr: "Südkorea", jp: "Japan",
        hk: "Hongkong & Macau", sg: "Singapur", my: "Malaysia", th: "Thailand", vn: "Vietnam", "ph-id": "Philippinen & Indonesien", "in": "Indien",
        sea: "Südostasien & APAC",
        de: "Deutschland", "eu-west": "Westeuropa (UK/FR/ES/NL)",
        na: "Nordamerika (US/CA)", latam: "Lateinamerika",
        af: "Afrika", anz: "Australien & Neuseeland"
      },
      twHeads: ["① Autorisierte Distributoren (Taiwan)", "② Autorisierte Fachhändler (Taiwan)", "③ Online-Marktplätze (Taiwan)"]
    },
    fr: {
      h1: "Points de vente",
      sub: "Sélectionnez un continent et un pays pour découvrir nos boutiques en ligne agréées et nos distributeurs internationaux.",
      regions: ["Asie", "Europe", "Amériques", "Afrique", "Océanie"],
      countries: {
        tw: "Taïwan", kr: "Corée du Sud", jp: "Japon",
        hk: "Hong Kong & Macao", sg: "Singapour", my: "Malaisie", th: "Thaïlande", vn: "Vietnam", "ph-id": "Philippines & Indonésie", "in": "Inde",
        sea: "Asie du Sud-Est & APAC",
        de: "Allemagne", "eu-west": "Europe de l'Ouest",
        na: "Amérique du Nord", latam: "Amérique Latine",
        af: "Afrique", anz: "Australie & Nouvelle-Zélande"
      },
      twHeads: ["① Distributeurs Agréés (Taïwan)", "② Magasins Physiques Agréés (Taïwan)", "③ Plateformes en Ligne (Taïwan)"]
    },
    es: {
      h1: "Dónde Comprar",
      sub: "Seleccione continente y país para explorar tiendas oficiales, distribuidores autorizados y contactos de exportación.",
      regions: ["Asia", "Europa", "América", "África", "Oceanía"],
      countries: {
        tw: "Taiwán", kr: "Corea del Sur", jp: "Japón",
        hk: "Hong Kong y Macao", sg: "Singapur", my: "Malasia", th: "Tailandia", vn: "Vietnam", "ph-id": "Filipinas e Indonesia", "in": "India",
        sea: "Sudeste Asiático y APAC",
        de: "Alemania", "eu-west": "Europa Occidental",
        na: "Norteamérica", latam: "Latinoamérica",
        af: "África", anz: "Australia y Nueva Zelanda"
      },
      twHeads: ["① Distribuidores Autorizados (Taiwán)", "② Tiendas Físicas Autorizadas (Taiwán)", "③ Plataformas Online (Taiwán)"]
    },
    it: {
      h1: "Dove Acquistare",
      sub: "Seleziona continente e paese per scoprire negozi online, rivenditori autorizzati e contatti export Kiss Quiet.",
      regions: ["Asia", "Europa", "Americhe", "Africa", "Oceania"],
      countries: {
        tw: "Taiwan", kr: "Corea del Sud", jp: "Giappone",
        hk: "Hong Kong e Macao", sg: "Singapore", my: "Malesia", th: "Thailandia", vn: "Vietnam", "ph-id": "Filippine e Indonesia", "in": "India",
        sea: "Sud-est Asiatico & APAC",
        de: "Germania", "eu-west": "Europa Occidentale",
        na: "Nord America", latam: "America Latina",
        af: "Africa", anz: "Australia e Nuova Zelanda"
      },
      twHeads: ["① Distributori Autorizzati (Taiwan)", "② Negozi Fisici Autorizzati (Taiwan)", "③ Piattaforme Online (Taiwan)"]
    }
  };

  function setT(el, val, isHtml) {
    if (!el) return;
    const prop = isHtml ? "innerHTML" : "textContent";
    const key = isHtml ? "kqWtbOrigHtml" : "kqWtbOrigText";
    if (!(key in el.dataset)) el.dataset[key] = el[prop];
    el[prop] = val === null ? el.dataset[key] : val;
  }

  window.kqLocalizeWtb = function (lang) {
    const L = (lang || "zh").toLowerCase();
    const isZh = L === "zh";
    const isWtbPage = location.pathname.toLowerCase().includes("where-to-buy");
    if (isWtbPage) document.title = WTB_TITLES[L] || WTB_TITLES.en;

    const d = isZh ? null : (UI[L] || UI.en);
    const dEn = isZh ? null : UI.en;

    if (isWtbPage) {
      setT(document.querySelector(".wtb-hero h1, .cm-full-banner-content h1"), d ? d.h1 : null, false);
      setT(document.querySelector(".wtb-hero p, .cm-utility-section .container > div:first-child p"), d ? d.sub : null, false);
    }

    document.querySelectorAll("#regionBar .kq-region-btn").forEach((btn, i) => {
      setT(btn, d ? d.regions[i] : null, false);
    });
    document.querySelectorAll(".kq-country-btn").forEach((btn) => {
      const c = btn.getAttribute("data-country");
      setT(btn, d && d.countries[c] ? d.countries[c] : null, false);
    });

    // Taiwan section headings
    document.querySelectorAll("#country-tw > h2.wtb-subhead, #country-tw > h3").forEach((h, i) => {
      setT(h, d && d.twHeads ? d.twHeads[i] : null, false);
    });

    // Taiwan cards (both on where-to-buy.html and contact.html Tab 5)
    const grids = document.querySelectorAll("#country-tw > .wtb-grid, #country-tw > .kq-steps-bar, #country-tw > .kq-warranty-strip");
    const ctaVisit = { en: "Visit Official Site →", ja: "公式サイトへ →", de: "Zur Website →", fr: "Visiter le site →", es: "Visitar sitio →", it: "Visita il sito →" }[L] || "Visit →";
    const ctaShop = { en: "Shop Online →", ja: "オンラインストアへ →", de: "Zum Online-Shop →", fr: "Acheter en ligne →", es: "Comprar online →", it: "Acquista online →" }[L] || "Shop →";
    if (grids[0]) {
      Array.from(grids[0].children).forEach((card, i) => {
        const item = dEn && dEn.twDist[i];
        setT(card.querySelector(".wtb-badge, span"), item ? item[0] : null, false);
        setT(card.querySelector("h3, strong"), item ? item[1] : null, false);
        setT(card.querySelector("p"), item ? item[2] : null, false);
        setT(card.querySelector(".wtb-cta"), isZh ? null : (item ? item[3] : ctaVisit), false);
      });
    }
    if (grids[1]) {
      Array.from(grids[1].children).forEach((card, i) => {
        const item = dEn && dEn.twRetail[i];
        setT(card.querySelector(".wtb-badge, span"), item ? item[0] : null, false);
        setT(card.querySelector("h3, strong"), item ? item[1] : null, false);
        setT(card.querySelector("p"), item ? item[2] : null, false);
        setT(card.querySelector(".wtb-cta"), isZh ? null : ctaVisit, false);
      });
    }
    if (grids[2]) {
      Array.from(grids[2].children).forEach((card, i) => {
        const item = dEn && dEn.twOnline[i];
        setT(card.querySelector(".wtb-badge, .kq-tier-years"), item ? item[0] : null, false);
        setT(card.querySelector("h3"), item ? item[1] : null, false);
        setT(card.querySelector("p"), item ? item[2] : null, false);
        setT(card.querySelector(".wtb-cta"), isZh ? null : (item ? item[3] : ctaShop), false);
      });
    }

    // Regional panels on where-to-buy.html
    if (isWtbPage) {
      const regionalEn = {
        kr: [["SOUTH KOREA · MARKET & DISTRIBUTION", "KC Certified · Coupang KR / Danawa / Compuzone", "Supporting Korean KC safety certification and localized packaging for PC DIY distributors and SIs."], ["EXPORT DESK · SOUTH KOREA", "Global Export Team — South Korea", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320"]],
        jp: [["JAPAN · MARKET & DISTRIBUTION", "PSE Certified · Amazon JP / Rakuten / Akihabara DIY", "100% Japanese 105°C capacitors and quiet FDB fans tailored for Japan's silent PC and commercial LED markets."], ["EXPORT DESK · JAPAN", "Global Export Team — Japan", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320"]],
        hk: [["HONG KONG & MACAU", "Golden Computer Centre / Wan Chai / Online", "220V UK-plug BSMI/CE certified PSUs and LED lighting for Hong Kong & Macau resellers."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        sg: [["SINGAPORE", "Sim Lim Square · Lazada SG · Shopee SG", "230V UK-plug ATX 3.1 PSUs & commercial LED fixtures for Singapore IT retailers and SIs."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        my: [["MALAYSIA", "Lowyat Plaza · Shopee MY · Lazada MY", "Tropical high-ambient PSU cooling & IP66 outdoor LED floodlights for Malaysia partners."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        th: [["THAILAND", "Pantip / Fortune Town · Shopee TH · Lazada TH", "Full-voltage 100–240V Active PFC PSUs and LED lighting for Thailand system integrators."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        vn: [["VIETNAM", "Hanoi & HCMC PC DIY Distributors", "ATX 3.1 gaming PSUs and industrial LED lighting for Vietnam distributors and internet cafes."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        "ph-id": [["PHILIPPINES & INDONESIA", "Manila · Jakarta · Regional E-Commerce", "Wide-voltage 100–240V PSUs built for grid stability and tropical climate durability."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        in: [["INDIA", "Mumbai · Delhi · Bengaluru IT Channels", "BIS-ready wide-voltage PSUs and industrial IP66 LED solutions for India partners."], ["EXPORT DESK", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        de: [["GERMANY · ECO ENGINEERING HERITAGE", "CE / TÜV-GS / ErP Lot 6 Full Compliance", "Born from German ECO & low-noise engineering principles. Full 230V ATX 3.1 lineup; welcoming DACH distributors."], ["EUROPE EXPORT DESK", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        "eu-west": [["WESTERN EUROPE", "UK · France · Spain · Netherlands · Italy", "Amazon EU, PC system integrators, and commercial LED contractors with full RoHS / REACH / CE compliance."], ["PARTNER WITH US", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        na: [["NORTH AMERICA", "USA · Canada (UL / cUL / FCC / 80 PLUS®)", "115V 80 PLUS® Gold / Dual-Titanium & UL/FCC certified. Open for US/CA distributors and SI projects."], ["AMERICAS EXPORT DESK", "Americas Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        latam: [["LATIN AMERICA", "Mexico · Brazil · Chile · Colombia", "Full-range 100–240V Active PFC engineered for diverse regional grids."]],
        af: [["AFRICA", "South Africa · Egypt · North & East Africa", "100–240V wide-voltage stability and high-temperature thermal design for African markets."], ["AFRICA EXPORT DESK", "Global Export Team — Africa", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
        anz: [["OCEANIA & MIDDLE EAST", "Australia · New Zealand · UAE · Saudi Arabia", "RCM / CB certified with 50°C high-ambient cooling for PC PSUs and IP66 outdoor LED floodlights."], ["GLOBAL EXPORT DESK", "International Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]]
      };
      Object.keys(regionalEn).forEach((cid) => {
        const cards = document.querySelectorAll(`#country-${cid} .wtb-card, #country-${cid} .kq-step-pill`);
        cards.forEach((card, idx) => {
          const item = isZh ? null : regionalEn[cid][idx];
          setT(card.querySelector(".wtb-badge, span"), item ? item[0] : null, false);
          setT(card.querySelector("h3, strong"), item ? item[1] : null, false);
          setT(card.querySelector("p"), item ? item[2] : null, true);
        });
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    const sel = document.getElementById("langSelect");
    const init = (sel && sel.value) || localStorage.getItem("kq_lang") || "zh";
    window.kqLocalizeWtb(init);
    if (sel) {
      sel.addEventListener("change", function () {
        setTimeout(() => window.kqLocalizeWtb(sel.value), 5);
      });
    }
  });
})();
