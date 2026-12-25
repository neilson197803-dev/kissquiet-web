/* Kiss Quiet /contact Full 7-Language Localization (zh / en / ja / de / fr / es / it) */
(function () {
  "use strict";

  const TITLES = {
    zh: "聯絡我們 | Kiss Quiet 凱斯克",
    en: "Contact Us & Official Warranty | Kiss Quiet",
    ja: "お問い合わせ・メーカー保証 | Kiss Quiet",
    de: "Kontakt & Garantie | Kiss Quiet",
    fr: "Contact & Garantie | Kiss Quiet",
    es: "Contacto y Garantía | Kiss Quiet",
    it: "Contatti e Garanzia | Kiss Quiet"
  };

  const D = {
    // ── Tab 4: Official Warranty Policy ──
    warrantyHead: {
      en: ["Official Product Warranty Policy", "All genuine Kiss Quiet products purchased through authorized channels are covered by our official manufacturer warranty upon serial number (S/N) registration."],
      ja: ["製品シリーズ別 メーカー保証規定一覧", "正規販売代理店・公式ストアでご購入いただいた Kiss Quiet 正規品は、シリアル番号（S/N）をご登録いただくことで各シリーズのメーカー保証が適用されます。"],
      de: ["Offizielle Produktgarantie", "Alle über autorisierte Fachhändler erworbenen Originalprodukte von Kiss Quiet sind nach Registrierung der Seriennummer (S/N) durch unsere Herstellergarantie abgedeckt."],
      fr: ["Politique de Garantie Officielle", "Tous les produits authentiques Kiss Quiet achetés via nos distributeurs agréés bénéficient de la garantie constructeur officielle après enregistrement du numéro de série (S/N)."],
      es: ["Política Oficial de Garantía", "Todos los productos originales Kiss Quiet adquiridos en distribuidores autorizados cuentan con garantía oficial de fábrica tras registrar su número de serie (S/N)."],
      it: ["Politica di Garanzia Ufficiale", "Tutti i prodotti originali Kiss Quiet acquistati tramite rivenditori autorizzati sono coperti dalla garanzia ufficiale del produttore previa registrazione del numero di serie (S/N)."]
    },
    warrantyCards: {
      en: [
        ["7 / 10-Yr Warranty", "SILENT G3 Gold Full-Modular Series", "7-year warranty on 650W–850W · 10-year warranty on 1000W · Free replacement for non-human defects within the first 2 years.", "View Warranty Terms ›"],
        ["10-Yr Flagship Warranty", "AIBARZA 1616W / ARES Platinum", "Both AIBARZA Dual-Titanium 1616W and ARES Platinum 1000W–1300W include a 10-year flagship warranty and priority RMA service.", "View Warranty Terms ›"],
        ["5-Yr Warranty (1-Yr Replacement)", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3 Dual-Gold (650W–850W) and MEGA-B II Bronze (550W–750W) include a 5-year warranty with 1st-year free replacement.", "View Warranty Terms ›"],
        ["3-Yr Warranty (1-Yr Replacement)", "ELITE II 500W / 600W PSU Series", "The entire ELITE II series is backed by a 3-year official warranty with 1st-year free replacement for non-human defects.", "View Warranty Terms ›"],
        ["1 / 2-Yr Warranty", "ECO LED Lighting Full Series", "1-year or 2-year official warranty by model (2 years for 50W Snowlight, 18W Tri-Proof Ceiling, 6W Focused MR16, etc.).", "Compare 1-Yr / 2-Yr Terms ›"]
      ],
      ja: [
        ["7年 / 10年保証", "SILENT G3 Gold フルモジュラーシリーズ", "650W–850Wは7年保証・1000Wは10年保証。全モデルご購入後2年間の初期・自然故障無料新品交換に対応。", "専用保証規定を見る ›"],
        ["10年フラッグシップ保証", "AIBARZA 1616W / ARES Platinum", "AIBARZA Dual-Titanium 1616W および ARES Platinum 1000W–1300W は10年長期保証と優先RMAサポート対象です。", "専用保証規定を見る ›"],
        ["5年保証（1年新品交換）", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3（650W–850W）と MEGA-B II（550W–750W）は5年保証・初年度1年間の無料新品交換に対応。", "専用保証規定を見る ›"],
        ["3年保証（1年新品交換）", "ELITE II 500W / 600W 電源シリーズ", "ELITE II 全モデルは3年間のメーカー保証および初年度1年間の無料新品交換サービスをご提供します。", "専用保証規定を見る ›"],
        ["1年 / 2年保証", "ECO LED 照明全シリーズ", "製品シリーズにより1年または2年のメーカー保証（50W防湿シーリング・18W防水灯・6W MR16等は2年保証）。", "1年 / 2年保証対象表を見る ›"]
      ],
      de: [
        ["7 / 10 Jahre Garantie", "SILENT G3 Gold Vollmodular-Serie", "7 Jahre Garantie für 650W–850W · 10 Jahre für 1000W · Kostenloser Direktaustausch in den ersten 2 Jahren.", "Garantiebedingungen ansehen ›"],
        ["10 Jahre Flaggschiff-Garantie", "AIBARZA 1616W / ARES Platinum", "AIBARZA Dual-Titanium 1616W und ARES Platinum 1000W–1300W bieten 10 Jahre Herstellergarantie und Prioritäts-RMA.", "Garantiebedingungen ansehen ›"],
        ["5 Jahre Garantie (1 J. Austausch)", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3 (650W–850W) und MEGA-B II (550W–750W) bieten 5 Jahre Garantie inkl. 1 Jahr kostenlosem Austausch.", "Garantiebedingungen ansehen ›"],
        ["3 Jahre Garantie (1 J. Austausch)", "ELITE II 500W / 600W Netzteilserie", "Alle ELITE II Netzteile bieten 3 Jahre Herstellergarantie inkl. 1 Jahr kostenlosem Austausch bei Materialfehlern.", "Garantiebedingungen ansehen ›"],
        ["1 / 2 Jahre Garantie", "ECO LED-Beleuchtungsserie", "1 oder 2 Jahre Herstellergarantie je nach Modell (2 Jahre für 50W Snowlight, 18W Feuchtraumleuchte, 6W MR16 usw.).", "1- / 2-Jahres-Vergleich ansehen ›"]
      ],
      fr: [
        ["Garantie 7 / 10 ans", "Série SILENT G3 Gold 100% Modulaire", "7 ans sur 650W–850W · 10 ans sur 1000W · Remplacement gratuit les 2 premières années hors dommage physique.", "Voir les conditions ›"],
        ["Garantie Flagship 10 ans", "AIBARZA 1616W / ARES Platinum", "AIBARZA Dual-Titanium 1616W et ARES Platinum 1000W–1300W bénéficient de 10 ans de garantie et d'un RMA prioritaire.", "Voir les conditions ›"],
        ["Garantie 5 ans (Échange 1 an)", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3 (650W–850W) et MEGA-B II (550W–750W) sont garantis 5 ans avec échange gratuit la 1re année.", "Voir les conditions ›"],
        ["Garantie 3 ans (Échange 1 an)", "Série ELITE II 500W / 600W", "Toute la gamme ELITE II bénéficie de 3 ans de garantie constructeur avec échange gratuit la 1re année.", "Voir les conditions ›"],
        ["Garantie 1 / 2 ans", "Gamme Complète Éclairage LED ECO", "Garantie 1 ou 2 ans selon les modèles (2 ans pour plafonnier 50W, étanche 18W, spot MR16 6W, etc.).", "Comparer 1 an / 2 ans ›"]
      ],
      es: [
        ["Garantía 7 / 10 años", "Serie SILENT G3 Gold Modular", "7 años en 650W–850W · 10 años en 1000W · Reemplazo gratuito durante los primeros 2 años por defectos de fábrica.", "Ver condiciones ›"],
        ["Garantía Flagship 10 años", "AIBARZA 1616W / ARES Platinum", "AIBARZA Dual-Titanium 1616W y ARES Platinum 1000W–1300W incluyen 10 años de garantía y servicio RMA prioritario.", "Ver condiciones ›"],
        ["Garantía 5 años (1 año cambio)", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3 (650W–850W) y MEGA-B II (550W–750W) cuentan con 5 años de garantía y cambio directo el 1.er año.", "Ver condiciones ›"],
        ["Garantía 3 años (1 año cambio)", "Serie ELITE II 500W / 600W", "Toda la serie ELITE II cuenta con 3 años de garantía oficial y reemplazo gratuito durante el primer año.", "Ver condiciones ›"],
        ["Garantía 1 / 2 años", "Serie Completa Iluminación LED ECO", "1 o 2 años de garantía según modelo (2 años en plafón 50W, estanco 18W, foco MR16 6W, etc.).", "Comparar 1 / 2 años ›"]
      ],
      it: [
        ["Garanzia 7 / 10 anni", "Serie SILENT G3 Gold Modulare", "7 anni su 650W–850W · 10 anni su 1000W · Sostituzione gratuita per difetti non accidentali nei primi 2 anni.", "Vedi condizioni ›"],
        ["Garanzia Flagship 10 anni", "AIBARZA 1616W / ARES Platinum", "AIBARZA Dual-Titanium 1616W e ARES Platinum 1000W–1300W includono 10 anni di garanzia e RMA prioritario.", "Vedi condizioni ›"],
        ["Garanzia 5 anni (1° anno cambio)", "SILENT GX3 Gold / MEGA-B II Bronze", "SILENT GX3 (650W–850W) e MEGA-B II (550W–750W) offrono 5 anni di garanzia con sostituzione gratuita il 1° anno.", "Vedi condizioni ›"],
        ["Garanzia 3 anni (1° anno cambio)", "Serie ELITE II 500W / 600W", "L'intera serie ELITE II gode di 3 anni di garanzia ufficiale con sostituzione gratuita nel primo anno.", "Vedi condizioni ›"],
        ["Garanzia 1 / 2 anni", "Gamma Completa LED ECO", "Garanzia di 1 o 2 anni in base al modello (2 anni su plafoniera 50W, stagna 18W, faretto MR16 6W, ecc.).", "Confronta termini 1 / 2 anni ›"]
      ]
    },
    exclusionsTitle: {
      en: "Warranty Exclusions (Non-Covered Conditions)",
      ja: "保証対象外条項（無償保証の適用除外）",
      de: "Garantieausschlüsse (Nicht abgedeckte Fälle)",
      fr: "Exclusions de Garantie (Cas non couverts)",
      es: "Exclusiones de Garantía (Casos no cubiertos)",
      it: "Esclusioni di Garanzia (Casi non coperti)"
    },
    exclusionsBody: {
      en: `This warranty applies strictly to hardware defects under normal operating conditions. Out-of-warranty repairs may be quoted subject to parts availability:<br />
        <strong>1. Physical Damage &amp; Unauthorized Modification</strong>: Drops, impact deformation, improper installation, case modification, disassembly, or unauthorized third-party repair.<br />
        <strong>2. Damaged Warranty Seal or Serial Number (S/N)</strong>: Broken tamper-evident seals, or torn, altered, illegible, or mismatched S/N barcode labels.<br />
        <strong>3. Non-OEM Cables &amp; Third-Party Adapters</strong>: Mixing modular cables from other brands, modifying harnesses, or using Y-splitters/non-original adapters causing voltage drop or melting.<br />
        <strong>4. Abnormal Voltage &amp; Force Majeure</strong>: Incorrect AC input voltage, loosely seated connectors causing arcing/burning, lightning, flood, fire, moisture oxidation, pests, or foreign objects.<br />
        <strong>5. Extreme 24/7 Industrial / Mining Loads</strong>: Consumer PSUs are engineered for desktop &amp; gaming PCs; 24/7 cryptocurrency mining, industrial servers, or burn-in rigs are excluded (<em>AIBARZA 1616W enterprise terms apply separately</em>).<br />
        <strong>6. Consumables &amp; Packaging</strong>: Retail boxes, manuals, screws, cable ties, and normal wear-and-tear accessories.<br />
        <strong>7. Improper Return Packaging</strong>: Transit damage caused by insufficient cushioning when shipping units back for RMA.`,
      ja: `本保証は通常使用環境における自然故障にのみ適用されます。以下の事由に該当する場合は無償保証・新品交換の対象外（部品在庫に応じた有償修理見積り）となります：<br />
        <strong>1. 物理的破損・無断改造</strong>：落下・衝撃による変形、不適切な取付、分解・外観改造、メーカー認定外の修理。<br />
        <strong>2. 保証封印・シリアル番号（S/N）の破損</strong>：封印シールの破損、またはS/Nステッカーの剥がれ・改ざん・判読不能・保証書との不一致。<br />
        <strong>3. 純正外ケーブル・変換アダプタの使用</strong>：他社製モジュラーケーブルの混用、ケーブル改造、分岐ケーブル等の使用による電圧降下・発熱・焼損。<br />
        <strong>4. 異常電圧・天災等の不可抗力</strong>：誤った入力電圧、コネクタの差し込み不足による焼損、落雷・地震・水害・火災・湿気酸化・害虫や異物混入。<br />
        <strong>5. 24時間高負荷・マイニング等の特殊用途</strong>：コンシューマー電源はPC・ゲーミング用途向けです。暗号資産マイニング、産業用サーバー等の24/7連続高負荷運用は対象外です（<em>AIBARZA 1616W 法人案件は別途規定</em>）。<br />
        <strong>6. 消耗品・付属品</strong>：外箱、説明書、ネジ、結束バンド等の梱包・消耗部材。<br />
        <strong>7. 返送時の梱包不備</strong>：RMA返送時の緩衝材不足による輸送中の外観破損。`,
      de: `Diese Garantie gilt ausschließlich bei normalem Gebrauch. In folgenden Fällen erlischt der kostenlose Garantieanspruch (kostenpflichtige Reparatur nach Verfügbarkeit möglich):<br />
        <strong>1. Physische Schäden &amp; Eingriffe</strong>: Sturz-, Stoß- oder Verformungsschäden, unsachgemäße Montage, Öffnen des Gehäuses oder nicht autorisierte Reparaturen.<br />
        <strong>2. Beschädigtes Siegel oder Seriennummer (S/N)</strong>: Gebrochenes Garantiesiegel oder entfernte, veränderte, unleserliche bzw. abweichende S/N-Etiketten.<br />
        <strong>3. Fremdkabel &amp; Adapter</strong>: Verwendung modularer Kabel anderer Hersteller, modifizierte Kabelsätze oder Y-Adapter mit Überhitzungs-/Schmorschäden.<br />
        <strong>4. Überspannung &amp; höhere Gewalt</strong>: Falsche Eingangsspannung, nicht vollständig eingesteckte Stecker, Blitzschlag, Hochwasser, Brand, Feuchtigkeit, Schädlinge oder Fremdkörper.<br />
        <strong>5. 24/7-Mining &amp; Industrie-Dauerlast</strong>: Consumer-Netzteile sind für Desktop-/Gaming-PCs ausgelegt; Krypto-Mining oder 24/7-Industrieserver sind ausgeschlossen (<em>AIBARZA 1616W Projektverträge separat</em>).<br />
        <strong>6. Verbrauchsmaterial &amp; Zubehör</strong>: Verpackung, Handbücher, Schrauben, Kabelbinder und Verschleißteile.<br />
        <strong>7. Unzureichende Rücksendeverpackung</strong>: Transportschäden durch mangelhafte Polsterung bei RMA-Einsendung.`,
      fr: `Cette garantie couvre uniquement les défauts matériels en usage normal. Les cas suivants sont exclus (devis de réparation hors garantie possible selon disponibilité) :<br />
        <strong>1. Dommages physiques &amp; modification</strong> : Chutes, chocs, mauvaise installation, ouverture du boîtier ou réparation non autorisée.<br />
        <strong>2. Sceau ou numéro de série (S/N) endommagé</strong> : Sceau de garantie brisé, étiquette S/N arrachée, modifiée, illisible ou non conforme.<br />
        <strong>3. Câbles non d'origine &amp; adaptateurs</strong> : Mélange de câbles modulaires d'autres marques, modification de faisceaux ou adaptateurs en Y causant surchauffe/brûlure.<br />
        <strong>4. Tension anormale &amp; force majeure</strong> : Tension d'entrée incorrecte, connecteurs mal enfichés, foudre, inondation, incendie, oxydation ou corps étrangers.<br />
        <strong>5. Minage 24/7 &amp; usage industriel intensif</strong> : Les alimentations grand public sont conçues pour PC de bureau/gaming ; le minage crypto ou serveurs 24/7 sont exclus (<em>contrats AIBARZA 1616W à part</em>).<br />
        <strong>6. Consommables &amp; emballage</strong> : Boîtes, manuels, vis, serre-câbles et pièces d'usure.<br />
        <strong>7. Emballage de retour inadéquat</strong> : Dommages de transport dus à une protection insuffisante lors de l'envoi RMA.`,
      es: `Esta garantía cubre únicamente fallos bajo uso normal. Quedan excluidos los siguientes casos (sujeto a presupuesto de reparación según stock):<br />
        <strong>1. Daños físicos o manipulación</strong>: Golpes, caídas, instalación incorrecta, apertura del chasis o reparaciones no autorizadas.<br />
        <strong>2. Sello o número de serie (S/N) dañado</strong>: Precinto roto o etiqueta S/N arrancada, alterada, ilegible o no coincidente.<br />
        <strong>3. Cables no originales</strong>: Uso de cables modulares de otras marcas, cables modificados o adaptadores en Y que provoquen sobrecalentamiento.<br />
        <strong>4. Voltaje anormal y fuerza mayor</strong>: Voltaje de entrada incorrecto, conectores mal insertados, rayos, inundaciones, incendios, humedad o plagas.<br />
        <strong>5. Minería 24/7 y uso industrial extremo</strong>: Las fuentes de consumo son para PC de escritorio/gaming; minería de criptomonedas o servidores 24/7 están excluidos (<em>proyectos AIBARZA 1616W aparte</em>).<br />
        <strong>6. Consumibles y accesorios</strong>: Cajas, manuales, tornillos, bridas y accesorios de desgaste natural.<br />
        <strong>7. Embalaje deficiente en retorno</strong>: Daños durante el transporte por embalaje inadecuado al enviar a RMA.`,
      it: `La garanzia copre esclusivamente guasti in condizioni d'uso normali. Sono esclusi i seguenti casi (riparazione fuori garanzia valutabile su preventivo):<br />
        <strong>1. Danni fisici e manomissioni</strong>: Urti, cadute, installazione errata, apertura dello chassis o riparazioni non autorizzate.<br />
        <strong>2. Sigillo o numero di serie (S/N) danneggiato</strong>: Sigillo di garanzia rotto, etichetta S/N rimossa, alterata, illeggibile o difforme.<br />
        <strong>3. Cavi non originali e adattatori</strong>: Uso di cavi modulari di altri marchi, cavi modificati o sdoppiatori a Y con surriscaldamento.<br />
        <strong>4. Tensione anomala e forza maggiore</strong>: Tensione errata, connettori inseriti male, fulmini, alluvioni, incendi, umidità o corpi estranei.<br />
        <strong>5. Mining 24/7 e carico industriale</strong>: Gli alimentatori consumer sono destinati a PC desktop/gaming; mining crypto o server 24/7 sono esclusi (<em>progetti AIBARZA 1616W a parte</em>).<br />
        <strong>6. Materiali di consumo</strong>: Scatole, manuali, viti, fascette e componenti soggetti a normale usura.<br />
        <strong>7. Imballaggio RMA inadeguato</strong>: Danni da trasporto causati da protezione insufficiente durante la spedizione di reso.`
    },
    rmaPolicyTitle: {
      en: "RMA Shipping & Return Policy",
      ja: "RMA 修理・交換時の送料負担規定",
      de: "RMA-Versand- & Rückgaberichtlinie",
      fr: "Politique d'Expédition & Retour RMA",
      es: "Política de Envío y Devolución RMA",
      it: "Politica Spedizioni e Resi RMA"
    },
    rmaPolicyBody: {
      en: `<strong>1. DOA (Dead on Arrival) within 7 Days</strong>: For Official Store purchases confirmed defective within 7 days (non-human damage), <strong>Kiss Quiet covers round-trip shipping</strong> and provides a free replacement.<br />
        <strong>2. In-Warranty RMA / Replacement (One-Way Each)</strong>: Within the warranty period (including 1-Yr/2-Yr replacement), <strong>the customer covers inbound shipping to our service center</strong> (or drops off via an authorized dealer), and <strong>Kiss Quiet covers return shipping</strong> after repair/replacement (Taiwan main island; international via local distributor).<br />
        <strong>3. Out-of-Warranty, Human Damage, or No Fault Found (NFF)</strong>: Inspection/repair fees and <strong>round-trip shipping are borne by the customer</strong>.<br />
        <strong>4. Offshore Islands &amp; International Regions</strong>: Shipping rates for offshore islands and overseas RMA are quoted per actual carrier charges or handled by regional distributors.<br />
        <strong>5. Factory RMA Center</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA Dept. · Tel: <strong>+886-2-8970-1320 / 1310</strong>.`,
      ja: `<strong>1. 初期不良（DOA・7日以内）</strong>：公式ストア購入後7日以内に初期不良（自然故障）と確認された場合、<strong>往復送料はKiss Quietが全額負担</strong>し新品交換いたします。<br />
        <strong>2. 保証期間内の修理・新品交換（片道ずつ負担）</strong>：保証期間内（1年/2年交換期間含む）の自然故障は、<strong>発送時（往路）の送料をお客様ご負担</strong>（販売店経由も可）、<strong>修理・交換後の返送時（復路）の送料をKiss Quiet負担</strong>とします（海外は現地代理店規定に準じます）。<br />
        <strong>3. 保証外・過失破損・異常なし（NFF）</strong>：点検・修理費および<strong>往復送料はお客様ご負担</strong>となります。<br />
        <strong>4. 離島・海外地域</strong>：離島および海外からの直接RMA送料は実費見積りまたは地域代理店での対応となります。<br />
        <strong>5. メーカーRMA受付窓口</strong>：台湾新北市樹林区佳園路三段550号（〒23854）Kiss Quiet RMA部門 · TEL：<strong>+886-2-8970-1320 / 1310</strong>。`,
      de: `<strong>1. DOA innerhalb von 7 Tagen</strong>: Bei bestätigtem Werksdefekt innerhalb von 7 Tagen ab Kauf im offiziellen Shop übernimmt <strong>Kiss Quiet Hin- und Rückversand</strong> sowie den Austausch.<br />
        <strong>2. Garantie-RMA / Austausch (Jeweils eine Richtung)</strong>: Innerhalb der Garantiezeit trägt <strong>der Kunde den Hinversand</strong> zum Servicecenter (oder über den Fachhändler) und <strong>Kiss Quiet den Rückversand</strong> nach Reparatur/Austausch.<br />
        <strong>3. Außerhalb der Garantie / Eigenverschulden / Kein Fehler (NFF)</strong>: Prüf-, Reparatur- und <strong>beide Versandkosten trägt der Kunde</strong>.<br />
        <strong>4. Inseln &amp; International</strong>: Für Inseln und internationale Sendungen gelten die tatsächlichen Frachtkosten bzw. die Abwicklung über regionale Distributoren.<br />
        <strong>5. Werks-RMA-Adresse</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA Dept. · Tel.: <strong>+886-2-8970-1320 / 1310</strong>.`,
      fr: `<strong>1. Panne au déballage (DOA sous 7 jours)</strong> : Pour tout défaut confirmé sous 7 jours sur la boutique officielle, <strong>Kiss Quiet prend en charge l'aller-retour</strong> et le remplacement.<br />
        <strong>2. RMA sous garantie (Un trajet chacun)</strong> : Pendant la garantie, <strong>le client paie l'envoi aller</strong> vers notre centre (ou via revendeur agréé) et <strong>Kiss Quiet paie le retour</strong> après intervention.<br />
        <strong>3. Hors garantie / Dommage client / Aucun défaut</strong> : Les frais de diagnostic/réparation et <strong>le transport aller-retour sont à la charge du client</strong>.<br />
        <strong>4. Îles &amp; International</strong> : Les frais d'expédition internationaux sont facturés au réel ou gérés par le distributeur régional.<br />
        <strong>5. Centre RMA Usine</strong> : No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan · Kiss Quiet RMA · Tél. : <strong>+886-2-8970-1320 / 1310</strong>.`,
      es: `<strong>1. DOA (Fallo de fábrica en 7 días)</strong>: Para compras en tienda oficial con defecto confirmado en 7 días, <strong>Kiss Quiet cubre envío de ida y vuelta</strong> y reemplazo gratuito.<br />
        <strong>2. RMA en garantía (Un trayecto cada parte)</strong>: Dentro del período de garantía, <strong>el cliente cubre el envío de ida</strong> (o mediante distribuidor autorizado) y <strong>Kiss Quiet cubre el envío de retorno</strong>.<br />
        <strong>3. Fuera de garantía / Daño físico / Sin fallo</strong>: Los costos de revisión/reparación y <strong>envío de ida y vuelta corren por cuenta del cliente</strong>.<br />
        <strong>4. Islas y envíos internacionales</strong>: Las tarifas internacionales se cotizan según paquetería o mediante distribuidores regionales.<br />
        <strong>5. Centro RMA de Fábrica</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán · Kiss Quiet RMA · Tel.: <strong>+886-2-8970-1320 / 1310</strong>.`,
      it: `<strong>1. DOA (Difetto alla consegna entro 7 giorni)</strong>: Per difetti di fabbrica confermati entro 7 giorni, <strong>Kiss Quiet copre la spedizione andata e ritorno</strong> e la sostituzione.<br />
        <strong>2. RMA in garanzia (Una tratta ciascuno)</strong>: Nel periodo di garanzia, <strong>il cliente copre l'invio al centro assistenza</strong> e <strong>Kiss Quiet copre la spedizione di rientro</strong>.<br />
        <strong>3. Fuori garanzia / Danno accidentale / Nessun guasto</strong>: Costi di verifica/riparazione e <strong>spedizione A/R sono a carico del cliente</strong>.<br />
        <strong>4. Isole ed Estero</strong>: Le tariffe per isole ed estero seguono il preventivo del corriere o il distributore locale.<br />
        <strong>5. Centro RMA Fabbrica</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA · Tel.: <strong>+886-2-8970-1320 / 1310</strong>.`
    }
  };

  // ── Modal 7-language generator ──
  function buildPsuModalItems(L, series, years, freePeriod) {
    const map = {
      en: [
        `<strong>Warranty Period</strong>: This series (${series}) is covered by a <strong>${years}</strong> official manufacturer warranty.`,
        `<strong>Article 1</strong>: Within <strong>${freePeriod}</strong> from the purchase date, if a non-human defect occurs under normal use, customers may request a one-time free unit replacement with this warranty card (matching S/N), PSU unit, and complete original cables.`,
        `<strong>Article 2</strong>: The warranty card must state the purchase date and bear an authorized dealer stamp (or be accompanied by the original purchase invoice/receipt).`,
        `<strong>Article 3 (Repair Service Only — Free Replacement Ineligible)</strong>:<br />1. Missing warranty card, missing purchase date/dealer stamp, and no proof of purchase.<br />2. Serial number (S/N) on the warranty card does not match the PSU chassis.<br />3. The one-time free replacement quota has already been used.<br />4. Physical transit damage caused by improper return packaging.`,
        `<strong>Article 4 (Warranty Exclusions — Paid Repair Quote May Apply)</strong>:<br />1. Drop/impact deformation, improper installation, disassembly, or unauthorized repair.<br />2. Broken tamper-evident seal or torn, altered, or illegible S/N label.<br />3. Mixing third-party modular cables, modifying cables, or using Y-splitters causing overheating/burning.<br />4. Force majeure (lightning, flood, fire, earthquake), moisture oxidation, pests, wrong AC input voltage, or loose connectors.<br />5. 24/7 cryptocurrency mining, industrial servers, or burn-in test rigs (AIBARZA 1616W enterprise terms separate).<br />6. Packaging boxes, manuals, screws, cable ties, and normal wear items.`,
        `<strong>Article 5 (RMA Shipping Policy)</strong>:<br />1. <strong>DOA (7 days)</strong>: Round-trip shipping covered by factory.<br />2. <strong>In-Warranty</strong>: Customer pays inbound shipping; Kiss Quiet pays return shipping.<br />3. <strong>Out-of-Warranty / Human Damage</strong>: Round-trip shipping and repair fees borne by customer.`,
        `<strong>Notes</strong>: 1. Unrepairable units will be replaced with an equivalent or higher-tier model. | 2. Kiss Quiet reserves the right to amend warranty terms. | Hotline: <strong>+886-2-8970-1320 / 1310</strong>`
      ],
      ja: [
        `<strong>保証期間</strong>：本シリーズ（${series}）は <strong>${years}</strong> のメーカー正規保証対象です。`,
        `<strong>第1条（無料新品交換）</strong>：ご購入日より <strong>${freePeriod}</strong> 以内に通常使用下で自然故障が発生した場合、本保証書（本体S/Nと一致）・電源本体・付属ケーブル一式をご提示いただくことで、1回に限り新品交換いたします。`,
        `<strong>第2条</strong>：本保証書には購入日と販売店印の記載が必要です（未記載の場合は領収書・納品書のコピーをご添付ください）。`,
        `<strong>第3条（新品交換対象外・修理対応となる場合）</strong>：<br />1. 保証書・購入日・店舗印・購入証明のいずれかが欠けている場合。<br />2. 保証書のシリアル番号と電源本体のS/Nが一致しない場合。<br />3. すでに1回の無料新品交換をご利用済みの場合。<br />4. 返送時の梱包不備による輸送中の外観破損。`,
        `<strong>第4条（保証対象外条項 — 有償修理となる場合）</strong>：<br />1. 落下・衝撃、誤設置、分解・改造、認定外修理。<br />2. 封印シールの破損、S/Nシールの剥がれ・改ざん・判読不能。<br />3. 他社製モジュラーケーブルの混用や改造ケーブル・分岐ケーブルによる焼損。<br />4. 天災（落雷・水害・火災・地震）、湿気酸化、害虫、誤った入力電圧、挿し込み不足による焼損。<br />5. マイニングや産業用サーバー等の24/7連続高負荷用途（AIBARZA 1616W法人契約は別途）。<br />6. 外箱・説明書・ネジ・結束バンド等の消耗付属品。`,
        `<strong>第5条（RMA送料負担）</strong>：<br />1. <strong>初期不良（7日以内）</strong>：往復送料メーカー負担。<br />2. <strong>保証期間内</strong>：往路お客様負担／復路メーカー負担。<br />3. <strong>保証外・過失破損</strong>：往復送料および修理費お客様負担。`,
        `<strong>備考</strong>：1. 修理不能時は同等以上の製品と交換します。｜2. 保証規定は予告なく改定される場合があります。｜窓口：<strong>+886-2-8970-1320 / 1310</strong>`
      ],
      de: [
        `<strong>Garantiezeit</strong>: Für diese Serie (${series}) gilt eine Herstellergarantie von <strong>${years}</strong>.`,
        `<strong>Artikel 1 (Kostenloser Austausch)</strong>: Innerhalb von <strong>${freePeriod}</strong> ab Kaufdatum wird bei normalem Gebrauch und bestätigtem Defekt einmalig ein kostenloser Austausch gegen Vorlage der Garantiekarte (passende S/N), des Netzteils und aller Originalkabel gewährt.`,
        `<strong>Artikel 2</strong>: Kaufdatum und Händlerstempel sind erforderlich (alternativ Kaufbeleg/Rechnung beifügen).`,
        `<strong>Artikel 3 (Nur Reparatur, kein Direktaustausch)</strong>:<br />1. Fehlende Garantiekarte oder fehlender Kaufnachweis.<br />2. Abweichende S/N zwischen Karte und Gerät.<br />3. Der einmalige Direktaustausch wurde bereits genutzt.<br />4. Transportschäden durch mangelhafte Rücksendeverpackung.`,
        `<strong>Artikel 4 (Garantieausschlüsse)</strong>:<br />1. Sturz-, Stoßschäden, falsche Montage, Öffnen oder Fremdreparatur.<br />2. Beschädigtes Garantiesiegel oder unleserliche/entfernte S/N.<br />3. Fremdkabel, modifizierte Kabel oder Y-Adapter.<br />4. Höhere Gewalt (Blitz, Wasser, Feuer), Feuchtigkeit, falsche Spannung oder lose Stecker.<br />5. 24/7-Krypto-Mining oder Industrie-Dauerlast (AIBARZA 1616W separat).<br />6. Verpackung, Handbücher, Schrauben und Kabelbinder.`,
        `<strong>Artikel 5 (RMA-Versand)</strong>:<br />1. <strong>DOA (7 Tage)</strong>: Hin- und Rückversand durch Hersteller.<br />2. <strong>Garantiezeit</strong>: Hinversand Kunde, Rückversand Kiss Quiet.<br />3. <strong>Außerhalb Garantie</strong>: Hin-/Rückversand & Reparatur durch Kunde.`,
        `<strong>Hinweise</strong>: Bei Nichtreparierbarkeit erfolgt Ersatz durch ein gleichwertiges Modell. Support-Hotline: <strong>+886-2-8970-1320 / 1310</strong>`
      ],
      fr: [
        `<strong>Durée de garantie</strong> : Cette série (${series}) est couverte par une garantie fabricant de <strong>${years}</strong>.`,
        `<strong>Article 1 (Échange à neuf)</strong> : Dans un délai de <strong>${freePeriod}</strong> après l'achat, en usage normal, un remplacement unique gratuit est accordé sur présentation de la carte de garantie (S/N concordant), de l'alimentation et des câbles complets.`,
        `<strong>Article 2</strong> : La date d'achat et le cachet du revendeur (ou la facture d'achat) sont obligatoires.`,
        `<strong>Article 3 (Réparation uniquement)</strong> :<br />1. Absence de carte de garantie ou de preuve d'achat.<br />2. S/N différent entre la carte et l'appareil.<br />3. Échange gratuit déjà utilisé une fois.<br />4. Dommages de transport liés à un emballage insuffisant.`,
        `<strong>Article 4 (Exclusions)</strong> :<br />1. Chocs, mauvaise installation, démontage ou réparation non autorisée.<br />2. Sceau brisé ou étiquette S/N illisible/arrachée.<br />3. Câbles modulaires d'autres marques ou adaptateurs en Y.<br />4. Force majeure (foudre, inondation, incendie), oxydation, tension erronée.<br />5. Minage crypto 24/7 ou serveurs industriels (hors contrat AIBARZA 1616W).<br />6. Boîtes, manuels, vis et consommables.`,
        `<strong>Article 5 (Frais de port RMA)</strong> :<br />1. <strong>DOA (7 jours)</strong> : Aller-retour pris en charge par Kiss Quiet.<br />2. <strong>Sous garantie</strong> : Aller client, retour Kiss Quiet.<br />3. <strong>Hors garantie</strong> : Aller-retour et réparation à la charge du client.`,
        `<strong>Remarques</strong> : En cas d'irréparabilité, un modèle équivalent est fourni. Support : <strong>+886-2-8970-1320 / 1310</strong>`
      ],
      es: [
        `<strong>Período de garantía</strong>: Esta serie (${series}) cuenta con garantía oficial de <strong>${years}</strong>.`,
        `<strong>Artículo 1 (Cambio gratuito)</strong>: Dentro de <strong>${freePeriod}</strong> desde la compra, ante fallo no accidental en uso normal, se ofrece un reemplazo único gratuito con tarjeta de garantía (S/N coincidente), fuente y cables completos.`,
        `<strong>Artículo 2</strong>: Debe figurar fecha de compra y sello del distribuidor (o factura original).`,
        `<strong>Artículo 3 (Solo reparación)</strong>:<br />1. Falta de tarjeta o comprobante de compra.<br />2. S/N distinto entre tarjeta y equipo.<br />3. Ya se utilizó el reemplazo gratuito único.<br />4. Daños de envío por embalaje deficiente.`,
        `<strong>Artículo 4 (Exclusiones)</strong>:<br />1. Golpes, mala instalación, apertura o reparación no autorizada.<br />2. Precinto roto o etiqueta S/N ilegible/alterada.<br />3. Cables modulares de terceros o adaptadores en Y.<br />4. Fuerza mayor (rayos, agua, fuego), humedad o voltaje incorrecto.<br />5. Minería 24/7 o servidores industriales (AIBARZA 1616W aparte).<br />6. Cajas, manuales, tornillos y consumibles.`,
        `<strong>Artículo 5 (Envíos RMA)</strong>:<br />1. <strong>DOA (7 días)</strong>: Ida y vuelta cubiertos por fábrica.<br />2. <strong>En garantía</strong>: Ida cliente, retorno Kiss Quiet.<br />3. <strong>Fuera de garantía</strong>: Ida/vuelta y reparación por cuenta del cliente.`,
        `<strong>Notas</strong>: Si no es reparable, se sustituye por un modelo equivalente. Soporte: <strong>+886-2-8970-1320 / 1310</strong>`
      ],
      it: [
        `<strong>Periodo di garanzia</strong>: Questa serie (${series}) è coperta da garanzia ufficiale di <strong>${years}</strong>.`,
        `<strong>Articolo 1 (Sostituzione gratuita)</strong>: Entro <strong>${freePeriod}</strong> dall'acquisto, in caso di guasto non accidentale in uso normale, è prevista una sostituzione gratuita presentando certificato (S/N corrispondente), alimentatore e cavi completi.`,
        `<strong>Articolo 2</strong>: Necessari data d'acquisto e timbro del rivenditore (o fattura/ricevuta).`,
        `<strong>Articolo 3 (Solo riparazione)</strong>:<br />1. Assenza di certificato o prova d'acquisto.<br />2. S/N non corrispondente.<br />3. Sostituzione gratuita già utilizzata.<br />4. Danni da trasporto per imballaggio inadeguato.`,
        `<strong>Articolo 4 (Esclusioni)</strong>:<br />1. Urti, installazione errata, apertura o riparazioni non autorizzate.<br />2. Sigillo rotto o etichetta S/N illeggibile/rimossa.<br />3. Cavi modulari di terze parti o sdoppiatori a Y.<br />4. Forza maggiore (fulmini, acqua, fuoco), umidità o tensione errata.<br />5. Mining 24/7 o server industriali (progetti AIBARZA 1616W a parte).<br />6. Scatole, manuali, viti e materiali di consumo.`,
        `<strong>Articolo 5 (Spedizioni RMA)</strong>:<br />1. <strong>DOA (7 giorni)</strong>: A/R a carico del produttore.<br />2. <strong>In garanzia</strong>: Invio a carico del cliente, rientro a carico Kiss Quiet.<br />3. <strong>Fuori garanzia</strong>: A/R e riparazione a carico del cliente.`,
        `<strong>Note</strong>: In caso di irreparabilità verrà fornito un modello equivalente. Supporto: <strong>+886-2-8970-1320 / 1310</strong>`
      ]
    };
    return map[L] || map.en;
  }

  window.kqGetWarrantyModalData = function (key, lang) {
    const L = (lang || "zh").toLowerCase();
    if (L === "zh") return null; // contact.html uses its native zh WARRANTY_DETAILS
    const badges = {
      "silent-g3": {
        en: "Kiss Quiet Official Warranty Card · 7 / 10-Yr Terms",
        ja: "Kiss Quiet 公式保証書 · 7年 / 10年保証規定",
        de: "Kiss Quiet Garantiekarte · 7 / 10 Jahre Garantie",
        fr: "Carte de Garantie Kiss Quiet · 7 / 10 ans",
        es: "Garantía Oficial Kiss Quiet · 7 / 10 años",
        it: "Certificato Garanzia Kiss Quiet · 7 / 10 anni"
      },
      "flagship-10y": {
        en: "Kiss Quiet Official Warranty Card · 10-Yr Flagship Terms",
        ja: "Kiss Quiet 公式保証書 · 10年フラッグシップ保証規定",
        de: "Kiss Quiet Garantiekarte · 10 Jahre Flaggschiff-Garantie",
        fr: "Carte de Garantie Kiss Quiet · 10 ans Flagship",
        es: "Garantía Oficial Kiss Quiet · 10 años Flagship",
        it: "Certificato Garanzia Kiss Quiet · 10 anni Flagship"
      },
      "gx3-megab": {
        en: "Kiss Quiet Official Warranty Card · 5-Yr Terms (1-Yr Replacement)",
        ja: "Kiss Quiet 公式保証書 · 5年保証規定（1年新品交換）",
        de: "Kiss Quiet Garantiekarte · 5 Jahre Garantie (1 J. Austausch)",
        fr: "Carte de Garantie Kiss Quiet · 5 ans (Échange 1 an)",
        es: "Garantía Oficial Kiss Quiet · 5 años (Cambio 1 año)",
        it: "Certificato Garanzia Kiss Quiet · 5 anni (Cambio 1° anno)"
      },
      "elite-3y": {
        en: "Kiss Quiet Official Warranty Card · 3-Yr Terms (1-Yr Replacement)",
        ja: "Kiss Quiet 公式保証書 · 3年保証規定（1年新品交換）",
        de: "Kiss Quiet Garantiekarte · 3 Jahre Garantie (1 J. Austausch)",
        fr: "Carte de Garantie Kiss Quiet · 3 ans (Échange 1 an)",
        es: "Garantía Oficial Kiss Quiet · 3 años (Cambio 1 año)",
        it: "Certificato Garanzia Kiss Quiet · 3 anni (Cambio 1° anno)"
      },
      "led-series": {
        en: "Kiss Quiet Lighting Warranty Card · 1 / 2-Yr Tiered Terms",
        ja: "Kiss Quiet LED照明保証書 · 1年 / 2年保証規定",
        de: "Kiss Quiet LED-Garantiekarte · 1 / 2 Jahre Garantie",
        fr: "Garantie Éclairage Kiss Quiet · 1 / 2 ans",
        es: "Garantía Iluminación Kiss Quiet · 1 / 2 años",
        it: "Garanzia LED Kiss Quiet · 1 / 2 anni"
      }
    };
    const titles = {
      "silent-g3": {
        en: "SILENT G3 Gold Full-Modular (650W–850W: 7 Yrs | 1000W: 10 Yrs)",
        ja: "SILENT G3 Gold フルモジュラー（650W–850W：7年 ｜ 1000W：10年）",
        de: "SILENT G3 Gold Vollmodular (650W–850W: 7 J. | 1000W: 10 J.)",
        fr: "SILENT G3 Gold 100% Modulaire (650W–850W : 7 ans | 1000W : 10 ans)",
        es: "SILENT G3 Gold Modular (650W–850W: 7 años | 1000W: 10 años)",
        it: "SILENT G3 Gold Modulare (650W–850W: 7 anni | 1000W: 10 anni)"
      },
      "flagship-10y": {
        en: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 Yrs)",
        ja: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W（10年保証）",
        de: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 Jahre)",
        fr: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 ans)",
        es: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 años)",
        it: "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 anni)"
      },
      "gx3-megab": {
        en: "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)",
        ja: "SILENT GX3 Gold（650W–850W）/ MEGA-B II Bronze（550W–750W）",
        de: "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)",
        fr: "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)",
        es: "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)",
        it: "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)"
      },
      "elite-3y": {
        en: "ELITE II 500W / 600W (3-Year Official Warranty)",
        ja: "ELITE II 500W / 600W（全モデル 3年保証）",
        de: "ELITE II 500W / 600W (3 Jahre Garantie)",
        fr: "ELITE II 500W / 600W (Garantie 3 ans)",
        es: "ELITE II 500W / 600W (Garantía 3 años)",
        it: "ELITE II 500W / 600W (Garanzia 3 anni)"
      },
      "led-series": {
        en: "ECO LED Lighting Full Series — 1-Yr / 2-Yr Warranty Guide",
        ja: "ECO LED 照明全シリーズ — 1年 / 2年保証対象一覧",
        de: "ECO LED-Beleuchtungsserie — 1- / 2-Jahres-Garantieübersicht",
        fr: "Gamme Éclairage LED ECO — Guide de Garantie 1 / 2 ans",
        es: "Serie Iluminación LED ECO — Guía de Garantía 1 / 2 años",
        it: "Gamma LED ECO — Guida Garanzia 1 / 2 anni"
      }
    };

    const yLabel = {
      en: { y710: "7 Years (650W–850W) / 10 Years (1000W)", y10: "10-Year Flagship", y5: "5 Years", y3: "3 Years", f2: "2 years", f1: "1 year" },
      ja: { y710: "7年（650W–850W）/ 10年（1000W）", y10: "10年フラッグシップ", y5: "5年", y3: "3年", f2: "2年間", f1: "1年間" },
      de: { y710: "7 Jahre (650W–850W) / 10 Jahre (1000W)", y10: "10 Jahre Flaggschiff", y5: "5 Jahre", y3: "3 Jahre", f2: "2 Jahren", f1: "1 Jahr" },
      fr: { y710: "7 ans (650W–850W) / 10 ans (1000W)", y10: "10 ans Flagship", y5: "5 ans", y3: "3 ans", f2: "2 ans", f1: "1 an" },
      es: { y710: "7 años (650W–850W) / 10 años (1000W)", y10: "10 años Flagship", y5: "5 años", y3: "3 años", f2: "2 años", f1: "1 año" },
      it: { y710: "7 anni (650W–850W) / 10 anni (1000W)", y10: "10 anni Flagship", y5: "5 anni", y3: "3 anni", f2: "2 anni", f1: "1 anno" }
    }[L] || { y710: "7 / 10 Years", y10: "10 Years", y5: "5 Years", y3: "3 Years", f2: "2 years", f1: "1 year" };

    let items = [];
    if (key === "silent-g3") items = buildPsuModalItems(L, "SILENT G3 650W–1000W", yLabel.y710, yLabel.f2);
    else if (key === "flagship-10y") items = buildPsuModalItems(L, "AIBARZA 1616W / ARES 1000W–1300W", yLabel.y10, yLabel.f2);
    else if (key === "gx3-megab") items = buildPsuModalItems(L, "SILENT GX3 / MEGA-B II", yLabel.y5, yLabel.f1);
    else if (key === "elite-3y") items = buildPsuModalItems(L, "ELITE II 500W / 600W", yLabel.y3, yLabel.f1);
    else if (key === "led-series") {
      const ledMap = {
        en: [
          "<strong>[2-Year Warranty Models]</strong>: 50W Snowlight (Tri-Proof) Remote Dimmable Ceiling Light, 18W IP55 Tri-Proof Ceiling Light, 6W Focused 30° MR16 Spotlight, and other models marked 2-Year Warranty on packaging.",
          "<strong>[1-Year Warranty Models]</strong>: 42W Ultra-Slim Panel Light, IP66 Sensor/Waterproof Floodlights (10W–200W), Downlights (8W/12W/15W/3-CCT), LED Bulbs (5W–18W) & Candles, T8/T5 Tubes & Battens, Track Lights (5W–13W), and 4W/5W MR16.",
          "<strong>Coverage & Start Date</strong>: Starts from invoice/order date. Free repair or equivalent replacement for non-human defects under normal operation.",
          "<strong>Proper Installation</strong>: Match rated voltage (AC 100–240V or 12V dedicated); use the included isolated LED driver for panels and downlights.",
          "<strong>Exclusions</strong>: Wrong voltage (e.g., 12V connected to 110V), non-waterproof units in wet locations, cut/modified wiring, impact breakage, or lightning.",
          "<strong>Kiss Quiet Support</strong> · Hotline: <strong>+886-2-8970-1320 / 1310</strong>"
        ],
        ja: [
          "<strong>【2年保証対象シリーズ】</strong>：50W 防塵防湿リモート調光シーリングライト、18W IP55 防水シーリングライト、6W 集光型30° MR16 スポット、その他パッケージに2年保証記載の製品。",
          "<strong>【1年保証対象シリーズ】</strong>：42W 超薄型パネルライト、IP66 人感・防水投光器（10W–200W）、ダウンライト各種、LED電球・シャンデリア球、T8/T5直管・ベースライト、ダクトレールスポット、4W/5W MR16。",
          "<strong>保証起算日</strong>：ご購入領収書または注文日より起算。通常使用下での不点灯・異常点滅は無償修理または同等品交換を行います。",
          "<strong>設置上の注意</strong>：定格電圧（AC 100–240V または 12V専用）を遵守し、パネル・ダウンライトは必ず付属の絶縁ドライバをご使用ください。",
          "<strong>対象外事由</strong>：誤電圧接続（12V器具への110V/200V接続等）、非防水モデルの屋外・高湿設置、配線切断改造、破損、落雷等。",
          "<strong>Kiss Quiet サポート</strong> · TEL：<strong>+886-2-8970-1320 / 1310</strong>"
        ],
        de: [
          "<strong>[2 Jahre Garantie]</strong>: 50W Snowlight Deckenleuchte, 18W IP55 Feuchtraumleuchte, 6W 30° MR16 Strahler und entsprechend gekennzeichnete Modelle.",
          "<strong>[1 Jahr Garantie]</strong>: 42W LED-Panel, IP66 Fluter (10W–200W), Downlights, LED-Lampen/Kerzen, T8/T5 Röhren, Stromschienenstrahler und 4W/5W MR16.",
          "<strong>Garantiebeginn</strong>: Ab Rechnungs-/Bestelldatum bei normalem Betrieb.",
          "<strong>Installationshinweis</strong>: Nennspannung (AC 100–240V bzw. 12V) beachten und mitgelieferten Treiber verwenden.",
          "<strong>Ausschlüsse</strong>: Falsche Spannung, ungeeigneter Feuchtraumeinsatz, abgeschnittene Kabel, Bruch oder Blitzschlag.",
          "<strong>Kiss Quiet Support</strong> · Tel.: <strong>+886-2-8970-1320 / 1310</strong>"
        ],
        fr: [
          "<strong>[Garantie 2 ans]</strong> : Plafonnier 50W Snowlight, plafonnier étanche IP55 18W, spot MR16 6W 30° et modèles indiqués.",
          "<strong>[Garantie 1 an]</strong> : Dalle 42W, projecteurs IP66 (10W–200W), spots encastrés, ampoules/flammes, tubes T8/T5, spots sur rail et MR16 4W/5W.",
          "<strong>Prise d'effet</strong> : À compter de la date de facture/commande en usage normal.",
          "<strong>Installation</strong> : Respecter la tension nominale (AC 100–240V ou 12V) et utiliser le driver fourni.",
          "<strong>Exclusions</strong> : Erreur de tension, usage non étanche en milieu humide, câbles coupés, casse ou foudre.",
          "<strong>Support Kiss Quiet</strong> · Tél. : <strong>+886-2-8970-1320 / 1310</strong>"
        ],
        es: [
          "<strong>[Garantía 2 años]</strong>: Plafón 50W Snowlight, plafón estanco IP55 18W, foco MR16 6W 30° y modelos señalados.",
          "<strong>[Garantía 1 año]</strong>: Panel 42W, focos IP66 (10W–200W), downlights, bombillas/velas, tubos T8/T5, riel y MR16 4W/5W.",
          "<strong>Inicio de cobertura</strong>: Desde fecha de factura o pedido en uso normal.",
          "<strong>Instalación</strong>: Respetar voltaje nominal (AC 100–240V o 12V) y usar el driver incluido.",
          "<strong>Exclusiones</strong>: Voltaje erróneo, humedad en modelos sin IP, cables cortados, golpes o rayos.",
          "<strong>Soporte Kiss Quiet</strong> · Tel.: <strong>+886-2-8970-1320 / 1310</strong>"
        ],
        it: [
          "<strong>[Garanzia 2 anni]</strong>: Plafoniera 50W Snowlight, plafoniera stagna IP55 18W, faretto MR16 6W 30° e modelli dedicati.",
          "<strong>[Garanzia 1 anno]</strong>: Pannello 42W, fari IP66 (10W–200W), faretti incasso, lampadine/candele, tubi T8/T5, binario e MR16 4W/5W.",
          "<strong>Decorrenza</strong>: Dalla data di fattura o ordine in uso normale.",
          "<strong>Installazione</strong>: Rispettare la tensione nominale (AC 100–240V o 12V) e usare il driver fornito.",
          "<strong>Esclusioni</strong>: Tensione errata, uso in ambienti umidi senza IP, cavi tagliati, urti o fulmini.",
          "<strong>Supporto Kiss Quiet</strong> · Tel.: <strong>+886-2-8970-1320 / 1310</strong>"
        ]
      };
      items = ledMap[L] || ledMap.en;
    }

    return {
      badge: (badges[key] && (badges[key][L] || badges[key].en)) || "",
      title: (titles[key] && (titles[key][L] || titles[key].en)) || "",
      items
    };
  };

  // ── Helper to save & restore original zh text/html/placeholder ──
  function setElText(el, val, isHtml) {
    if (!el) return;
    const prop = isHtml ? "innerHTML" : "textContent";
    const key = isHtml ? "kqContactOrigHtml" : "kqContactOrigText";
    if (!(key in el.dataset)) el.dataset[key] = el[prop];
    el[prop] = val === null ? el.dataset[key] : val;
  }

  function setPlaceholder(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!("kqContactOrigPh" in el.dataset)) el.dataset.kqContactOrigPh = el.placeholder || "";
    el.placeholder = val === null ? el.dataset.kqContactOrigPh : val;
  }

  function setSelectOptions(id, list) {
    const sel = document.getElementById(id);
    if (!sel) return;
    Array.from(sel.options).forEach((opt, idx) => {
      if (!("kqOrigOpt" in opt.dataset)) opt.dataset.kqOrigOpt = opt.textContent;
      opt.textContent = list === null ? opt.dataset.kqOrigOpt : (list[idx] || opt.dataset.kqOrigOpt);
    });
  }

  // ── Dictionaries for Tabs 1, 2, 3, 5 & Modal Chrome ──
  const FORM_ALL = {
    en: {
      pageH1: "Contact Us",
      // Tab 1
      lineAlt: "Kiss Quiet Official LINE QR Code",
      lineCaption: "Add Official LINE",
      mapsBtn: "Open Google Maps →",
      inqTitle: "Online Contact · Distribution · OEM / ODM Inquiry",
      inqSub: "For distributor pricing, commercial projects, or <strong>OEM / ODM manufacturing</strong>. Inquiries are sent immediately to sales@kissquiet.com.tw.",
      lblInqName: "Name / Company *", phInqName: "Enter your name and company",
      lblInqTopic: "Inquiry Type *",
      inqTopics: ["Power Supply Distribution / Procurement", "LED Lighting Project / Distribution", "PSU OEM / ODM Custom Manufacturing", "LED Lighting OEM / ODM Custom Manufacturing", "Product Warranty / General Inquiry"],
      lblInqSerial: "Product Model / Estimated Qty", phInqSerial: "e.g. Silent G3 850W / 500 pcs or 42W LED Panel",
      lblInqMsg: "Inquiry Details & Specifications *", phInqMsg: "Describe your required specs, sales channel, or OEM customization details...",
      oemHead: "OEM / ODM Custom Specification Inquiry", oemHint: "More detail helps our engineering team quote faster",
      lblOemMode: "Cooperation Model",
      oemModes: ["OEM Private Label (Existing Platform)", "ODM Joint R&D & Structural Design", "System Integrator / Industrial Tender", "Co-Branding / Custom Packaging"],
      lblOemMoq: "Estimated Batch / Annual Qty (MOQ)",
      oemMoqs: ["Under 500 pcs (Sample / Pilot)", "500 – 2,000 pcs", "2,000 – 5,000 pcs", "5,000+ pcs (Mass Production)"],
      lblOemCert: "Target Market & Safety Certifications",
      oemCerts: ["Taiwan BSMI (PSU R38256 / LED R51384)", "Europe CE / ErP / RoHS", "North America UL / FCC", "Japan PSE", "Multi-Region Certifications (Specify below)"],
      lblOemLead: "Target Lead Time / Schedule",
      oemLeads: ["Within 30 days (Urgent / Standard)", "45 – 60 days (Standard Custom)", "Quarterly Scheduled Shipments", "Early Evaluation / Flexible"],
      oemOptTitle: "Customization Options (Multi-select)",
      oemOpts: ["Chassis Logo Printing / Laser", "Custom Retail Box & Manual", "Custom PSU Wattage / Cables", "Custom LED CCT / Length", "Safety Certs & Test Reports"],
      toggleOemOpen: "− Collapse OEM / ODM Fields", toggleOemClosed: "+ Expand OEM / ODM Custom Inquiry Fields",
      b2bCards: [
        ["PSU OEM / ODM · Power Manufacturing", "ATX 3.1 / PCIe 5.1 Full Custom Lineup", "400W–1616W (Bronze to Dual-Titanium), custom embossed modular cables, laser logo, and BSMI R38256 / CE / 80 PLUS support."],
        ["LED OEM / ODM · Lighting Projects", "Commercial & Full-Aluminum Custom Luminaires", "Custom 1ft–4ft lengths, 2700K–6500K CCT, high CRI > 85 / 90, and Taiwan BSMI R51384 / CE certification packages."],
        ["GLOBAL DISTRIBUTOR · Partnership", "Flexible MOQ × Direct Factory Supply", "Welcoming electrical wholesalers, PC retail chains, system integrators, and overseas distributors with stable supply schedules."]
      ],
      // Tab 2
      steps: [
        ["STEP 01", "Enter Model & Serial Number (S/N)", "Find the S/N barcode on the side of the PSU chassis or retail box."],
        ["STEP 02", "Log Purchase Date & Retailer", "Keep your invoice or online order ID for fast warranty verification."],
        ["STEP 03", "Get Your Digital Warranty ID", "Generates an instant certificate ID and records your warranty start date."]
      ],
      phRegName: "Enter your full name", phRegPhone: "+886 / Contact phone", phRegSerial: "e.g. KQ26G3850W012345",
      phRegChannel: "Retailer / Online store name", phRegInvoice: "e.g. AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W (7-Yr Warranty · 2-Yr Replacement)",
        "SILENT G3 Gold 1000W (10-Yr Warranty · 2-Yr Replacement)",
        "ARES Platinum 1000W–1300W (10-Yr Warranty)",
        "AIBARZA Titanium 1616W (10-Yr Warranty)",
        "SILENT GX3 Dual-Gold 650W–850W (5-Yr Warranty · 1-Yr Replacement)",
        "MEGA-B II Bronze 550W–750W (5-Yr Warranty · 1-Yr Replacement)",
        "ELITE II 500W–600W (3-Yr Warranty · 1-Yr Replacement)",
        "42W Direct-Lit LED Panel Light (3cm Ultra-Slim)",
        "50W Snowlight / 18W Tri-Proof LED Ceiling Light",
        "IP66 LED Sensor / Waterproof Floodlight",
        "Full-Aluminum LED Bulbs / Downlights / Tubes / Track Lights"
      ],
      regNotes: `1. Warranty starts from the invoice purchase date; without an invoice, coverage starts from the factory S/N production month.<br />
        2. <strong>SILENT G3 Series</strong>: <strong>7-year warranty</strong> (650W–850W) and <strong>10-year warranty</strong> (1000W), with <strong>2-year free replacement</strong> for non-human defects.<br />
        3. <strong>AIBARZA 1616W / ARES Platinum (1000W–1300W)</strong>: <strong>10-year flagship warranty</strong> (2-year free replacement).<br />
        4. <strong>SILENT GX3 (650W–850W) / MEGA-B II (550W–750W)</strong>: <strong>5-year warranty</strong> (1-year replacement); <strong>ELITE II (500W–600W)</strong>: <strong>3-year warranty</strong> (1-year replacement).<br />
        5. <strong>ECO LED Lighting</strong>: <strong>1-year or 2-year warranty</strong> by model (2 years on 50W Snowlight, 18W Tri-Proof Ceiling, 6W MR16); use with original drivers and rated voltage.<br />
        6. Support Hotline: <strong>+886-2-8970-1320</strong> (Mon–Fri 09:00–18:00 GMT+8) | Email: <strong>sales@kissquiet.com.tw</strong>.`,
      // Tab 3
      phRmaName: "Enter your name", phRmaPhone: "Contact phone number", phRmaModel: "e.g. Silent G3 850W / S/N...",
      phRmaDesc: "Briefly describe the issue and provide your return shipping address...",
      rmaIssues: ["No Power / Fails to Boot", "Fan Noise / Abnormal RPM", "Shutdown Under Load / Voltage Drop", "LED Not Lighting / Sensor Issue", "Other Technical Issue"],
      rmaInfoBody: `<strong>Recipient: Kiss Quiet (RMA Service Dept.)</strong><br />
        Shipping Address: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />
        Tel: +886-2-8970-1320 / +886-2-8970-1310<br />
        Support Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * Please include your <strong>RMA Number</strong> inside the parcel along with modular cables if a cable fault is suspected.`,
      // Modal buttons
      modalCloseAria: "Close", modalGoReg: "Go to Warranty Registration →", modalGoRma: "Request Online RMA",
      // Tab 5
      buyTitle: "Global Sales & Distribution",
      buySub: "Select a continent and country/region to browse Kiss Quiet authorized online stores, retail partners, and regional export desks.",
      regions: ["Asia", "Europe", "Americas", "Africa", "Oceania"],
      countries: ["Taiwan", "South Korea", "Japan", "Southeast Asia & APAC", "Germany", "Western Europe (UK/FR/ES/NL)", "North America (US/CA)", "Latin America", "Africa", "Australia & New Zealand"]
    },
    ja: {
      pageH1: "お問い合わせ・サポート",
      lineAlt: "Kiss Quiet 公式LINE QRコード", lineCaption: "公式LINEを追加", mapsBtn: "Googleマップで開く →",
      inqTitle: "オンラインお問い合わせ · 代理店 · OEM / ODM お見積り",
      inqSub: "代理店取引、法人導入、<strong>OEM / ODM カスタム製造</strong>のご相談を承ります。送信内容は sales@kissquiet.com.tw へ即時通知されます。",
      lblInqName: "お名前 / 会社名 *", phInqName: "ご担当者様名・貴社名をご入力ください",
      lblInqTopic: "お問い合わせ種別 *",
      inqTopics: ["PC電源ユニット 代理店・仕入れ相談", "LED照明 法人案件・代理店相談", "電源ユニット OEM / ODM カスタム製造", "LED照明 OEM / ODM カスタム製造", "製品保証・その他のお問い合わせ"],
      lblInqSerial: "製品型番 / ご予定数量", phInqSerial: "例：Silent G3 850W / 500台 または 42Wパネル",
      lblInqMsg: "お問い合わせ内容・仕様要件 *", phInqMsg: "ご希望の仕様、販売チャネル、OEM要件等をご記入ください...",
      oemHead: "OEM / ODM カスタム仕様ヒアリング", oemHint: "詳細をご記入いただくとお見積りがスムーズです",
      lblOemMode: "協業モデル",
      oemModes: ["OEM ブランド供給（既存プラットフォーム）", "ODM 共同開発・カスタム設計", "システムインテグレーター / 官公庁案件", "共同ブランド / 専用パッケージ"],
      lblOemMoq: "想定ロット / 年間数量（MOQ）",
      oemMoqs: ["500台未満（試作・サンプル）", "500 – 2,000台", "2,000 – 5,000台", "5,000台以上（量産）"],
      lblOemCert: "対象市場・安全認証要件",
      oemCerts: ["台湾 BSMI", "欧州 CE / ErP / RoHS", "北米 UL / FCC", "日本 PSE", "複数地域認証（下記に記入）"],
      lblOemLead: "ご希望納期 / スケジュール",
      oemLeads: ["30日以内（急ぎ・標準品）", "45 – 60日（標準カスタム）", "四半期ごとの分納", "事前評価・柔軟に相談"],
      oemOptTitle: "カスタマイズ項目（複数選択可）",
      oemOpts: ["筐体ロゴ印刷・レーザー刻印", "専用化粧箱・取扱説明書", "電源容量・ケーブル長カスタム", "LED 色温度・サイズカスタム", "安全認証・試験レポート支援"],
      toggleOemOpen: "− OEM / ODM 詳細項目を閉じる", toggleOemClosed: "+ OEM / ODM カスタム項目を展開",
      b2bCards: [
        ["PSU OEM / ODM · 電源製造", "ATX 3.1 / PCIe 5.1 フルカスタム対応", "400W–1616W（Bronze〜Dual Titanium）、エンボスケーブル、ロゴ刻印、PSE / CE / 80 PLUS 認証対応。"],
        ["LED OEM / ODM · 照明案件", "商業施設・アルミ放熱カスタム照明", "1ft–4ft 特注長、2700K–6500K 色温度、高演色 Ra > 85 / 90、PSE / CE / RoHS 書類対応。"],
        ["GLOBAL DISTRIBUTOR · 代理店募集", "柔軟な MOQ × 台湾メーカー直取引", "PCパーツ販売店、電材商社、SIer、海外ディストリビューター様と安定供給パートナーシップを募集しています。"]
      ],
      steps: [
        ["STEP 01", "型番とシリアル番号 (S/N) を入力", "電源側面または外箱バーコードの S/N をご確認ください。"],
        ["STEP 02", "購入日と販売店を登録", "領収書・注文番号を保管いただくと確認がスムーズです。"],
        ["STEP 03", "電子保証登録番号を即時発行", "登録証明番号を発行し、保証起算日をデータベースに記録します。"]
      ],
      phRegName: "ご担当者様氏名", phRegPhone: "ご連絡先電話番号", phRegSerial: "例：KQ26G3850W012345",
      phRegChannel: "ご購入店舗・ECサイト名", phRegInvoice: "例：AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W（7年保証 · 2年交換）",
        "SILENT G3 Gold 1000W（10年保証 · 2年交換）",
        "ARES Platinum 1000W–1300W（10年保証）",
        "AIBARZA Titanium 1616W（10年保証）",
        "SILENT GX3 Gold 650W–850W（5年保証 · 1年交換）",
        "MEGA-B II Bronze 550W–750W（5年保証 · 1年交換）",
        "ELITE II 500W–600W（3年保証 · 1年交換）",
        "42W 直下型 LED パネルライト（薄型 3cm）",
        "50W 防塵防湿 / 18W 防水 LED シーリングライト",
        "IP66 人感センサー・防水 LED 投光器",
        "アルミ放熱 LED 電球 / ダウンライト / 直管 / スポット"
      ],
      regNotes: `1. 保証期間は購入領収書の日付より起算します（領収書がない場合は製造S/N年月より起算）。<br />
        2. <strong>SILENT G3</strong>：650W–850Wは<strong>7年保証</strong>、1000Wは<strong>10年保証</strong>（全モデル<strong>2年間無料新品交換</strong>）。<br />
        3. <strong>AIBARZA 1616W / ARES Platinum</strong>：<strong>10年フラッグシップ保証</strong>（2年間無料新品交換）。<br />
        4. <strong>SILENT GX3 / MEGA-B II</strong>：<strong>5年保証</strong>（1年交換）；<strong>ELITE II</strong>：<strong>3年保証</strong>（1年交換）。<br />
        5. <strong>ECO LED 照明</strong>：型番により<strong>1年または2年保証</strong>（50W/18Wシーリング・6W MR16等は2年）。付属ドライバと定格電圧をご使用ください。<br />
        6. サポート窓口：<strong>+886-2-8970-1320</strong>（月〜金 09:00–18:00 GMT+8）｜ <strong>sales@kissquiet.com.tw</strong>`,
      phRmaName: "申請者氏名", phRmaPhone: "携帯・ご連絡先番号", phRmaModel: "例：Silent G3 850W / S/N...",
      phRmaDesc: "症状の詳細と返送先のご住所をご記入ください...",
      rmaIssues: ["電源が入らない / 起動しない", "ファン異音 / 回転異常", "高負荷時の再起動 / 電圧異常", "LED 不点灯 / センサー異常", "その他の技術的な問題"],
      rmaInfoBody: `<strong>宛先：Kiss Quiet（RMAサポート部門）</strong><br />
        住所：台湾新北市樹林区佳園路三段550号（〒23854）<br />
        TEL：+886-2-8970-1320 / +886-2-8970-1310<br />
        メール：<a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * 発送時は発行された<strong>RMA受付番号</strong>を同梱してください（モジュラーケーブル異常疑いの場合はケーブルも同梱）。`,
      modalCloseAria: "閉じる", modalGoReg: "製品保証登録へ進む →", modalGoRma: "オンラインRMAを申請",
      buyTitle: "グローバル販売拠点",
      buySub: "地域と国・エリアを選択して、Kiss Quiet 正規販売代理店・オンラインストア・輸出窓口をご確認ください。",
      regions: ["アジア", "ヨーロッパ", "アメリカ大陸", "アフリカ", "オセアニア"],
      countries: ["台湾", "韓国", "日本", "東南アジア・APAC", "ドイツ", "西欧（英・仏・西・蘭）", "北米（米国・カナダ）", "中南米", "アフリカ", "オーストラリア・NZ"]
    },
    de: {
      pageH1: "Kontakt & Support",
      lineAlt: "Offizieller Kiss Quiet LINE QR-Code", lineCaption: "Offizielles LINE", mapsBtn: "In Google Maps öffnen →",
      inqTitle: "Online-Kontakt · Vertrieb · OEM / ODM Anfrage",
      inqSub: "Für Händlerpreise, B2B-Projekte oder <strong>OEM / ODM-Fertigung</strong>. Anfragen gehen direkt an sales@kissquiet.com.tw.",
      lblInqName: "Name / Firma *", phInqName: "Name und Unternehmen eingeben",
      lblInqTopic: "Anfrageart *",
      inqTopics: ["Netzteil-Vertrieb / Einkauf", "LED-Projekt / Fachhandel", "PSU OEM / ODM Auftragsfertigung", "LED OEM / ODM Auftragsfertigung", "Garantie / Allgemeine Anfrage"],
      lblInqSerial: "Modell / Geschätzte Menge", phInqSerial: "z. B. Silent G3 850W / 500 Stk.",
      lblInqMsg: "Nachricht & Spezifikationen *", phInqMsg: "Beschreiben Sie Ihre Anforderungen oder OEM-Wünsche...",
      oemHead: "OEM / ODM Spezifikationsanfrage", oemHint: "Präzise Angaben beschleunigen das Angebot",
      lblOemMode: "Kooperationsmodell",
      oemModes: ["OEM Eigenmarke (Bestehende Plattform)", "ODM Gemeinsame Entwicklung", "Systemintegrator / Ausschreibung", "Co-Branding / Sonderverpackung"],
      lblOemMoq: "Geschätzte Menge (MOQ)",
      oemMoqs: ["Unter 500 Stk. (Muster)", "500 – 2.000 Stk.", "2.000 – 5.000 Stk.", "Über 5.000 Stk. (Serie)"],
      lblOemCert: "Zielmarkt & Zertifizierungen",
      oemCerts: ["Taiwan BSMI", "Europa CE / ErP / RoHS", "Nordamerika UL / FCC", "Japan PSE", "Mehrere Regionen (unten angeben)"],
      lblOemLead: "Gewünschte Lieferzeit",
      oemLeads: ["Innerhalb 30 Tage", "45 – 60 Tage (Standard-Custom)", "Quartalsabruf", "Vorabprüfung / Flexibel"],
      oemOptTitle: "Anpassungsoptionen (Mehrfachauswahl)",
      oemOpts: ["Gehäuse-Logo / Lasergravur", "Individuelle Verpackung & Handbuch", "Wattleistung / Kabelsatz", "LED Farbtemperatur / Länge", "Zertifikate & Prüfberichte"],
      toggleOemOpen: "− OEM / ODM Felder ausblenden", toggleOemClosed: "+ OEM / ODM Anfragefelder einblenden",
      b2bCards: [
        ["PSU OEM / ODM · Netzteilbau", "ATX 3.1 / PCIe 5.1 Maßanfertigung", "400W–1616W, individuelle Kabelsätze, Laserlogo sowie CE / BSMI / 80 PLUS Zertifizierung."],
        ["LED OEM / ODM · Lichtprojekte", "Gewerbe- & Alu-Leuchten nach Maß", "1ft–4ft Längen, 2700K–6500K, CRI > 85 / 90 sowie CE / RoHS Dokumentation."],
        ["GLOBAL DISTRIBUTOR · Partnerschaft", "Flexible MOQ × Direkt ab Werk", "Wir suchen Fachhändler, Systemintegratoren und Distributoren weltweit."]
      ],
      steps: [
        ["STEP 01", "Modell & Seriennummer (S/N) eingeben", "Die S/N befindet sich auf dem Netzteilgehäuse oder Karton."],
        ["STEP 02", "Kaufdatum & Händler erfassen", "Bewahren Sie die Rechnung zur schnellen Prüfung auf."],
        ["STEP 03", "Digitales Garantiezertifikat erhalten", "Erzeugt sofort Ihre Registrierungsnummer und aktiviert den Schutz."]
      ],
      phRegName: "Vollständiger Name", phRegPhone: "Telefonnummer", phRegSerial: "z. B. KQ26G3850W012345",
      phRegChannel: "Händler / Online-Shop", phRegInvoice: "z. B. AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W (7 J. Garantie · 2 J. Austausch)",
        "SILENT G3 Gold 1000W (10 J. Garantie · 2 J. Austausch)",
        "ARES Platinum 1000W–1300W (10 J. Garantie)",
        "AIBARZA Titanium 1616W (10 J. Garantie)",
        "SILENT GX3 Gold 650W–850W (5 J. Garantie · 1 J. Austausch)",
        "MEGA-B II Bronze 550W–750W (5 J. Garantie · 1 J. Austausch)",
        "ELITE II 500W–600W (3 J. Garantie · 1 J. Austausch)",
        "42W LED-Panel (3cm Ultraslim)",
        "50W Snowlight / 18W Feuchtraum-Deckenleuchte",
        "IP66 Sensor- / LED-Fluter",
        "Alu-LED-Lampen / Downlights / Röhren / Strahler"
      ],
      regNotes: `1. Die Garantie beginnt ab Rechnungsdatum (ohne Beleg ab Produktionsmonat laut S/N).<br />
        2. <strong>SILENT G3</strong>: <strong>7 Jahre</strong> (650W–850W) / <strong>10 Jahre</strong> (1000W), inkl. <strong>2 Jahre Direktaustausch</strong>.<br />
        3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>10 Jahre Flaggschiff-Garantie</strong>.<br />
        4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 Jahre</strong>; <strong>ELITE II</strong>: <strong>3 Jahre</strong> (je 1 J. Austausch).<br />
        5. <strong>ECO LED</strong>: <strong>1 oder 2 Jahre Garantie</strong> je nach Modell.<br />
        6. Support: <strong>+886-2-8970-1320</strong> | <strong>sales@kissquiet.com.tw</strong>`,
      phRmaName: "Ihr Name", phRmaPhone: "Telefonnummer", phRmaModel: "z. B. Silent G3 850W / S/N...",
      phRmaDesc: "Fehlerbeschreibung und Rücksendeadresse angeben...",
      rmaIssues: ["Kein Strom / Startet nicht", "Lüftergeräusch / Drehzahlfehler", "Abschaltung unter Last", "LED leuchtet nicht / Sensorfehler", "Sonstiges technisches Problem"],
      rmaInfoBody: `<strong>Empfänger: Kiss Quiet (RMA-Serviceabteilung)</strong><br />
        Adresse: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />
        Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />
        E-Mail: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * Bitte legen Sie Ihre <strong>RMA-Nummer</strong> dem Paket bei.`,
      modalCloseAria: "Schließen", modalGoReg: "Zur Garantieregistrierung →", modalGoRma: "Online-RMA beantragen",
      buyTitle: "Globales Vertriebsnetz",
      buySub: "Wählen Sie Kontinent und Land, um autorisierte Händler und Export-Ansprechpartner von Kiss Quiet zu finden.",
      regions: ["Asien", "Europa", "Amerika", "Afrika", "Ozeanien"],
      countries: ["Taiwan", "Südkorea", "Japan", "Südostasien & APAC", "Deutschland", "Westeuropa", "Nordamerika", "Lateinamerika", "Afrika", "Australien & Neuseeland"]
    },
    fr: {
      pageH1: "Contact & Support",
      lineAlt: "QR Code LINE Officiel Kiss Quiet", lineCaption: "LINE Officiel", mapsBtn: "Ouvrir Google Maps →",
      inqTitle: "Contact en ligne · Distribution · Demande OEM / ODM",
      inqSub: "Pour tarifs distributeurs, projets B2B ou <strong>fabrication OEM / ODM</strong>. Transmis immédiatement à sales@kissquiet.com.tw.",
      lblInqName: "Nom / Société *", phInqName: "Votre nom et société",
      lblInqTopic: "Objet de la demande *",
      inqTopics: ["Distribution / Achat Alimentations PSU", "Projet / Distribution Éclairage LED", "Fabrication OEM / ODM Alimentations", "Fabrication OEM / ODM Éclairage LED", "Garantie / Autre question"],
      lblInqSerial: "Modèle / Quantité estimée", phInqSerial: "ex. Silent G3 850W / 500 unités",
      lblInqMsg: "Description & Spécifications *", phInqMsg: "Précisez vos besoins techniques, canaux ou détails OEM...",
      oemHead: "Formulaire Spécifications OEM / ODM", oemHint: "Plus de détails accélèrent notre devis",
      lblOemMode: "Mode de coopération",
      oemModes: ["OEM Marque blanche", "ODM Co-développement", "Intégrateur / Appel d'offres", "Co-branding / Emballage sur mesure"],
      lblOemMoq: "Volume estimé (MOQ)",
      oemMoqs: ["Moins de 500 pcs (Pilote)", "500 – 2 000 pcs", "2 000 – 5 000 pcs", "5 000+ pcs (Production série)"],
      lblOemCert: "Marché cible & Certifications",
      oemCerts: ["Taïwan BSMI", "Europe CE / ErP / RoHS", "Amérique du Nord UL / FCC", "Japon PSE", "Multi-régions (préciser ci-dessous)"],
      lblOemLead: "Délai souhaité",
      oemLeads: ["Sous 30 jours", "45 – 60 jours (Personnalisé)", "Livraisons trimestrielles", "Évaluation préliminaire"],
      oemOptTitle: "Options de personnalisation",
      oemOpts: ["Logo châssis / Laser", "Boîte & manuel sur mesure", "Puissance PSU / Câblage", "Température LED / Longueur", "Certifications & Rapports"],
      toggleOemOpen: "− Masquer les champs OEM / ODM", toggleOemClosed: "+ Afficher les champs OEM / ODM",
      b2bCards: [
        ["PSU OEM / ODM · Alimentations", "Personnalisation ATX 3.1 / PCIe 5.1", "400W–1616W, câbles gaufrés sur mesure, gravure laser et support CE / 80 PLUS."],
        ["LED OEM / ODM · Projets Pro", "Luminaires aluminium sur mesure", "Longueurs 1–4 pieds, 2700K–6500K, IRC > 85 / 90 et dossiers CE / RoHS."],
        ["DISTRIBUTEUR MONDIAL", "MOQ flexible × Direct Usine", "Nous recrutons des grossistes, intégrateurs et distributeurs internationaux."]
      ],
      steps: [
        ["STEP 01", "Saisir modèle et n° de série (S/N)", "Le S/N figure sur le côté du châssis ou sur l'emballage."],
        ["STEP 02", "Date d'achat & revendeur", "Conservez votre facture pour accélérer la vérification."],
        ["STEP 03", "Certificat de garantie numérique", "Génère immédiatement votre identifiant de garantie officiel."]
      ],
      phRegName: "Nom complet", phRegPhone: "Téléphone", phRegSerial: "ex. KQ26G3850W012345",
      phRegChannel: "Revendeur / Boutique", phRegInvoice: "ex. AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W (Garantie 7 ans · Échange 2 ans)",
        "SILENT G3 Gold 1000W (Garantie 10 ans · Échange 2 ans)",
        "ARES Platinum 1000W–1300W (Garantie 10 ans)",
        "AIBARZA Titanium 1616W (Garantie 10 ans)",
        "SILENT GX3 Gold 650W–850W (Garantie 5 ans · Échange 1 an)",
        "MEGA-B II Bronze 550W–750W (Garantie 5 ans · Échange 1 an)",
        "ELITE II 500W–600W (Garantie 3 ans · Échange 1 an)",
        "Dalle LED 42W (Ultraslim 3cm)",
        "Plafonnier LED 50W / Étanche 18W",
        "Projecteur LED IP66 Détecteur / Étanche",
        "Ampoules / Encastrés / Tubes / Rails LED Aluminium"
      ],
      regNotes: `1. La garantie court à compter de la date de facture (ou mois S/N sans facture).<br />
        2. <strong>SILENT G3</strong> : <strong>7 ans</strong> (650W–850W) / <strong>10 ans</strong> (1000W), échange gratuit <strong>2 ans</strong>.<br />
        3. <strong>AIBARZA 1616W / ARES Platinum</strong> : <strong>10 ans Flagship</strong>.<br />
        4. <strong>SILENT GX3 / MEGA-B II</strong> : <strong>5 ans</strong> ; <strong>ELITE II</strong> : <strong>3 ans</strong> (échange 1 an).<br />
        5. <strong>Éclairage LED ECO</strong> : <strong>1 ou 2 ans</strong> selon modèle.<br />
        6. Support : <strong>+886-2-8970-1320</strong> | <strong>sales@kissquiet.com.tw</strong>`,
      phRmaName: "Votre nom", phRmaPhone: "Téléphone portable", phRmaModel: "ex. Silent G3 850W / S/N...",
      phRmaDesc: "Décrivez la panne et indiquez votre adresse de retour...",
      rmaIssues: ["Ne s'allume pas / Aucune sortie", "Bruit de ventilateur anormal", "Extinction en charge / Tension", "LED éteinte / Problème capteur", "Autre problème technique"],
      rmaInfoBody: `<strong>Destinataire : Kiss Quiet (Service RMA)</strong><br />
        Adresse : No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan<br />
        Tél. : +886-2-8970-1320 / +886-2-8970-1310<br />
        E-mail : <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * Joignez votre <strong>numéro RMA</strong> à l'intérieur du colis.`,
      modalCloseAria: "Fermer", modalGoReg: "Aller à l'enregistrement →", modalGoRma: "Demander un RMA",
      buyTitle: "Réseau Mondial de Ventes",
      buySub: "Sélectionnez un continent et un pays pour découvrir nos distributeurs agréés et contacts export.",
      regions: ["Asie", "Europe", "Amériques", "Afrique", "Océanie"],
      countries: ["Taïwan", "Corée du Sud", "Japon", "Asie du Sud-Est & APAC", "Allemagne", "Europe de l'Ouest", "Amérique du Nord", "Amérique Latine", "Afrique", "Australie & Nouvelle-Zélande"]
    },
    es: {
      pageH1: "Contacto y Soporte",
      lineAlt: "Código QR LINE Oficial Kiss Quiet", lineCaption: "LINE Oficial", mapsBtn: "Abrir Google Maps →",
      inqTitle: "Contacto en Línea · Distribución · Consulta OEM / ODM",
      inqSub: "Para distribuidores, proyectos B2B o <strong>fabricación OEM / ODM</strong>. Enviado directo a sales@kissquiet.com.tw.",
      lblInqName: "Nombre / Empresa *", phInqName: "Ingrese su nombre y empresa",
      lblInqTopic: "Tipo de consulta *",
      inqTopics: ["Distribución / Compra Fuentes PSU", "Proyectos / Distribución Iluminación LED", "Fabricación OEM / ODM Fuentes PSU", "Fabricación OEM / ODM Iluminación LED", "Garantía / Otras consultas"],
      lblInqSerial: "Modelo / Cantidad estimada", phInqSerial: "ej. Silent G3 850W / 500 uds.",
      lblInqMsg: "Descripción y Especificaciones *", phInqMsg: "Indique especificaciones, canal o detalles OEM...",
      oemHead: "Especificaciones OEM / ODM", oemHint: "Más detalles agilizan nuestra cotización",
      lblOemMode: "Modelo de cooperación",
      oemModes: ["OEM Marca blanca", "ODM Desarrollo conjunto", "Integrador / Licitación", "Co-branding / Empaque personalizado"],
      lblOemMoq: "Cantidad estimada (MOQ)",
      oemMoqs: ["Menos de 500 uds. (Piloto)", "500 – 2,000 uds.", "2,000 – 5,000 uds.", "Más de 5,000 uds."],
      lblOemCert: "Mercado y Certificaciones",
      oemCerts: ["Taiwán BSMI", "Europa CE / ErP / RoHS", "Norteamérica UL / FCC", "Japón PSE", "Múltiples regiones"],
      lblOemLead: "Plazo estimado",
      oemLeads: ["En 30 días", "45 – 60 días (Estándar)", "Entregas trimestrales", "Evaluación previa"],
      oemOptTitle: "Opciones de personalización",
      oemOpts: ["Logo en chasis / Láser", "Caja y manual personalizados", "Potencia PSU / Cableado", "CCT LED / Longitud", "Certificaciones y reportes"],
      toggleOemOpen: "− Ocultar campos OEM / ODM", toggleOemClosed: "+ Expandir campos OEM / ODM",
      b2bCards: [
        ["PSU OEM / ODM · Fuentes", "Personalización ATX 3.1 / PCIe 5.1", "400W–1616W, cables gofrados, grabado láser y soporte CE / UL / 80 PLUS."],
        ["LED OEM / ODM · Proyectos", "Luminarias de aluminio a medida", "Largos 1–4 pies, 2700K–6500K, CRI > 85 / 90 y certificación CE / RoHS."],
        ["DISTRIBUIDOR GLOBAL", "MOQ flexible × Directo de fábrica", "Buscamos mayoristas, integradores y distribuidores internacionales."]
      ],
      steps: [
        ["STEP 01", "Ingrese modelo y número de serie (S/N)", "Ubique el código S/N en el lateral de la fuente o caja."],
        ["STEP 02", "Registre fecha y tienda", "Conserve su factura para validación rápida."],
        ["STEP 03", "Obtenga su certificado digital", "Genera su número de registro y activa la garantía."]
      ],
      phRegName: "Nombre completo", phRegPhone: "Teléfono", phRegSerial: "ej. KQ26G3850W012345",
      phRegChannel: "Tienda / Distribuidor", phRegInvoice: "ej. AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W (7 años · 2 años cambio)",
        "SILENT G3 Gold 1000W (10 años · 2 años cambio)",
        "ARES Platinum 1000W–1300W (10 años)",
        "AIBARZA Titanium 1616W (10 años)",
        "SILENT GX3 Gold 650W–850W (5 años · 1 año cambio)",
        "MEGA-B II Bronze 550W–750W (5 años · 1 año cambio)",
        "ELITE II 500W–600W (3 años · 1 año cambio)",
        "Panel LED 42W (Ultrafino 3cm)",
        "Plafón LED 50W / Estanco 18W",
        "Foco LED IP66 Sensor / Impermeable",
        "Bombillas / Downlights / Tubos / Riel LED Aluminio"
      ],
      regNotes: `1. La garantía inicia en la fecha de factura (o mes S/N sin factura).<br />
        2. <strong>SILENT G3</strong>: <strong>7 años</strong> (650W–850W) / <strong>10 años</strong> (1000W), cambio gratuito <strong>2 años</strong>.<br />
        3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>10 años Flagship</strong>.<br />
        4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 años</strong>; <strong>ELITE II</strong>: <strong>3 años</strong> (1 año cambio).<br />
        5. <strong>Iluminación LED ECO</strong>: <strong>1 o 2 años</strong> según modelo.<br />
        6. Soporte: <strong>+886-2-8970-1320</strong> | <strong>sales@kissquiet.com.tw</strong>`,
      phRmaName: "Su nombre", phRmaPhone: "Teléfono móvil", phRmaModel: "ej. Silent G3 850W / S/N...",
      phRmaDesc: "Describa la falla e indique su dirección de retorno...",
      rmaIssues: ["No enciende / Sin salida", "Ruido de ventilador anormal", "Apagado bajo carga / Voltaje", "LED no enciende / Sensor", "Otro problema técnico"],
      rmaInfoBody: `<strong>Destinatario: Kiss Quiet (Depto. RMA)</strong><br />
        Dirección: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán<br />
        Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />
        Correo: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * Incluya su <strong>número RMA</strong> dentro del paquete.`,
      modalCloseAria: "Cerrar", modalGoReg: "Ir a Registro de Garantía →", modalGoRma: "Solicitar RMA Online",
      buyTitle: "Ventas y Distribución Global",
      buySub: "Seleccione continente y país para ver distribuidores autorizados y contactos de exportación.",
      regions: ["Asia", "Europa", "América", "África", "Oceanía"],
      countries: ["Taiwán", "Corea del Sur", "Japón", "Sudeste Asiático y APAC", "Alemania", "Europa Occidental", "Norteamérica", "Latinoamérica", "África", "Australia y Nueva Zelanda"]
    },
    it: {
      pageH1: "Contatti e Supporto",
      lineAlt: "QR Code LINE Ufficiale Kiss Quiet", lineCaption: "LINE Ufficiale", mapsBtn: "Apri Google Maps →",
      inqTitle: "Contatto Online · Distribuzione · Richiesta OEM / ODM",
      inqSub: "Per listini rivenditori, progetti B2B o <strong>produzione OEM / ODM</strong>. Inviato direttamente a sales@kissquiet.com.tw.",
      lblInqName: "Nome / Azienda *", phInqName: "Inserisci nome e azienda",
      lblInqTopic: "Oggetto della richiesta *",
      inqTopics: ["Distribuzione / Acquisto Alimentatori", "Progetti / Distribuzione LED", "Produzione OEM / ODM Alimentatori", "Produzione OEM / ODM Illuminazione LED", "Garanzia / Altre informazioni"],
      lblInqSerial: "Modello / Quantità stimata", phInqSerial: "es. Silent G3 850W / 500 pz",
      lblInqMsg: "Messaggio e Specifiche *", phInqMsg: "Descrivi specifiche richieste, canale o dettagli OEM...",
      oemHead: "Richiesta Specifiche OEM / ODM", oemHint: "Più dettagli accelerano il preventivo",
      lblOemMode: "Modalità di collaborazione",
      oemModes: ["OEM Private Label", "ODM Sviluppo Congiunto", "System Integrator / Gare", "Co-Branding / Packaging su misura"],
      lblOemMoq: "Quantità stimata (MOQ)",
      oemMoqs: ["Sotto 500 pz (Test)", "500 – 2.000 pz", "2.000 – 5.000 pz", "Oltre 5.000 pz (Serie)"],
      lblOemCert: "Mercato e Certificazioni",
      oemCerts: ["Taiwan BSMI", "Europa CE / ErP / RoHS", "Nord America UL / FCC", "Giappone PSE", "Multi-regione (specificare sotto)"],
      lblOemLead: "Tempistiche previste",
      oemLeads: ["Entro 30 giorni", "45 – 60 giorni (Standard)", "Consegne trimestrali", "Valutazione iniziale"],
      oemOptTitle: "Opzioni di personalizzazione",
      oemOpts: ["Logo su chassis / Laser", "Scatola e manuale personalizzati", "Wattaggio PSU / Cavi", "CCT LED / Lunghezza", "Certificazioni e report"],
      toggleOemOpen: "− Nascondi campi OEM / ODM", toggleOemClosed: "+ Espandi campi OEM / ODM",
      b2bCards: [
        ["PSU OEM / ODM · Alimentatori", "Personalizzazione ATX 3.1 / PCIe 5.1", "400W–1616W, cavi goffrati su misura, incisione laser e supporto CE / 80 PLUS."],
        ["LED OEM / ODM · Progetti", "Apparecchi in alluminio su misura", "Lunghezze 1–4 piedi, 2700K–6500K, CRI > 85 / 90 e certificazioni CE / RoHS."],
        ["DISTRIBUTORE GLOBALE", "MOQ flessibile × Diretto fabbrica", "Cerchiamo grossisti, system integrator e distributori internazionali."]
      ],
      steps: [
        ["STEP 01", "Inserisci modello e numero di serie (S/N)", "Il codice S/N si trova sul lato dell'alimentatore o sulla scatola."],
        ["STEP 02", "Registra data e rivenditore", "Conserva la fattura per una verifica rapida."],
        ["STEP 03", "Ottieni il certificato digitale", "Genera subito il codice di registrazione e attiva la garanzia."]
      ],
      phRegName: "Nome completo", phRegPhone: "Telefono", phRegSerial: "es. KQ26G3850W012345",
      phRegChannel: "Rivenditore / Negozio", phRegInvoice: "es. AB-12345678",
      regProducts: [
        "SILENT G3 Gold 650W–850W (7 anni · 2 anni cambio)",
        "SILENT G3 Gold 1000W (10 anni · 2 anni cambio)",
        "ARES Platinum 1000W–1300W (10 anni)",
        "AIBARZA Titanium 1616W (10 anni)",
        "SILENT GX3 Gold 650W–850W (5 anni · 1° anno cambio)",
        "MEGA-B II Bronze 550W–750W (5 anni · 1° anno cambio)",
        "ELITE II 500W–600W (3 anni · 1° anno cambio)",
        "Pannello LED 42W (Ultrasottile 3cm)",
        "Plafoniera LED 50W / Stagna 18W",
        "Faro LED IP66 Sensore / Impermeabile",
        "Lampadine / Faretti / Tubi / Binario LED Alluminio"
      ],
      regNotes: `1. La garanzia decorre dalla data fattura (o mese S/N in assenza di ricevuta).<br />
        2. <strong>SILENT G3</strong>: <strong>7 anni</strong> (650W–850W) / <strong>10 anni</strong> (1000W), cambio gratuito <strong>2 anni</strong>.<br />
        3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>10 anni Flagship</strong>.<br />
        4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 anni</strong>; <strong>ELITE II</strong>: <strong>3 anni</strong> (1° anno cambio).<br />
        5. <strong>Illuminazione LED ECO</strong>: <strong>1 o 2 anni</strong> in base al modello.<br />
        6. Supporto: <strong>+886-2-8970-1320</strong> | <strong>sales@kissquiet.com.tw</strong>`,
      phRmaName: "Il tuo nome", phRmaPhone: "Cellulare", phRmaModel: "es. Silent G3 850W / S/N...",
      phRmaDesc: "Descrivi il problema e indica l'indirizzo di reso...",
      rmaIssues: ["Non si accende / Nessuna uscita", "Rumore ventola anomalo", "Spegnimento sotto carico", "LED spento / Problema sensore", "Altro problema tecnico"],
      rmaInfoBody: `<strong>Destinatario: Kiss Quiet (Reparto RMA)</strong><br />
        Indirizzo: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />
        Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />
        Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />
        * Inserire il <strong>numero RMA</strong> all'interno del pacco.`,
      modalCloseAria: "Chiudi", modalGoReg: "Vai alla Registrazione →", modalGoRma: "Richiedi RMA Online",
      buyTitle: "Vendite e Distribuzione Globale",
      buySub: "Seleziona continente e paese per consultare distributori autorizzati e contatti export Kiss Quiet.",
      regions: ["Asia", "Europa", "Americhe", "Africa", "Oceania"],
      countries: ["Taiwan", "Corea del Sud", "Giappone", "Sud-est Asiatico & APAC", "Germania", "Europa Occidentale", "Nord America", "America Latina", "Africa", "Australia e Nuova Zelanda"]
    }
  };

  // Regional panels localization for Tab 5 (#panel-buy)
  const REGION_CARDS = {
    en: {
      twHeads: ["① Authorized Distributors (Taiwan)", "② Authorized Physical Retail Stores (Taiwan)", "③ Online Shopping Platforms (Taiwan)"],
      kr: [["SOUTH KOREA · MARKET & DISTRIBUTION", "KC Safety Certified · Coupang KR / Danawa / Compuzone", "Supporting Korean KC certification and localized packaging. Welcoming PC DIY distributors, SIs, and e-commerce partners."], ["EXPORT DESK · SOUTH KOREA", "Global Export Team — South Korea", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320 (Container & OEM supply for AIBARZA / SILENT G3 / GX3)"]],
      jp: [["JAPAN · MARKET & DISTRIBUTION", "PSE Certified · Amazon JP / Rakuten / Akihabara DIY", "100% Japanese 105°C capacitors and ultra-quiet FDB fans engineered for Japan's silent PC and commercial LED markets."], ["EXPORT DESK · JAPAN", "Global Export Team — Japan", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320 (PSE compliance docs & review samples available)"]],
      sea: [["SOUTHEAST ASIA & APAC", "Singapore · Malaysia · Thailand · Vietnam · Hong Kong", "Supporting Shopee Regional, Lazada, and major IT malls with UK / EU / US / AU power cords and regional warranty."], ["APAC DISTRIBUTORS", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw | Contact us for regional distributor price lists."]],
      de: [["GERMANY · ECO ENGINEERING HERITAGE", "CE / TÜV-GS / ErP Lot 6 Full Compliance", "Born from German ECO & low-noise engineering principles. Full 230V ATX 3.1 & PCIe 5.1 lineup; welcoming DACH distributors."], ["EUROPE EXPORT DESK", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw | 230V EU compliance documentation & EU warehouse fulfillment."]],
      "eu-west": [["WESTERN EUROPE", "UK · France · Spain · Netherlands · Italy", "Supporting Amazon EU, European PC system integrators, and commercial LED contractors with full RoHS / REACH / CE compliance."], ["PARTNER WITH US", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
      na: [["NORTH AMERICA", "USA · Canada (UL / cUL / FCC / 80 PLUS®)", "115V 80 PLUS® Gold / Dual-Titanium & UL/FCC certified. Open for US/CA regional distributors, Newegg / Amazon, and SI projects."], ["AMERICAS EXPORT DESK", "Americas Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
      latam: [["LATIN AMERICA", "Mexico · Brazil · Chile · Colombia", "Full-range 100–240V Active PFC engineered for diverse regional grids. Welcoming LATAM importers and exclusive distributors."]],
      af: [["AFRICA", "South Africa · Egypt · North & East Africa", "100–240V wide-voltage stability and high-temperature thermal design tailored for African markets."], ["AFRICA EXPORT DESK", "Global Export Team — Africa", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]],
      anz: [["OCEANIA & MIDDLE EAST", "Australia · New Zealand · UAE · Saudi Arabia", "RCM / CB certified with 50°C high-ambient cooling for PC PSUs and IP66 outdoor LED floodlights."], ["GLOBAL EXPORT DESK", "International Sales Desk", "Email: sales@kissquiet.com.tw | Tel: +886-2-8970-1320"]]
    }
  };
  // Reuse EN for non-zh regional export cards where concise or localize headers
  ["ja", "de", "fr", "es", "it"].forEach((code) => {
    const heads = {
      ja: ["① 台湾正規代理店（Authorized Distributors）", "② 台湾正規実店舗（Authorized Retail Stores）", "③ 台湾オンラインストア（Online Platforms）"],
      de: ["① Autorisierte Distributoren (Taiwan)", "② Autorisierte Fachhändler (Taiwan)", "③ Online-Marktplätze (Taiwan)"],
      fr: ["① Distributeurs Agréés (Taïwan)", "② Magasins Physiques Agréés (Taïwan)", "③ Plateformes en Ligne (Taïwan)"],
      es: ["① Distribuidores Autorizados (Taiwán)", "② Tiendas Físicas Autorizadas (Taiwán)", "③ Plataformas Online (Taiwán)"],
      it: ["① Distributori Autorizzati (Taiwan)", "② Negozi Fisici Autorizzati (Taiwan)", "③ Piattaforme Online (Taiwan)"]
    };
    REGION_CARDS[code] = Object.assign({}, REGION_CARDS.en, { twHeads: heads[code] });
  });

  window.kqLocalizeContact = function (lang) {
    const L = (lang || "zh").toLowerCase();
    const isZh = L === "zh";
    document.title = TITLES[L] || TITLES.en;

    const d = isZh ? null : (FORM_ALL[L] || FORM_ALL.en);

    // Banner H1
    setElText(document.querySelector(".cm-full-banner-content h1"), d ? d.pageH1 : null, false);

    // Tab 4: Warranty Policy
    setElText(document.querySelector("#panel-warranty > div:first-child h2"), isZh ? null : D.warrantyHead[L][0], false);
    setElText(document.querySelector("#panel-warranty > div:first-child p"), isZh ? null : D.warrantyHead[L][1], false);
    const cards = document.querySelectorAll("#panel-warranty .kq-tier-card");
    cards.forEach((card, idx) => {
      const vals = isZh ? null : (D.warrantyCards[L] && D.warrantyCards[L][idx]);
      setElText(card.querySelector(".kq-tier-years"), vals ? vals[0] : null, false);
      setElText(card.querySelector("h3"), vals ? vals[1] : null, false);
      setElText(card.querySelector("p"), vals ? vals[2] : null, false);
      setElText(card.querySelector("span"), vals ? vals[3] : null, false);
    });
    const policyCards = document.querySelectorAll("#panel-warranty .inquiry-card");
    if (policyCards[0]) {
      setElText(policyCards[0].querySelector("h3"), isZh ? null : D.exclusionsTitle[L], false);
      setElText(policyCards[0].querySelector("p"), isZh ? null : D.exclusionsBody[L], true);
    }
    if (policyCards[1]) {
      setElText(policyCards[1].querySelector("h3"), isZh ? null : D.rmaPolicyTitle[L], false);
      setElText(policyCards[1].querySelector("p"), isZh ? null : D.rmaPolicyBody[L], true);
    }

    // Tab 1: Contact & OEM
    const lineImg = document.querySelector('#panel-contact img[src*="kissquiet-line-qr"]');
    if (lineImg) {
      if (!("kqOrigAlt" in lineImg.dataset)) lineImg.dataset.kqOrigAlt = lineImg.alt;
      lineImg.alt = d ? d.lineAlt : lineImg.dataset.kqOrigAlt;
      setElText(lineImg.parentElement.querySelector("span"), d ? d.lineCaption : null, false);
    }
    setElText(document.querySelector('#panel-contact a[href*="maps.google.com"]'), d ? d.mapsBtn : null, false);
    setElText(document.querySelector("#inquiryForm h2"), d ? d.inqTitle : null, false);
    setElText(document.querySelector("#inquiryForm > p"), d ? d.inqSub : null, true);
    setElText(document.querySelector('label[for="inqName"]'), d ? d.lblInqName : null, false);
    setPlaceholder("inqName", d ? d.phInqName : null);
    setElText(document.querySelector('label[for="inqTopic"]'), d ? d.lblInqTopic : null, false);
    setSelectOptions("inqTopic", d ? d.inqTopics : null);
    setElText(document.querySelector('label[for="inqSerial"]'), d ? d.lblInqSerial : null, false);
    setPlaceholder("inqSerial", d ? d.phInqSerial : null);
    setElText(document.querySelector('label[for="inqMsg"]'), d ? d.lblInqMsg : null, false);
    setPlaceholder("inqMsg", d ? d.phInqMsg : null);

    // OEM Block
    const oemSpans = document.querySelectorAll("#oemStructBlock > div:first-child span");
    setElText(oemSpans[0], d ? d.oemHead : null, false);
    setElText(oemSpans[1], d ? d.oemHint : null, false);
    setElText(document.querySelector('label[for="oemMode"]'), d ? d.lblOemMode : null, false);
    setSelectOptions("oemMode", d ? d.oemModes : null);
    setElText(document.querySelector('label[for="oemMoq"]'), d ? d.lblOemMoq : null, false);
    setSelectOptions("oemMoq", d ? d.oemMoqs : null);
    setElText(document.querySelector('label[for="oemCert"]'), d ? d.lblOemCert : null, false);
    setSelectOptions("oemCert", d ? d.oemCerts : null);
    setElText(document.querySelector('label[for="oemLead"]'), d ? d.lblOemLead : null, false);
    setSelectOptions("oemLead", d ? d.oemLeads : null);
    const oemChkBlock = document.querySelector("#oemStructBlock > div:last-child");
    if (oemChkBlock) {
      setElText(oemChkBlock.querySelector("label"), d ? d.oemOptTitle : null, false);
      oemChkBlock.querySelectorAll("div label span").forEach((sp, i) => {
        setElText(sp, d ? d.oemOpts[i] : null, false);
      });
    }
    const oemBlock = document.getElementById("oemStructBlock");
    const toggleBtn = document.getElementById("toggleOemBtn");
    if (toggleBtn) {
      const isOpen = oemBlock && oemBlock.style.display !== "none";
      setElText(toggleBtn, d ? (isOpen ? d.toggleOemOpen : d.toggleOemClosed) : null, false);
    }
    document.querySelectorAll("#panel-contact > .kq-steps-bar .kq-step-pill").forEach((pill, i) => {
      const c = d && d.b2bCards[i];
      setElText(pill.querySelector("span"), c ? c[0] : null, false);
      setElText(pill.querySelector("strong"), c ? c[1] : null, false);
      setElText(pill.querySelector("p"), c ? c[2] : null, false);
    });

    // Tab 2: Product Registration
    document.querySelectorAll("#panel-register .kq-steps-bar .kq-step-pill").forEach((pill, i) => {
      const s = d && d.steps[i];
      setElText(pill.querySelector("span"), s ? s[0] : null, false);
      setElText(pill.querySelector("strong"), s ? s[1] : null, false);
      setElText(pill.querySelector("p"), s ? s[2] : null, false);
    });
    setPlaceholder("regName", d ? d.phRegName : null);
    setPlaceholder("regPhone", d ? d.phRegPhone : null);
    setPlaceholder("regSerial", d ? d.phRegSerial : null);
    setPlaceholder("regChannel", d ? d.phRegChannel : null);
    setPlaceholder("regInvoice", d ? d.phRegInvoice : null);
    setSelectOptions("regProduct", d ? d.regProducts : null);
    const regNotesCard = document.querySelectorAll("#panel-register .inquiry-card")[1];
    if (regNotesCard) setElText(regNotesCard.querySelector("p"), d ? d.regNotes : null, true);

    // Tab 3: RMA
    setPlaceholder("rmaName", d ? d.phRmaName : null);
    setPlaceholder("rmaPhone", d ? d.phRmaPhone : null);
    setPlaceholder("rmaModel", d ? d.phRmaModel : null);
    setPlaceholder("rmaDesc", d ? d.phRmaDesc : null);
    setSelectOptions("rmaIssue", d ? d.rmaIssues : null);
    const rmaInfoCard = document.querySelectorAll("#panel-rma .inquiry-card")[1];
    if (rmaInfoCard) setElText(rmaInfoCard.querySelector("p"), d ? d.rmaInfoBody : null, true);

    // Tab 5: Global Sales Network
    setElText(document.querySelector("#panel-buy > div:first-child h2"), d ? d.buyTitle : null, false);
    setElText(document.querySelector("#panel-buy > div:first-child p"), d ? d.buySub : null, false);
    document.querySelectorAll("#regionBar .kq-region-btn").forEach((btn, i) => {
      setElText(btn, d ? d.regions[i] : null, false);
    });
    document.querySelectorAll("#panel-buy .kq-country-btn").forEach((btn, i) => {
      setElText(btn, d ? d.countries[i] : null, false);
    });
    const rc = isZh ? null : (REGION_CARDS[L] || REGION_CARDS.en);
    document.querySelectorAll("#country-tw > h3").forEach((h3, i) => {
      setElText(h3, rc ? rc.twHeads[i] : null, false);
    });
    ["kr", "jp", "sea", "de", "eu-west", "na", "latam", "af", "anz"].forEach((cid) => {
      const pills = document.querySelectorAll(`#country-${cid} .kq-step-pill`);
      const dataList = rc ? rc[cid] : null;
      pills.forEach((pill, i) => {
        const item = dataList && dataList[i];
        setElText(pill.querySelector("span"), item ? item[0] : null, false);
        setElText(pill.querySelector("strong"), item ? item[1] : null, false);
        setElText(pill.querySelector("p"), item ? item[2] : null, true);
      });
    });

    // Modal chrome + live refresh if open
    const closeBtn = document.getElementById("kqWmClose");
    if (closeBtn && d) closeBtn.setAttribute("aria-label", d.modalCloseAria);
    else if (closeBtn) closeBtn.setAttribute("aria-label", "關閉");
    setElText(document.getElementById("kqWmGoReg"), d ? d.modalGoReg : null, false);
    setElText(document.getElementById("kqWmGoRma"), d ? d.modalGoRma : null, false);
    if (window.kqRefreshOpenWarrantyModal) window.kqRefreshOpenWarrantyModal(L);
  };

  document.addEventListener("DOMContentLoaded", function () {
    const sel = document.getElementById("langSelect");
    const init = (sel && sel.value) || localStorage.getItem("kq_lang") || "zh";
    window.kqLocalizeContact(init);
    if (sel) {
      sel.addEventListener("change", function () {
        setTimeout(() => window.kqLocalizeContact(sel.value), 0);
      });
    }
  });
})();
