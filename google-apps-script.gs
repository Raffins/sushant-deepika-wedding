/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — FREE GOOGLE DRIVE + GOOGLE SHEETS MEMORY WALL BACKEND
 * ============================================================================
 * Setup Instructions (2 Minutes, 100% Free):
 * 1. Create a new Google Sheet (https://sheets.new) and rename the tab to "Memories".
 * 2. In Row 1, add these headers:
 *    Timestamp | ID | Author | MemoryWith | Caption | FileId | ImageUrl
 * 3. Go to Extensions -> Apps Script, delete any starter code, and paste this
 *    entire file. Save the project.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: "Wedding Memory Wall"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    (Click "Authorize access" -> Advanced -> Go to project -> Allow Drive & Sheets.)
 * 5. Copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *    and paste it into config.js -> memoryWall.uploadWebhookUrl
 *
 * Uploaded photos are saved automatically inside a Google Drive folder named
 * "Sushant-Deepika-Wedding-Memories" (or set DRIVE_FOLDER_ID below).
 */

var DRIVE_FOLDER_NAME = "Sushant-Deepika-Wedding-Memories";
var DRIVE_FOLDER_ID = "https://drive.google.com/drive/folders/1ulO5U_CmOK-8lRzmvNGFuKWso-n2UxVJ"; // Optional: paste an existing Google Drive Folder ID here

function getOrCreateFolder_() {
  if (DRIVE_FOLDER_ID) {
    return DriveApp.getFolderById(DRIVE_FOLDER_ID);
  }
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function getMemoriesSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Memories") || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "ID", "Author", "MemoryWith", "Caption", "FileId", "ImageUrl"]);
  }
  return sheet;
}

function doPost(e) {
  try {
    var payload = JSON.parse((e.postData && e.postData.contents) || "{}");
    var dataUrl = payload.image || "";
    var fileId = "";
    var imageUrl = "";

    if (dataUrl) {
      var match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) {
        return ContentService
          .createTextOutput(JSON.stringify({ ok: false, error: "Invalid image payload" }))
          .setMimeType(ContentService.MimeType.JSON);
      }

      var mimeType = match[1];
      var bytes = Utilities.base64Decode(match[2]);
      var ext = mimeType.indexOf("png") !== -1 ? "png" : "jpg";
      var safeAuthor = (payload.author || "Guest").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 24);
      var fileName = "Memory_" + safeAuthor + "_" + (payload.id || Date.now()) + "." + ext;

      var folder = getOrCreateFolder_();
      var blob = Utilities.newBlob(bytes, mimeType, fileName);
      var file = folder.createFile(blob);

      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      fileId = file.getId();
      imageUrl = "https://drive.google.com/thumbnail?id=" + fileId + "&sz=w1000";
    }

    var sheet = getMemoriesSheet_();
    sheet.appendRow([
      new Date(),
      String(payload.id || Date.now()),
      payload.author || "शुभचिन्तक",
      payload.memoryWith || "दुवैजनासँग",
      payload.caption || "",
      fileId,
      imageUrl
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        id: payload.id,
        fileId: fileId,
        imageUrl: imageUrl
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    var sheet = getMemoriesSheet_();
    var rows = sheet.getDataRange().getValues();
    var memories = [];

    // Skip header row; return newest first (both photos and blessing notes)
    for (var i = rows.length - 1; i >= 1 && memories.length < 30; i--) {
      var r = rows[i];
      if (!r[4] && !r[6]) continue;
      memories.push({
        createdAt: r[0],
        id: r[1],
        author: r[2],
        memoryWith: r[3],
        caption: r[4] || "",
        image: r[6] || ""
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, memories: memories }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString(), memories: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
