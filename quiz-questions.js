/* ============================================================================
   quiz-questions.js  ·  Probevorlesung Hochschule Pforzheim  ·  Dr. Christian Neusser
   Zwei Fragensaetze fuer das Live-Quiz. Der Host waehlt beim Start, welches
   Quiz gespielt wird; die ID wird in rooms/<code>/state/quiz gespeichert, der
   Spieler liest sie und zeigt denselben Satz.
   Bewusst andere Zahlen als im Vortrag: die Studierenden sollen die Logik
   anwenden, nicht die Beispielzahlen auswendig wiedergeben.
   Format je Frage: { q, o:[4 Optionen], a:Index der richtigen, e:Erklaerung }
============================================================================ */
window.QUIZZES = {
  be: {
    id:"be",
    label:"Break-Even (Deutsch)",
    questions:[
      { q:"Fixkosten 180.000 €, Deckungsbeitrag 30 € je Stück. Wie hoch ist der Break-Even?",
        o:["5.400 Stück","6.000 Stück","4.000 Stück","180.000 Stück"], a:1,
        e:"180.000 / 30 = 6.000 Stück. Break-Even = Fixkosten geteilt durch Stück-Deckungsbeitrag." },
      { q:"Warum darf ein Produkt mit negativem Vollkostenergebnis kurzfristig im Programm bleiben?",
        o:["Weil Fixkosten variabel werden","Solange sein Deckungsbeitrag positiv ist","Weil der Umsatz zählt","Gar nicht, es muss sofort raus"], a:1,
        e:"Kurzfristig zählt der Deckungsbeitrag: Solange er positiv ist, trägt das Produkt zur Fixkostendeckung bei." },
      { q:"Zusatzauftrag 2.000 Stück zu 40 €, variable Kosten 28 €, freie Kapazität. Zusätzlicher Deckungsbeitrag?",
        o:["24.000 €","12.000 €","minus 40.000 €","56.000 €"], a:0,
        e:"(40 − 28) × 2.000 = 24.000 €, solange Kapazität frei ist. Fixkosten sind hier nicht relevant." },
      { q:"Bei einem Engpass steigt die Preisuntergrenze über die variablen Kosten hinaus um ...",
        o:["die anteiligen Fixkosten","die entgangenen Deckungsbeiträge (Opportunitätskosten)","die Vollkosten","nichts"], a:1,
        e:"Bei knapper Kapazität tritt der entgangene Deckungsbeitrag der verdrängten Menge hinzu (Opportunitätskosten)." }
    ]
  },
  sourcing: {
    id:"sourcing",
    label:"Sourcing (English)",
    questions:[
      { q:"Where does a single-source, critical component sit in the Kraljic matrix?",
        o:["Non-critical","Leverage","Strategic (top right)","It does not fit"], a:2,
        e:"High profit impact and high supply risk: secure supply rather than chase the lowest price." },
      { q:"What really drives a make-or-buy or stay-or-switch decision?",
        o:["The unit price alone","Transaction costs: specificity, risk, frequency","The supplier's country","The platform's score"], a:1,
        e:"Williamson (1985): asset specificity, uncertainty and frequency, not the sticker price." },
      { q:"Switching cuts the unit price from 100 to 90, but adds requalification 8, single-source risk 6 and buffer 2. Cheaper in total?",
        o:["Switch","Stay (switch totals 106)","They are equal","Cannot tell"], a:1,
        e:"90 + 8 + 6 + 2 = 106 beats Stay at 100. Total cost of ownership beats the unit price." },
      { q:"What does the platform's low risk score leave out?",
        o:["Nothing important","The firm-specific switching and single-source risk costs","The unit price","The delivery time"], a:1,
        e:"Automation bias: the tool informs, the manager decides." }
    ]
  }
};
