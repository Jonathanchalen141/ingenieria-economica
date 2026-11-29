
// Contenido de estudio. Mantén cada semana como un objeto para poder ampliarla fácilmente.
window.courseContent = {
  week1: {
    title: "Semana 1 · Importancia y uso de la Ingeniería Económica",
    subtitle: "Fundamentos de Ingeniería Económica",
    html: `
      <div class="detail-content">
        <h3>¿Qué es la Ingeniería Económica?</h3>
        <p>Permite comparar alternativas de inversión y proyectos de ingeniería considerando el valor del dinero en el tiempo, los costos, los beneficios y el rendimiento esperado. Facilita elegir opciones que aprovechen mejor los recursos y respalden decisiones económicamente fundamentadas.</p>
        <h3>Importancia</h3>
        <p>Es un punto medular en la toma de decisiones. Estas decisiones implican elementos básicos como flujos de efectivo, tiempo y tasas de interés. Su uso permite analizar, sintetizar y obtener conclusiones en proyectos de distinta envergadura.</p>
        <h3>Relación con Ingeniería en Sistemas</h3>
        <p>Ayuda a evaluar si una solución tecnológica conviene considerando sus costos, beneficios, duración y viabilidad técnica. Antes de crear un sistema, contratar servicios en la nube o automatizar un proceso, pueden compararse:</p>
        <ul>
          <li>Costo inicial: desarrollo, equipos, licencias e implementación.</li>
          <li>Costos de operación: nube, mantenimiento, soporte, actualizaciones y personal.</li>
          <li>Beneficios: ahorro de tiempo, reducción de errores, aumento de ingresos o mejor servicio.</li>
          <li>Momento de los flujos y riesgos tecnológicos.</li>
        </ul>
        <div class="example-box"><strong>Pregunta para analizar:</strong> ¿Conviene desarrollar un sistema o comprarlo? ¿Es mejor alojarlo en la nube o en infraestructura propia? La comparación económica ayuda a justificar la decisión.</div>
      </div>`
  },

  week2: {
    title: "Semana 2 · Uso para la toma de decisiones",
    subtitle: "Definiciones y conceptos: tasa de interés y tasa de rendimiento",
    html: `
      <div class="detail-content">
        <h3>Usos y aplicabilidad</h3>
        <p>La Ingeniería Económica se utiliza en decisiones cotidianas, empresariales y gubernamentales. Como el capital suele ser limitado, se analiza dónde y cómo invertirlo para agregar valor con los resultados futuros esperados.</p>
        <p>Sus técnicas son aplicables a empresas privadas, instituciones públicas e individuos; por ejemplo, al comparar la compra de un automóvil, vivienda, muebles o equipos electrónicos a crédito.</p>
        <h3>Conceptos básicos</h3>
        <ul>
          <li><b>Interés (I):</b> diferencia financiera asociada al uso del capital durante un plazo.</li>
          <li><b>Capital (C o P):</b> dinero inicial que se invierte, presta o financia.</li>
          <li><b>Valor presente (VP):</b> equivalente hoy de una cantidad futura.</li>
          <li><b>Monto (M):</b> total acumulado al final del plazo: capital más interés.</li>
          <li><b>Valor pagadero (F):</b> cantidad contractual que vence en una fecha futura.</li>
          <li><b>Tasa de interés (i):</b> precio del dinero por periodo, expresado como proporción o porcentaje.</li>
        </ul>
        <h3>Valor del dinero en el tiempo</h3>
        <p>Una misma cantidad cambia de valor cuando cambia la fecha en que se recibe o se paga. Por eso, para comparar alternativas se llevan los valores a una fecha común.</p>
        <div class="example-box"><strong>Regla de unidades:</strong> si la tasa es anual, el plazo debe expresarse en años; si la tasa es mensual, el plazo debe expresarse en meses.</div>
      </div>`
  },

  week3: {
    title: "Semana 3 · Interés simple y sus cálculos",
    subtitle: "Aplicaciones, diagramas de tiempo, descuento simple e interés exacto y comercial",
    html: `
      <div class="detail-content">
        <h3>Interés simple</h3>
        <p>El interés se calcula siempre sobre el capital inicial; los intereses de periodos anteriores no se suman a la base.</p>
        <div><span class="formula">I = C × i × n</span><span class="formula">M = C(1 + i × n)</span></div>
        <p><b>Variables:</b> I = interés; C = capital; i = tasa por periodo; n = número de periodos; M = monto acumulado.</p>
        <h3>Fórmulas despejadas</h3>
        <div><span class="formula">C = M / (1 + i × n)</span><span class="formula">i = (M/C − 1) / n</span><span class="formula">n = (M/C − 1) / i</span></div>
        <h3>Procedimiento</h3>
        <ol>
          <li>Identificar capital, monto, tasa y plazo.</li>
          <li>Convertir el porcentaje a decimal.</li>
          <li>Expresar el plazo en la misma unidad que la tasa.</li>
          <li>Elegir la fórmula según la incógnita.</li>
          <li>Comprobar que el resultado sea coherente.</li>
        </ol>
        <div class="example-box"><strong>Ejemplo del material:</strong> C = $1.000, i = 12% anual y n = 8/12 años. I = 1.000 × 0,12 × 8/12 = $80. M = $1.080.</div>
        <h3>Otras aplicaciones de la semana</h3>
        <ul>
          <li><b>Valor presente:</b> C = F / (1 + i × n).</li>
          <li><b>Descuento simple:</b> D = F × d × n; P = F − D.</li>
          <li><b>Diagrama de tiempo:</b> representa fechas, cantidades y plazos; permite llevar los flujos a una fecha focal.</li>
          <li><b>Interés exacto y comercial:</b> el material incluye ejercicios con conversión de días y meses.</li>
          <li><b>Amortización:</b> se incluye entre las aplicaciones del interés simple.</li>
        </ul>
      </div>`
  },

  week4: {
    title: "Semana 4 · Interés compuesto y sus cálculos",
    subtitle: "Capitalización y tasas equivalentes, efectivas y nominales",
    html: `
      <div class="detail-content">
        <h3>Interés y monto compuesto</h3>
        <p>El interés se adiciona al capital inicial, de modo que los intereses sucesivos se calculan sobre el nuevo monto capitalizado.</p>
        <div><span class="formula">M = C(1 + i/p)^(n·p)</span></div>
        <p>En esta expresión, n es el plazo en años, p es el número de periodos por año e i es la tasa anual capitalizable en p periodos por año, según la notación presentada en el material.</p>
        <h3>Tasas equivalentes, efectiva y nominal</h3>
        <ul>
          <li><b>Tasa equivalente:</b> permite expresar tasas comparables considerando la tasa nominal y la frecuencia de pagos o capitalización.</li>
          <li><b>Tasa efectiva:</b> es la que actúa sobre el capital generando intereses.</li>
          <li><b>Tasa nominal:</b> tasa de referencia o base; no es la que se aplica directamente al capital en la misma forma que la efectiva.</li>
        </ul>
        <div class="example-box"><strong>Comparación ilustrativa:</strong> con C = $1.000, tasa anual de 10% y plazo de 3 años, el monto simple es $1.300 y el compuesto es $1.331. El régimen de cálculo cambia el resultado.</div>
        <p>La Semana 4 también propone desarrollar ejemplos y prácticas en Excel.</p>
      </div>`
  },

  week5: {
    title: "Semana 5 · Ecuaciones de valor equivalente",
    subtitle: "Comparar obligaciones y pagos en una misma fecha focal",
    html: `
      <div class="detail-content">
        <h3>Conceptos fundamentales</h3>
        <ul>
          <li><b>Capital o valor presente (VP):</b> cantidad disponible o adeudada en una fecha inicial.</li>
          <li><b>Valor futuro (VF):</b> valor equivalente después de acumular intereses.</li>
          <li><b>Fecha focal:</b> fecha elegida para trasladar y comparar todos los flujos.</li>
        </ul>
        <p>Dos conjuntos de pagos son equivalentes si tienen el mismo valor en una fecha focal, bajo la misma tasa y convención.</p>
        <h3>Fórmulas de equivalencia</h3>
        <div><span class="formula">VF = VP(1 + i)^n</span><span class="formula">VP = VF / (1 + i)^n</span><span class="formula">I = VF − VP</span></div>
        <p>Si la tasa es nominal anual convertible m veces: i = j/m y n = m·t, cuando t está expresado en años.</p>
        <h3>Procedimiento general</h3>
        <ol>
          <li>Dibujar una línea de tiempo con todos los flujos y fechas.</li>
          <li>Elegir la fecha focal.</li>
          <li>Convertir la tasa a la periodicidad de los flujos.</li>
          <li>Trasladar cada obligación a la fecha focal: capitalizar o descontar.</li>
          <li>Igualar la suma de obligaciones y la suma de pagos.</li>
          <li>Despejar la incógnita, redondear y verificar.</li>
        </ol>
        <div class="example-box"><strong>Ejemplo resuelto del material:</strong> VP = $2.000, tasa efectiva mensual = 3%, n = 6. VF = 2.000(1,03)^6 ≈ $2.388,10.</div>
        <h3>Errores frecuentes</h3>
        <ul>
          <li>Mezclar tasa anual con periodos mensuales sin convertir.</li>
          <li>Sumar importes de fechas diferentes directamente.</li>
          <li>Usar un exponente incorrecto al trasladar un flujo.</li>
          <li>Olvidar el signo de pagos y deudas.</li>
          <li>Redondear demasiado pronto.</li>
        </ul>
      </div>`
  },

  week6: {
    title: "Semana 6 · Ingeniería Económica",
    subtitle: "Material de estudio correspondiente a la semana 6",
    html: `
      <div class="detail-content">
        <h3>Semana 6</h3>
        <p>En esta semana se presentan los nuevos contenidos de Ingeniería Económica.</p>
        <p>Consulta el documento PDF de la semana 6 para revisar los temas, conceptos, fórmulas y ejercicios correspondientes.</p>
        <div class="example-box"><strong>Material de apoyo:</strong> S6-U1_IE_2C.pdf</div>
      </div>`
  },

  week7: {
    title: "Semana 7 · Ingeniería Económica",
    subtitle: "Material de estudio correspondiente a la semana 7",
    html: `
      <div class="detail-content">
        <h3>Semana 7</h3>
        <p>En esta semana se presentan los nuevos contenidos de Ingeniería Económica.</p>
        <p>Consulta el documento PDF de la semana 7 para revisar los temas, conceptos, fórmulas y ejercicios correspondientes.</p>
        <div class="example-box"><strong>Material de apoyo:</strong> S7-U1_IE_2C.pdf</div>
      </div>`
  }
};
