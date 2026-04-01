// Código para Google Apps Script (pega en script.google.com)
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const { nombre, email, mensaje } = data;

    // ID de tu hoja de cálculo (reemplaza TU_SPREADSHEET_ID)
    const spreadsheetId = 'TU_SPREADSHEET_ID';
    const sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();

    // Agregar fila: Fecha, Nombre, Email, Mensaje
    sheet.appendRow([new Date(), nombre, email, mensaje]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}