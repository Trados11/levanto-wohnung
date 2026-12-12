// Web-App-URL aus Google Apps Script (endet auf /exec):
window.LEVANTO_API = "https://script.google.com/macros/s/AKfycbzJRfQSrB_sSwas04vahsMSQePr5fVeZh1PU5VOi6MR9-Gs0AE-hyaLSZXUm2BInpiP1Q/exec";

// Kostenbeitrag – Beträge in Euro. 0 = Posten wird nicht angezeigt.
// Sind alle drei 0, blendet die Seite den Kostenbeitrag ganz aus.
window.LEVANTO_PREISE = {
  proNacht: 0,             // fester Betrag pro Nacht, z. B. 40
  proPersonUndNacht: 5,    // zusätzlich pro Person und Nacht, z. B. 0
  endreinigung: 40,         // einmalig, z. B. 80
  hinweis: "Kurtaxe der Gemeinde Levanto kommt vor Ort dazu."
};
