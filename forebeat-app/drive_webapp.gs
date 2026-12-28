// Paste into https://script.google.com inside the patient's Google account
// Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var folderName = "ForeBeat_Patient_Records";
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    var ts = (payload.timestamp || new Date().toISOString()).replace(/[:.]/g, "-");
    var label = (payload.rhythm || "ECG").replace(/[^a-zA-Z0-9_-]/g, "");
    var fileName = "ForeBeat_" + label + "_" + ts + ".json";
    var file = folder.createFile(fileName, JSON.stringify(payload, null, 2), MimeType.JSON);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, fileId: file.getId(), fileName: fileName }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
