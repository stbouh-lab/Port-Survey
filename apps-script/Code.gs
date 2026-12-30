/**
 * Port fuel choices survey: receives replies from the website and writes
 * one row per reply to the sheet named "Replies" in this spreadsheet.
 *
 * Set-up (once):
 *   1. In the Google Sheet: Extensions > Apps Script. Replace everything in
 *      Code.gs with this file and save.
 *   2. Deploy > New deployment > type "Web app".
 *      Execute as: Me.  Who has access: Anyone.  Deploy, and authorise.
 *   3. Copy the web-app URL (it ends in /exec) into config.js on the website.
 *
 * A respondent who sends again (after changing answers) replaces their own
 * row: rows are matched on the reply's "rid".
 *
 * Privacy: only the date of a reply is stored, never the time of day.
 */

var SHEET_NAME = 'Replies';
var MAX_BODY = 45000;            // a Google Sheets cell holds at most 50,000 characters

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var body = (e && e.postData && e.postData.contents) || '';
    if (body.length > MAX_BODY) return reply_({ ok: false, error: 'too_large' });

    var d;
    try { d = JSON.parse(body); } catch (err) { return reply_({ ok: false, error: 'not_json' }); }
    if (!d || d.v !== 1 || !/^[a-z0-9]{8,24}$/.test(String(d.rid || '')) ||
        !d.consent || d.consent.take !== true ||
        !d.flat || typeof d.flat !== 'object' || Array.isArray(d.flat)) {
      return reply_({ ok: false, error: 'invalid' });
    }

    var flat = d.flat;
    delete d.flat;
    // keep dates only: drop any time of day the page may have sent
    ['started', 'submitted', 'imported'].forEach(function (k) { if (typeof flat[k] === 'string') flat[k] = flat[k].slice(0, 10); });
    ['startedAt', 'submittedAt', 'importedAt'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = d[k].slice(0, 10); });
    var today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    var row = { received: today, rid: d.rid };
    Object.keys(flat).forEach(function (k) {
      if (/^[A-Za-z0-9_]{1,60}$/.test(k) && k !== 'received' && k !== 'rid' && k !== 'raw_json') row[k] = flat[k];
    });
    row.raw_json = JSON.stringify(d);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    var lastCol = sh.getLastColumn();
    var headers = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
    var missing = Object.keys(row).filter(function (k) { return headers.indexOf(k) < 0; });
    if (missing.length) {
      headers = headers.concat(missing);
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }

    var values = headers.map(function (h) { return cell_(row[h]); });

    var target = sh.getLastRow() + 1;
    var ridCol = headers.indexOf('rid') + 1;
    if (sh.getLastRow() > 1) {
      var ids = sh.getRange(2, ridCol, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === d.rid) { target = i + 2; break; }
      }
    }
    var updated = target <= sh.getLastRow();
    sh.getRange(target, 1, 1, headers.length).setValues([values]);
    return reply_({ ok: true, updated: updated });
  } catch (err) {
    return reply_({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

/** Opening the web-app URL in a browser shows this: a quick check that it is live. */
function doGet() {
  return reply_({ ok: true, service: 'port-fuel-survey', message: 'Ready to receive replies.' });
}

function cell_(v) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date || typeof v === 'number' || typeof v === 'boolean') return v;
  var s = String(v).slice(0, MAX_BODY);
  if (/^[=+\-@]/.test(s)) s = "'" + s;   // stop text being read as a formula
  return s;
}

function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
