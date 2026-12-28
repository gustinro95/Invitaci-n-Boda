/**
 * Invitación de Boda - Agustín & Carla
 * Google Apps Script Backend
 *
 * Este script sirve la página HTML y guarda las respuestas RSVP en Google Sheets.
 */
const SHEET_NAME = 'Respuestas RSVP';
const SS_NAME = 'Boda Agustín & Carla - RSVP';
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
 * Recibe los datos enviados vía fetch() desde el index.html externo.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const resultado = guardarRespuesta(data);

    return ContentService
      .createTextOutput(JSON.stringify(resultado))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Recibe los datos del formulario RSVP y los guarda en la hoja de cálculo.
 */
/**
 * Guarda los datos recibidos desde el formulario HTML
 */
function guardarRespuesta(data) {
  try {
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
      data.comentarios || ''               // Comentarios
    ]);
    return { result: 'ok' };
  } catch (error) {
    return { result: 'error', message: error.toString() };
  }
}
/**
 * Obtiene o crea la hoja de cálculo usando PropertiesService para guardar el ID.
 * Esto funciona correctamente tanto desde el editor como desde la web app.
 */
function getOrCreateSheet() {
  const props = PropertiesService.getScriptProperties();
  let ssId = props.getProperty('SPREADSHEET_ID');
  let ss;
  if (ssId) {
    try {
      ss = SpreadsheetApp.openById(ssId);
    } catch (e) {
      // El ID guardado ya no es válido, crear uno nuevo
      ssId = null;
    }
  }
  if (!ssId) {
    ss = SpreadsheetApp.create(SS_NAME);
    props.setProperty('SPREADSHEET_ID', ss.getId());
    Logger.log('Hoja creada: ' + ss.getUrl());
  }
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
      'Comentarios'
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#d4a574')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    for (let i = 1; i <= headers.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }
  return sheet;
}
/**
 * Ejecuta esto UNA VEZ desde el editor (Ejecutar > setup) para:
 * 1. Crear la hoja de cálculo en tu Drive
 * 2. Guardar su ID para que doPost() la encuentre siempre
 *
 * Después de ejecutarlo, verás la URL en Registros (Ver > Registros de ejecución).
 */
function setup() {
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty('SPREADSHEET_ID'); // fuerza recreación si ya existía una rota
  const sheet = getOrCreateSheet();
  const ss = sheet.getParent();
  Logger.log('✅ Hoja lista: ' + ss.getUrl());
  Logger.log('ID guardado: ' + ss.getId());
}
