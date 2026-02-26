// apps-script.gs
// 
// HOW TO USE:
// 1. Go to Google Sheets and create a new spreadsheet.
// 2. Set the sheet name to "Sheet1" (or adjust the script below if different).
// 3. Create headers in the first row: Timestamp, Nama, Kehadiran, Jumlah, Ucapan.
// 4. Click Extensions > Apps Script.
// 5. Replace the default code with this entire file.
// 6. Click Deploy > New deployment.
// 7. Select type: "Web app".
// 8. Execute as: "Me" and Who has access: "Anyone".
// 9. Deploy and copy the Web app URL.
// 10. Paste the URL into your src/lib/config.ts `rsvp.appsScriptUrl`.

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
  
  if (!sheet) {
    return ContentService.createTextOutput(JSON.stringify({"success": false, "error": "Sheet not found"}))
      .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    // Check if e.postData.contents is available (this is how fetch JSON body is typically sent)
    if (e.postData && e.postData.contents) {
      var data = JSON.parse(e.postData.contents);
      
      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.nama || "",
        data.kehadiran || "",
        data.jumlah || 1,
        data.ucapan || ""
      ]);

      return ContentService.createTextOutput(JSON.stringify({"success": true}))
        .setMimeType(ContentService.MimeType.JSON);
    } else {
      return ContentService.createTextOutput(JSON.stringify({"success": false, "error": "No data found"}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({"success": false, "error": error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handling CORS preflight (OPTIONS method is automatically sent by browsers for complex requests, but since we use 'no-cors' mode on client it might not be needed. Still good to have).
function doOptions(e) {
  var response = ContentService.createTextOutput();
  return response;
}
