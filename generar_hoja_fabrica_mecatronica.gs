/**
 * Genera un Google Sheets nuevo con 30 días de datos ficticios para una fábrica
 * de componentes mecatrónicos, fórmulas de KPI y un dashboard con gráficos.
 * Uso: pegar en script.google.com, ejecutar crearHojaFabricaMecatronica()
 * y autorizar los permisos solicitados. La URL aparece en el registro de ejecución.
 */
function crearHojaFabricaMecatronica() {
  const ss = SpreadsheetApp.create('KPIs fábrica mecatrónica — junio 2026');
  ss.setSpreadsheetTimeZone('Europe/Madrid');
  const datos = ss.getSheets()[0].setName('Datos diarios');
  const panel = ss.insertSheet('Dashboard');

  const encabezados = [
    'Fecha', 'Producto', 'Tiempo planificado (min)', 'Paros (min)',
    'Ciclo ideal (s/pieza)', 'Piezas producidas', 'Piezas defectuosas',
    'Piezas para retrabajar', 'Energía (kWh)', 'Incidentes',
    'Ausentismo (%)', 'Tiempo operativo (min)', 'Piezas buenas',
    'Scrap (piezas)', 'Disponibilidad (%)', 'Rendimiento (%)',
    'Calidad (%)', 'OEE (%)', 'Energía/pieza buena (kWh)'
  ];
  datos.getRange(1, 1, 1, encabezados.length).setValues([encabezados]);

  // [paros, ciclo ideal, producidas, defectuosas, retrabajo, kWh, incidentes, ausentismo]
  const turnos = [
    [38,36,702,22,15,418,0,0.04],[52,36,668,25,17,405,0,0.06],
    [31,36,728,19,12,430,0,0.03],[64,36,641,29,20,398,1,0.08],
    [45,36,690,21,14,412,0,0.05],[27,36,746,18,11,441,0,0.02],
    [58,36,659,27,18,401,0,0.07],[42,36,711,20,13,425,0,0.04],
    [35,36,735,17,10,436,0,0.03],[71,36,625,31,22,390,1,0.09],
    [49,36,680,24,16,409,0,0.05],[33,36,739,18,12,438,0,0.03],
    [56,36,665,26,18,402,0,0.06],[40,36,718,20,13,427,0,0.04],
    [29,36,751,16,10,444,0,0.02],[62,36,648,28,19,396,1,0.08],
    [46,36,687,23,15,411,0,0.05],[36,36,729,19,12,432,0,0.03],
    [54,36,671,25,17,406,0,0.06],[43,36,704,21,14,420,0,0.04],
    [32,36,743,17,11,439,0,0.03],[68,36,632,30,21,393,1,0.09],
    [47,36,684,22,15,410,0,0.05],[34,36,737,18,12,435,0,0.03],
    [59,36,657,27,18,400,0,0.07],[41,36,713,20,13,424,0,0.04],
    [30,36,749,16,10,442,0,0.02],[65,36,639,29,20,397,1,0.08],
    [44,36,696,21,14,416,0,0.05],[37,36,726,19,12,431,0,0.03]
  ];
  const productos = ['Actuador lineal MX-20', 'Sensor inductivo SI-8', 'Controlador MC-4'];
  const filas = turnos.map((t, i) => {
    const fecha = new Date(2026, 5, i + 1);
    const producto = productos[i % productos.length];
    const fila = i + 2;
    return [fecha, producto, 480, t[0], t[1], t[2], t[3], t[4], t[5], t[6], t[7],
      `=C${fila}-D${fila}`, `=F${fila}-G${fila}`, `=G${fila}-H${fila}`,
      `=L${fila}/C${fila}`, `=F${fila}*E${fila}/(L${fila}*60)`,
      `=M${fila}/F${fila}`, `=O${fila}*P${fila}*Q${fila}`, `=I${fila}/M${fila}`];
  });
  datos.getRange(2, 1, filas.length, encabezados.length).setValues(filas);
  datos.setFrozenRows(1);
  datos.getRange(1, 1, 1, encabezados.length).setFontWeight('bold').setBackground('#07162f').setFontColor('#ffffff').setWrap(true);
  datos.getRange('A2:A31').setNumberFormat('dd/mm/yyyy');
  datos.getRange('K2:K31').setNumberFormat('0.0%');
  datos.getRange('O2:R31').setNumberFormat('0.0%');
  datos.getRange('S2:S31').setNumberFormat('0.000');
  datos.getRange('A1:S31').createFilter();
  datos.autoResizeColumns(1, encabezados.length);
  datos.setColumnWidth(2, 220);

  panel.getRange('A1:B1').merge().setValue('DASHBOARD · FÁBRICA MECATRÓNICA · JUNIO 2026');
  panel.getRange('A1:B1').setFontSize(16).setFontWeight('bold').setFontColor('#ffffff').setBackground('#07162f');
  panel.getRange('A3:B3').setValues([['Indicador de planta', 'Resultado']]);
  panel.getRange('A3:B3').setFontWeight('bold').setBackground('#dce8f8');
  const indicadores = [
    ['Piezas producidas', "=SUM('Datos diarios'!F2:F31)"],
    ['Piezas buenas', "=SUM('Datos diarios'!M2:M31)"],
    ['Piezas para retrabajar', "=SUM('Datos diarios'!H2:H31)"],
    ['Scrap (piezas)', "=SUM('Datos diarios'!N2:N31)"],
    ['Disponibilidad', "=SUM('Datos diarios'!L2:L31)/SUM('Datos diarios'!C2:C31)"],
    ['Rendimiento', "=SUMPRODUCT('Datos diarios'!F2:F31,'Datos diarios'!E2:E31)/(SUM('Datos diarios'!L2:L31)*60)"],
    ['Calidad', "=SUM('Datos diarios'!M2:M31)/SUM('Datos diarios'!F2:F31)"],
    ['OEE', '=B8*B9*B10'],
    ['Tiempo de paro (min)', "=SUM('Datos diarios'!D2:D31)"],
    ['Energía consumida (kWh)', "=SUM('Datos diarios'!I2:I31)"],
    ['Energía por pieza buena (kWh)', "=SUM('Datos diarios'!I2:I31)/SUM('Datos diarios'!M2:M31)"],
    ['Incidentes de seguridad', "=SUM('Datos diarios'!J2:J31)"],
    ['Ausentismo promedio', "=AVERAGE('Datos diarios'!K2:K31)"]
  ];
  panel.getRange(4, 1, indicadores.length, 2).setValues(indicadores);
  panel.getRange('B8:B11').setNumberFormat('0.0%');
  panel.getRange('B14').setNumberFormat('0.000');
  panel.getRange('B16').setNumberFormat('0.0%');
  panel.getRange('A4:A16').setFontWeight('bold');
  panel.setColumnWidth(1, 275);
  panel.setColumnWidth(2, 190);
  panel.getRange('A18:B19').merge().setValue('Datos ficticios para fines académicos. Planta modelada con operación diaria de 8 horas; OEE = disponibilidad × rendimiento × calidad. Retrabajo es subconjunto de las piezas defectuosas; scrap = defectuosas − retrabajo.');
  panel.getRange('A18:B19').setWrap(true).setVerticalAlignment('middle').setBackground('#fff3d6');

  const graficoOee = panel.newChart().asLineChart()
    .addRange(datos.getRange('A1:A31')).addRange(datos.getRange('R1:R31'))
    .setNumHeaders(1).setPosition(3, 4, 0, 0)
    .setOption('title', 'OEE diario').setOption('legend', { position: 'none' })
    .setOption('vAxis', { format: 'percent', viewWindow: { min: 0, max: 1 } })
    .setOption('width', 650).setOption('height', 320).build();
  panel.insertChart(graficoOee);
  const graficoProduccion = panel.newChart().asColumnChart()
    .addRange(datos.getRange('A1:A31')).addRange(datos.getRange('M1:M31')).addRange(datos.getRange('H1:H31'))
    .setNumHeaders(1).setPosition(20, 4, 0, 0)
    .setOption('title', 'Piezas buenas y para retrabajar por día')
    .setOption('width', 650).setOption('height', 320).build();
  panel.insertChart(graficoProduccion);

  Logger.log('Hoja creada: ' + ss.getUrl());
  return ss.getUrl();
}
