/* ============================================================================
   firebase-config.js  ·  Probevorlesung Hochschule Pforzheim
   Dr. Christian Neusser  ·  Live-Quiz (gleiche Technik wie Osnabrück/Family Business)
   ----------------------------------------------------------------------------
   Stellt window.FIREBASE_CONFIG bereit. live-admin.html (Host) und live-quiz.html
   (Spieler) verbinden sich darueber mit der Realtime Database (Pfad rooms/<code>).

   Es wird das bestehende Projekt "osnabrueck-quiz" wiederverwendet (identische
   Werte wie beim Family-Business-Quiz). Raumcodes sind zufaellig und fluechtig,
   daher kein Konflikt mit anderen Veranstaltungen.

   DATENBANK-REGELN fuer die Zeit der Veranstaltung offen:
       { "rules": { ".read": true, ".write": true } }
   Nach der Veranstaltung wieder schliessen oder Daten loeschen.
============================================================================ */
window.FIREBASE_CONFIG = {
  apiKey:            "AIzaSyA5NGTuVJS03zx5qAzdWLpayHa_aD3uJVk",
  authDomain:        "osnabrueck-quiz.firebaseapp.com",
  databaseURL:       "https://osnabrueck-quiz-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:         "osnabrueck-quiz",
  storageBucket:     "osnabrueck-quiz.firebasestorage.app",
  messagingSenderId: "657293657830",
  appId:             "1:657293657830:web:7e30c1a02a28fc066ddd27"
};
