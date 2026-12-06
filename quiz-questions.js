/* ============================================================================
   quiz-questions.js  ·  Probevorlesung Hochschule Pforzheim  ·  Dr. Christian Neusser
   Zwei Fragensaetze fuer das Live-Quiz. Der Host waehlt beim Start, welches
   Quiz gespielt wird; die ID wird in rooms/<code>/state/quiz gespeichert, der
   Spieler liest sie und zeigt denselben Satz.
   Format je Frage: { q, o:[4 Optionen], a:Index der richtigen, e:Erklaerung }
============================================================================ */
window.QUIZZES = {
  be: {
    id:"be",
    label:"Break-Even (Deutsch)",
    questions:[
      { q:"Fixkosten 240.000 €, Deckungsbeitrag 24 € je Stück. Wie hoch ist der Break-Even?",
        o:["4.000 Stück","10.000 Stück","24.000 Stück","240.000 Stück"], a:1,
        e:"240.000 / 24 = 10.000 Stück. Ab hier tragen die Deckungsbeiträge die Fixkosten." },
      { q:"Ein Sonderauftrag liegt unter dem regulären Preis. Welche Kosten sind kurzfristig entscheidungsrelevant?",
        o:["Die anteiligen Fixkosten","Die Vollkosten","Die variablen Kosten","Die Gesamtkosten"], a:2,
        e:"Nur die Kosten, die sich mit der Entscheidung ändern, also die variablen Kosten. Fixkosten fallen ohnehin an." },
      { q:"Großkunde will 3.000 Stück zu 45 €, variable Kosten 36 €. Welcher zusätzliche Deckungsbeitrag entsteht?",
        o:["minus 45.000 €","27.000 €","135.000 €","9.000 €"], a:1,
        e:"(45 − 36) × 3.000 = 27.000 €, solange Kapazität frei ist." },
      { q:"Langfristige Preisuntergrenze (Bezugsmenge 12.000 Stück)?",
        o:["36 € (variable Kosten)","45 €","56 € (Vollkosten)","60 €"], a:2,
        e:"36 € variabel + 20 € Fixkostenanteil (240.000 / 12.000) = 56 €. Kurzfristig genügen 36 €, langfristig müssen die Vollkosten gedeckt sein." }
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
      { q:"Switch costs 92 + 6 + 5 + 3; Stay costs 100. Which is cheaper in total?",
        o:["Switch","Stay (Switch totals 106)","They are equal","Cannot tell"], a:1,
        e:"Total cost of ownership beats unit price: requalification, single-source risk and buffer outweigh the 8%." },
      { q:"What does the platform's low risk score leave out?",
        o:["Nothing important","The firm-specific switching and single-source risk costs","The unit price","The delivery time"], a:1,
        e:"Automation bias: the tool informs, the manager decides." }
    ]
  }
};
