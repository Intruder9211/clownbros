/**
 * ClownBros: website leads + Calendly bookings -> Google Sheet
 *
 * Setup (one time):
 * 1. Open the sheet -> Extensions -> Apps Script. Paste this whole file.
 * 2. Set SECRET below (same value as GOOGLE_SHEET_SECRET in .env).
 * 3. Deploy -> Manage deployments -> Edit -> Version: New version -> Deploy
 *      Execute as: Me      Who has access: Anyone
 * Tabs "Calendly Bookings" and "Website Leads" are created automatically.
 */

const SECRET = 'CHANGE_ME_TO_A_LONG_RANDOM_STRING';

const TABS = {
  booking: {
    name: 'Calendly Bookings',
    headers: ['Booked At', 'Name', 'Email', 'Meeting', 'Start Time', 'End Time', 'Timezone',
      'Meeting Link', 'Answers', 'Status', 'Reschedule Link', 'Cancel Link', 'Calendly ID'],
    dates: ['A:A', 'E:F'],
    idColumn: 13,
    row: (r) => [toDate(r.bookedAt), r.name, r.email, r.eventName, toDate(r.startTime), toDate(r.endTime),
      r.timezone, r.meetingLink, r.answers, r.status, r.rescheduleUrl, r.cancelUrl, r.inviteeUri],
    id: (r) => r.inviteeUri,
  },
  lead: {
    name: 'Website Leads',
    headers: ['Received At', 'Name', 'Email', 'Phone / WhatsApp', 'Services', 'Budget', 'Project Brief', 'Status'],
    dates: ['A:A'],
    row: (r) => [toDate(r.receivedAt), r.name, r.email, r.phone, r.services, r.budget, r.details, 'New'],
  },
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return reply({ ok: false, error: 'unauthorized' });
    const cfg = TABS[data.type || 'booking'];
    if (!cfg) return reply({ ok: false, error: 'unknown type' });
    const r = data.row || {};
    const sheet = getSheet(cfg);

    // Skip duplicates where the row has a unique id (bookings).
    if (cfg.id && cfg.id(r) && sheet.getLastRow() > 1) {
      const ids = sheet.getRange(2, cfg.idColumn, sheet.getLastRow() - 1, 1).getValues().flat();
      if (ids.indexOf(cfg.id(r)) !== -1) return reply({ ok: true, duplicate: true });
    }

    sheet.appendRow(cfg.row(r).map(clean));
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function getSheet(cfg) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(cfg.name);
  if (!sheet) {
    sheet = ss.insertSheet(cfg.name);
    sheet.appendRow(cfg.headers);
    sheet.getRange(1, 1, 1, cfg.headers.length)
      .setFontWeight('bold').setBackground('#171817').setFontColor('#F2EFE7');
    sheet.setFrozenRows(1);
    cfg.dates.forEach((a1) => sheet.getRange(a1).setNumberFormat('dd mmm yyyy, hh:mm'));
    sheet.setColumnWidths(1, cfg.headers.length, 170);
  }
  return sheet;
}

// Stop text like "=HYPERLINK(...)" from running as a formula.
function clean(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}

function toDate(v) {
  return v ? new Date(v) : '';
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
