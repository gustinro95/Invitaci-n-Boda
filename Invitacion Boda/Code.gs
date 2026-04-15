/**
 * Invitación de Boda - Agustín & Carla
 * Google Apps Script Backend
 * 
 * Este script sirve la página HTML y guarda las respuestas RSVP en Google Sheets.
 */

const SHEET_NAME = 'Respuestas RSVP';

/**
 * Sirve la página HTML cuando alguien accede a la URL de la web app.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Boda Agustín & Carla — 28 Agosto 2027')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Recibe los datos del formulario RSVP y los guarda en la hoja de cálculo.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    
    sheet.appendRow([
      new Date(),                          // Timestamp
      data.nombre || '',                   // Nombre
      data.apellidos || '',                // Apellidos
      data.email || '',                    // Email
      data.asiste || '',                   // ¿Asiste?
      data.numAcompanantes || 0,           // Nº Acompañantes
      data.nombresAcompanantes || '',      // Nombres Acompañantes
      data.alergias || '',                 // Alergias / Intolerancias
      data.menuInfantil || 'No',           // Menú Infantil
      data.numMenuInfantil || 0,           // Nº Menús Infantiles
      data.dressCode || '',                // Dress Code confirmado
      data.comentarios || ''               // Comentarios
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Obtiene o crea la hoja de cálculo con las cabeceras correctas.
 */
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('Boda Agustín & Carla - RSVP');
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headers = [
      'Fecha Respuesta',
      'Nombre',
      'Apellidos',
      'Email',
      '¿Asiste?',
      'Nº Acompañantes',
      'Nombres Acompañantes',
      'Alergias / Intolerancias',
      'Menú Infantil',
      'Nº Menús Infantiles',
      'Dress Code',
      'Comentarios'
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#d4a574')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    
    // Auto-ajustar columnas
    for (let i = 1; i <= headers.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }
  
  return sheet;
}

/**
 * Función de utilidad para crear la hoja de cálculo manualmente si es necesario.
 * Ejecutar desde el editor de Apps Script: Ejecutar > createSpreadsheet
 */
function createSpreadsheet() {
  const ss = SpreadsheetApp.create('Boda Agustín & Carla - RSVP');
  const sheet = getOrCreateSheet();
  Logger.log('Hoja de cálculo creada: ' + ss.getUrl());
}
