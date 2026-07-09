const SHEET_NAME = "Registros";
const CHART_SHEET_NAME = "Graficas";
const HEADERS = [
  "id",
  "fecha",
  "tipo",
  "ejercicio",
  "series",
  "reps",
  "cargaKg",
  "volumen",
  "minutos",
  "intensidad",
  "dolor",
  "dolorValor",
  "notas"
];

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || "{}");
  const sheet = getLogSheet_();
  sheet.appendRow(HEADERS.map((key) => payload[key] ?? ""));
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function setupTrainingLog() {
  getLogSheet_();
  createChartSheet_();
}

function getLogSheet_() {
  const spreadsheet = SpreadsheetApp.getActive();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const isEmpty = firstRow.every((cell) => cell === "");
  if (isEmpty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function createChartSheet_() {
  const spreadsheet = SpreadsheetApp.getActive();
  const logSheet = getLogSheet_();
  const chartSheet = spreadsheet.getSheetByName(CHART_SHEET_NAME) || spreadsheet.insertSheet(CHART_SHEET_NAME);
  chartSheet.clear();
  chartSheet.getRange("A1").setValue("Graficas generadas desde Registros");

  const fecha = logSheet.getRange("B:B");
  const volumen = logSheet.getRange("H:H");
  const minutos = logSheet.getRange("I:I");
  const dolor = logSheet.getRange("L:L");

  const volumeChart = chartSheet.newChart()
    .asColumnChart()
    .addRange(fecha)
    .addRange(volumen)
    .setPosition(3, 1, 0, 0)
    .setOption("title", "Volumen de fuerza")
    .setOption("legend", { position: "none" })
    .build();

  const cardioChart = chartSheet.newChart()
    .asColumnChart()
    .addRange(fecha)
    .addRange(minutos)
    .setPosition(3, 8, 0, 0)
    .setOption("title", "Minutos de cardio")
    .setOption("legend", { position: "none" })
    .build();

  const painChart = chartSheet.newChart()
    .asLineChart()
    .addRange(fecha)
    .addRange(dolor)
    .setPosition(21, 1, 0, 0)
    .setOption("title", "Dolor rehab: 0 sin dolor, 1 molestia, 2 dolor")
    .setOption("legend", { position: "none" })
    .build();

  chartSheet.insertChart(volumeChart);
  chartSheet.insertChart(cardioChart);
  chartSheet.insertChart(painChart);
}
