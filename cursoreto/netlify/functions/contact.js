// netlify/functions/contact.js
exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false, message: 'Método no permitido' }),
    };
  }

  try {
    const { nombre, email, mensaje } = JSON.parse(event.body);

    if (!nombre || !email || !mensaje) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, message: 'Todos los campos son obligatorios.' }),
      };
    }

    // URL de tu Google Apps Script (reemplaza TU_SCRIPT_ID)
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbxVmKu9hC15GWPk3k379AUVjtpAdndRbvMOuHGVBgxoavpdy-0uoHFPSOLUk_s5C9Nhew/exec';

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: event.body,
    });

    const result = await response.json();

    if (result.success) {
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true }),
      };
    } else {
      return {
        statusCode: 500,
        body: JSON.stringify({ success: false, message: 'Error al guardar en Google Sheets.' }),
      };
    }
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, message: 'Error interno del servidor.' }),
    };
  }
};