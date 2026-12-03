/**
 * Optional Google Apps Script webhook to save Early Access waitlist submissions
 * directly into a Google Sheet (if you prefer Google Sheets over Supabase for waitlist).
 *
 * Setup:
 * 1. Create a Google Sheet with row 1 headers:
 *    Timestamp | Name | Email | Phone | City | Role | Preferred Language | Updates | Page Language
 * 2. Extensions -> Apps Script -> paste this file -> Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 3. Copy the Web App URL into `submitUrl` in src/config.js (note: for resumes on
 *    career applications, use the Supabase Edge Function instead).
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.company_website) {
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.city || '',
      data.role || '',
      data.preferred_language || '',
      data.updates === 'yes' ? 'Yes' : 'No',
      data.lang || 'en',
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
