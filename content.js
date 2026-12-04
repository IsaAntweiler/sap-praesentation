/* SAP – Die Software hinter der Weltwirtschaft · zentrale Inhalts- und Datenquelle.
   Stand 30.11.2026: Inhalt und Aufbau nach der verbesserten Fassung der Projektgruppe („SAP_richtiger_Inhalt_falscher_Aufbau.pdf“).
   Angaben der Gruppe bleiben unverändert (nur Rechtschreibung korrigiert); Abweichungen aus Faktenchecks stehen in docs/CONTENT_AUDIT.md.
   Kennzeichnung: F = Fakt, U = Unternehmensangabe, I = eigene Einschätzung, M = Modell. */
window.SAP_CONTENT = {
  meta: {
    title: "SAP – Die Software hinter der Weltwirtschaft",
    subtitle: "Vom deutschen Software-Pionier zum globalen Cloud- und KI-Konzern",
    question: "Wie wurde SAP zum digitalen Rückgrat der Weltwirtschaft – und kann der Konzern diese Position im Zeitalter von Cloud und KI behaupten?",
  },

  chapters: [
    { id: "start", num: "00", short: "Start" },
    { id: "gruendung", num: "01", short: "Gründung" },
    { id: "geschichte", num: "02", short: "Geschichte" },
    { id: "marketing", num: "03", short: "Marketing-Mix" },
    { id: "strategie", num: "04", short: "Strategie" },
    { id: "organisation", num: "05", short: "Organisation & Personal" },
    { id: "zahlen", num: "06", short: "Zahlen" },
    { id: "zukunft", num: "07", short: "Zukunft & Urteil" },
    { id: "quellen", num: "08", short: "Quellen" },
  ],

  slides: [
    // ===================== START =====================
    { id: "hero", chap: "start", type: "hero", theme: "stagebg",
      eyebrow: "Unternehmensanalyse · SAP SE · 2026",
      title: "Die Software hinter der Weltwirtschaft",
      lead: "Vom deutschen Software-Pionier zum globalen Cloud- und KI-Konzern.",
      question: "Starke Kundenbindung, schneller Wettbewerb: Wie nachhaltig ist SAPs Erfolg?",
      kpis: [
        { v: 36.8, dec: 1, show: "36,8", unit: "Mrd. €", label: "Umsatz 2025 [@fs_k]" },
        { v: 99, show: "99", unit: "von 100", label: "der größten Unternehmen der Welt sind Kunden [@fs_k]" },
        { v: 350, show: "350", unit: "Mio.+", label: "Cloud-Nutzerinnen und -Nutzer [@fs_k]" },
      ],
      src: ["fs_k"],
      notes: { kern: "SAP ist kaum sichtbar, aber fast überall: Die Software steuert Finanzen, Einkauf, Produktion und Personal großer Teile der Wirtschaft.",
        erklaerung: "Das Netz im Hintergrund ist das Leitmotiv: Abteilungen eines Unternehmens, verbunden über eine gemeinsame Datenbasis.",
        fakten: "36,8 Mrd. € Umsatz 2025 (Non-IFRS); 99 der 100 größten Unternehmen sind Kunden; >350 Mio. Cloud-Nutzer (SAP-Angaben).",
        visual: "Auf das Netz zeigen: jeder Punkt eine Abteilung, das Blau in der Mitte ist das ERP.",
        uebergang: "Angefangen hat alles 1972 mit fünf Leuten und einer Idee." } },

    // ===================== 01 GRÜNDUNG =====================
    { id: "founders", chap: "gruendung", type: "founders", theme: "dark",
      eyebrow: "Kapitel 01 · Gründung · 1. April 1972", title: "Fünf ehemalige IBM-Mitarbeiter gründen „Systemanalyse Programmentwicklung“.",
      people: [
        { ini: "DH", name: "Dietmar Hopp", text: "" },
        { ini: "HP", name: "Hasso Plattner", text: "" },
        { ini: "CW", name: "Claus Wellenreuther", text: "" },
        { ini: "KT", name: "Klaus Tschira", text: "" },
        { ini: "HH", name: "Hans-Werner Hector", text: "" },
      ],
      why: { h: "Warum?", lead: "Standardsoftware entwickeln, die …", pts: ["… alle betrieblichen Abläufe integriert", "… ermöglicht, Daten in Echtzeit zu verarbeiten [@h7280]"] },
      img: "img/gruender-schild.jpg", imgAlt: "Firmenschild „systemanalyse programmentwicklung“ mit den Namen der fünf Gründer",
      imgCap: "Firmenschild mit den Gründernamen. Quelle: {@h7280}.",
      src: ["hist", "h7280"], tags: ["F"],
      notes: { kern: "Fünf ehemalige IBM-Mitarbeiter gründen 1972 SAP mit einer klaren Idee: Standardsoftware, die alle Abläufe verbindet.",
        erklaerung: "Klick 1: die fünf Gründer. Klick 2: das Warum – alle betrieblichen Abläufe integrieren und Daten in Echtzeit verarbeiten.",
        fakten: "Gründung am 1. April 1972 als „Systemanalyse Programmentwicklung“.", uebergang: "Aus dieser Idee wurde eine technologische Transformation über fünf Jahrzehnte." } },

    // ===================== 02 GESCHICHTE =====================
    { id: "k2", chap: "geschichte", type: "chapter", theme: "deep", num: "02", short: "Geschichte",
      title: "Technologische Transformation.", question: "Welche Wendepunkte erklären das heutige Geschäftsmodell?" },
    { id: "timeline", chap: "geschichte", type: "timeline", theme: "dark",
      eyebrow: "Historie · Wendepunkte", title: "Geschichte – zentrale Zeitpunkte.",
      items: [
        { year: "1970er", major: true, img: "img/gruender-schild.jpg", imgAlt: "Firmenschild der Gründer", imgCap: "Firmenschild der Gründer. Quelle: {@h7280}.", title: "Gründungsphase",
          pts: ["Programme für Finanzbuchhaltung, Rechnungsprüfung und Materialwirtschaft", "Inklusive Fokus auf Standardisierung, Integration und Austausch mit Kunden", "→ Grundlage für den Aufstieg im Weltmarkt für betriebswirtschaftliche Software [@h7280]"] },
        { year: "1990er", major: true, big: "R/3", sub: "Client-Server · Global Player", title: "Globaler Durchbruch",
          pts: ["1992: Mit SAP R/3 gelang der Sprung zu multiplattformfähiger Client-Server-Software", "→ Globalisierung der Wirtschaft wird maßgeblich vorangetrieben", "→ SAP = Global Player mit weltweiten Entwicklungszentren", "1999: Ankündigung der mySAP.com-Strategie", "10 Jahre später: Beschluss zur Konzentration auf Mobil-, Datenbanktechnologie und die Cloud", "→ Zukäufe von Firmen wie Business Objects, Sybase, Ariba, SuccessFactors, Fieldglass und Concur, um in neuen Sparten möglichst schnell zum führenden Unternehmen zu werden [@h9100; @h0110]"] },
        { year: "ab 2011", major: true, big: "HANA", sub: "In-Memory · Echtzeit", title: "In-Memory-Datenbank",
          pts: ["Einführung von SAP HANA und der Nachfolgegeneration SAP S/4HANA", "→ revolutionierte Verarbeitungsgeschwindigkeit riesiger Datenmengen in Echtzeit [@h1120]"] },
      ],
      src: ["hist", "h7280", "h9100", "h0110", "h1120"], tags: ["F"],
      notes: { kern: "Drei Phasen erklären SAP: Gründung mit Standardsoftware, globaler Durchbruch mit R/3, Echtzeit mit HANA.",
        erklaerung: "Mit → von Phase zu Phase; die große Jahreszahl im Hintergrund wechselt mit.", fakten: "R/3 1992; mySAP.com 1999; HANA ab 2011, danach S/4HANA.", uebergang: "Und wie antwortet SAP auf die KI-Revolution?" } },
    { id: "ki", chap: "geschichte", type: "milestones", theme: "dark",
      eyebrow: "Historie · Antwort auf die KI-Revolution", title: "Antwort auf die KI-Revolution.",
      items: [
        { label: "KI & Joule", icon: "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z\"/><path d=\"M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z\"/></svg>", h: "KI ist tief in die Software integriert", p: "Der generative KI-Pilot Joule wurde zum neuen zentralen Steuerungselement für Anwender [@h21].", arrow: "→ Unterstützung der Kunden" },
        { label: "GROW with SAP", hl: true, icon: "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"9\" r=\"3\"/><circle cx=\"17\" cy=\"8\" r=\"2.5\"/><path d=\"M2.5 20c.6-3.4 3-5.5 5.5-5.5s4.9 2.1 5.5 5.5M14 14.5c2.7-.4 5.6 1.2 6.5 4.5\"/></svg>", h: "Gemeinsam wachsen", p: "Globale Experten-Community und kostenlose Lernressourcen [@h21]." },
        { label: "SAP Green Ledger", icon: "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 19c0-8 5-13 15-14-1 10-6 15-14 15\"/><path d=\"M5 19l7-7\"/></svg>", h: "Nachhaltig denken", p: "Ermöglicht Unternehmen die präzise Erfassung und Analyse des CO₂-Fußabdrucks von Produkten, Dienstleistungen und Organisation [@h21].", arrow: "→ bessere Steuerung" },
      ],
      src: ["h21"], tags: ["F"],
      notes: { kern: "SAPs Antwort auf die KI-Revolution hat drei Teile: KI im Produkt, Wachstum mit den Kunden, Nachhaltigkeit messbar machen.",
        erklaerung: "Die Linie wächst mit jedem Klick zum nächsten Punkt.", fakten: "Joule, GROW with SAP, SAP Green Ledger.", uebergang: "Wie verkauft SAP diese Technologie? Der Marketing-Mix." } },

    // ===================== 03 MARKETING-MIX =====================
    { id: "k3", chap: "marketing", type: "chapter", theme: "deep", num: "03", short: "Marketing-Mix",
      title: "Wie SAP Technologie verkauft.", question: "Wie funktioniert Marketing, wenn Unternehmen statt Privatkunden kaufen?" },
    { id: "p4", chap: "marketing", type: "p4", theme: "light",
      eyebrow: "Die 4P nach McCarthy", title: "Ein Marketing-Mix für Entscheider, nicht für Endkunden.",
      intro: { h: "Vier Instrumente, ein System", p: "Produkt, Preis, Vertrieb und Kommunikation greifen ineinander: Das Produkt wird zur Plattform, der Preis zum Abo, der Vertrieb läuft über Partner, die Kommunikation baut Vertrauen auf.", m: "Der Marketing-Mix nach {@mccarthy} ordnet die absatzpolitischen Instrumente in vier Bereiche." },
      ps: [
        { l: "P", name: "Product", kern: "Plattform statt Programm", pts: [
          "**ERP-Kernlösung:** SAP S/4HANA (inkl. Cloud Public Edition) zur integrierten Steuerung zentraler Unternehmensprozesse (Finanzen, Einkauf, Logistik, Produktion) [@ib_m; @home]",
          "**Cloud-Portfolio & Plattform:** Spezialmodule wie SAP SuccessFactors (HR), SAP Ariba (Beschaffung) und SAP Concur (Reisekosten) auf Basis der SAP Business Technology Platform (BTP) [@ib_m; @home]",
          "**Cloud-Transformation & KI:** begleitete Cloud-Migration (RISE with SAP, GROW with SAP), Integration des KI-Assistenten Joule sowie autonomer KI-Agenten [@ib_m; @home]",
          "**Service & Enablement:** Schulungen und Zertifizierungen (SAP Learning) sowie Support- und Wartungsleistungen [@ib_m; @home]"] },
        { l: "P", name: "Price", kern: "Vom Kaufen zum Abo", pts: [
          "**Strategischer Modellwechsel:** Transformation vom klassischen Lizenzgeschäft (On-Premise + Wartung) zu wiederkehrenden Cloud-Subscriptions (SaaS) [@ib_m]",
          "**Nutzungsbasierte Bepreisung:** verbrauchsorientierte Abrechnungsmodelle (z. B. einheitliche Messung des KI-Verbrauchs) zur skalierbaren Kostensteuerung [@ib_m]",
          "**Lösungspakete:** vereinfachte kommerzielle Konditionen durch gebündelte Gesamtpakete (inkl. KI & Migrationstools) für Mittelstand und Konzerne [@ib_m; @home]"] },
        { l: "P", name: "Place", kern: "Direkt, über Partner, in der Cloud", pts: [
          "**Direktvertrieb:** eigene Vertriebsorganisation für Großkunden sowie digitale Self-Service-Kanäle (Testversionen/Demos im SAP Store) [@ib_m; @home]",
          "**Indirekter Vertrieb (SAP PartnerEdge):** globales Partner-Ökosystem für Beratung, Implementierung und Support (Fokus auf den Mittelstand) [@ib_m]",
          "**Cloud-Infrastruktur:** Betrieb über Public- und Private-Cloud-Umgebungen in Kooperation mit den Hyperscalern Microsoft Azure, AWS und Google Cloud [@ib_m]"] },
        { l: "P", name: "Promotion", kern: "Vertrauen statt Werbespot", pts: [
          "**Eigene Leitmessen & Fachforen:** SAP Sapphire (Kunden-/Partnerkonferenz), SAP TechEd & SAP Connect (Entwickler-/Innovationsforen) sowie digitale Webinare [@ib_m; @home]",
          "**Analysten-PR & Gütesiegel:** Positionierung als „Leader“ in unabhängigen Marktanalysen (Gartner Magic Quadrant & The Forrester Wave) [@gartner; @forrester]",
          "**Referenzmarketing:** Praxisberichte namhafter Kunden mit messbaren Projektergebnissen (z. B. Bosch, PwC, KAESER Kompressoren, AstraZeneca) [@ib_m; @home]",
          "**Globales Sportsponsoring:** Spitzensport-Partnerschaften für Markenbekanntheit und Technologietransfer (z. B. TSG Hoffenheim, VfB Stuttgart, NHL, Team Liquid) [@sports]"] },
      ],
      src: ["mccarthy", "ib_m", "home", "gartner", "sports", "forrester"], tags: ["M"],
      notes: { kern: "SAP verkauft keine Produkte an Konsumenten, sondern Plattform, Abo, Partnernetz und Vertrauen an Entscheider.",
        erklaerung: "Mit → nacheinander Product, Price, Place, Promotion aufrufen; die Karten sind auch anklickbar.", fakten: "Leader bei Gartner und Forrester; Sponsoring u. a. TSG Hoffenheim, VfB Stuttgart, NHL, Team Liquid.", uebergang: "Wo steht SAP strategisch?" } },

    // ===================== 04 STRATEGIE =====================
    { id: "k4", chap: "strategie", type: "chapter", theme: "deep", num: "04", short: "Strategische Positionierung",
      title: "Vom ERP-Marktführer zur Cloud- und KI-Plattform.", question: "Wie baut SAP sein Geschäftsmodell um, ohne seine Kunden zu verlieren?" },
    { id: "pillars", chap: "strategie", type: "pillars", theme: "light",
      eyebrow: "Strategische Positionierung", title: "Drei Säulen der Positionierung.",
      lead: "Vom klassischen On-Premises-ERP zur Cloud-First- und Business-AI-Plattform: SAP baut sein Geschäftsmodell um, skaliert Innovation und sichert hohe Wechselbarrieren.",
      cols: [
        { h: "Markt & Transformation", items: [{ k: "ERP-Marktposition", v: "Globaler Marktführer für Enterprise Resource Planning; rund 80 % der Kunden sind kleine und mittelständische Unternehmen (KMU) [@fs_s]." }, { k: "Cloud-First-Wende", v: "Konsequenter Umbau vom einmaligen Lizenzkauf (On-Premises) zu wiederkehrenden Cloud-Abonnements [@ib_s]." }], quote: "Die Cloud-Umsätze stiegen 2025 nominal um 23 % auf rund 21 Mrd. Euro an [@ib_s]." },
        { h: "Säulen & Architektur", items: [{ k: "RISE & GROW with SAP (Bestandskunden)", v: "Standardisierte Pakete erleichtern Bestandskunden und wachsenden Unternehmen den Umstieg in die Cloud [@ib_s]." }, { k: "Clean Core als zentraler Bestandteil", v: "Der Softwarekern bleibt standardisiert und updatefähig; individuelle Erweiterungen laufen über die Business Technology Platform (BTP) [@ib_s]." }] },
        { h: "KI & Burggraben", items: [{ k: "Business AI & Data Cloud", v: "KI-Agenten arbeiten direkt in Finanzen, Lieferkette und Personal [@ib_s]." }, { k: "Lock-in & Ökosystem", v: "Sehr hohe Wechselkosten (vs. Oracle, Microsoft, Workday) und ein globales Partnernetz (Beratungen, Hyperscaler) [@ib_s]." }], quote: "Vermutlich einer der zukünftig wichtigsten Wettbewerbsvorteile von SAP [=eigene Einschätzung]." },
      ],
      src: ["ib_s@S. 25, 45, 48–49, 62, 66", "fs_s@S. 1"], tags: ["U", "I"],
      notes: { kern: "Drei Säulen: den Markt umbauen, die Architektur vereinfachen, KI als neuen Burggraben nutzen.", erklaerung: "Säulen erscheinen nacheinander.", fakten: "Rund 80 % der Kunden sind KMU; Cloud-Umsatz 2025 nominal +23 % auf rund 21 Mrd. €.", uebergang: "Wie sieht diese Architektur aus?" } },
    { id: "arch", chap: "strategie", type: "archSAP", theme: "white",
      eyebrow: "Architektur · nach SAP-Darstellung", title: "Ein sauberer Kern, viele Erweiterungen.",
      segments: [{ h: "Personal|(HCM)" }, { h: "Einkauf &|Business|Network" }, { h: "Lieferkette|(Supply|Chain)" }, { h: "Kunden|(Customer|Experience)" }, { h: "Finance" }],
      info: {
        core: { k: "Kern · Cloud ERP (S/4HANA)", h: "Cloud ERP (S/4HANA)", p: "Hier liegen die Kernprozesse und die gemeinsamen Daten. **Clean Core** heißt: Der Kern bleibt nah am Standard. Es reduziert technische Abhängigkeit und vereinfacht die Wartung und Aktualisierung [@ib_s]." },
        s0: { k: "Fachbereich", h: "Personal (HCM)", p: "Personalverwaltung, Recruiting, Entwicklung – z. B. über SuccessFactors [@ib_s]." },
        s1: { k: "Fachbereich", h: "Einkauf & Business Network", p: "Beschaffung und Lieferantennetzwerk – z. B. über Ariba [@ib_s]." },
        s2: { k: "Fachbereich", h: "Lieferkette (Supply Chain)", p: "Planung, Produktion, Lager und Logistik [@ib_s]." },
        s3: { k: "Fachbereich", h: "Kunden (Customer Experience)", p: "Vertrieb, Service und Marketing [@ib_s]." },
        s4: { k: "Fachbereich", h: "Finance", p: "Finanzen und Rechnungswesen im integrierten System [@ib_s]." },
        eco: { k: "Ökosystem · Partnerlösungen", h: "Partnerlösungen", p: "Tausende Partner ergänzen die Suite mit Branchenlösungen und Implementierung. Es gibt 3.500 Vertriebspartner, die SAP-Mittelstandskunden weltweit betreuen [@ib_s]." },
        btp: { k: "Fundament · Business Technology Platform", h: "Business Technology Platform", p: "Individuelle Erweiterungen, Integration und Daten laufen auf der BTP statt im Kern. So bleiben Kunden flexibel, ohne den Standard zu verbiegen. Standardkonforme Erweiterungen laufen innerhalb des ERP-Systems [@ib_s]." },
        ai: { k: "Intelligenz · KI-gestützte Prozesse", h: "KI-gestützte Prozesse", p: "Business AI und Joule (System aus Assistenten und spezialisierten Agenten) greifen auf die Prozessdaten zu und übernehmen Routineaufgaben. Laut SAP nutzen über 45.000 Cloud-Kunden SAP Business AI [@ib_s]." },
      },
      src: ["ib_s@S. 44–47"], fig: true, tags: ["I"],
      notes: { kern: "Clean Core ist die Voraussetzung für die Cloud: Nur ein standardnaher Kern lässt sich einfach aktualisieren.", erklaerung: "Klick 1 Kern, Klick 2 die fünf Fachbereiche, Klick 3 Ökosystem und BTP, Klick 4 KI. Im Explore-Modus ist alles anklickbar.", fakten: "Über 45.000 Cloud-Kunden nutzen SAP Business AI; 3.500 Vertriebspartner für den Mittelstand.", uebergang: "Wie ist der Konzern dahinter organisiert?" } },

    // ===================== 05 ORGANISATION & PERSONAL =====================
    { id: "k5", chap: "organisation", type: "chapter", theme: "deep", num: "05", short: "Organisation & Personal",
      title: "Wie SAP global organisiert ist.", question: "Wer führt? Wer kontrolliert? Wer arbeitet bei SAP?" },
    { id: "org", chap: "organisation", type: "org", theme: "light",
      eyebrow: "SAP SE · Duales System", title: "Leitung und Kontrolle sind getrennt.",
      levels: [
        { h: "Hauptversammlung", sub: "Aktionärinnen und Aktionäre", desc: "Entscheiden z. B. über die Verwendung des Bilanzgewinns." },
        { h: "Aufsichtsrat", sub: "18 Mitglieder · 9 Aktionärs-, 9 Arbeitnehmervertreter · Vorsitz: Pekka Ala-Pietilä [@sup]", desc: "Begleitet strategische Entscheidungen, keine eigene Entscheidungsmacht.", rel: "wählt die Aktionärsvertreter in den Aufsichtsrat" },
        { h: "Vorstand", sub: "6 Mitglieder · Christian Klein als CEO [@lead]", desc: "Übernimmt die operative und strategische Unternehmensführung und berichtet regelmäßig an den Aufsichtsrat.", rel: "berät und überwacht", core: true },
        { h: "Geschäftsregionen und Bereiche", sub: "EMEA (Europa, Naher Osten, Afrika) · Americas (Nord- und Südamerika) · APJ (Asien-Pazifik und Japan)", desc: "Ermöglicht die Anpassung an regionale Marktbedingungen, gesetzliche Vorgaben und wirtschaftliche Entwicklungen – zentrale Koordination durch den Vorstand.", rel: "führt" },
      ],
      side: [
        { k: "Rechtsform", v: "**SE = Societas Europaea**, europäische Aktiengesellschaft mit Hauptsitz in Walldorf (Baden-Württemberg) [@gov]." },
        { k: "Duales System", v: "Vorstand und Aufsichtsrat übernehmen getrennte Leitungs- und Kontrollfunktionen [@company]." },
      ],
      src: ["lead", "company", "q326_o", "gov", "ezu", "sup"], fig: true, tags: ["F"],
      notes: { kern: "Das duale System trennt Leitung (Vorstand) und Kontrolle (Aufsichtsrat).", erklaerung: "Von oben nach unten aufbauen: Hauptversammlung wählt, Aufsichtsrat berät und überwacht, Vorstand führt die Regionen.", fakten: "Aufsichtsrat 18 Mitglieder (9/9), Vorsitz Pekka Ala-Pietilä; Vorstand 6 Mitglieder, CEO Christian Klein.", uebergang: "Und wer arbeitet bei SAP?" } },
    { id: "people", chap: "organisation", type: "bigstat", theme: "dark",
      eyebrow: "Personal · Stand September 2026", title: "Mehr Beschäftigte – trotz Restrukturierung.",
      big: { n: 113076, v: "113.076", l: "Vollzeitarbeitnehmer in **157+ Nationen** [@company; @fs_o]" },
      kpis: [
        { v: "+2,1", u: "%", l: "mehr Vollzeitarbeitskräfte als im Vorjahr (110.730) [@q326_o]" },
        { n: 34.2, dec: 1, v: "34,2", u: "%", l: "größter Fokus auf Forschung & Entwicklung mit 38.735 Mitarbeitern [@q326_o]" },
        { n: 8.2, dec: 1, v: "8,2", u: "%", l: "Mitarbeiterfluktuation 2025 (2024: 7,8 %) [@socdata]" },
      ],
      note: "Trotz des konzernweiten Restrukturierungsprogramms 2024 ist die Zahl der Beschäftigten weiter gestiegen. Der Schwerpunkt lag dabei auf digitalen Kompetenzen, KI und Cloud-Technologien. Dadurch konnten Unternehmensressourcen und zukunftsrelevante Qualifikationen gestärkt werden. Das Programm wurde Anfang 2025 abgeschlossen [@socperf].",
      src: ["company", "fs_o", "socperf", "socdata", "q326_o"], tags: ["U"],
      notes: { kern: "SAP wächst trotz Restrukturierung – mit klarem Fokus auf Forschung, KI und Cloud.", erklaerung: "Die große Zahl zählt hoch, dann erscheinen die drei Kennzahlen und der Kontext.", fakten: "113.076 Vollzeitbeschäftigte (Sep. 2026), +2,1 %; F&E 34,2 % (38.735); Fluktuation 8,2 %.", uebergang: "Was erwirtschaften diese Menschen? Die Zahlen." } },

    // ===================== 06 ZAHLEN =====================
    { id: "k6", chap: "zahlen", type: "chapter", theme: "deep", num: "06", short: "Zahlen",
      title: "Unternehmenskennzahlen im Überblick.", question: "Umsatz, Reichweite, Innovation: Was macht SAP so stark?" },
    { id: "fy25", chap: "zahlen", type: "numbers", theme: "light",
      eyebrow: "Geschäftsjahr 2025 · Non-IFRS · Cloud-Umsatz-Entwicklung", title: "Mehr als die Hälfte des Umsatzes kommt aus der Cloud.",
      kpis: [
        { v: "36,80", n: 36.8, dec: 2, u: "Mrd. €", l: "Gesamtumsatz", d: "+11 %" },
        { v: "32,54", n: 32.54, dec: 2, u: "Mrd. €", l: "Cloud- und Softwareumsatz", d: "+12 %" },
        { v: "21,02", n: 21.02, dec: 2, u: "Mrd. €", l: "Cloud-Umsatz", d: "+26 %" },
      ],
      note: "Geschäftsjahr 2025, Wachstumsraten bei konstanten Währungen [@fs_k]. Gesamtumsatz = Cloud- und Softwareumsatz + Dienstleistungen.",
      chartH: "Die Cloud-Umsatz-Entwicklung · jeweils drittes Quartal",
      aria: "Cloud-Umsatz im dritten Quartal: 2024 4,35 Mrd. €, 2025 5,29 Mrd. €, 2026 6,67 Mrd. €",
      data: [{ k: "Q3 2024", v: 4351, show: "4,35 Mrd. €" }, { k: "Q3 2025", v: 5290, show: "5,29 Mrd. €" }, { k: "Q3 2026", v: 6668, show: "6,67 Mrd. €" }],
      unit: "Cloud-Umsatz im jeweils dritten Quartal [@q325; @recent].",
      src: ["fs_k", "q325", "recent"], fig: true, tags: ["F"],
      notes: { kern: "Mehr als die Hälfte des Umsatzes kommt schon aus der Cloud – und der Cloud-Umsatz wächst von Jahr zu Jahr deutlich.", erklaerung: "Klick 1: die drei Jahreszahlen 2025 zählen hoch. Klick 2–4: die Säulen Q3 2024, 2025, 2026. Wachstum immer währungsbereinigt dazusagen.", fakten: "2025: Umsatz 36,80 Mrd. € (+11 %), Cloud- und Software 32,54 Mrd. € (+12 %), Cloud 21,02 Mrd. € (+26 %); Cloud Q3: 4,35 → 5,29 → 6,67 Mrd. €.", uebergang: "Wo auf der Welt verdient SAP sein Geld – und wer sind die Kunden?" } },
    { id: "regions", chap: "zahlen", type: "worldmap", theme: "mapbg",
      cust: { h: "Kundendaten · SAP-Angaben", items: [{ n: 99, show: "99 / 100", l: "der größten Unternehmen der Welt sind SAP-Kunden [@fs_k]" }, { n: 80, show: "≈ 80 %", l: "aller SAP-Kunden sind kleine und mittlere Unternehmen [@fs_k]" }] },
      eyebrow: "Global Reach · Umsatz 9M/2026 und Personal 30.09.2026", title: "Global präsent, verankert in Europa.",
      hq: [8.64, 49.29],
      hubs: [[22, 8, "#1B90FF", 0], [-92, 36, "#24B6C9", 1], [112, 22, "#E8A33D", 2]],
      regions: [
        { k: "EMEA", col: "#1B90FF", rev: "47 %", sub: "13,85 Mrd. € · Europa, Naher Osten, Afrika", fte: "ca. 46 %" },
        { k: "Americas", col: "#24B6C9", rev: "39 %", sub: "11,63 Mrd. € · Nord- und Südamerika", fte: "ca. 25 %" },
        { k: "APJ", col: "#E8A33D", rev: "14 %", sub: "4,22 Mrd. € · Asien-Pazifik, Japan", fte: "ca. 29 %" } ],
      note: "Umsatz: erste neun Monate 2026, Non-IFRS, tatsächliche Währungen; Personal: FTE zum 30.09.2026, auf ganze Prozent gerundet – beides laut Quartalsmitteilung Q3 2026 [@q326_k]. Punkte markieren Regionen, keine einzelnen Standorte. Kartendaten: {@ne}, gemeinfrei.",
      src: ["fs_k", "q326_k", "ne"], fig: true, tags: ["U"],
      notes: { kern: "Fast die Hälfte des Umsatzes kommt aus EMEA – SAP ist global, aber europäisch verankert.", erklaerung: "APJ: 14 % des Umsatzes, aber ca. 29 % der Beschäftigten – dort sitzen große Entwicklungszentren.", fakten: "9M/2026: EMEA 13,85 / Americas 11,63 / APJ 4,22 Mrd. €.", visual: "Regionen leuchten nacheinander auf, Linien führen zum Hauptsitz Walldorf.", uebergang: "Wie sichert SAP seine Zukunft? Innovation und Forschung." } },
    { id: "inno", chap: "zahlen", type: "innovation", theme: "white",
      eyebrow: "Innovation & Forschung", title: "Innovation & Forschung.",
      tiles: [
        { n: 45, v: "45", u: " Rechenzentren", l: "an 23 Standorten in 15 Ländern [@fs_k]", k: "Infrastruktur", p: "Standortverteilung", arrow: "Risikominderung" },
        { v: "~40", u: " Joule-Assistenten", l: "spezialisierte Assistenten und ~300 Joule-Agenten [@ai]", k: "AI-Copilot von SAP", p: "Mitarbeiterinnen und Mitarbeiter erledigen navigatorische und transaktionale Aufgaben bis zu 90 % schneller [@ai]." },
        { n: 18.2, dec: 1, v: "18,2", u: " Prozent", l: "F&E-Aufwandsquote [@fs_k]", k: "Forschung & Entwicklung", p: "Anteil der Forschungs- und Entwicklungskosten am Umsatz", arrow: "Zukunftsorientierung" },
      ],
      src: ["fs_k", "ai"], tags: ["F"],
      notes: { kern: "SAP investiert in Infrastruktur, KI und Forschung – das sichert die Zukunft.", erklaerung: "Drei Kacheln nacheinander, die Zahlen zählen hoch.", fakten: "45 Rechenzentren an 23 Standorten in 15 Ländern; ~40 Joule-Assistenten und ~300 Agenten; F&E-Quote 18,2 %.", uebergang: "Was heißt das für die Zukunft? Unsere Einschätzung." } },

    // ===================== 07 ZUKUNFT & URTEIL =====================
    { id: "swot", chap: "zukunft", type: "swot", theme: "white",
      eyebrow: "Kapitel 07 · Zukunft · Strategische Analyse", title: "SWOT-Analyse",
      lead: "Verdichtet aus den vorherigen Kapiteln: Was SAP stark macht und wo der Druck herkommt.",
      q: [
        { h: "Stärken (Strengths)", pts: ["99 der 100 größten Unternehmen sind Kunden [@fs_s]", "tiefe Prozessintegration, hohe Wechselkosten [=eigene Einschätzung]", "hohe Nachfrage nach SAPs Cloud-Angeboten [@ib_s]"] },
        { h: "Schwächen (Weaknesses)", c: "md", pts: ["komplexe, teure Implementierungen [@ib_s]", "Abhängigkeit von Partnern [=eigene Einschätzung]", "lange Migrationen der Bestandskunden [=eigene Einschätzung]"] },
        { h: "Chancen (Opportunities)", c: "md", pts: ["Business AI in allen Kernprozessen [=eigene Einschätzung]", "hoher Cloud-Auftragsbestand (Stärkung der Marktposition) [@ib_s]", "Nachfrage nach souveränen Clouds [=eigene Einschätzung]"] },
        { h: "Risiken (Threats)", c: "dk", pts: ["Hyperscaler und Spezialisten (Oracle, Microsoft, Workday) → Preisdruck, Marktanteilsverluste [=eigene Einschätzung]", "Tempo der KI-Konkurrenz → Verlust technologischer Wettbewerbsfähigkeit [=eigene Einschätzung]", "Datensicherheit und Regulierung → höhere Kosten, Haftungsrisiken [=eigene Einschätzung]"] },
      ],
      src: ["fs_s@S. 1", "ib_s@S. 42–47"], fig: true, tags: ["M", "I"],
      notes: { kern: "Die Stärken liegen in der Bindung, die Risiken im Tempo.", erklaerung: "Felder erscheinen nacheinander: S, W, O, T.", fakten: "Belege: Geschäftsbericht 2025 S. 42–47, Corporate Fact Sheet S. 1.", uebergang: "Unser Urteil – im Nachhaltigkeitsdreieck." } },
    { id: "urteil", chap: "zukunft", type: "triangle", theme: "deep",
      eyebrow: "Unser Urteil", title: "Unser Urteil im Nachhaltigkeitsdreieck.",
      dims: [
        { k: "Ökonomisch", short: "€", col: "#1B90FF", icon: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M17 6.5A6.5 6.5 0 1 0 17 17.5\"/><path d=\"M4 10.5h9M4 13.5h9\"/></svg>", pts: ["starkes Cloud-Wachstum [@fs_k] → weiter zukunftsfähiger Wachstumstreiber", "steigende Anforderungen an den konkreten Nutzen von KI-Funktionen [=eigene Einschätzung]"] },
        { k: "Sozial", short: "S", col: "#E8A33D", icon: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3.5 19c.7-3.3 3-5 5.5-5s4.8 1.7 5.5 5\"/><circle cx=\"17\" cy=\"9\" r=\"2.3\"/><path d=\"M15.5 14.3c2.3-.2 4.4 1.3 5 4.2\"/></svg>", pts: ["intensiver Kundenaustausch → Kundenbindung [=eigene Einschätzung]", "steigende Mitarbeiterzahlen [@q326_o] → wichtiger Arbeitgeber"] },
        { k: "Ökologisch", short: "Ö", col: "#2DB37A", icon: "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 19c0-8 5-13 15-14-1 10-6 15-14 15\"/><path d=\"M5 19l7-7\"/></svg>", pts: ["Durch Lösungen wie SAP Green Ledger wird Nachhaltigkeit in das ERP-Nachhaltigkeitsgeschäft integriert [@h21]", "Ziel bis 2030: entlang der gesamten Wertschöpfungskette klimaneutral zu werden [@sust]"] },
      ],
      src: ["fs_k", "q326_o", "h21", "sust"], fig: true, tags: ["I"],
      notes: { kern: "SAP ist ökonomisch, sozial und ökologisch gut aufgestellt – mit offenen Fragen beim konkreten Nutzen von KI.", erklaerung: "Das Dreieck baut sich Ecke für Ecke auf: ökonomisch, sozial, ökologisch.", fakten: "Cloud-Wachstum; steigende Mitarbeiterzahlen; SAP Green Ledger; Klimaneutralität entlang der Wertschöpfungskette bis 2030.", uebergang: "Danke – Fragen?" } },

    // ===================== 08 QUELLEN =====================
    { id: "sources", chap: "quellen", type: "sources", theme: "white", exploreOnly: false,
      eyebrow: "08 · Quellenverzeichnis", title: "Quellen", src: [],
      note: "Hinweis zum Intro-Video: eigene Darstellung, erstellt mit KI (Claude, Anthropic); Ton synthetisch erzeugt." },
  ],

  // APA 7 nach TH Köln F04: Kurzbeleg SAP (2026a) wird aus Autor, Jahr und Titel berechnet (a, b, c …).
  sources: [
    // Modell aus der Vorlesung: Originalquelle des Marketing-Mix (Buch, ohne Abrufdatum)
    { id: "mccarthy", author: "McCarthy, E. J.", cite: "McCarthy", year: "1960", kind: "book", title: "Basic marketing: A managerial approach", publisher: "Irwin" },
    // Kartendaten der Weltkarte (Folie 16)
    { id: "ne", author: "Natural Earth", year: "o.D.", kind: "web", title: "1:50m Physical Vectors – Land", url: "https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/", accessed: "04.12.2026" },
    // Urteil: Klimaziel 2030
    { id: "sust", author: "SAP", year: "o.D.", kind: "web", title: "Nachhaltigkeitsmanagement", url: "https://www.sap.com/germany/products/sustainability/our-approach.html", accessed: "30.11.2026" },
    // Gründung und Geschichte · abgerufen am 14.11.2026
    { id: "hist", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte der SAP", url: "https://www.sap.com/germany/about/company/history.html", accessed: "14.11.2026" },
    { id: "h7280", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte 1972–1980", url: "https://www.sap.com/germany/about/company/history/1972-1980.html", accessed: "14.11.2026" },
    { id: "h9100", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte 1991–2000", url: "https://www.sap.com/germany/about/company/history/1991-2000.html", accessed: "14.11.2026" },
    { id: "h0110", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte 2001–2010", url: "https://www.sap.com/germany/about/company/history/2001-2010.html", accessed: "14.11.2026" },
    { id: "h1120", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte 2011–2020", url: "https://www.sap.com/germany/about/company/history/2011-2020.html", accessed: "14.11.2026" },
    { id: "h21", author: "SAP", year: "o.D.", kind: "web", title: "Geschichte 2021 bis heute", url: "https://www.sap.com/germany/about/company/history/2021-present.html", accessed: "14.11.2026" },
    // Marketing-Mix · abgerufen am 28.11.2026
    { id: "ib_m", author: "SAP", year: "2026", kind: "report", title: "Integrierter Bericht der SAP 2025 (Geschäftsbericht)", url: "https://www.sap.com/docs/download/investors/2025/sap-2025-integrierter-bericht.pdf", accessed: "28.11.2026" },
    { id: "home", author: "SAP", year: "2026", kind: "web", title: "SAP Unternehmenssoftware – Geschäftsanwendungen und Technologie", url: "https://www.sap.com/germany/index.html", accessed: "28.11.2026" },
    { id: "gartner", author: "SAP News Center", year: "2026", kind: "news", title: "SAP Recognized as a Leader in the 2026 Gartner® Magic Quadrant™ for Cloud ERP for Product-Centric Enterprises", url: "https://news.sap.com/2026/11/sap-a-leader-2026-gartner-magic-quadrant-cloud-erp-product-centric-enterprises/", accessed: "28.11.2026" },
    { id: "sports", author: "SAP", year: "2026", kind: "web", title: "SAP Global Sponsorships – Sports Partnerships", url: "https://www.sap.com/about/company/global-sponsorships/sports.html", accessed: "28.11.2026" },
    { id: "forrester", author: "SAP News Center", year: "2025", kind: "news", title: "SAP Master Data Governance Named a Leader in 2025 Master Data Management Analyst Report (The Forrester Wave™)", url: "https://news.sap.com/2025/06/sap-master-data-governance-named-a-leader-forrester-wave/", accessed: "28.11.2026" },
    // Strategische Positionierung, Architektur, SWOT · abgerufen am 03.12.2026
    { id: "ib_s", author: "SAP", year: "2026", kind: "report", title: "Integrierter Bericht der SAP 2025 (Geschäftsbericht)", url: "https://www.sap.com/docs/download/investors/2025/sap-2025-integrierter-bericht.pdf", accessed: "03.12.2026" },
    { id: "fs_s", author: "SAP", year: "2026", kind: "report", title: "SAP Corporate Fact Sheet (Stand: 21.10.2026)", url: "https://www.sap.com/germany/documents/2017/04/16b2e4dd-b67c-0010-82c7-eda71af511fa.html", accessed: "03.12.2026" },
    // Organisation und Personal · abgerufen am 29.11.2026
    { id: "lead", author: "SAP", year: "2026", kind: "web", title: "Leadership", url: "https://www.sap.com/about/company/leadership.html", accessed: "29.11.2026" },
    { id: "company", author: "SAP", year: "2026", kind: "web", title: "Globale Unternehmensinformationen", url: "https://www.sap.com/germany/about/company.html", accessed: "29.11.2026" },
    { id: "fs_o", author: "SAP", year: "2026", kind: "report", title: "SAP Corporate Fact Sheet", url: "https://www.sap.com/documents/2017/04/4666ecdd-b67c-0010-82c7-eda71af511fa.html", accessed: "29.11.2026" },
    { id: "socperf", author: "SAP", year: "2026", kind: "web", title: "Integrated Report 2025 – Social Performance", url: "https://www.sap.com/integrated-reports/2025/en/csrd/social-performance.html", accessed: "29.11.2026" },
    { id: "socdata", author: "SAP", year: "2026", kind: "web", title: "Integrierter Bericht 2025 – Mitarbeitende", url: "https://www.sap.com/integrated-reports/2025/de/datahub/social-data.html", accessed: "29.11.2026" },
    { id: "q326_o", author: "SAP", year: "2026", kind: "report", title: "Quartalsmitteilung Q3 2026", url: "https://www.sap.com/docs/download/investors/2026/sap-2026-q3-mitteilung.pdf", accessed: "29.11.2026" },
    { id: "gov", author: "SAP", year: "2026", kind: "web", title: "Governance and Sustainability", url: "https://www.sap.com/investors/en/governance-and-sustainability.html", accessed: "29.11.2026" },
    { id: "ezu", author: "SAP", year: "2026", kind: "report", title: "Erklärung zur Unternehmensführung 2025", url: "https://www.sap.com/docs/download/investors/2026/sap-2025-ezu.pdf", accessed: "29.11.2026" },
    { id: "sup", author: "SAP", year: "2026", kind: "web", title: "Supervisory Board", url: "https://www.sap.com/investors/en/governance-and-sustainability/supervisory-board.html", accessed: "29.11.2026" },
    // Unternehmenskennzahlen
    { id: "fs_k", author: "SAP", year: "2026", kind: "web", title: "Corporate Fact Sheet", url: "https://www.sap.com/germany/about/company/corporate-factsheet.html", accessed: "25.10.2026" },
    { id: "ai", author: "SAP", year: "2026", kind: "web", title: "SAP Business AI", url: "https://www.sap.com/germany/products/artificial-intelligence.html", accessed: "16.11.2026" },
    { id: "q325", author: "SAP", year: "2025", kind: "report", title: "Quarterly Statement Q3 2025", url: "https://www.sap.com/docs/download/investors/2025/sap-2025-q3-statement.pdf", accessed: "16.11.2026" },
    { id: "recent", author: "SAP", year: "2026", kind: "web", title: "Aktuelle Ergebnisse", url: "https://www.sap.com/investors/de/financial-documents-and-events/recent-results.html", accessed: "16.11.2026" },
    { id: "q326_k", author: "SAP", year: "2026", kind: "report", title: "Quartalsmitteilung Q3 2026", url: "https://www.sap.com/docs/download/investors/2026/sap-2026-q3-mitteilung.pdf", accessed: "16.11.2026" },
  ],
};
