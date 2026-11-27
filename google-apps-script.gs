// Colle ce code dans Google Sheets > Extensions > Apps Script
function doPost(e){
  var d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    d.date, d.nom, d.postnom, d.prenom, d.naissance, d.sexe, d.telephone,
    d.email, d.adresse, d.filiere, d.niveau, d.message
  ]);
  return ContentService.createTextOutput("ok");
}
// N'ajoute PAS de fonction doGet : elle permettrait de lire les données depuis l'extérieur.
