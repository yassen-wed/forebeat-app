// Deploy as Web app: Execute as "Me", access "Anyone". Keep the /exec URL private.
function doPost(e) {
  const r = JSON.parse(e.postData.contents);
  const name = 'ForeBeat_Patient_Records';
  const found = DriveApp.getFoldersByName(name);
  const folder = found.hasNext() ? found.next() : DriveApp.createFolder(name);
  const stamp = String(r.timestamp).replace(/[:.]/g, '-');
  folder.createFile('SIMULATED_ForeBeat_' + stamp + '.json', e.postData.contents, 'application/json');
  return ContentService.createTextOutput('OK');
}
