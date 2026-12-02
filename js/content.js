// Contenido de estudio. Cada semana se mantiene como un objeto para facilitar futuras ampliaciones.
window.courseContent = {
  week1: {
    title: "Semana 1 · Importancia y uso de la Ingeniería Económica",
    subtitle: "Fundamentos de Ingeniería Económica",
    html: `<div class="detail-content"><h3>¿Qué es la Ingeniería Económica?</h3><p>Permite comparar alternativas de inversión y proyectos de ingeniería considerando el valor del dinero en el tiempo, los costos, los beneficios y el rendimiento esperado.</p><h3>Importancia</h3><p>Apoya la toma de decisiones mediante el análisis de flujos de efectivo, tiempo y tasas de interés.</p><h3>Relación con Ingeniería en Sistemas</h3><p>Ayuda a evaluar costos de desarrollo, equipos, licencias, nube, mantenimiento y beneficios de soluciones tecnológicas.</p></div>`
  },
  week2: {
    title: "Semana 2 · Uso para la toma de decisiones",
    subtitle: "Tasa de interés y tasa de rendimiento",
    html: `<div class="detail-content"><h3>Usos y aplicabilidad</h3><p>Se utiliza en decisiones cotidianas, empresariales y gubernamentales para analizar dónde y cómo invertir recursos limitados.</p><h3>Conceptos básicos</h3><ul><li><b>Interés (I):</b> diferencia financiera asociada al uso del capital.</li><li><b>Capital (C o P):</b> dinero inicial invertido, prestado o financiado.</li><li><b>Valor presente (VP):</b> equivalente hoy de una cantidad futura.</li><li><b>Monto (M):</b> capital más interés acumulado.</li><li><b>Tasa de interés (i):</b> precio del dinero por periodo.</li></ul><h3>Valor del dinero en el tiempo</h3><p>Para comparar alternativas, los valores deben trasladarse a una fecha común y utilizar tasas y plazos con la misma unidad.</p></div>`
  },
  week3: {
    title: "Semana 3 · Interés simple y sus cálculos",
    subtitle: "Aplicaciones, diagramas de tiempo, descuento simple e interés exacto y comercial",
    html: `<div class="detail-content"><h3>Interés simple</h3><p>El interés se calcula siempre sobre el capital inicial.</p><div><span class="formula">I = C × i × n</span><span class="formula">M = C(1 + i × n)</span></div><p><b>Variables:</b> I = interés; C = capital; i = tasa por periodo; n = periodos; M = monto.</p><h3>Procedimiento</h3><ol><li>Identificar capital, monto, tasa y plazo.</li><li>Convertir el porcentaje a decimal.</li><li>Usar la misma unidad para tasa y plazo.</li><li>Elegir la fórmula y comprobar el resultado.</li></ol><h3>Otras aplicaciones</h3><ul><li>Valor presente: C = F / (1 + i × n).</li><li>Descuento simple: D = F × d × n; P = F − D.</li><li>Diagramas de tiempo, interés exacto y comercial y amortización.</li></ul></div>`
  },
  week4: {
    title: "Semana 4 · Interés compuesto y sus cálculos",
    subtitle: "Capitalización y tasas equivalentes, efectivas y nominales",
    html: `<div class="detail-content"><h3>Interés y monto compuesto</h3><p>Los intereses se incorporan al capital y los periodos siguientes se calculan sobre el nuevo monto capitalizado.</p><div><span class="formula">M = C(1 + i/p)^(n·p)</span></div><h3>Tipos de tasas</h3><ul><li><b>Tasa equivalente:</b> permite expresar tasas comparables considerando su frecuencia.</li><li><b>Tasa efectiva:</b> actúa sobre el capital generando intereses.</li><li><b>Tasa nominal:</b> tasa de referencia asociada a una frecuencia de capitalización.</li></ul><p>La semana propone ejemplos y prácticas en Excel.</p></div>`
  },
  week5: {
    title: "Semana 5 · Ecuaciones de valor equivalente",
    subtitle: "Comparar obligaciones y pagos en una misma fecha focal",
    html: `<div class="detail-content"><h3>Conceptos fundamentales</h3><ul><li><b>Valor presente (VP):</b> cantidad en una fecha inicial.</li><li><b>Valor futuro (VF):</b> valor equivalente en una fecha posterior.</li><li><b>Fecha focal:</b> fecha elegida para comparar los flujos.</li></ul><h3>Fórmulas</h3><div><span class="formula">VF = VP(1 + i)^n</span><span class="formula">VP = VF / (1 + i)^n</span><span class="formula">I = VF − VP</span></div><h3>Procedimiento</h3><ol><li>Dibujar la línea de tiempo.</li><li>Elegir la fecha focal.</li><li>Convertir la tasa a la periodicidad de los flujos.</li><li>Capitalizar o descontar cada obligación.</li><li>Igualar obligaciones y pagos, despejar y verificar.</li></ol></div>`
  },
  week6: {
    title: "Semana 6 · Anualidades y su aplicación",
    subtitle: "Unidad 2 · Definición de anualidad y tipos de anualidades",
    html: `<div class="detail-content">
      <h3>Definición de anualidad</h3>
      <p>Una anualidad es una sucesión de pagos generalmente iguales que se realizan a intervalos de tiempo iguales y con interés compuesto. Aunque el término indica periodos anuales, los pagos también pueden ser mensuales, semanales, semestrales o diarios.</p>
      <ul><li><b>Renta (R):</b> pago periódico de la anualidad.</li><li><b>Intervalo de pago:</b> tiempo entre dos pagos sucesivos.</li><li><b>Plazo de la anualidad:</b> tiempo entre la fecha inicial del primer periodo y la fecha terminal del último.</li><li><b>Valor presente o capital (C):</b> valor equivalente al inicio del plazo.</li><li><b>Valor futuro o monto (M):</b> valor equivalente al final del plazo.</li></ul>
      <h3>Clasificación según las fechas del plazo</h3>
      <ul><li><b>Anualidad cierta:</b> se conocen las fechas extremas del plazo.</li><li><b>Anualidad eventual o contingente:</b> al menos una de las fechas extremas no se conoce.</li></ul>
      <h3>Clasificación según los pagos</h3>
      <ul><li><b>Anualidad anticipada:</b> los pagos se realizan al comienzo de cada periodo.</li><li><b>Anualidad ordinaria o vencida:</b> los pagos se realizan al final de cada periodo.</li></ul>
      <h3>Según la primera renta</h3>
      <ul><li><b>Inmediata:</b> los pagos comienzan desde el primer periodo.</li><li><b>Diferida:</b> el primer pago se realiza después del primer periodo.</li></ul>
      <h3>Según los intervalos de pago</h3>
      <ul><li><b>Simple:</b> la frecuencia de pago coincide con la frecuencia de capitalización.</li><li><b>General:</b> los periodos de capitalización son diferentes de los intervalos de pago.</li><li><b>Perpetua:</b> los pagos se realizan por tiempo ilimitado.</li></ul>
      <h3>Fórmulas generales</h3>
      <p>Con R como renta, i como tasa por periodo, p como conversiones por año y np como número total de periodos:</p>
      <div><span class="formula">M vencida = R[((1 + i/p)^(np) − 1)/(i/p)]</span><span class="formula">M anticipada = R(1 + i/p)[((1 + i/p)^(np) − 1)/(i/p)]</span></div>
      <div><span class="formula">C ordinaria = R[1 − (1 + i/p)^(-np)]/(i/p)</span><span class="formula">C anticipada = R(1 + i/p)[1 − (1 + i/p)^(-np)]/(i/p)</span></div>
      <p>Antes de aplicar una fórmula, identifica el tipo de anualidad, el momento del pago, la tasa y el número de periodos.</p>
    </div>`
  },
  week7: {
    title: "Semana 7 · Gradientes y su aplicación",
    subtitle: "Unidad 2 · Definición de gradientes y su aplicación",
    html: `<div class="detail-content">
      <h3>Definición de gradiente</h3>
      <p>Un gradiente financiero es una serie de flujos de efectivo periódicos cuyo importe cambia siguiendo una regla definida, de un periodo al siguiente. Los flujos deben ser periódicos, tener una ley de formación y poder expresarse mediante un valor presente o futuro equivalente.</p>
      <h3>Elementos y estructura</h3>
      <ul><li><b>A₁:</b> primer pago de la serie.</li><li><b>G:</b> incremento o decremento periódico fijo.</li><li><b>g:</b> tasa de crecimiento porcentual.</li><li><b>n:</b> número de periodos.</li><li><b>i:</b> tasa de interés por periodo.</li></ul>
      <h3>Gradiente aritmético</h3>
      <p>Los pagos aumentan o disminuyen en una misma cantidad monetaria G en cada periodo. La diferencia entre pagos consecutivos permanece constante.</p>
      <div><span class="formula">Aₜ = A₁ + (t − 1)G</span></div>
      <p>Si G es positivo, el gradiente es creciente; si G es negativo, es decreciente. Ejemplo: 1.000 → 1.200 → 1.400 → 1.600, con G = 200.</p>
      <h3>Gradiente geométrico</h3>
      <p>Los pagos cambian en una proporción porcentual constante g; cada pago se calcula aplicando esa tasa al pago anterior.</p>
      <div><span class="formula">Aₜ = A₁(1 + g)^(t − 1)</span></div>
      <p>Un valor de g positivo representa crecimiento porcentual; un valor negativo representa disminución porcentual.</p>
      <h3>Valoración de gradientes</h3>
      <p>El valor presente expresa todos los pagos en una fecha focal común. Para el gradiente aritmético se separa la serie en una anualidad uniforme A₁ y un gradiente puro G:</p>
      <div><span class="formula">VP = A₁(P/A, i, n) + G(P/G, i, n)</span></div>
      <p>Para un gradiente geométrico, si el primer pago A₁ ocurre al final del periodo 1 e i ≠ g:</p>
      <div><span class="formula">VP = A₁[1 − ((1 + g)/(1 + i))^n]/(i − g)</span></div>
      <h3>Ejercicio aplicado del material</h3>
      <p>Una empresa estima costes de mantenimiento de 1.000 USD al final del primer año, con incremento de 200 USD cada año durante cinco años y tasa anual del 10%. Los pagos son 1.000, 1.200, 1.400, 1.600 y 1.800 USD.</p>
      <div class="example-box"><strong>Resultado del material:</strong> el valor presente es aproximadamente 5.163,15 USD. En la tabla de equivalencia financiera del documento, el valor futuro al finalizar el año 5 es 8.315,30 USD.</div>
      <h3>Aplicaciones</h3>
      <ul><li>Mantenimiento que aumenta una cantidad fija cada año.</li><li>Costos de operación con incrementos monetarios previsibles.</li><li>Licencias y servicios con reajustes porcentuales.</li><li>Costos de nube, soporte o insumos sujetos a inflación.</li></ul>
      <p>Antes de elegir una fórmula, verifica la fecha del primer pago, la periodicidad, la tasa, el número de pagos y el patrón del gradiente.</p>
    </div>`
  }
};