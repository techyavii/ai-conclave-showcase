/**
 * Paste this into Extensions > Apps Script on the Google Sheet that should
 * collect AI Literacy Conclave 2027 registrations, then Deploy > New deployment >
 * Web app (Execute as: Me, Who has access: Anyone)and set the resulting
 * URL as REGISTRATION_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/AKfycbycnOGQ3VBY11CU3jodNguwrG9PnbEgE3VC10zQ-yx4VkWWxLEwpnenIzSNX2BoE9o/exec.
 *
 * On first run it creates a "Registrations" sheet with a header row if one
 * doesn't already exist, then appends one row per submission.
 */

 
function doPost(e) {
  var data = JSON.parse(e.postData.contents);

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Registrations");
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Registrations");
    sheet.appendRow([
      "Timestamp", "Name", "Organization Name", "Type of Organization",
      "Signature Vertical", "Contact No.", "Email",
    ]);
  }

  sheet.appendRow([
    data.timestamp, data.name, data.organizationName, data.organizationType,
    data.vertical, data.phone, data.email,
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
