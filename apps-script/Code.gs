const HEAD = ['Submission Date and Time', "Kanish's Friend's Name", "Parent's Name", 'Contact Number',
  'Attendance', 'Number of Adults', 'Number of Children', 'Food Allergies, Dietary Restrictions or Other Requests'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const p = e.parameter;
    if (p.website) return reply({ ok: false, error: 'spam' });
    const text = (v, max) => String(v || '').trim().slice(0, max);
    // stops spreadsheet formula injection and keeps "+91..." as text
    const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
    const child = text(p.child, 80), parent = text(p.parent, 80), phone = text(p.phone, 20);
    const digits = phone.replace(/\D/g, '');
    const yes = p.attend === 'yes';
    const count = v => /^\d+$/.test(v) && +v <= 20;
    if (!child || !parent || !/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15 ||
        !(yes || p.attend === 'no') || (yes && !(count(p.adults) && count(p.children))))
      return reply({ ok: false, error: 'invalid' });

    lock.waitLock(15000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('RSVPs') || ss.insertSheet('RSVPs');
    if (sheet.getLastRow() === 0) sheet.appendRow(HEAD);
    if (sheet.getLastRow() > 500) return reply({ ok: false, error: 'full' });
    const key = (name, num) => String(name).replace(/^'/, '').toLowerCase() + '|' + String(num).replace(/\D/g, '').slice(-10);
    const seen = sheet.getDataRange().getValues().slice(1).some(r => key(r[1], r[3]) === key(child, phone));
    if (seen) return reply({ ok: true, duplicate: true });
    sheet.appendRow([new Date(), safe(child), safe(parent), safe(phone), yes ? 'Yes' : 'No',
      yes ? +p.adults : 0, yes ? +p.children : 0, safe(text(p.notes, 500))]);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
