function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const isCollege = data.formType === 'college';
    const sheetName = isCollege ? 'Colleges' : 'Participants';
    let sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(
        isCollege
          ? ['Timestamp (IST)', 'College Name', 'City', 'State', 'Email', 'POC Name', 'POC Contact']
          : ['Timestamp (IST)', 'Full Name', 'Age', 'Phone', 'Email', 'City', 'State', 'College', 'Year / Status', 'Education Field']
      );
    }

    const now = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy\nhh:mm a') + ' IST';
    const formatPhone = (val) => {
      const s = String(val || '').trim();
      return s.startsWith("'") ? s : "'" + s;
    };

    const row = isCollege
      ? [now, data.collegeName, data.city, data.state, data.email, data.pocName, formatPhone(data.pocContact)]
      : [now, data.fullName, data.age, formatPhone(data.mobile), data.email, data.city, data.state, data.organisation, data.graduationYear, data.educationField];

    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}