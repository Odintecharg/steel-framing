/* Módulo 4 — Diseño estructural */
window.COURSE.modules.push({
  id: "m4",
  title: "Diseño estructural",
  goal: "Entender cómo se dimensiona el sistema: cargas, muros, dinteles, entrepisos y cubierta, con criterios de flecha y estabilidad.",
  lessons: [
    {
      id: "sf-401",
      title: "Cargas, combinaciones y camino de las fuerzas",
      duration: "26 min",
      type: "Cálculo",
      summary: "Qué cargas actúan sobre una vivienda, cómo se combinan y por qué el cálculo no empieza por el perfil sino por las acciones.",
      content: `
        <h2>Primero las cargas, después el perfil</h2>
        <p>El error más común del principiante es elegir un perfil “porque es el que se usa”. El cálculo hace lo contrario: define las acciones, las combina, obtiene solicitaciones y recién entonces verifica una sección. Si cambiás una carga, puede cambiar todo el sistema.</p>

        <h2>Tipos de acciones</h2>
        <table>
          <thead><tr><th>Acción</th><th>Qué incluye</th><th>Naturaleza</th></tr></thead>
          <tbody>
            <tr><td><strong>Permanente (D)</strong></td><td>Peso propio de estructura, placas, aislación, cubierta, cielorraso, instalaciones fijas</td><td>Actúa siempre, valor casi constante</td></tr>
            <tr><td><strong>Variable de uso (L)</strong></td><td>Personas, muebles, equipamiento, almacenamiento</td><td>Varía en el tiempo y la posición</td></tr>
            <tr><td><strong>Viento (W)</strong></td><td>Presión y succión sobre fachadas y cubierta</td><td>Dinámica, depende de ubicación, altura y exposición</td></tr>
            <tr><td><strong>Nieve (S)</strong></td><td>Acumulación sobre cubierta</td><td>Según zona climática y geometría</td></tr>
            <tr><td><strong>Sismo (E)</strong></td><td>Acción inercial horizontal y vertical</td><td>Según zona sísmica y reglamento</td></tr>
            <tr><td><strong>Construcción</strong></td><td>Cargas temporales de montaje, acopio, personas y equipos</td><td>Crítica durante la obra</td></tr>
          </tbody>
        </table>

        <h2>Combinaciones: por qué no se suma todo</h2>
        <p>Las normas combinan las acciones con factores porque no todas ocurren simultáneamente con su valor máximo. Un ejemplo conceptual de combinación última:</p>
        <p style="text-align:center"><strong>U = 1,2 D + 1,6 L + 0,5 (W o S)</strong></p>
        <p>Y para viento dominante, algo del tipo:</p>
        <p style="text-align:center"><strong>U = 1,2 D + 1,0 W + 0,5 L</strong></p>
        <p>Los factores exactos dependen del reglamento aplicable (CIRSOC, AISI u otro). Lo importante es el concepto: <strong>se verifican varias combinaciones</strong> y la estructura debe resistir la más desfavorable. También se verifica el estado de servicio, con cargas sin mayorar, para controlar flechas y vibraciones.</p>

        <div class="callout info"><strong>Estados límite:</strong> el <em>último</em> verifica resistencia y estabilidad (que no colapse). El <em>de servicio</em> verifica que no se deforme de más, no vibre ni fisure las terminaciones. Un entrepiso puede resistir y aun así ser inaceptable porque “se siente flojo”.</div>

        <h2>El camino de las cargas, otra vez</h2>
        <p>Para cada dirección hay que poder dibujar el recorrido completo:</p>
        <ol class="steps">
          <li><b>Área tributaria</b>Definí qué superficie de losa o cubierta descarga sobre cada viga o montante.</li>
          <li><b>Elemento receptor</b>La viga o el montante recibe esa carga y la lleva a sus apoyos.</li>
          <li><b>Apoyo</b>El apoyo (solera, viga de borde, muro) debe poder recibirla y transmitirla.</li>
          <li><b>Fundación</b>El anclaje y la platea cierran el camino hasta el terreno.</li>
        </ol>

        <h2>Ejemplo didáctico de área tributaria</h2>
        <p>Supongamos un muro con montantes cada <strong>0,40 m</strong> y una carga vertical proveniente de la cubierta y el entrepiso de <strong>5 kN por metro lineal de muro</strong> (valor didáctico). La carga que toma cada montante es:</p>
        <p style="text-align:center"><strong>N = 5 kN/m × 0,40 m = 2,0 kN por montante</strong></p>
        <p>Si la separación fuera 0,60 m, la carga por montante sería 3,0 kN. Por eso la separación de montantes no es un dato decorativo: cambia directamente la carga de cada pieza. Y si el muro tiene una abertura, los montantes laterales toman además la carga que el dintel les transfiere.</p>

        <div class="callout warn"><strong>Esto no es un cálculo real.</strong> Los valores son ilustrativos para entender el método. Un proyecto exige memoria de cálculo firmada, con cargas reales, combinaciones normativas y verificación de secciones y uniones.</div>

        <h2>Qué datos necesitás antes de calcular</h2>
        <ul>
          <li>Ubicación y altura de la construcción (viento, sismo, nieve).</li>
          <li>Destino de cada ambiente (sobrecargas de uso).</li>
          <li>Peso de las terminaciones y de la cubierta.</li>
          <li>Luces y separación entre elementos.</li>
          <li>Posición de muros portantes y aberturas.</li>
          <li>Materiales y espesores de placas.</li>
          <li>Exigencias de flecha y vibración.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Calcular con cargas “de memoria” sin verificar el destino del ambiente.</li>
          <li>Olvidar el peso de la aislación, cielorrasos o cubierta.</li>
          <li>No considerar la succión del viento en cubierta (puede levantar, no solo empujar).</li>
          <li>Verificar solo resistencia y no flecha.</li>
          <li>No revisar las uniones: el perfil resiste, pero el tornillo o el anclaje no.</li>
        </ul>
      `,
      checklist: [
        "Puedo nombrar los tipos de acciones que actúan sobre una vivienda.",
        "Entiendo por qué se usan combinaciones y no una suma simple.",
        "Sé calcular un área tributaria simple.",
        "Distingo estado límite último de estado de servicio.",
        "Sé que la separación de montantes cambia la carga por pieza."
      ],
      quiz: [
        { q: "¿Qué verifica el estado límite de servicio?", options: ["La rotura de la estructura", "Flechas, vibraciones y condiciones de uso", "El precio del perfil", "La resistencia al fuego"], answer: 1, why: "El estado de servicio controla deformaciones y vibraciones con cargas sin mayorar." },
        { q: "Con montantes cada 0,40 m y una carga de 6 kN/m, ¿qué carga toma cada montante?", options: ["6 kN", "2,4 kN", "0,4 kN", "15 kN"], answer: 1, why: "6 kN/m × 0,40 m = 2,4 kN por montante." },
        { q: "¿Por qué la succión del viento es peligrosa en cubiertas?", options: ["Porque empuja hacia abajo", "Porque genera esfuerzos de levantamiento y puede arrancar fijaciones", "Porque calienta la chapa", "Porque no existe"], answer: 1, why: "La succión produce uplift; si correas y fijaciones no están calculadas, la cubierta puede desprenderse." }
      ],
      exercise: "Para un muro de 4,00 m con montantes cada 0,40 m y una carga de 7 kN/m, calculá la carga por montante. Repetí con 0,60 m y explicá la diferencia."
    },
    {
      id: "sf-402",
      title: "Muros: resistencia, arriostramiento y diafragma",
      duration: "30 min",
      type: "Cálculo",
      summary: "Cómo un tabique de perfiles y placas resiste cargas verticales y horizontales, y por qué el arriostramiento no es opcional.",
      diagram: "diaphragm",
      content: `
        <h2>Dos trabajos a la vez</h2>
        <p>Un muro de steel framing cumple dos funciones estructurales que conviene separar mentalmente:</p>
        <ul>
          <li><strong>Resistir cargas verticales:</strong> los montantes trabajan como columnas delgadas que reciben el peso de entrepisos y cubierta.</li>
          <li><strong>Resistir cargas horizontales:</strong> el panel, con sus placas y fijaciones, trabaja como una viga vertical muy esbelta (diafragma o muro de corte) que lleva el viento y el sismo hasta la fundación.</li>
        </ul>
        <p>Un muro puede ser excelente en lo vertical y malo en lo horizontal si las placas no están bien fijadas o si falta continuidad en los anclajes.</p>

        <h2>El montante como columna</h2>
        <p>Cada montante recibe un área tributaria y transmite esa carga a las soleras. Su capacidad depende de:</p>
        <ul>
          <li>La sección y el espesor (área, inercia).</li>
          <li>La altura libre entre apoyos laterales.</li>
          <li>La condición de vínculo en sus extremos.</li>
          <li>El pandeo por flexión y el pandeo local de alas y labios.</li>
          <li>Las perforaciones y cortes que reducen la sección.</li>
          <li>El arriostramiento que aportan las placas.</li>
        </ul>
        <p>Cuanto más alto es el muro y más delgado el perfil, más importante es el control de pandeo. Las placas atornilladas a ambos lados aportan un arriostramiento significativo, pero el cálculo debe declararlo: no se supone.</p>

        <h2>Separación de montantes: 400 o 600 mm</h2>
        <p>Las separaciones típicas de 400 y 600 mm no son un capricho: responden al ancho de las placas (1,20 m), a la modulación de aberturas y a la carga que cada montante puede tomar. Una separación menor:</p>
        <ul>
          <li>Aumenta la cantidad de perfiles y tornillos.</li>
          <li>Reduce la carga por montante y la flecha del panel.</li>
          <li>Mejora el comportamiento frente a impactos y cargas puntuales.</li>
        </ul>
        <p>Una separación mayor ahorra perfiles pero exige verificar más solicitaciones. La decisión es del cálculo, no del gusto del montador.</p>

        <h2>Arriostramiento: estabilidad durante y después</h2>
        <p>Durante el montaje, un panel sin placas es inestable: puede volcar con el viento o perder escuadra. Por eso se usan <strong>arriostramientos temporales</strong> (puntales, diagonales, riostras) hasta que las placas estructurales estén colocadas. Después, el proyecto define <strong>arriostramientos permanentes</strong>:</p>
        <ul>
          <li>Diagonales de banda o cruces de San Andrés.</li>
          <li>Paneles con placas estructurales en posiciones específicas.</li>
          <li>Vigas de borde y diafragmas de entrepiso.</li>
          <li>Anclajes que transfieren el corte a la fundación.</li>
        </ul>
        <div class="callout warn"><strong>Nunca retires un arriostramiento temporal sin verificar que la placa estructural que lo reemplaza ya está colocada y fijada.</strong> Es una de las causas más frecuentes de accidentes en montaje liviano.</div>

        <h2>El diafragma: cómo trabajan las placas</h2>
        <p>Cuando el viento empuja una fachada, la placa de revestimiento actúa como una membrana que recibe esa fuerza y la baja por el muro hasta la fundación (mirá el diagrama). Para que funcione:</p>
        <ul>
          <li>Las placas deben ser <strong>estructurales</strong> y del espesor especificado.</li>
          <li>Las fijaciones deben tener el tipo, diámetro y separación del cálculo.</li>
          <li>Las juntas y bordes deben estar apoyados y fijados.</li>
          <li>El panel debe estar anclado abajo y conectado arriba al diafragma del entrepiso o cubierta.</li>
          <li>Las aberturas grandes interrumpen el diafragma: el cálculo indica refuerzos.</li>
        </ul>

        <h2>Aberturas y discontinuidades</h2>
        <p>Una ventana o puerta corta el panel. La fuerza horizontal que venía por la placa tiene que rodear la abertura: por eso se refuerzan jambas y dinteles, y a veces se agregan diagonales o placas en los paños laterales. Cuanto más grande la abertura respecto del panel, más importante es el refuerzo.</p>

        <h2>Verificaciones típicas de un muro</h2>
        <ol>
          <li>Resistencia del montante a compresión (con pandeo y perforaciones).</li>
          <li>Resistencia de soleras y uniones al corte y a la tracción.</li>
          <li>Resistencia del panel a corte (placa + fijaciones).</li>
          <li>Anclajes a fundación: corte y arrancamiento.</li>
          <li>Flecha horizontal admisible del muro.</li>
          <li>Estabilidad durante el montaje.</li>
        </ol>
      `,
      checklist: [
        "Entiendo las dos funciones del muro: vertical y horizontal.",
        "Sé de qué depende la capacidad de un montante como columna.",
        "Comprendo por qué existen separaciones típicas de 400 y 600 mm.",
        "Sé que el arriostramiento temporal no se retira hasta colocar la placa estructural.",
        "Puedo explicar cómo una placa trabaja como diafragma."
      ],
      quiz: [
        { q: "¿Qué pasa si se retira el arriostramiento temporal antes de fijar las placas estructurales?", options: ["Nada, las placas no aportan", "El panel puede volcar o perder escuadra", "Mejora la ventilación", "Se ahorra tiempo sin riesgo"], answer: 1, why: "Sin placas ni arriostramiento, el panel carece de estabilidad lateral y puede volcar." },
        { q: "¿Qué elemento aporta arriostramiento permanente en un tabique?", options: ["La pintura", "La placa estructural correctamente fijada", "El cielorraso", "El zócalo"], answer: 1, why: "La placa estructural y sus fijaciones forman el diafragma que estabiliza el panel." },
        { q: "Una abertura grande en un muro…", options: ["No afecta el diafragma", "Interrumpe la continuidad y requiere refuerzos según cálculo", "Mejora la resistencia lateral", "Se resuelve solo con pintura"], answer: 1, why: "Las aberturas cortan el diafragma; el cálculo define jambas, dinteles y refuerzos." }
      ],
      exercise: "Dibujá la planta de una vivienda simple y marcá con flechas el camino de una fuerza de viento desde la fachada hasta los anclajes. Identificá qué muros funcionan como diafragma."
    },
    {
      id: "sf-403",
      title: "Dinteles y aperturas: dimensionar sin improvisar",
      duration: "30 min",
      type: "Cálculo",
      summary: "Cómo se forma un dintel, qué cargas toma, cómo se verifica y por qué dos perfiles no siempre equivalen a uno más grande.",
      diagram: "openingFrame",
      content: `
        <h2>Qué hace un dintel</h2>
        <p>Un dintel (header) es la viga que salva una abertura y recibe las cargas que vienen de arriba: parte del muro superior, el entrepiso o la cubierta. Esas cargas se transfieren a las <strong>jambas</strong> (trimmer) y de ahí a los montantes que llegan a la solera. Si el dintel flecha demasiado, la ventana o puerta no cierra y las placas se fisuran.</p>

        <h2>Partes de una abertura bien resuelta</h2>
        <table>
          <thead><tr><th>Pieza</th><th>Función</th><th>Error típico</th></tr></thead>
          <tbody>
            <tr><td>Dintel</td><td>Salva la luz y recibe la carga superior</td><td>Usar un perfil menor al calculado</td></tr>
            <tr><td>Montantes de dintel (cripples)</td><td>Completan el paño entre dintel y solera superior</td><td>Dejarlos sin fijar o con separación excesiva</td></tr>
            <tr><td>Jamba / trimmer</td><td>Baja la carga del dintel hasta la solera</td><td>Un solo montante cuando el cálculo pide dos</td></tr>
            <tr><td>King stud</td><td>Estabiliza la jamba y el panel</td><td>Omitirlo por “ahorro”</td></tr>
            <tr><td>Refuerzo de dintel</td><td>Aumenta rigidez y evita pandeo lateral</td><td>No rigidizar el ala comprimida</td></tr>
          </tbody>
        </table>

        <h2>Cómo se calcula, en concepto</h2>
        <p>El dintel se trata como una viga simplemente apoyada en las jambas:</p>
        <ol class="steps">
          <li><b>Ancho tributario</b>Tomá la mitad de la luz a cada lado de la abertura (para una abertura aislada, el ancho tributario suele aproximarse a la luz de la abertura).</li>
          <li><b>Carga distribuida</b>Multiplicá la carga superficial (kN/m²) por el ancho tributario.</li>
          <li><b>Solicitaciones</b>Para carga uniforme: momento máximo M = q·L²/8 y corte V = q·L/2.</li>
          <li><b>Verificación resistente</b>Compará con la capacidad de la sección (módulo resistente, pandeo lateral, alma).</li>
          <li><b>Verificación de flecha</b>Limitá la deformación según el elemento que sostiene (por ejemplo L/360 para terminaciones rígidas; valores mayores para cubiertas).</li>
          <li><b>Uniones</b>Verificá tornillos en jambas y apoyo del dintel: es donde suele fallar.</li>
        </ol>

        <h2>Ejemplo didáctico</h2>
        <p>Abertura de <strong>1,20 m</strong>, carga superficial sobre el muro de <strong>5 kN/m²</strong> (didáctica), ancho tributario aproximado 1,20 m:</p>
        <ul>
          <li>Carga distribuida: q = 5 × 1,20 = <strong>6 kN/m</strong>.</li>
          <li>Momento: M = 6 × 1,20² / 8 = <strong>1,08 kN·m</strong>.</li>
          <li>Corte: V = 6 × 1,20 / 2 = <strong>3,6 kN</strong>.</li>
          <li>Flecha admisible (ejemplo L/360): 1200 / 360 = <strong>3,3 mm</strong>.</li>
        </ul>
        <p>Con esos valores, el proyectista elige la sección y verifica el pandeo lateral del ala comprimida. Un solo perfil C puede ser insuficiente; muchas veces se resuelve con <strong>dos C unidos</strong> (cajón o doble alma) o con un perfil de mayor altura y espesor, más rigidizadores.</p>

        <div class="callout warn"><strong>Ojo:</strong> los números anteriores son un ejemplo de método, no un dimensionamiento. La capacidad real depende de la sección, el espesor, la longitud no arriostrada, las perforaciones y la norma de cálculo.</div>

        <h2>¿Dos perfiles equivalen a uno más grande?</h2>
        <p>No necesariamente. Dos perfiles C unidos pueden aumentar la inercia y el módulo resistente, pero también cambian el peso, la unión y el comportamiento del pandeo. Un perfil más alto y esbelto puede pandear lateralmente si no se rigidiza. La equivalencia se demuestra con cálculo, no con intuición.</p>

        <h2>Reglas de buena práctica</h2>
        <ul>
          <li>El dintel debe apoyar completamente sobre las jambas, no “colgado” de tornillos.</li>
          <li>Los montantes de dintel se alinean con los montantes inferiores cuando es posible, para continuidad de carga.</li>
          <li>Las jambas dobles se fijan entre sí y a las soleras.</li>
          <li>En aberturas grandes, prever refuerzo lateral del dintel (rigidizador o placa).</li>
          <li>Dejar la holgura necesaria para el marco y la nivelación de la carpintería.</li>
          <li>Coordinar la altura del dintel con el paso de instalaciones y con el cielorraso.</li>
        </ul>

        <h2>Qué revisar antes de cerrar</h2>
        <ol>
          <li>Medidas libres de la abertura (ancho y alto) con la holgura prevista.</li>
          <li>Horizontalidad del dintel y verticalidad de jambas.</li>
          <li>Cantidad y tipo de tornillos en cada unión.</li>
          <li>Rigidización del ala comprimida si el proyecto la exige.</li>
          <li>Continuidad del aislamiento y la barrera de agua alrededor del marco.</li>
        </ol>
      `,
      checklist: [
        "Sé qué cargas toma un dintel y hacia dónde las transmite.",
        "Puedo identificar dintel, jamba, king stud y montantes de dintel.",
        "Entiendo el método de cálculo con ancho tributario, M y V.",
        "Sé que dos perfiles no equivalen automáticamente a uno mayor.",
        "Controlo medidas, horizontalidad y uniones antes de cerrar."
      ],
      quiz: [
        { q: "¿Hacia dónde transmite la carga un dintel?", options: ["Al piso directamente", "A las jambas y de allí a la solera", "A la cubierta", "Al cielorraso"], answer: 1, why: "El dintel apoya en las jambas, que bajan la carga hasta la solera inferior." },
        { q: "Con q = 8 kN/m y L = 2,0 m, el momento máximo aproximado es:", options: ["2 kN·m", "4 kN·m", "8 kN·m", "16 kN·m"], answer: 1, why: "M = qL²/8 = 8 × 4 / 8 = 4 kN·m." },
        { q: "¿Por qué un dintel puede necesitar rigidización lateral?", options: ["Para mejorar la pintura", "Porque el ala comprimida puede pandear lateralmente", "Para aumentar el aislamiento", "Para que cierre la ventana"], answer: 1, why: "Los perfiles esbeltos pueden pandear lateralmente; el cálculo define rigidizadores o refuerzos." }
      ],
      exercise: "Para una abertura de 1,80 m y una carga de 4 kN/m², calculá q, M y V con el método de la lección. Luego proponé dos alternativas de dintel y explicá qué habría que verificar en cada una."
    },
    {
      id: "sf-404",
      title: "Entrepisos: flecha, vibración y diafragma",
      duration: "30 min",
      type: "Cálculo",
      summary: "El entrepiso es la parte más exigente del sistema liviano: debe resistir, no flechar de más y no vibrar de forma incómoda.",
      diagram: "floorSystem",
      content: `
        <h2>Qué debe cumplir un entrepiso</h2>
        <p>Un entrepiso liviano tiene tres exigencias simultáneas:</p>
        <ul>
          <li><strong>Resistencia:</strong> soportar cargas permanentes y de uso sin colapsar.</li>
          <li><strong>Flecha:</strong> deformarse dentro de límites que no fisuren terminaciones ni hagan “bajar” el piso.</li>
          <li><strong>Vibración:</strong> no oscilar de forma perceptible al caminar, correr o saltar.</li>
        </ul>
        <p>La tercera es la que más sorprende: un entrepiso puede cumplir resistencia y flecha y aun así sentirse “blando”. En viviendas, la sensación de vibración es un criterio de diseño tan real como la resistencia.</p>

        <h2>Partes del sistema</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td>Vigas principales</td><td>Salvan la luz mayor y reciben viguetas</td></tr>
            <tr><td>Viguetas</td><td>Salvan la luz entre apoyos y reciben el tablero</td></tr>
            <tr><td>Viga de borde (rim)</td><td>Cierra el perímetro y recibe el tablero</td></tr>
            <tr><td>Bloqueos / rigidizadores</td><td>Impiden giro y pandeo lateral; distribuyen cargas</td></tr>
            <tr><td>Tablero estructural</td><td>Diafragma, base de terminación y reparto de cargas</td></tr>
            <tr><td>Banda acústica / aislación</td><td>Control de ruido y desolidarización</td></tr>
          </tbody>
        </table>

        <h2>Flecha: los límites que importan</h2>
        <p>Los límites de flecha dependen del elemento y de la terminación. Como referencia conceptual:</p>
        <table>
          <thead><tr><th>Situación</th><th>Criterio habitual (referencia)</th></tr></thead>
          <tbody>
            <tr><td>Entrepiso con terminación rígida (cerámica, yeso)</td><td>Más exigente, del orden de L/360 o mayor según norma y sistema</td></tr>
            <tr><td>Entrepiso con terminación flexible</td><td>Puede admitir algo más, siempre según cálculo</td></tr>
            <tr><td>Cubierta</td><td>Menos exigente, pero debe evitar acumulación de agua y daño de fijaciones</td></tr>
            <tr><td>Dinteles</td><td>Frecuentemente L/360 para muros con placas</td></tr>
          </tbody>
        </table>
        <p>Estos valores son orientativos: la norma aplicable y la especificación del proyecto definen el límite exacto.</p>

        <h2>Vibración: el criterio que no se ve en el plano</h2>
        <p>La vibración depende de la masa, la rigidez y el amortiguamiento. Para reducirla:</p>
        <ul>
          <li>Aumentar la rigidez (mayor inercia, menor luz, más apoyo).</li>
          <li>Reducir la luz de las viguetas o aumentar su altura.</li>
          <li>Colocar bloqueos y arriostramiento entre viguetas.</li>
          <li>Usar tablero estructural continuo y bien fijado.</li>
          <li>Evitar luces excesivas para el tipo de uso (una sala de estar no es un dormitorio).</li>
          <li>Considerar el peso de terminaciones: un piso cerámico pesa mucho más que uno vinílico.</li>
        </ul>

        <div class="callout gold"><strong>Regla práctica:</strong> si al caminar sobre el entrepiso ya terminado sentís que “rebota”, el problema no se arregla con pintura. Se detecta en el cálculo y en la elección de luces, secciones y bloqueos.</div>

        <h2>El tablero como diafragma</h2>
        <p>El tablero de piso no es solo base de terminación: es el diafragma que reparte las fuerzas horizontales entre los muros. Para eso debe estar:</p>
        <ul>
          <li>Fijado con el patrón y tipo de tornillo especificados.</li>
          <li>Con juntas apoyadas sobre viguetas o bloqueos.</li>
          <li>Continuo en las esquinas y bordes.</li>
          <li>Con los refuerzos previstos alrededor de aberturas (escaleras, ductos).</li>
        </ul>

        <h2>Aberturas y escaleras</h2>
        <p>Una escalera interrumpe el diafragma y concentra cargas. Alrededor del hueco se necesitan vigas de borde, viguetas de refuerzo y, a veces, columnas. Nunca se resuelve “cortando viguetas y viendo qué pasa”: el cálculo define el refuerzo y la nueva transferencia de cargas.</p>

        <h2>Secuencia de montaje del entrepiso</h2>
        <ol class="steps">
          <li><b>Verificar apoyos</b>Soleras y muros nivelados, anclajes completos.</li>
          <li><b>Instalar viga de borde</b>Con la unión y el apoyo especificados.</li>
          <li><b>Colocar viguetas</b>Respetando separación, sentido y luces del plano.</li>
          <li><b>Bloquear y rigidizar</b>Bloqueos en apoyos y donde indique el proyecto.</li>
          <li><b>Verificar nivel y flecha</b>Antes de cerrar con tablero.</li>
          <li><b>Colocar tablero</b>Con juntas trabadas y fijación perimetral.</li>
          <li><b>Controlar diafragma</b>Fijaciones, bordes y aberturas.</li>
        </ol>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Viguetas con luces mayores a las calculadas.</li>
          <li>Falta de bloqueos en apoyos.</li>
          <li>Tablero con juntas voladas (sin apoyo).</li>
          <li>Perforaciones grandes para instalaciones sin refuerzo.</li>
          <li>No prever el peso de la terminación.</li>
          <li>Escaleras resueltas sin vigas de borde.</li>
        </ul>
      `,
      checklist: [
        "Entiendo las tres exigencias del entrepiso: resistencia, flecha y vibración.",
        "Sé qué elementos componen el sistema de piso.",
        "Conozco los límites de flecha como referencia y sé que la norma define el exacto.",
        "Sé cómo reducir vibración con rigidez, bloqueos y tablero.",
        "Nunca corto viguetas para una escalera sin refuerzo calculado."
      ],
      quiz: [
        { q: "¿Qué exigencia además de resistencia y flecha es crítica en un entrepiso liviano?", options: ["El color del tablero", "La vibración", "La marca de los tornillos", "La altura del cielorraso"], answer: 1, why: "La vibración afecta la sensación de confort y es un criterio de diseño del entrepiso." },
        { q: "¿Qué elemento ayuda a impedir el giro y pandeo lateral de las viguetas?", options: ["La pintura", "El bloqueo o rigidizador", "El zócalo", "La aislación"], answer: 1, why: "Los bloqueos rigidizan y estabilizan las viguetas, además de distribuir cargas." },
        { q: "El tablero de piso cumple función de…", options: ["Solo terminación", "Diafragma estructural además de base", "Aislación térmica únicamente", "Cielorraso"], answer: 1, why: "El tablero fijado forma el diafragma que reparte fuerzas horizontales." }
      ],
      exercise: "Para un entrepiso de 4,00 x 3,00 m, proponé una disposición de viguetas cada 0,40 m y marcá dónde pondrías bloqueos. Explicá qué cambiarías si el piso lleva cerámica."
    },
    {
      id: "sf-405",
      title: "Cubiertas y acción del viento",
      duration: "28 min",
      type: "Cálculo",
      summary: "Correas, cabios, fijaciones y el efecto de succión. La cubierta es la parte más expuesta y la que más falla por detalles.",
      diagram: "roofSystem",
      content: `
        <h2>Una cubierta liviana trabaja distinto</h2>
        <p>En una cubierta de steel framing, el viento no solo empuja: <strong>succiona</strong>. Sobre la cara superior de la chapa, el flujo genera presiones negativas que tienden a levantarla. Por eso las fijaciones, correas y anclajes deben resistir <strong>uplift</strong>, no solo el peso propio.</p>

        <h2>Componentes</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Función</th><th>Punto crítico</th></tr></thead>
          <tbody>
            <tr><td>Cumbrera</td><td>Recibe cabios y cierra la unión de faldones</td><td>Unión y arriostramiento</td></tr>
            <tr><td>Cabios / rafters</td><td>Salvan la luz inclinada</td><td>Pandeo lateral y apoyo</td></tr>
            <tr><td>Correas</td><td>Reciben la chapa y fijan su separación</td><td>Separación, solape y fijación</td></tr>
            <tr><td>Chapa de cubierta</td><td>Barrera principal de agua</td><td>Fijaciones, traslapes, pendiente</td></tr>
            <tr><td>Barrera hidrófuga</td><td>Segunda línea de defensa</td><td>Continuidad y drenaje</td></tr>
            <tr><td>Aislación</td><td>Control térmico</td><td>Ventilación y condensación</td></tr>
            <tr><td>Arriostramiento</td><td>Estabilidad del plano de cubierta</td><td>Diagonales y conexión a muros</td></tr>
          </tbody>
        </table>

        <h2>Zonas de viento: no toda la cubierta trabaja igual</h2>
        <p>Las normas de viento dividen la cubierta en zonas (central, bordes, esquinas, aleros) con presiones distintas. En bordes y esquinas la succión es mayor, por lo que se refuerzan fijaciones y se reduce la separación de correas o tornillos.</p>
        <ul>
          <li><strong>Centro:</strong> menor succión.</li>
          <li><strong>Bordes:</strong> succión intermedia, fijación reforzada.</li>
          <li><strong>Esquinas y aleros:</strong> máxima succión, máxima densidad de fijaciones.</li>
        </ul>

        <h2>Correas: separación y solape</h2>
        <p>La separación de correas depende de la chapa, la carga de viento y la nieve. Una separación mayor ahorra material pero aumenta la flecha de la chapa y el riesgo de vibración o desprendimiento. El perfil Z permite solapar correas en los apoyos, lo que aumenta la continuidad y la rigidez.</p>
        <ul>
          <li>Verificá el sentido de montaje y el solape indicado por el fabricante.</li>
          <li>Fijá la chapa en cada correa con la cantidad y el tipo de tornillo especificados.</li>
          <li>Respetá la distancia al borde de la chapa y el diámetro de la arandela.</li>
          <li>No camines sobre la chapa sin protección ni tablones.</li>
        </ul>

        <h2>Pendiente y drenaje</h2>
        <p>La pendiente mínima depende del tipo de chapa y del sistema. Una pendiente insuficiente provoca acumulación, filtraciones y sobrecargas. En cubiertas de baja pendiente, los traslapes y sellos son críticos.</p>
        <div class="callout warn"><strong>El agua siempre encuentra el camino.</strong> Una cubierta con buena estructura y mala resolución de encuentros va a filtrar. Los puntos críticos son: cumbrera, limatesas, encuentros con muros, aleros, canaletas y pasos de conductos.</div>

        <h2>Arriostramiento y estabilidad</h2>
        <p>El plano de cubierta debe formar un diafragma o contar con arriostramientos diagonales. Sin ellos, el viento puede deformar el paralelogramo de la cubierta y desplazar los muros. Las uniones entre cabios, correas y muros deben ser continuas.</p>

        <h2>Seguridad en altura</h2>
        <ul>
          <li>Planificá puntos de anclaje antes de subir.</li>
          <li>Usá protección contra caídas certificada.</li>
          <li>No trabajes sobre chapa mojada o con viento fuerte.</li>
          <li>Asegurá las herramientas y los materiales.</li>
          <li>Delimitá la zona inferior para evitar caída de objetos.</li>
        </ul>

        <h2>Control final de cubierta</h2>
        <ol>
          <li>¿La pendiente y el sentido de la chapa son correctos?</li>
          <li>¿Los traslapes y fijaciones cumplen el plano?</li>
          <li>¿Las zonas de borde y esquina tienen fijación reforzada?</li>
          <li>¿La cumbrera y los encuentros están sellados y con goterón?</li>
          <li>¿El arriostramiento está completo?</li>
          <li>¿La aislación y ventilación están resueltas sin condensación?</li>
        </ol>
      `,
      checklist: [
        "Entiendo que la cubierta liviana debe resistir succión, no solo peso.",
        "Sé qué son las zonas de viento y por qué se refuerzan bordes y esquinas.",
        "Conozco la función de correas, cabios y cumbrera.",
        "Sé que la pendiente y los encuentros son tan importantes como la estructura.",
        "Planifico la seguridad en altura antes de subir a la cubierta."
      ],
      quiz: [
        { q: "¿Por qué se refuerzan las fijaciones en bordes y esquinas de cubierta?", options: ["Por estética", "Porque allí la succión del viento es mayor", "Porque pesa más la chapa", "Porque el sol pega más"], answer: 1, why: "Las zonas de borde y esquina tienen mayores presiones de succión y requieren más fijaciones." },
        { q: "¿Qué perfil se usa típicamente como correa de cubierta?", options: ["U", "C", "Z", "Omega de cielorraso"], answer: 2, why: "El perfil Z permite solapar correas y fijar la chapa con continuidad." },
        { q: "Una pendiente insuficiente puede provocar…", options: ["Mejor drenaje", "Acumulación de agua y filtraciones", "Menos succión", "Mayor aislación"], answer: 1, why: "Sin pendiente adecuada el agua se acumula y aparecen filtraciones y sobrecargas." }
      ],
      exercise: "Buscá la ficha de una chapa de cubierta y anotá: pendiente mínima, separación de correas recomendada, tipo de tornillo y solape. Explicá qué cambiarías en una zona de esquina."
    }
  ]
});
