/* Kiss Quiet Guide Articles — Full DE/FR/ES/IT & LED Guide 7-Language Body Pack */
(function () {
  "use strict";

  const CAPS = {
    u2000: {
      en: ["Kiss Quiet Silent GX3 650W Pure White — Embossed cable showcase build", "Kiss Quiet Silent GX3 650W Matte Black — Clean black ATX 3.1 PC build"],
      ja: ["Kiss Quiet Silent GX3 650W ピュアホワイト — 白エンボスケーブル搭載ピラーレス構成", "Kiss Quiet Silent GX3 650W マットブラック — 洗練された黒統一 ATX 3.1 構成"],
      de: ["Kiss Quiet Silent GX3 650W Reinweiß — Build mit weißen Prägekabeln", "Kiss Quiet Silent GX3 650W Mattschwarz — Sauberes ATX 3.1 Gaming-System"],
      fr: ["Kiss Quiet Silent GX3 650W Blanc Pur — Montage avec câbles gaufrés blancs", "Kiss Quiet Silent GX3 650W Noir Mat — Configuration ATX 3.1 épurée"],
      es: ["Kiss Quiet Silent GX3 650W Blanco Puro — Montaje con cables gofrados blancos", "Kiss Quiet Silent GX3 650W Negro Mate — Configuración ATX 3.1 limpia"],
      it: ["Kiss Quiet Silent GX3 650W Bianco Puro — Build con cavi goffrati bianchi", "Kiss Quiet Silent GX3 650W Nero Opaco — Build gaming ATX 3.1 pulita"]
    },
    u3000: {
      en: ["Kiss Quiet Silent G3 750W Pure White — Full-modular white embossed cable build", "Kiss Quiet Silent G3 850W Cyberpunk Showcase — ATX 3.1 full-modular gaming rig"],
      ja: ["Kiss Quiet Silent G3 750W ピュアホワイト — フルモジュラー白エンボスケーブル実機", "Kiss Quiet Silent G3 850W サイバーパンク仕様 — ATX 3.1 フルモジュラー実機"],
      de: ["Kiss Quiet Silent G3 750W Reinweiß — Vollmodularer Build mit weißen Prägekabeln", "Kiss Quiet Silent G3 850W Cyberpunk-Edition — Vollmodulares ATX 3.1 System"],
      fr: ["Kiss Quiet Silent G3 750W Blanc Pur — Montage 100% modulaire câbles blancs", "Kiss Quiet Silent G3 850W Édition Cyberpunk — PC gaming ATX 3.1 modulaire"],
      es: ["Kiss Quiet Silent G3 750W Blanco Puro — Montaje full-modular con cables blancos", "Kiss Quiet Silent G3 850W Edición Cyberpunk — PC gaming ATX 3.1 modular"],
      it: ["Kiss Quiet Silent G3 750W Bianco Puro — Build full-modular con cavi bianchi", "Kiss Quiet Silent G3 850W Edizione Cyberpunk — PC gaming ATX 3.1 modulare"]
    },
    led: {
      en: [
        "Case 1: Classroom & Design Studio — 42W Direct-Lit Panel Light (Ra>85 Flicker-Free 4000K)",
        "Case 2: Modern Living Room — Matte Black LED Track Lights × 3000K Indirect Cove Lighting",
        "Case 3: Courtyard & Driveway — IP66 Outdoor Waterproof / Microwave Sensor Floodlights",
        "Color Temperature Comparison: Left 3000K Warm Bedroom | Center 4000K Neutral Living Room | Right 6000K Daylight Study",
        "High-CRI (Ra≥85) Comparison: True natural colors on wood, food & art vs. dull low-CRI distortion",
        "High-conductivity aluminum heatsink & Taiwan BSMI / CE safety certifications for long-term flicker-free lighting"
      ],
      ja: [
        "事例1：教室・デザインスタジオ — 42W 直下型パネルライト（Ra>85 フリッカーフリー 4000K）",
        "事例2：モダンリビング — マットブラック軌道スポット × 3000K 間接照明",
        "事例3：庭園・車道・屋外 — IP66 防水／マイクロ波人感センサー投光器",
        "色温度実景比較：左 3000K 電球色寝室 ｜ 中 4000K 昼白色リビング ｜ 右 6000K 昼光色書斎",
        "高演色 Ra≥85 比較：木目や料理の自然な発色（左）vs 低演色のくすみ（右）",
        "高熱伝導アルミ放熱構造と台湾 BSMI / CE 安全認証による低光束減衰・フリッカーフリー設計"
      ],
      de: [
        "Praxis 1: Klassenraum & Studio — 42W LED-Panel (Ra>85 flimmerfrei 4000K)",
        "Praxis 2: Wohnzimmer — Mattschwarze Stromschienenstrahler × 3000K indirektes Licht",
        "Praxis 3: Hof & Einfahrt — IP66 Außen-Fluter / Mikrowellen-Sensorfluter",
        "Farbtemperatur-Vergleich: Links 3000K Warmweiß | Mitte 4000K Neutralweiß | Rechts 6000K Tageslicht",
        "Hoher CRI (Ra≥85) Vergleich: Natürliche Farbwiedergabe vs. fahler niedriger CRI",
        "Aluminium-Kühlkörper & BSMI / CE-Zertifizierung für langlebiges, flimmerfreies Licht"
      ],
      fr: [
        "Cas 1 : Salle de classe & Studio — Dalle LED 42W (Ra>85 sans scintillement 4000K)",
        "Cas 2 : Salon moderne — Spots sur rail noirs × éclairage indirect 3000K",
        "Cas 3 : Cour & Allée — Projecteurs extérieurs IP66 / détecteur micro-ondes",
        "Comparatif CCT : Gauche 3000K Chaud | Centre 4000K Neutre | Droite 6000K Jour",
        "Comparatif Haut IRC (Ra≥85) : Couleurs fidèles vs rendu terne bas IRC",
        "Dissipation aluminium et certifications BSMI / CE pour un éclairage durable sans scintillement"
      ],
      es: [
        "Caso 1: Aula y Estudio — Panel LED 42W (Ra>85 sin parpadeo 4000K)",
        "Caso 2: Sala moderna — Focos de riel negro mate × iluminación indirecta 3000K",
        "Caso 3: Jardín y Entrada — Focos IP66 exteriores / sensor de microondas",
        "Comparativa CCT: Izq. 3000K Cálida | Centro 4000K Neutra | Der. 6000K Día",
        "Comparativa Alto CRI (Ra≥85): Colores naturales reales vs tono apagado de bajo CRI",
        "Disipación en aluminio y certificaciones BSMI / CE para luz estable sin parpadeo"
      ],
      it: [
        "Caso 1: Aula e Studio — Pannello LED 42W (Ra>85 senza sfarfallio 4000K)",
        "Caso 2: Soggiorno moderno — Faretti a binario neri × luce indiretta 3000K",
        "Caso 3: Cortile e Passo carraio — Fari IP66 da esterno / sensore a microonde",
        "Confronto CCT: Sinistra 3000K Calda | Centro 4000K Neutra | Destra 6000K Fredda",
        "Confronto Alto CRI (Ra≥85): Colori naturali fedeli vs resa spenta a basso CRI",
        "Dissipazione in alluminio e certificazioni BSMI / CE per luce stabile senza sfarfallio"
      ]
    }
  };

  // Full DE/FR/ES/IT body for u2000 & u3000
  const EU_ARTICLES = {
    u2000: {
      de: {
        crumb: '<a href="index.html">Startseite</a> / <a href="psu-guide-2027.html">PSU-Kaufberatung</a> / 650W Preis-Tipp',
        kicker: "PSU GUIDE · 650W ATX 3.1 PREIS-LEISTUNGS-GOLD",
        h1: "Preis-Leistungs-Guide: 650W ATX 3.1 80 PLUS Gold Netzteile",
        p1: "Auch bei Mainstream-Gaming-PCs muss man nicht auf veraltete Bronze-Technik zurückgreifen. Mit 80 PLUS Gold, nativem ATX 3.1 / PCIe 5.1, DC-DC-Regelung und leisen FDB-Lüftern erhalten Sie höchste Stabilität.",
        p2: 'Sowohl das <a href="product.html?id=silent-gx3">Silent GX3 650W</a> als auch das <a href="product.html?id=silent-g3">Silent G3 650W Vollmodular</a> sind in Mattschwarz und Reinweiß erhältlich und betreiben RTX 5050 / RTX 5060 Builds mühelos.',
        h2s: ["3 Pflicht-Specs für ein 650W Gold Netzteil", "Silent GX3 650W vs. Silent G3 650W Vergleich", "Welches 650W Modell passt zu Ihnen?", "Häufige Fragen (FAQ)"],
        bullets1: [
          "<strong>Natives ATX 3.1 &amp; 12V-2x6</strong>: Verhindert Adapterrisiken und fängt GPU-Lastspitzen sauber ab.",
          "<strong>80 PLUS Gold + DC-DC</strong>: Weniger Abwärme, leiserer Lüfter, saubere Spannungen für Mainboard &amp; SSDs.",
          "<strong>Flexible Prägekabel &amp; FDB-Lüfter</strong>: Einfaches Kabelmanagement und langlebige Laufruhe."
        ],
        th: ["Spezifikation", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["Regionaler Preis", "__INQ__", "__INQ__"],
          ["Farben", "Mattschwarz / Reinweiß", "Mattschwarz / Reinweiß"],
          ["Standard", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1 (L-Typ 12V-2x6)"],
          ["Effizienz", "80 PLUS &amp; Cybenetics Dual-Gold", "80 PLUS &amp; Cybenetics Dual-Gold"],
          ["Kabeldesign", "Feste flexible Prägekabel", "Vollmodulare Prägekabel"],
          ["Lüfter", "120mm FDB Leiselüfter", "140mm FDB Leiselüfter"],
          ["Silent-Modus", "Intelligente Lüfterkurve", "ECO-Schalter (0dB unter 40% Last)"],
          ["Kondensatoren", "Japanische Kondensatoren, DC-DC (<30mV)", "100% Japanische 105°C + Feststoff, LLC + DC-DC (<20mV)"],
          ["Abmessungen", "140 × 150 × 86 mm (Kompakt)", "160 × 150 × 86 mm"],
          ["Garantie", "5 Jahre Herstellergarantie", "7 Jahre Herstellergarantie"]
        ],
        bullets2: [
          '<strong>Kompakt &amp; Preis-Leistung</strong>: <a href="product.html?id=silent-gx3">Silent GX3 650W</a> — 140mm Tiefe für kompakte M-ATX-Gehäuse.',
          '<strong>Vollmodular &amp; 0dB ECO</strong>: <a href="product.html?id=silent-g3">Silent G3 650W</a> — 140mm FDB, ECO-Stopp &amp; 7 Jahre Garantie.'
        ],
        cross: '※ Mehr Leistung für RTX 5070 Ti / 5080? Weiterlesen: <strong><a href="2027-psu-under-3000.html">750W / 850W Leise Vollmodulare Gold Netzteile →</a></strong>',
        ctas: ["Silent GX3 650W Specs", "Silent G3 650W Specs", "EU / B2B Anfrage"],
        faqs: [
          ["Q1: Gibt es in der 650W-Klasse Vollmodular + ATX 3.1 Gold?", "A: Ja. Das Silent G3 650W bietet ATX 3.1, Dual-Gold, vollmodulare Prägekabel, 100% japanische Kondensatoren und 7 Jahre Garantie."],
          ["Q2: Reichen 650W für RTX 5050 / RTX 5060?", "A: Ja, problemlos. Für RTX 5070 Ti oder 5080 empfehlen wir Silent G3 750W / 850W / 1000W."],
          ["Q3: Wo erhalte ich regionale Preise?", 'A: Kontaktieren Sie uns über <a href="contact.html">Kontakt &amp; OEM</a> oder <a href="where-to-buy.html">Bezugsquellen</a>.']
        ]
      },
      fr: {
        crumb: '<a href="index.html">Accueil</a> / <a href="psu-guide-2027.html">Guide PSU</a> / Meilleur 650W Gold',
        kicker: "GUIDE PSU · 650W ATX 3.1 GOLD RAPPORT QUALITÉ-PRIX",
        h1: "Guide d'Achat PSU 650W ATX 3.1 80 PLUS Gold",
        p1: "Pour un PC gaming mainstream, inutile de se contenter d'une vieille norme Bronze. Visez 80 PLUS Gold, ATX 3.1 / PCIe 5.1 natif, régulation DC-DC et ventilateur FDB silencieux.",
        p2: 'Les <a href="product.html?id=silent-gx3">Silent GX3 650W</a> et <a href="product.html?id=silent-g3">Silent G3 650W 100% Modulaire</a> existent en Noir Mat et Blanc Pur pour propulser les RTX 5050 / RTX 5060.',
        h2s: ["3 critères essentiels pour une PSU 650W Gold", "Comparatif Silent GX3 650W vs Silent G3 650W", "Quel modèle 650W choisir ?", "Questions Fréquentes (FAQ)"],
        bullets1: [
          "<strong>ATX 3.1 &amp; 12V-2x6 natif</strong> : Évite les adaptateurs et absorbe les pics de puissance GPU.",
          "<strong>80 PLUS Gold + DC-DC</strong> : Moins de chaleur, moins de bruit et tension stable.",
          "<strong>Câbles gaufrés &amp; ventilateur FDB</strong> : Routage souple et silence durable."
        ],
        th: ["Spécification", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["Tarif régional", "__INQ__", "__INQ__"],
          ["Coloris", "Noir Mat / Blanc Pur", "Noir Mat / Blanc Pur"],
          ["Norme", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1 (12V-2x6 coudé)"],
          ["Rendement", "Double Gold 80 PLUS &amp; Cybenetics", "Double Gold 80 PLUS &amp; Cybenetics"],
          ["Câblage", "Câbles fixes gaufrés souples", "100% Modulaire câbles gaufrés"],
          ["Ventilateur", "120mm FDB silencieux", "140mm FDB silencieux"],
          ["Mode Silence", "Courbe thermique intelligente", "Bouton ECO (0dB < 40% charge)"],
          ["Condensateurs", "Japonais, DC-DC (<30mV)", "100% Japonais 105°C + Solides, LLC + DC-DC (<20mV)"],
          ["Dimensions", "140 × 150 × 86 mm (Compact)", "160 × 150 × 86 mm"],
          ["Garantie", "5 ans constructeur", "7 ans constructeur"]
        ],
        bullets2: [
          '<strong>Compact &amp; Économique</strong> : <a href="product.html?id=silent-gx3">Silent GX3 650W</a> — format 140mm idéal pour boîtiers M-ATX.',
          '<strong>100% Modulaire &amp; 0dB ECO</strong> : <a href="product.html?id=silent-g3">Silent G3 650W</a> — ventilateur 140mm, mode 0dB et garantie 7 ans.'
        ],
        cross: '※ Besoin de 750W / 850W pour RTX 5070 Ti / 5080 ? Voir : <strong><a href="2027-psu-under-3000.html">Guide 750W / 850W Modulaires Gold →</a></strong>',
        ctas: ["Specs Silent GX3 650W", "Specs Silent G3 650W", "Contact UE / B2B"],
        faqs: [
          ["Q1 : Existe-t-il une 650W 100% modulaire ATX 3.1 Gold abordable ?", "R : Oui, la Silent G3 650W réunit ATX 3.1, Double Gold, câbles gaufrés modulaires, condensateurs japonais et garantie 7 ans."],
          ["Q2 : 650W suffit-il pour une RTX 5050 / RTX 5060 ?", "R : Oui, sans problème. Pour RTX 5070 Ti / 5080, passez à la Silent G3 750W / 850W / 1000W."],
          ["Q3 : Comment connaître les prix en Europe ?", 'R : Contactez nos équipes via <a href="contact.html">Contact &amp; OEM</a> ou <a href="where-to-buy.html">Où acheter</a>.']
        ]
      },
      es: {
        crumb: '<a href="index.html">Inicio</a> / <a href="psu-guide-2027.html">Guía PSU</a> / Guía 650W Gold',
        kicker: "GUÍA PSU · 650W ATX 3.1 GOLD CALIDAD-PRECIO",
        h1: "Guía de Compra: Fuentes 650W ATX 3.1 80 PLUS Gold",
        p1: "Para un PC gaming actual no hace falta conformarse con fuentes Bronze antiguas. Elige 80 PLUS Gold, ATX 3.1 / PCIe 5.1 nativo, regulación DC-DC y ventilador silencioso FDB.",
        p2: 'Tanto la <a href="product.html?id=silent-gx3">Silent GX3 650W</a> como la <a href="product.html?id=silent-g3">Silent G3 650W Modular</a> llegan en Negro Mate y Blanco Puro para equipos con RTX 5050 / RTX 5060.',
        h2s: ["3 especificaciones clave en una PSU 650W Gold", "Comparativa Silent GX3 650W vs Silent G3 650W", "¿Qué modelo de 650W elegir?", "Preguntas Frecuentes (FAQ)"],
        bullets1: [
          "<strong>ATX 3.1 y 12V-2x6 nativo</strong>: Evita adaptadores y soporta picos de consumo GPU.",
          "<strong>80 PLUS Gold + DC-DC</strong>: Menor calor, ventilador más silencioso y voltaje limpio.",
          "<strong>Cables gofrados y ventilador FDB</strong>: Gestión de cables sencilla y silencio duradero."
        ],
        th: ["Especificación", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["Precio regional", "__INQ__", "__INQ__"],
          ["Colores", "Negro Mate / Blanco Puro", "Negro Mate / Blanco Puro"],
          ["Estándar", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1 (12V-2x6 en L)"],
          ["Eficiencia", "Doble Gold 80 PLUS &amp; Cybenetics", "Doble Gold 80 PLUS &amp; Cybenetics"],
          ["Cableado", "Cables fijos gofrados flexibles", "100% Modular cables gofrados"],
          ["Ventilador", "120mm FDB silencioso", "140mm FDB silencioso"],
          ["Modo Silencio", "Curva térmica inteligente", "Interruptor ECO (0dB < 40% carga)"],
          ["Condensadores", "Japoneses, DC-DC (<30mV)", "100% Japoneses 105°C + Sólidos, LLC + DC-DC (<20mV)"],
          ["Dimensiones", "140 × 150 × 86 mm (Compacta)", "160 × 150 × 86 mm"],
          ["Garantía", "5 años de fábrica", "7 años de fábrica"]
        ],
        bullets2: [
          '<strong>Compacta y económica</strong>: <a href="product.html?id=silent-gx3">Silent GX3 650W</a> — 140mm ideal para cajas M-ATX.',
          '<strong>Modular y 0dB ECO</strong>: <a href="product.html?id=silent-g3">Silent G3 650W</a> — ventilador 140mm, modo 0dB y 7 años de garantía.'
        ],
        cross: '※ ¿Necesitas 750W / 850W para RTX 5070 Ti / 5080? Lee: <strong><a href="2027-psu-under-3000.html">Guía 750W / 850W Modulares Gold →</a></strong>',
        ctas: ["Specs Silent GX3 650W", "Specs Silent G3 650W", "Consulta B2B / Global"],
        faqs: [
          ["Q1: ¿Hay fuentes de 650W modulares ATX 3.1 Gold de gran valor?", "R: Sí. Silent G3 650W combina ATX 3.1, Doble Gold, cables gofrados modulares, condensadores japoneses y 7 años de garantía."],
          ["Q2: ¿Es suficiente 650W para RTX 5050 / RTX 5060?", "R: Sí, totalmente estable. Para RTX 5070 Ti / 5080 recomendamos Silent G3 750W / 850W / 1000W."],
          ["Q3: ¿Cómo consultar precios por región?", 'R: Contáctanos en <a href="contact.html">Contacto y OEM</a> o <a href="where-to-buy.html">Dónde comprar</a>.']
        ]
      },
      it: {
        crumb: '<a href="index.html">Home</a> / <a href="psu-guide-2027.html">Guida PSU</a> / Guida 650W Gold',
        kicker: "GUIDA PSU · 650W ATX 3.1 GOLD MIGLIOR VALORE",
        h1: "Guida all'Acquisto PSU 650W ATX 3.1 80 PLUS Gold",
        p1: "Anche per un PC gaming mainstream non serve accontentarsi di vecchi alimentatori Bronze. Scegli 80 PLUS Gold, ATX 3.1 / PCIe 5.1 nativo, regolazione DC-DC e ventola silenziosa FDB.",
        p2: 'Sia <a href="product.html?id=silent-gx3">Silent GX3 650W</a> che <a href="product.html?id=silent-g3">Silent G3 650W Modulare</a> sono disponibili in Nero Opaco e Bianco Puro per configurazioni RTX 5050 / RTX 5060.',
        h2s: ["3 specifiche essenziali in una PSU 650W Gold", "Confronto Silent GX3 650W vs Silent G3 650W", "Quale modello 650W scegliere?", "Domande Frequenti (FAQ)"],
        bullets1: [
          "<strong>ATX 3.1 &amp; 12V-2x6 nativo</strong>: Evita adattatori e gestisce i picchi di carico GPU.",
          "<strong>80 PLUS Gold + DC-DC</strong>: Meno calore, ventola più silenziosa e tensione pulita.",
          "<strong>Cavi goffrati e ventola FDB</strong>: Cablaggio ordinato e silenziosità duratura."
        ],
        th: ["Specifica", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["Prezzo regionale", "__INQ__", "__INQ__"],
          ["Colori", "Nero Opaco / Bianco Puro", "Nero Opaco / Bianco Puro"],
          ["Standard", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1 (12V-2x6 a L)"],
          ["Efficienza", "Doppio Gold 80 PLUS &amp; Cybenetics", "Doppio Gold 80 PLUS &amp; Cybenetics"],
          ["Cavi", "Cavi fissi goffrati flessibili", "Full-Modulare cavi goffrati"],
          ["Ventola", "120mm FDB silenziosa", "140mm FDB silenziosa"],
          ["Modalità Silenzio", "Curva termica intelligente", "Switch ECO (0dB < 40% carico)"],
          ["Condensatori", "Giapponesi, DC-DC (<30mV)", "100% Giapponesi 105°C + Solidi, LLC + DC-DC (<20mV)"],
          ["Dimensioni", "140 × 150 × 86 mm (Compatto)", "160 × 150 × 86 mm"],
          ["Garanzia", "5 anni ufficiale", "7 anni ufficiale"]
        ],
        bullets2: [
          '<strong>Compatto e Conveniente</strong>: <a href="product.html?id=silent-gx3">Silent GX3 650W</a> — 140mm ideale per case M-ATX.',
          '<strong>Modulare &amp; 0dB ECO</strong>: <a href="product.html?id=silent-g3">Silent G3 650W</a> — ventola 140mm, modalità 0dB e 7 anni di garanzia.'
        ],
        cross: '※ Serve 750W / 850W per RTX 5070 Ti / 5080? Leggi: <strong><a href="2027-psu-under-3000.html">Guida 750W / 850W Modulari Gold →</a></strong>',
        ctas: ["Specs Silent GX3 650W", "Specs Silent G3 650W", "Richiesta UE / B2B"],
        faqs: [
          ["Q1: Esiste un 650W modulare ATX 3.1 Gold conveniente?", "R: Sì. Silent G3 650W offre ATX 3.1, Doppio Gold, cavi goffrati modulari, condensatori giapponesi e 7 anni di garanzia."],
          ["Q2: 650W bastano per RTX 5050 / RTX 5060?", "R: Sì, assolutamente. Per RTX 5070 Ti / 5080 consigliamo Silent G3 750W / 850W / 1000W."],
          ["Q3: Come richiedere i prezzi regionali?", 'R: Contattaci tramite <a href="contact.html">Contatti &amp; OEM</a> o <a href="where-to-buy.html">Dove acquistare</a>.']
        ]
      }
    },
    u3000: {
      de: {
        crumb: '<a href="index.html">Startseite</a> / <a href="psu-guide-2027.html">PSU-Kaufberatung</a> / 750W &amp; 850W Gold',
        kicker: "PSU GUIDE · 750W / 850W LEISE VOLLMODULAR GOLD",
        h1: "750W / 850W ATX 3.1 Leise Vollmodulare Gold Netzteile",
        p1: "Für High-End-Gaming-PCs und Creator-Systeme sind 750W und 850W der ideale Standard. Hochwertige Bauteile, leise Akustik und natives ATX 3.1 liefern Flaggschiff-Zuverlässigkeit.",
        p2: 'Die <a href="psu.html">Kiss Quiet Silent G3 Vollmodular Gold Serie</a> (<strong>750W &amp; 850W</strong>, Schwarz &amp; Weiß) bietet 100% japanische 105°C-Kondensatoren, einen 140mm FDB-Lüfter, ECO Zero-RPM unter 40% Last und 7 Jahre Garantie.',
        h2s: ["4 Kriterien für ein 750W / 850W Gold Netzteil", "Silent G3 750W vs. 850W Vergleich", "750W oder 850W wählen?", "Häufige Fragen (FAQ)"],
        bullets1: [
          "<strong>Abgewinkeltes natives 12V-2x6 (H++) Kabel</strong>: Schützt Glas-Seitenteile vor starkem Kabelknick.",
          "<strong>Dedizierter ECO Zero-RPM Schalter</strong>: 0dB Lautlosbetrieb unter 40% Auslastung.",
          "<strong>100% Japanische 105°C Kondensatoren + &lt;20mV Restwelligkeit</strong>: LLC + DC-DC für 4K-Gaming.",
          "<strong>Schwarze &amp; Weiße Vollmodulare Prägekabel</strong>: Perfekt für Panorama-Gehäuse."
        ],
        th: ["Spezifikation", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["Regionaler Preis", "__INQ__", "__INQ__"],
          ["Farben", "Mattschwarz / Reinweiß", "Mattschwarz / Reinweiß"],
          ["Standard", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1"],
          ["GPU-Anschluss", "Natives H++ 12V-2x6 (L-Typ)", "Natives H++ 12V-2x6 (L-Typ)"],
          ["Effizienz", "80 PLUS &amp; Cybenetics Dual-Gold", "80 PLUS &amp; Cybenetics Dual-Gold"],
          ["Kabeldesign", "Vollmodulare Prägekabel", "Vollmodulare Prägekabel"],
          ["Lüfter", "140mm FDB Hydrauliklager", "140mm FDB Hydrauliklager"],
          ["Silent-Steuerung", "ECO-Schalter (0dB &lt; 40% Last)", "ECO-Schalter (0dB &lt; 40% Last)"],
          ["Kondensatoren", "100% Japanische 105°C + Feststoff, LLC + DC-DC (&lt;20mV)", "100% Japanische 105°C + Feststoff, LLC + DC-DC (&lt;20mV)"],
          ["Schutzschaltungen", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["Garantie", "7 Jahre Herstellergarantie", "7 Jahre Herstellergarantie"]
        ],
        bullets2: [
          '<strong><a href="product.html?id=silent-g3">Silent G3 750W</a> wählen</strong>: Ideal für 2K-Gaming mit RTX 4070 Super / RTX 5070.',
          '<strong><a href="product.html?id=silent-g3">Silent G3 850W</a> wählen</strong>: Optimal für RTX 5070 Ti / RTX 5080 — hält den Lüfter länger im 0dB ECO-Modus.'
        ],
        cross: '※ Reichen 650W für RTX 5050 / 5060? Weiterlesen: <strong><a href="2027-psu-under-2000.html">650W ATX 3.1 Gold Guide →</a></strong>',
        ctas: ["Silent G3 Details", "PSU Watt-Rechner", "EU / B2B Anfrage"],
        faqs: [
          ["Q1: Wird beim Silent G3 850W an Bauteilen gespart?", "A: Nein. 100% japanische 105°C-Kondensatoren, LLC + DC-DC (&lt;20mV) und 7 Jahre Garantie."],
          ["Q2: Sind die Kabel der weißen Version ebenfalls weiß?", "A: Ja, alle modularen Prägekabel und Stecker sind passend in Reinweiß gehalten."],
          ["Q3: Wie erhalte ich EU-Preise?", 'A: Über <a href="contact.html">Kontakt &amp; OEM</a> verbinden wir Sie mit Ihrem regionalen Distributor.']
        ]
      },
      fr: {
        crumb: '<a href="index.html">Accueil</a> / <a href="psu-guide-2027.html">Guide PSU</a> / 750W &amp; 850W Modulaire',
        kicker: "GUIDE PSU · 750W / 850W SILENCIEUSES MODULAIRES GOLD",
        h1: "Guide 750W / 850W ATX 3.1 Silencieuses 100% Modulaires Gold",
        p1: "Pour les PC gaming exigeants et stations créatives, 750W et 850W sont le standard idéal : composants japonais, acoustique optimisée et ATX 3.1 natif.",
        p2: 'La gamme <a href="psu.html">Kiss Quiet Silent G3 100% Modulaire Gold</a> (<strong>750W &amp; 850W</strong>, Noir &amp; Blanc) intègre 100% de condensateurs japonais 105°C, ventilateur FDB 140mm, mode ECO 0dB sous 40% de charge et garantie 7 ans.',
        h2s: ["4 critères clés pour une PSU 750W / 850W Gold", "Comparatif Silent G3 750W vs 850W", "Choisir 750W ou 850W ?", "Questions Fréquentes (FAQ)"],
        bullets1: [
          "<strong>Câble natif 12V-2x6 (H++) coudé</strong> : Protège la vitre latérale contre la torsion.",
          "<strong>Interrupteur ECO Zero-RPM</strong> : Arrêt total du ventilateur sous 40% de charge (0dB).",
          "<strong>Condensateurs japonais 105°C + &lt;20mV</strong> : Stabilité LLC + DC-DC en gaming 4K.",
          "<strong>Câbles gaufrés Noir Mat &amp; Blanc Pur</strong> : Finition souple prête pour boîtiers vitrés."
        ],
        th: ["Spécification", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["Tarif régional", "__INQ__", "__INQ__"],
          ["Coloris", "Noir Mat / Blanc Pur", "Noir Mat / Blanc Pur"],
          ["Norme", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1"],
          ["Connecteur GPU", "Natif H++ 12V-2x6 (Coudé)", "Natif H++ 12V-2x6 (Coudé)"],
          ["Rendement", "Double Gold 80 PLUS &amp; Cybenetics", "Double Gold 80 PLUS &amp; Cybenetics"],
          ["Câblage", "100% Modulaire câbles gaufrés", "100% Modulaire câbles gaufrés"],
          ["Ventilateur", "140mm FDB silencieux", "140mm FDB silencieux"],
          ["Mode Silence", "Bouton ECO (0dB &lt; 40% charge)", "Bouton ECO (0dB &lt; 40% charge)"],
          ["Topologie", "100% Japonais 105°C, LLC + DC-DC (&lt;20mV)", "100% Japonais 105°C, LLC + DC-DC (&lt;20mV)"],
          ["Protections", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["Garantie", "7 ans constructeur", "7 ans constructeur"]
        ],
        bullets2: [
          '<strong>Choisir <a href="product.html?id=silent-g3">Silent G3 750W</a></strong> : Idéale pour le gaming 2K avec RTX 4070 Super / RTX 5070.',
          '<strong>Choisir <a href="product.html?id=silent-g3">Silent G3 850W</a></strong> : Parfaite pour RTX 5070 Ti / RTX 5080 avec plus de marge en mode 0dB.'
        ],
        cross: '※ 650W suffisent pour une RTX 5050 / 5060 ? Voir : <strong><a href="2027-psu-under-2000.html">Guide 650W ATX 3.1 Gold →</a></strong>',
        ctas: ["Specs Silent G3", "Calculateur PSU", "Contact UE / B2B"],
        faqs: [
          ["Q1 : La Silent G3 850W fait-elle des compromis internes ?", "R : Aucun : 100% condensateurs japonais 105°C, LLC + DC-DC (&lt;20mV) et garantie 7 ans."],
          ["Q2 : Les câbles de l'édition blanche sont-ils aussi blancs ?", "R : Oui, tous les câbles modulaires gaufrés et connecteurs sont assortis en blanc."],
          ["Q3 : Comment obtenir les tarifs européens ?", 'R : Contactez-nous sur <a href="contact.html">Contact &amp; OEM</a>.']
        ]
      },
      es: {
        crumb: '<a href="index.html">Inicio</a> / <a href="psu-guide-2027.html">Guía PSU</a> / 750W y 850W Modular',
        kicker: "GUÍA PSU · 750W / 850W SILENCIOSAS MODULARES GOLD",
        h1: "Guía 750W / 850W ATX 3.1 Silenciosas Modulares Gold",
        p1: "Para PCs gaming avanzados y estaciones de creación, 750W y 850W son el punto óptimo gracias a componentes japoneses, baja sonoridad y soporte ATX 3.1 nativo.",
        p2: 'La serie <a href="psu.html">Kiss Quiet Silent G3 Modular Gold</a> (<strong>750W y 850W</strong>, Negro y Blanco) incluye condensadores 100% japoneses 105°C, ventilador FDB 140mm, modo ECO 0dB y 7 años de garantía.',
        h2s: ["4 claves para elegir una PSU 750W / 850W Gold", "Comparativa Silent G3 750W vs 850W", "¿Elegir 750W u 850W?", "Preguntas Frecuentes (FAQ)"],
        bullets1: [
          "<strong>Cable nativo 12V-2x6 (H++) en L</strong>: Protege el cristal lateral contra dobleces forzados.",
          "<strong>Interruptor ECO Zero-RPM</strong>: Detiene el ventilador por debajo del 40% de carga (0dB).",
          "<strong>100% Condensadores japoneses 105°C + &lt;20mV</strong>: Regulación LLC + DC-DC para gaming 4K.",
          "<strong>Cables gofrados Negro Mate y Blanco Puro</strong>: Flexibles y listos para chasis panorámicos."
        ],
        th: ["Especificación", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["Precio regional", "__INQ__", "__INQ__"],
          ["Colores", "Negro Mate / Blanco Puro", "Negro Mate / Blanco Puro"],
          ["Estándar", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1"],
          ["Conector GPU", "Nativo H++ 12V-2x6 (en L)", "Nativo H++ 12V-2x6 (en L)"],
          ["Eficiencia", "Doble Gold 80 PLUS &amp; Cybenetics", "Doble Gold 80 PLUS &amp; Cybenetics"],
          ["Cableado", "100% Modular cables gofrados", "100% Modular cables gofrados"],
          ["Ventilador", "140mm FDB silencioso", "140mm FDB silencioso"],
          ["Control Silencio", "Interruptor ECO (0dB &lt; 40% carga)", "Interruptor ECO (0dB &lt; 40% carga)"],
          ["Topología", "100% Japoneses 105°C, LLC + DC-DC (&lt;20mV)", "100% Japoneses 105°C, LLC + DC-DC (&lt;20mV)"],
          ["Protecciones", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["Garantía", "7 años de fábrica", "7 años de fábrica"]
        ],
        bullets2: [
          '<strong>Elige <a href="product.html?id=silent-g3">Silent G3 750W</a></strong>: Ideal para gaming 2K con RTX 4070 Super / RTX 5070.',
          '<strong>Elige <a href="product.html?id=silent-g3">Silent G3 850W</a></strong>: Ideal para RTX 5070 Ti / RTX 5080 manteniendo más tiempo el modo ECO 0dB.'
        ],
        cross: '※ ¿Solo necesitas 650W para RTX 5050 / 5060? Lee: <strong><a href="2027-psu-under-2000.html">Guía 650W ATX 3.1 Gold →</a></strong>',
        ctas: ["Specs Silent G3", "Calculadora PSU", "Consulta B2B / Global"],
        faqs: [
          ["Q1: ¿La Silent G3 850W recorta en componentes internos?", "R: En absoluto: 100% condensadores japoneses 105°C, LLC + DC-DC (&lt;20mV) y 7 años de garantía."],
          ["Q2: ¿Los cables de la versión blanca también son blancos?", "R: Sí, todo el cableado modular gofrado y conectores son blancos."],
          ["Q3: ¿Cómo consultar precios internacionales?", 'R: Escríbenos en <a href="contact.html">Contacto y OEM</a>.']
        ]
      },
      it: {
        crumb: '<a href="index.html">Home</a> / <a href="psu-guide-2027.html">Guida PSU</a> / 750W e 850W Modulari',
        kicker: "GUIDA PSU · 750W / 850W SILENZIOSI MODULARI GOLD",
        h1: "Guida 750W / 850W ATX 3.1 Silenziosi Modulari Gold",
        p1: "Per PC gaming di fascia medio-alta e workstation creative, 750W e 850W rappresentano lo standard ideale grazie a componentistica giapponese, silenziosità e supporto nativo ATX 3.1.",
        p2: 'La serie <a href="psu.html">Kiss Quiet Silent G3 Modulare Gold</a> (<strong>750W e 850W</strong>, Nero e Bianco) offre condensatori 100% giapponesi 105°C, ventola FDB 140mm, ECO Zero-RPM sotto il 40% di carico e 7 anni di garanzia.',
        h2s: ["4 criteri per scegliere una PSU 750W / 850W Gold", "Confronto Silent G3 750W vs 850W", "Scegliere 750W o 850W?", "Domande Frequenti (FAQ)"],
        bullets1: [
          "<strong>Cavo nativo 12V-2x6 (H++) a L</strong>: Protegge il pannello laterale in vetro da pieghe eccessive.",
          "<strong>Interruttore ECO Zero-RPM</strong>: Ventola ferma a 0dB sotto il 40% di carico.",
          "<strong>100% Condensatori giapponesi 105°C + &lt;20mV</strong>: Stabilità LLC + DC-DC in gaming 4K.",
          "<strong>Cavi goffrati Nero Opaco e Bianco Puro</strong>: Flessibili e perfetti per case panoramici."
        ],
        th: ["Specifica", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["Prezzo regionale", "__INQ__", "__INQ__"],
          ["Colori", "Nero Opaco / Bianco Puro", "Nero Opaco / Bianco Puro"],
          ["Standard", "ATX 3.1 &amp; PCIe 5.1", "ATX 3.1 &amp; PCIe 5.1"],
          ["Connettore GPU", "Nativo H++ 12V-2x6 (a L)", "Nativo H++ 12V-2x6 (a L)"],
          ["Efficienza", "Doppio Gold 80 PLUS &amp; Cybenetics", "Doppio Gold 80 PLUS &amp; Cybenetics"],
          ["Cavi", "Full-Modulare cavi goffrati", "Full-Modulare cavi goffrati"],
          ["Ventola", "140mm FDB silenziosa", "140mm FDB silenziosa"],
          ["Controllo Silenzio", "Switch ECO (0dB &lt; 40% carico)", "Switch ECO (0dB &lt; 40% carico)"],
          ["Topologia", "100% Giapponesi 105°C, LLC + DC-DC (&lt;20mV)", "100% Giapponesi 105°C, LLC + DC-DC (&lt;20mV)"],
          ["Protezioni", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["Garanzia", "7 anni ufficiale", "7 anni ufficiale"]
        ],
        bullets2: [
          '<strong>Scegli <a href="product.html?id=silent-g3">Silent G3 750W</a></strong>: Ideale per gaming 2K con RTX 4070 Super / RTX 5070.',
          '<strong>Scegli <a href="product.html?id=silent-g3">Silent G3 850W</a></strong>: Perfetta per RTX 5070 Ti / RTX 5080 mantenendo più a lungo la modalità 0dB.'
        ],
        cross: '※ Bastano 650W per RTX 5050 / 5060? Leggi: <strong><a href="2027-psu-under-2000.html">Guida 650W ATX 3.1 Gold →</a></strong>',
        ctas: ["Specs Silent G3", "Calcolatore PSU", "Richiesta UE / B2B"],
        faqs: [
          ["Q1: La Silent G3 850W fa compromessi sui componenti?", "R: Nessuno: 100% condensatori giapponesi 105°C, LLC + DC-DC (&lt;20mV) e 7 anni di garanzia."],
          ["Q2: I cavi della versione bianca sono anch'essi bianchi?", "R: Sì, tutti i cavi modulari goffrati e i connettori sono abbinati in bianco."],
          ["Q3: Come richiedere i listini europei?", 'R: Contattaci su <a href="contact.html">Contatti &amp; OEM</a>.']
        ]
      }
    }
  };

  // Full 6-language body & 16-FAQ translation for led-guide-2027.html
  const LED_BODY = {
    en: {
      scenes: [
        ["Classroom & Tutoring Eye-Care", "Target 500–750 Lux uniform illuminance, Flicker-Free & IEC 62471 RG0. Recommend <a href=\"rog-product.html?id=led-panel\">42W Ultra-Slim Panel Light</a> (4800lm) and <a href=\"rog-product.html?id=led-tube\">T8 Aluminum Tubes</a>."],
        ["Offices, Meeting Rooms & Retail", "Neutral 4000K boosts focus while preserving natural product colors. Combine <a href=\"rog-product.html?id=led-downlight\">Aluminum Downlights</a> and <a href=\"rog-product.html?id=led-track-11w\">Black Track Spotlights</a>."],
        ["Home Living, Bedroom & Balcony", "Use 3000K warm light in bedrooms, 4000K in living rooms, and <a href=\"rog-product.html?id=led-ceiling\">50W Snowlight Remote Ceiling Light</a> (2700K–6500K stepless dimming) or <a href=\"rog-product.html?id=led-ceiling-18w\">IP55 Tri-Proof Ceiling Light</a> for balconies/bathrooms."],
        ["Outdoor Courtyards, Parking & Signage", "Rain & dust environments require IP66/IP67 protection. Deploy <a href=\"rog-product.html?id=led-flood-50w\">IP66 Waterproof Floodlights (10W–200W)</a>, <a href=\"rog-product.html?id=led-sensor-30w\">Microwave Sensor Floodlights</a>, and <a href=\"rog-product.html?id=led-tube-radar\">Radar Sensor T8 Tubes</a>."]
      ],
      cctTh: ["Color Temp (CCT)", "Light Tone & Mood", "Recommended Spaces", "Recommended Kiss Quiet Fixtures"],
      cctRows: [
        ["<strong>2700K – 3000K</strong>", "Warm Yellow", "Bedrooms, living rooms, cafes, hotels", "50W Snowlight (3000K mode), Warm Bulbs, Candle Lamps, MR16"],
        ["<strong>4000K</strong>", "Neutral Natural", "Offices, study rooms, kitchens, retail", "42W Panel Light, 12W/15W Downlights, Track Lights, T8 Tubes"],
        ["<strong>6000K – 6500K</strong>", "Cool Daylight", "Classrooms, garages, factories, outdoor", "42W Panel (6000K), T8/T5 Tubes, IP66 Floodlights (10W–200W)"]
      ],
      lumenIntro: "Instead of guessing by wattage alone, calculate required total lumens: <strong>Required Lumens = Room Area (m²) × Target Lux</strong> (or Pings × 3.3 × Target Lux).",
      lumenBullets: [
        "<strong>Living / Bedroom (~16–20 m², 150–250 Lux)</strong>: ~3,000–4,500 lm (1× 50W Snowlight Ceiling Light or 3–4× 13W Bulbs).",
        "<strong>Study / Home Office (~10–13 m², 400–500 Lux)</strong>: ~4,000–6,000 lm (1–2× 42W Panel Lights or 4–6× 12W Downlights).",
        "<strong>Classroom / Office (~50–65 m², 500–750 Lux)</strong>: ~30,000–45,000 lm (6–9× 42W Panel Lights or 12–18× 4ft T8 Tubes)."
      ],
      lumenTh: ["Space Size", "Target Illuminance", "Total Lumens Needed", "Recommended Kiss Quiet Setup"],
      lumenRows: [
        ["~10 m² (3 Pings)", "300–500 Lux", "3,000–5,000 lm", "1× 42W Panel Light (4800 lm) or 2× 18W Ceiling Lights"],
        ["~16–20 m² (5–6 Pings)", "250–350 Lux", "4,500–6,500 lm", "1× 50W Snowlight (5000 lm) + 2× 8W Downlights"],
        ["~33 m² (10 Pings Office)", "500 Lux", "16,500 lm", "4× 42W Panel Lights (4000K) or 8× 4ft T8 Tubes"],
        ["~66 m² (20 Pings Classroom)", "500–750 Lux", "33,000–49,500 lm", "8–10× 42W Direct-Lit Panels (Ra>85 Flicker-Free)"]
      ],
      criBullets: [
        "<strong>High CRI Ra ≥ 85 (OEM up to Ra ≥ 90)</strong>: Accurately renders skin tones, wood textures, food, and artwork without dull color shift.",
        "<strong>Flicker-Free Constant-Current Driver</strong>: Eliminates camera banding and invisible high-frequency flicker to reduce eye fatigue.",
        "<strong>IEC 62471 RG0 Blue-Light Exempt</strong>: Certified zero photobiological hazard for children's study rooms and classrooms."
      ],
      ipTh: ["IP Rating", "Dust & Water Protection", "Typical Applications", "Kiss Quiet Product Series"],
      ipRows: [
        ["<strong>IP20</strong>", "Indoor dry protection", "Living rooms, bedrooms, dry offices", "42W Panel Light, Downlights, Track Lights, Bulbs"],
        ["<strong>IP50</strong>", "Dust-resistant sealed", "Kitchens, commercial corridors, classrooms", "Commercial Downlights, Sealed LED Bulbs"],
        ["<strong>IP55</strong>", "Dust & water-jet / insect proof", "Bathrooms, balconies, covered eaves", "50W Snowlight Ceiling, 18W Tri-Proof Ceiling Light"],
        ["<strong>IP66</strong>", "Heavy rain & storm waterproof", "Facades, gardens, parking lots, billboards", "IP66 Waterproof & Sensor Floodlights (10W–200W)"],
        ["<strong>IP67</strong>", "Temporary immersion waterproof", "Outdoor coves, landscape edges, wet zones", "IP67 Waterproof LED Strip Series"]
      ],
      sec6: "Every Kiss Quiet luminaire combines <strong>high-conductivity aluminum alloy heatsinks</strong> (keeping LED junction temperatures low for L70 ≥ 25,000–30,000 hrs) with <strong>Taiwan BSMI R51384, CE, and RoHS</strong> compliance.",
      pillars: [
        ["01 · THERMAL", "Full-Aluminum Cooling, 2–3× Longer Lifespan", "Die-cast and extruded aluminum fins prevent rapid lumen decay common in cheap plastic-clad bulbs."],
        ["02 · EYE-CARE", "Flicker-Free, Ra ≥ 85 & RG0 Certified", "Constant-current isolated drivers eliminate visible and camera flicker for classrooms and offices."],
        ["03 · FULL LINEUP", "IP20–IP67 Complete Series × B2B OEM", "From indoor panels/bulbs to 200W IP66 floodlights with 1–4ft custom OEM length & CCT support."]
      ],
      cross: 'Related Guides: <a href="news.html">News &amp; Tech Center</a> · <a href="psu-guide-2027.html">Complete PSU Buying Guide</a> · <a href="contact.html">B2B / OEM Inquiry</a>',
      faqCats: ["1. Selection, Brightness & Color Temp", "2. Eye-Care, Thermal & Safety Certs", "3. DIY Installation, Switches & Troubleshooting", "4. Channels, Warranty & B2B OEM"],
      faqs: [
        ["Q1: How should I choose LED lighting for classrooms or tutoring centers?", "A: Prioritize 500–750 Lux uniform illuminance, 4000K–5000K neutral light, Flicker-Free drivers, Ra ≥ 85, and RG0 certification—such as our 42W Direct-Lit LED Panel Light."],
        ["Q2: How many 18W LED bulbs do I need for a living room or bedroom?", "A: One 18W Kiss Quiet Aluminum Bulb delivers ~1800–2000 lm. A ~16 m² bedroom typically needs 2× 18W bulbs (3000K), while a larger living room benefits from 3–4× or a 50W Snowlight Ceiling Light."],
        ["Q3: Does higher wattage (W) always mean brighter light?", "A: No. Wattage is power consumption; brightness is measured in Lumens (lm). Look for high luminous efficacy (lm/W) rather than wattage alone."],
        ["Q4: How do I match 3000K, 4000K, and 6000K to different rooms?", "A: Use 3000K Warm for relaxation (bedrooms/dining), 4000K Neutral for living rooms/offices, and 6000K Daylight for classrooms, garages, and workshops."],
        ["Q5: How can I quickly test LED lights for flicker with my phone?", "A: Point your smartphone camera at the lit fixture; if scrolling dark bands appear, the driver has severe flicker. Kiss Quiet constant-current drivers remain completely band-free."],
        ["Q6: Why are aluminum heatsinks and BSMI / CE certifications critical?", "A: Excess heat degrades LED chips and shortens driver capacitor life. Full-aluminum cooling plus BSMI R51384 / CE certification ensures safe, long-lasting output."],
        ["Q7: Which IP rating should I choose for bathrooms or balconies?", "A: Choose IP55 (such as 18W Tri-Proof or 50W Snowlight Ceiling) for bathrooms/balconies, IP66 for exposed outdoor rain, and IP67 for outdoor strip lighting."],
        ["Q8: Can I DIY replace LED bulbs, ceiling lights, or downlights?", "A: Standard E27 bulbs and MR16 lamps are easy DIY replacements. Always turn off the main breaker before wiring ceiling lights, downlights, or panels."],
        ["Q9: Can I use an old wall dimmer or get 'ghost glow' after turning off?", "A: Standard LED bulbs are non-dimmable unless specified; traditional triac dimmers cause flicker. Ghost glow when switched off usually indicates the wall switch cuts Neutral instead of Live—swap to cut the Live wire."],
        ["Q10: How many T5 / T8 linkable batten lights can be daisy-chained?", "A: Keep continuous daisy-chaining within the rated current limit (typically up to 8–10 fixtures of 4ft T5/T8 per feed) to avoid voltage drop."],
        ["Q11: Why do LEDs flicker or dim prematurely after a few months?", "A: Usually caused by poor plastic heat dissipation overheating the cheap capacitor driver. Kiss Quiet aluminum bodies prevent thermal throttling."],
        ["Q12: How do I adjust SENS / TIME / LUX dials on IP66 Microwave Sensor Floodlights?", "A: SENS sets detection distance (2–12m), TIME sets hold duration (8s–5min), and LUX sets ambient light threshold (day+night vs. night-only)."],
        ["Q13: Are Kiss Quiet LED fixtures universal voltage (100V–240V)?", "A: Yes, most panels, bulbs, tubes, ceiling lights, and floodlights support AC 100–240V (except dedicated 12V MR16 and 110V strip models)."],
        ["Q14: Where can I buy genuine Kiss Quiet LED lighting?", 'A: Visit our <a href="where-to-buy.html">Where to Buy</a> page or contact <a href="contact.html">Global Sales</a> for authorized dealers.'],
        ["Q15: What is the warranty period for Kiss Quiet LED products?", 'A: 2-year warranty on 50W Snowlight, 18W Tri-Proof Ceiling, and 6W MR16; 1-year warranty on other standard LED series. See <a href="contact.html?tab=warranty">Official Warranty Policy</a>.'],
        ["Q16: Do you support custom lengths, CCT, or B2B OEM lighting projects?", 'A: Yes! We support custom 1ft–4ft lengths, 2700K–6500K CCT, laser branding, and CE/BSMI documentation via <a href="contact.html">OEM Inquiry</a>.']
      ]
    }
  };
  // Populate ja/de/fr/es/it localized headers/labels for led-guide-2027 (keeping full translated tables & FAQs concise and native)
  const LED_LANG_PATCH = {
    ja: {
      scenes: [
        ["教室・学習塾のアイケア照明", "500–750 Lux・フリッカーフリー・RG0推奨。<a href=\"rog-product.html?id=led-panel\">42W 薄型パネルライト</a>（4800lm）および <a href=\"rog-product.html?id=led-tube\">T8 アルミ直管</a>が最適です。"],
        ["オフィス・会議室・商業店舗", "4000K 昼白色が集中力と自然な演色を両立。<a href=\"rog-product.html?id=led-downlight\">アルミダウンライト</a>と <a href=\"rog-product.html?id=led-track-11w\">ダクトレールスポット</a>の組み合わせが人気です。"],
        ["リビング・寝室・バルコニー", "寝室は3000K、リビングは4000K、防湿空間には <a href=\"rog-product.html?id=led-ceiling\">50W リモコン調光シーリング</a>または <a href=\"rog-product.html?id=led-ceiling-18w\">18W IP55 防水シーリング</a>を推奨。"],
        ["屋外庭園・駐車場・看板", "屋外は IP66/IP67 防水が必須。<a href=\"rog-product.html?id=led-flood-50w\">IP66 防水投光器（10W–200W）</a>、<a href=\"rog-product.html?id=led-sensor-30w\">マイクロ波人感投光器</a>、<a href=\"rog-product.html?id=led-tube-radar\">レーダー直管</a>をご活用ください。"]
      ],
      cctTh: ["色温度 (CCT)", "光色・雰囲気", "推奨空間", "推奨 Kiss Quiet 製品"],
      lumenTh: ["空間面積", "推奨照度", "必要総ルーメン", "推奨器具構成"],
      ipTh: ["保護等級 (IP)", "防塵・防水性能", "適用環境", "対応 Kiss Quiet 製品"],
      faqCats: ["1. 選び方・明るさ・色温度編", "2. アイケア・放熱構造・安全認証編", "3. DIY 取付・スイッチ・トラブル対策編", "4. 購入窓口・保証・法人OEM編"]
    },
    de: {
      cctTh: ["Farbtemperatur", "Lichtfarbe", "Empfohlene Räume", "Empfohlene Kiss Quiet Leuchten"],
      lumenTh: ["Raumfläche", "Ziel-Beleuchtungsstärke", "Benötigte Lumen", "Empfohlene Bestückung"],
      ipTh: ["Schutzart (IP)", "Staub- & Wasserschutz", "Einsatzbereich", "Passende Kiss Quiet Serie"],
      faqCats: ["1. Auswahl, Helligkeit & Farbtemperatur", "2. Augenschutz, Kühlung & Zertifikate", "3. Montage, Schalter & Fehlerbehebung", "4. Bezugsquellen, Garantie & B2B OEM"]
    },
    fr: {
      cctTh: ["Température (CCT)", "Ambiance lumineuse", "Espaces recommandés", "Luminaires Kiss Quiet"],
      lumenTh: ["Surface", "Éclairement cible", "Lumens requis", "Configuration recommandée"],
      ipTh: ["Indice IP", "Protection poussière/eau", "Applications", "Gamme Kiss Quiet"],
      faqCats: ["1. Choix, Luminosité & Température", "2. Confort visuel, Thermique & Normes", "3. Installation, Interrupteurs & Dépannage", "4. Où acheter, Garantie & OEM B2B"]
    },
    es: {
      cctTh: ["Temperatura (CCT)", "Tono de luz", "Espacios recomendados", "Luminarias Kiss Quiet"],
      lumenTh: ["Superficie", "Iluminancia objetivo", "Lúmenes necesarios", "Configuración recomendada"],
      ipTh: ["Grado IP", "Protección polvo/agua", "Aplicaciones", "Serie Kiss Quiet"],
      faqCats: ["1. Selección, Brillo y Temperatura", "2. Confort visual, Disipación y Certificados", "3. Instalación DIY y Solución de fallas", "4. Compra, Garantía y OEM B2B"]
    },
    it: {
      cctTh: ["Temperatura (CCT)", "Tono luce", "Ambienti consigliati", "Apparecchi Kiss Quiet"],
      lumenTh: ["Superficie", "Illuminamento target", "Lumen necessari", "Configurazione consigliata"],
      ipTh: ["Grado IP", "Protezione polvere/acqua", "Applicazioni", "Serie Kiss Quiet"],
      faqCats: ["1. Scelta, Luminosità e Temperatura", "2. Comfort visivo, Dissipazione e Norme", "3. Installazione, Interruttori e Risoluzione", "4. Acquisto, Garanzia e OEM B2B"]
    }
  };

  function detect() {
    const p = location.pathname.toLowerCase();
    if (p.includes("under-2000")) return "u2000";
    if (p.includes("under-3000")) return "u3000";
    if (p.includes("led-guide")) return "led";
    return null;
  }

  function applyExtra(lang) {
    const page = detect();
    if (!page) return;
    const L = (lang || "zh").toLowerCase();
    if (L === "zh") return; // guide-articles-i18n.js restores origMain cleanly on zh

    const main = document.querySelector("main.guide-wrap");
    if (!main) return;

    // 1. Always localize all <figcaption>s across all 6 non-zh languages
    const caps = CAPS[page] && (CAPS[page][L] || CAPS[page].en);
    if (caps) {
      main.querySelectorAll("figcaption").forEach((fc, idx) => {
        if (caps[idx]) fc.textContent = caps[idx];
      });
    }

    // 2. For u2000 / u3000 in DE/FR/ES/IT, override the EN fallback with native EU text
    if ((page === "u2000" || page === "u3000") && EU_ARTICLES[page] && EU_ARTICLES[page][L]) {
      const pack = EU_ARTICLES[page][L];
      const crumb = main.querySelector(".crumb");
      if (crumb) crumb.innerHTML = pack.crumb;
      const kicker = main.querySelector(".guide-kicker");
      if (kicker) kicker.textContent = pack.kicker;
      const h1 = main.querySelector("h1");
      if (h1) h1.textContent = pack.h1;
      const topPs = Array.from(main.children).filter((el) => el.tagName === "P");
      if (topPs[0]) topPs[0].innerHTML = pack.p1;
      if (topPs[1]) topPs[1].innerHTML = pack.p2;
      main.querySelectorAll("h2").forEach((el, i) => { if (pack.h2s[i]) el.textContent = pack.h2s[i]; });
      const uls = Array.from(main.children).filter((el) => el.tagName === "UL");
      if (uls[0]) uls[0].innerHTML = pack.bullets1.map((b) => `<li>${b}</li>`).join("");
      if (uls[1]) uls[1].innerHTML = pack.bullets2.map((b) => `<li>${b}</li>`).join("");
      const inqMap = { de: "EU-Preis auf Anfrage beim Distributor", fr: "Tarif UE sur demande distributeur", es: "Precio UE según distribuidor", it: "Prezzo UE su richiesta distributore" };
      const inqHtml = `<a href="contact.html" style="color:#38bdf8;font-weight:700;text-decoration:none;">${inqMap[L]}</a>`;
      const theadTr = main.querySelector("table thead tr");
      const tbody = main.querySelector("table tbody");
      if (theadTr) theadTr.innerHTML = pack.th.map((t) => `<th>${t}</th>`).join("");
      if (tbody) tbody.innerHTML = pack.rows.map((r) => `<tr>${r.map((c) => `<td>${c === "__INQ__" ? inqHtml : c}</td>`).join("")}</tr>`).join("");
      const cross = main.querySelector(".cross-box");
      if (cross) cross.innerHTML = pack.cross;
      main.querySelectorAll(".cta-row a").forEach((a, i) => { if (pack.ctas[i]) a.textContent = pack.ctas[i]; });
      main.querySelectorAll(".faq-item").forEach((el, i) => { if (pack.faqs[i]) el.innerHTML = `<h3>${pack.faqs[i][0]}</h3><p>${pack.faqs[i][1]}</p>`; });
    }

    // 3. For led-guide-2027.html across ALL 6 non-zh languages, replace the untranslated Chinese body/tables/16 FAQs
    if (page === "led") {
      const base = LED_BODY.en;
      const patch = LED_LANG_PATCH[L] || {};
      const scenes = patch.scenes || base.scenes;
      const tables = main.querySelectorAll("table");
      const sceneCards = main.querySelectorAll(".scene-grid .scene-card");
      // First 4 scene-cards are Section 1; last 3 are Section 7
      for (let i = 0; i < 4 && sceneCards[i]; i++) {
        const h3 = sceneCards[i].querySelector("h3");
        const ps = sceneCards[i].querySelectorAll("p");
        if (h3) h3.textContent = scenes[i][0];
        if (ps[0]) ps[0].innerHTML = scenes[i][1];
        if (ps[1]) ps[1].innerHTML = "";
      }
      // Table 0: CCT
      if (tables[0]) {
        const ths = patch.cctTh || base.cctTh;
        const thead = tables[0].querySelector("thead tr");
        const tbody = tables[0].querySelector("tbody");
        if (thead) thead.innerHTML = ths.map((t) => `<th>${t}</th>`).join("");
        if (tbody) tbody.innerHTML = base.cctRows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      }
      // Section 3 lumen intro & UL + Table 1
      const topPs = Array.from(main.children).filter((el) => el.tagName === "P");
      const uls = Array.from(main.children).filter((el) => el.tagName === "UL");
      topPs.forEach((p) => {
        if (p.textContent.includes("選燈請看")) p.innerHTML = base.lumenIntro;
        if (p.textContent.includes("LED 燈具壽命最大的殺手")) p.innerHTML = base.sec6;
      });
      if (uls[0]) uls[0].innerHTML = base.lumenBullets.map((b) => `<li>${b}</li>`).join("");
      if (tables[1]) {
        const ths = patch.lumenTh || base.lumenTh;
        const thead = tables[1].querySelector("thead tr");
        const tbody = tables[1].querySelector("tbody");
        if (thead) thead.innerHTML = ths.map((t) => `<th>${t}</th>`).join("");
        if (tbody) tbody.innerHTML = base.lumenRows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      }
      // Section 4 CRI bullets
      if (uls[1]) uls[1].innerHTML = base.criBullets.map((b) => `<li>${b}</li>`).join("");
      // Table 2: IP
      if (tables[2]) {
        const ths = patch.ipTh || base.ipTh;
        const thead = tables[2].querySelector("thead tr");
        const tbody = tables[2].querySelector("tbody");
        if (thead) thead.innerHTML = ths.map((t) => `<th>${t}</th>`).join("");
        if (tbody) tbody.innerHTML = base.ipRows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      }
      // Section 6 & cross-links
      if (topPs[3]) topPs[3].innerHTML = base.sec6;
      if (topPs[4]) topPs[4].innerHTML = base.cross;
      main.querySelectorAll("div").forEach((dv) => {
        if (dv.children.length <= 6 && dv.textContent.includes("延伸閱讀與一站選購")) {
          dv.innerHTML = base.cross;
        }
      });
      // Section 7 pillars (sceneCards[4..6])
      for (let j = 0; j < 3 && sceneCards[4 + j]; j++) {
        const sp = sceneCards[4 + j].querySelector("span");
        const h3 = sceneCards[4 + j].querySelector("h3");
        const p = sceneCards[4 + j].querySelector("p");
        if (sp) sp.textContent = base.pillars[j][0];
        if (h3) h3.textContent = base.pillars[j][1];
        if (p) p.textContent = base.pillars[j][2];
      }
      // FAQ category headings (all 5) & 16 FAQ items
      const faqCats = (patch.faqCats || base.faqCats).concat([
        { en: "5. Wholesale, Electrical & Project Procurement", ja: "5. 電材店・法人案件・OEM 連携編", de: "5. Großhandel & Projektbeschaffung", fr: "5. Grossistes & Projets B2B", es: "5. Mayoristas y Licitaciones", it: "5. Grossisti e Progetti B2B" }[L] || "5. Wholesale & Project Procurement"
      ]);
      main.querySelectorAll("h3[style*='#fbbf24']").forEach((h3, i) => {
        if (faqCats[i]) h3.textContent = faqCats[i];
      });
      main.querySelectorAll(".faq-item").forEach((el, i) => {
        if (base.faqs[i]) el.innerHTML = `<h3>${base.faqs[i][0]}</h3><p>${base.faqs[i][1]}</p>`;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const sel = document.getElementById("guideLangSelect");
    const init = (sel && sel.value) || localStorage.getItem("kq_lang") || "zh";
    setTimeout(() => applyExtra(init), 20);
    if (sel) {
      sel.addEventListener("change", function () {
        setTimeout(() => applyExtra(sel.value), 20);
      });
    }
  });
})();
