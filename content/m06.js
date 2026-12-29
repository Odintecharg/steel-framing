/* Módulo 6 — Montaje de estructura */
window.COURSE.modules.push({
  id: "m6",
  title: "Montaje de estructura",
  goal: "Ejecutar el montaje en la secuencia correcta, con estabilidad provisional, control dimensional y seguridad.",
  lessons: [
    {
      id: "sf-601",
      title: "Secuencia general de obra y estabilidad provisional",
      duration: "24 min",
      type: "Obra",
      summary: "El orden de montaje no es un detalle: define la estabilidad, la seguridad y la calidad final. Cómo planificar la secuencia completa.",
      content: `
        <h2>Montar no es apilar piezas</h2>
        <p>Un steel framing se monta siguiendo una secuencia que garantiza que la estructura siempre tenga estabilidad. Cada etapa debe poder resistir el viento y las cargas de trabajo antes de pasar a la siguiente. Si se altera el orden, aparecen paneles sueltos, muros fuera de escuadra y riesgos de vuelco.</p>

        <h2>Secuencia típica de una vivienda de una planta</h2>
        <ol class="steps">
          <li><b>Replanteo y soleras</b>Ejes verificados, anclajes y barrera de humedad.</li>
          <li><b>Paneles de muros exteriores</b>Se levantan y se fijan provisoriamente, empezando por un muro largo o una esquina.</li>
          <li><b>Muros interiores</b>Se vinculan a los exteriores y se escuadra el conjunto.</li>
          <li><b>Arriostramiento provisional</b>Diagonales o puntales hasta que las placas estructurales estén colocadas.</li>
          <li><b>Soleras superiores y vigas de borde</b>Continuidad del perímetro y apoyos de cubierta.</li>
          <li><b>Estructura de cubierta</b>Cabios, correas y arriostramiento.</li>
          <li><b>Control global</b>Escuadra, aplomado y fijaciones antes de cerrar.</li>
          <li><b>Placas estructurales</b>Reemplazan el arriostramiento provisional.</li>
        </ol>

        <h2>En dos plantas</h2>
        <p>Se repite la lógica por nivel: muros de planta baja, entrepiso, muros de planta alta y cubierta. El entrepiso debe estar completo y verificado antes de cargar los muros superiores. Nunca se monta planta alta sobre un entrepiso sin arriostrar o sin todas sus fijaciones.</p>

        <h2>Estabilidad provisional: el concepto que salva vidas</h2>
        <p>Un panel de 3 x 2,6 m es liviano pero tiene mucha superficie: el viento lo puede volcar. Mientras no esté conectado al conjunto y sin placas, necesita:</p>
        <ul>
          <li>Puntales o riostras que lo mantengan vertical.</li>
          <li>Fijación provisional a la solera y a los paneles vecinos.</li>
          <li>Un orden que cree un conjunto estable lo antes posible.</li>
          <li>No dejar paneles sueltos durante la noche o con viento.</li>
        </ul>
        <div class="callout warn"><strong>Regla de seguridad:</strong> ningún panel queda sin arriostrar al final de la jornada. Si el viento puede moverlo, se asegura o se desmonta.</div>

        <h2>Planificación del montaje</h2>
        <table>
          <thead><tr><th>Pregunta</th><th>Por qué importa</th></tr></thead>
          <tbody>
            <tr><td>¿Cuál es el orden de paneles?</td><td>Define el acceso y la estabilidad</td></tr>
            <tr><td>¿Dónde se acopian?</td><td>Evita mover dos veces y obstruir el trabajo</td></tr>
            <tr><td>¿Cómo se izan los paneles?</td><td>Determina personal y equipo</td></tr>
            <tr><td>¿Dónde van los arriostramientos?</td><td>Debe estar en el plano</td></tr>
            <tr><td>¿Qué se controla al final del día?</td><td>Cierra la jornada con seguridad</td></tr>
          </tbody>
        </table>

        <h2>Equipo y herramientas de montaje</h2>
        <ul>
          <li>Atornilladores con batería y puntas de repuesto.</li>
          <li>Nivel láser, plomada y cinta.</li>
          <li>Escuadras y sargentos.</li>
          <li>Puntales telescópicos y riostras.</li>
          <li>Andamio o plataforma de trabajo.</li>
          <li>Herramientas de corte y protección personal.</li>
        </ul>

        <h2>Control al final de cada jornada</h2>
        <ol>
          <li>¿Todos los paneles están fijados y arriostrados?</li>
          <li>¿Las herramientas quedaron desconectadas y guardadas?</li>
          <li>¿Los materiales están acopiados y asegurados?</li>
          <li>¿La zona está delimitada para evitar accidentes?</li>
          <li>¿Hay algún panel o pieza suelta que el viento pueda mover?</li>
        </ol>
      `,
      checklist: [
        "Conozco la secuencia de montaje de una vivienda de una planta.",
        "Entiendo por qué el entrepiso debe estar completo antes de la planta alta.",
        "Sé qué es la estabilidad provisional y cómo se logra.",
        "Nunca dejo paneles sin arriostrar al final de la jornada.",
        "Planifico el orden, el acopio y el izado antes de empezar."
      ],
      quiz: [
        { q: "¿Cuándo se pueden retirar los arriostramientos provisionales?", options: ["Al terminar el primer muro", "Cuando las placas estructurales están colocadas y fijadas", "Antes de montar la cubierta", "Cuando el cliente lo pide"], answer: 1, why: "La placa estructural reemplaza la función de estabilización del arriostramiento provisional." },
        { q: "¿Qué se monta primero en una vivienda de una planta?", options: ["La cubierta", "Los muros exteriores y luego los interiores", "Las placas interiores", "Los cielorrasos"], answer: 1, why: "Se levantan muros exteriores, se vinculan los interiores y se escuadra el conjunto antes de seguir." },
        { q: "¿Por qué no se deja un panel suelto durante la noche?", options: ["Porque se oxida", "Porque el viento puede volcarlo", "Porque se moja la etiqueta", "Porque pierde el color"], answer: 1, why: "Un panel sin arriostrar tiene gran superficie y puede volcar con viento, incluso moderado." }
      ],
      exercise: "Escribí la secuencia de montaje de una vivienda de dos plantas en 12 pasos, marcando en qué momento colocás arriostramientos provisionales y cuándo los retirás."
    },
    {
      id: "sf-602",
      title: "Montaje de muros paso a paso",
      duration: "30 min",
      type: "Obra",
      summary: "Levantar, alinear, aplomar, escuadrar y fijar. El procedimiento completo de un muro, con los controles en cada paso.",
      content: `
        <h2>Antes de levantar el primer panel</h2>
        <ul>
          <li>Soleras alineadas, niveladas y ancladas.</li>
          <li>Paneles prefabricados, codificados y verificados.</li>
          <li>Herramientas y tornillos a mano.</li>
          <li>Zona de trabajo libre y delimitada.</li>
          <li>Arriostramientos y puntales disponibles.</li>
          <li>Condiciones climáticas seguras (viento).</li>
        </ul>

        <h2>Procedimiento de montaje</h2>
        <ol class="steps">
          <li><b>Ubicar el panel</b>Según código y posición del plano. Verificar sentido y lado exterior.</li>
          <li><b>Levantarlo</b>Con el personal necesario; si es grande, con equipo de izado.</li>
          <li><b>Apoyar en la solera inferior</b>Encajando los montantes en la U.</li>
          <li><b>Verificar verticalidad</b>Con nivel o plomada, en dos direcciones.</li>
          <li><b>Fijar provisionalmente</b>A la solera y a la estructura vecina.</li>
          <li><b>Escuadrar</b>Medir diagonales del panel y del conjunto.</li>
          <li><b>Aplomar y alinear</b>Corregir antes de la fijación definitiva.</li>
          <li><b>Fijar definitivamente</b>Con el tornillaje especificado.</li>
          <li><b>Arriostrar</b>Según plano, hasta colocar placas.</li>
          <li><b>Controlar</b>Medidas, aplomado, escuadra y uniones.</li>
        </ol>

        <h2>Aplomado: cómo se hace bien</h2>
        <p>Un muro puede estar “derecho” en una dirección y torcido en la otra. Controlá:</p>
        <ul>
          <li><strong>Plomo en el plano del muro:</strong> que no se incline hacia adelante o atrás.</li>
          <li><strong>Plomo transversal:</strong> que el panel no esté girado.</li>
          <li><strong>Escuadra con el muro perpendicular:</strong> usando el método 3-4-5 o una escuadra grande.</li>
          <li><strong>Alineación de la cara:</strong> que la superficie quede continua para las placas.</li>
        </ul>
        <div class="callout gold"><strong>Técnica práctica:</strong> colocá dos puntales en los extremos y una riostra en diagonal. Ajustá los puntales hasta que el plomo y la escuadra coincidan; recién ahí atornillá definitivamente.</div>

        <h2>Unión entre paneles</h2>
        <p>Los paneles se conectan en las esquinas y en los encuentros. La unión debe:</p>
        <ul>
          <li>Mantener la continuidad de la solera superior e inferior.</li>
          <li>Fijar los montantes de esquina entre sí según el detalle.</li>
          <li>No dejar luces ni escalones entre paneles.</li>
          <li>Permitir la continuidad de la barrera de aire y agua en la envolvente.</li>
        </ul>
        <p>En esquinas se suelen usar dos o tres montantes unidos o perfiles especiales. La cantidad y el tornillaje están en el plano: no se decide en obra.</p>

        <h2>Muros interiores</h2>
        <p>Los muros interiores se montan después de los exteriores y se vinculan a ellos. Cuidado con:</p>
        <ul>
          <li>La escuadra respecto de los muros exteriores.</li>
          <li>La posición de puertas y sus refuerzos.</li>
          <li>La continuidad de soleras en encuentros en T.</li>
          <li>El paso de instalaciones previsto.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <table>
          <thead><tr><th>Error</th><th>Consecuencia</th></tr></thead>
          <tbody>
            <tr><td>Fijar antes de aplomar</td><td>Muro torcido difícil de corregir</td></tr>
            <tr><td>No controlar diagonales</td><td>Panel en paralelogramo</td></tr>
            <tr><td>Dejar el panel sin arriostrar</td><td>Riesgo de vuelco</td></tr>
            <tr><td>Forzar montantes para que entren</td><td>Deformación y pérdida de capacidad</td></tr>
            <tr><td>Olvidar la unión entre paneles</td><td>Discontinuidad estructural</td></tr>
            <tr><td>No verificar el sentido del panel</td><td>Aberturas y refuerzos en el lugar equivocado</td></tr>
          </tbody>
        </table>

        <h2>Control final del muro</h2>
        <ol>
          <li>Medidas generales y de aberturas.</li>
          <li>Aplomado en dos direcciones.</li>
          <li>Escuadra con muros perpendiculares.</li>
          <li>Fijaciones completas y penetración correcta.</li>
          <li>Arriostramiento colocado.</li>
          <li>Continuidad de soleras y uniones.</li>
          <li>Estado del perfil: sin golpes ni deformaciones.</li>
        </ol>
      `,
      checklist: [
        "Conozco el procedimiento completo de montaje de un muro.",
        "Controlo aplomado en dos direcciones y escuadra.",
        "Fijo definitivamente solo después de aplomar y escuadrar.",
        "Aseguro la unión entre paneles y la continuidad de soleras.",
        "Hago el control final antes de colocar placas."
      ],
      quiz: [
        { q: "¿Cuándo se fija definitivamente un panel?", options: ["Apenas se apoya", "Después de aplomar y escuadrar", "Después de colocar las placas", "Al final de la obra"], answer: 1, why: "Primero se ajusta con puntales y se verifica; luego se fija definitivamente." },
        { q: "¿Qué control detecta que un panel está girado en planta?", options: ["Medir la altura", "Verificar la escuadra con el muro perpendicular", "Contar tornillos", "Mirar la etiqueta"], answer: 1, why: "La escuadra respecto del muro perpendicular detecta giros en planta." },
        { q: "Si un montante no entra en la solera, ¿qué se hace?", options: ["Forzarlo con martillo", "Revisar medidas y corregir la causa", "Cortarlo", "Agrandar la solera"], answer: 1, why: "Forzar deforma el perfil; hay que corregir la geometría o la pieza." }
      ],
      exercise: "Describí el montaje de un muro de 4,00 m con una ventana centrada de 1,20 m, indicando en qué paso controlás aplomado, escuadra y uniones."
    },
    {
      id: "sf-603",
      title: "Aperturas, refuerzos y ajustes en obra",
      duration: "24 min",
      type: "Obra",
      summary: "Qué se puede ajustar en obra, qué no, y cómo resolver aberturas y refuerzos sin comprometer el cálculo.",
      diagram: "openingFrame",
      content: `
        <h2>La diferencia entre ajustar y modificar</h2>
        <p>En obra siempre hay pequeños ajustes: una holgura, una pieza que no calza, un encuentro que necesita un suplemento. Pero hay cambios que afectan la estructura y no se pueden decidir en el momento:</p>
        <ul>
          <li>Cortar montantes o soleras.</li>
          <li>Agrandar o mover aberturas.</li>
          <li>Eliminar arriostramientos.</li>
          <li>Cambiar el tipo o cantidad de tornillos.</li>
          <li>Perforar el alma fuera de los límites.</li>
          <li>Sustituir perfiles por otros “parecidos”.</li>
        </ul>
        <div class="callout warn"><strong>Regla:</strong> si el cambio afecta una pieza estructural, se consulta al proyectista y se documenta. La obra no es un lugar para improvisar cálculo.</div>

        <h2>Aberturas: lo que debe estar resuelto</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Verificación</th></tr></thead>
          <tbody>
            <tr><td>Medida libre</td><td>Coincide con carpintería más holgura</td></tr>
            <tr><td>Dintel</td><td>Sección, apoyo y fijación según plano</td></tr>
            <tr><td>Jambas</td><td>Cantidad de montantes y unión entre sí</td></tr>
            <tr><td>Montantes de dintel</td><td>Separación y fijación</td></tr>
            <tr><td>Refuerzo lateral</td><td>Rigidización del ala comprimida si corresponde</td></tr>
            <tr><td>Continuidad de carga</td><td>Montantes superiores e inferiores alineados cuando sea posible</td></tr>
          </tbody>
        </table>

        <h2>Puertas y ventanas: holguras y niveles</h2>
        <p>La carpintería necesita espacio para nivelarse y sellarse. Las holguras dependen del sistema de marco y de la terminación; el plano o la ficha del carpintero las definen. En obra se controla:</p>
        <ul>
          <li>Horizontalidad del dintel y del umbral.</li>
          <li>Verticalidad de las jambas.</li>
          <li>Escuadra de la abertura (diagonales).</li>
          <li>Medida libre en varios puntos (arriba, medio, abajo).</li>
          <li>Continuidad de la barrera de agua alrededor del marco.</li>
        </ul>

        <h2>Refuerzos para cargas puntuales</h2>
        <p>Algunos elementos concentran cargas y necesitan refuerzo previsto:</p>
        <ul>
          <li>Artefactos suspendidos (calefones, aires acondicionados, termotanques).</li>
          <li>Muebles pesados y estanterías.</li>
          <li>Barandas y escaleras.</li>
          <li>Soportes de cubierta y antenas.</li>
          <li>Equipos de bombeo o tanques.</li>
        </ul>
        <p>El refuerzo puede ser un montante adicional, un perfil de mayor espesor, una placa de refuerzo o un elemento estructural específico. Se define en proyecto, no con un taco de madera.</p>

        <h2>Ajustes permitidos en obra</h2>
        <ul>
          <li>Recortar una pieza no estructural dentro de los límites del plano.</li>
          <li>Agregar un suplemento de nivelación bajo una placa (no bajo un anclaje estructural).</li>
          <li>Corregir una holgura de carpintería dentro del rango previsto.</li>
          <li>Reemplazar un tornillo por otro del mismo tipo y especificación.</li>
          <li>Agregar sellador o cinta en un encuentro de envolvente.</li>
        </ul>

        <h2>Perforaciones para instalaciones</h2>
        <p>Las perforaciones en el alma de los montantes tienen límites de tamaño, posición y distancia a los bordes. Además, no se deben hacer en zonas de concentración de tensiones ni cerca de apoyos sin verificación. El plano de instalaciones debe indicar los pasos y el cálculo autorizarlos.</p>
        <ul>
          <li>Usar la perforación existente cuando coincida.</li>
          <li>No perforar el ala del perfil sin autorización.</li>
          <li>Mantener distancia a bordes y a otros agujeros.</li>
          <li>Reforzar si el paso es mayor al permitido.</li>
          <li>Sellar después de pasar el conducto.</li>
        </ul>

        <h2>Registro de cambios</h2>
        <p>Toda modificación se anota: qué se cambió, por qué, quién lo aprobó y con qué detalle. Una foto y una nota en el registro de obra evitan discusiones y permiten reproducir la solución en otro sector.</p>
      `,
      checklist: [
        "Distingo entre un ajuste permitido y una modificación estructural.",
        "Sé qué debe estar resuelto en una abertura antes de cerrar.",
        "Controlo holguras, niveles y escuadra de la carpintería.",
        "Preveo refuerzos para cargas puntuales.",
        "No perforo perfiles fuera de los límites del plano."
      ],
      quiz: [
        { q: "¿Qué se debe hacer si hay que agrandar una ventana respecto del plano?", options: ["Cortar y seguir", "Consultar al proyectista y documentar el cambio", "Agregar un montante al azar", "Cambiar el vidrio"], answer: 1, why: "Mover o agrandar aberturas altera dinteles y cargas; requiere revisión y aprobación." },
        { q: "¿Dónde se fija un mueble pesado en un tabique?", options: ["En la placa sola", "En los montantes o refuerzos previstos", "En el zócalo", "En el cielorraso"], answer: 1, why: "Las cargas puntuales deben ir a los montantes o a refuerzos diseñados, no solo a la placa." },
        { q: "Una perforación en el alma de un montante…", options: ["No tiene límites", "Debe respetar tamaño, posición y distancia a bordes", "Mejora la resistencia", "Se puede hacer en cualquier lugar"], answer: 1, why: "Las perforaciones reducen la sección y tienen límites definidos por el cálculo y el fabricante." }
      ],
      exercise: "Revisá una abertura de tu casa (o una foto) y anotá cinco controles que harías antes de colocar el marco: medidas, niveles, escuadra, dintel y sellos."
    },
    {
      id: "sf-604",
      title: "Entrepisos, escaleras y aberturas",
      duration: "26 min",
      type: "Obra",
      summary: "Montar el piso intermedio con nivel, bloqueos y diafragma continuo, resolviendo escaleras y huecos sin cortar cargas.",
      diagram: "floorSystem",
      content: `
        <h2>Antes de montar el entrepiso</h2>
        <ul>
          <li>Muros de planta baja aplomados, escuadrados y arriostrados.</li>
          <li>Soleras superiores completas y fijadas.</li>
          <li>Nivel verificado en todo el perímetro.</li>
          <li>Plano de entrepiso con sentido de viguetas y refuerzos.</li>
          <li>Vigas de borde y piezas especiales disponibles.</li>
        </ul>

        <h2>Secuencia de montaje</h2>
        <ol class="steps">
          <li><b>Marcar posición de viguetas</b>Sobre las soleras, con separación del plano.</li>
          <li><b>Instalar viga de borde</b>En el perímetro, con las uniones especificadas.</li>
          <li><b>Colocar viguetas</b>En el sentido indicado, apoyadas y fijadas.</li>
          <li><b>Bloquear</b>En apoyos y donde el cálculo lo requiera.</li>
          <li><b>Verificar nivel y flecha</b>Antes de cerrar con tablero.</li>
          <li><b>Colocar tablero</b>Con juntas trabadas y fijación perimetral.</li>
          <li><b>Controlar diafragma</b>Fijaciones, bordes, aberturas y uniones a muros.</li>
        </ol>

        <h2>Escaleras: el punto más delicado</h2>
        <p>Una escalera genera un hueco en el diafragma y concentra cargas. Lo que hay que resolver:</p>
        <ul>
          <li>Vigas de borde alrededor del hueco.</li>
          <li>Viguetas de refuerzo que reciben las vigas del hueco.</li>
          <li>Apoyo de la escalera en el piso y en el nivel superior.</li>
          <li>Refuerzo para la carga de personas y el peso propio.</li>
          <li>Baranda y anclajes según seguridad.</li>
          <li>Continuidad de la terminación y del aislamiento acústico.</li>
        </ul>
        <div class="callout warn"><strong>Nunca cortes viguetas para hacer el hueco de la escalera sin un refuerzo calculado.</strong> El hueco debe estar previsto en el plano de entrepiso.</div>

        <h2>Escaleras metálicas y de madera</h2>
        <p>La escalera puede ser de acero, madera o una combinación. En todos los casos:</p>
        <ul>
          <li>Se apoya en elementos estructurales, no en placas.</li>
          <li>Se fija para evitar movimientos y vibraciones.</li>
          <li>Se resuelve la transmisión de cargas al entrepiso.</li>
          <li>Se controla la acústica (peldaños y apoyos).</li>
          <li>Se garantiza la seguridad de barandas y huellas.</li>
        </ul>

        <h2>Nivel y contraflecha</h2>
        <p>Si el proyecto indica contraflecha (una curvatura inicial hacia arriba), se aplica durante el montaje. El objetivo es que, con las cargas, el piso quede nivelado. No se improvisa: la magnitud y la forma están en el plano.</p>
        <p>El nivel se controla antes de colocar el tablero. Corregir después implica desarmar.</p>

        <h2>Diafragma de piso</h2>
        <p>El tablero debe quedar:</p>
        <ul>
          <li>Con juntas apoyadas sobre viguetas o bloqueos.</li>
          <li>Con trabas alternadas entre filas.</li>
          <li>Fijado con el patrón y tipo de tornillo especificados.</li>
          <li>Continuo en bordes y esquinas.</li>
          <li>Con refuerzos alrededor de huecos.</li>
        </ul>
        <p>Las juntas voladas (sin apoyo) son una falla típica: la placa se mueve, se fisura la terminación y se pierde continuidad del diafragma.</p>

        <h2>Control antes de cargar</h2>
        <ol>
          <li>¿Viguetas y vigas coinciden con el plano?</li>
          <li>¿Los bloqueos están completos?</li>
          <li>¿El nivel es correcto?</li>
          <li>¿El tablero está fijado y con juntas apoyadas?</li>
          <li>¿El hueco de escalera tiene refuerzos?</li>
          <li>¿El entrepiso está conectado a los muros?</li>
        </ol>
      `,
      checklist: [
        "Conozco la secuencia de montaje del entrepiso.",
        "Verifico nivel antes de colocar el tablero.",
        "Sé cómo se refuerza el hueco de una escalera.",
        "El tablero forma un diafragma continuo con juntas apoyadas.",
        "No corto viguetas sin refuerzo calculado."
      ],
      quiz: [
        { q: "¿Qué se coloca alrededor del hueco de la escalera?", options: ["Nada especial", "Vigas de borde y refuerzos calculados", "Solo pintura", "Una placa suelta"], answer: 1, why: "El hueco interrumpe el diafragma; se necesitan vigas de borde y refuerzos." },
        { q: "¿Cuándo se controla el nivel del entrepiso?", options: ["Después de colocar el tablero", "Antes de colocar el tablero", "Al final de la obra", "Nunca"], answer: 1, why: "Corregir después de cerrar implica desarmar; se controla antes del tablero." },
        { q: "¿Qué es una junta volada en el tablero?", options: ["Una junta con apoyo", "Una junta sin apoyo debajo", "Una junta sellada", "Una junta de dilatación"], answer: 1, why: "La junta volada no tiene apoyo, se mueve y fisura; debe apoyar en vigueta o bloqueo." }
      ],
      exercise: "Dibujá la planta de un entrepiso de 5,00 x 4,00 m con un hueco de escalera de 1,00 x 2,40 m. Marcá viguetas, vigas de borde y refuerzos."
    },
    {
      id: "sf-605",
      title: "Cubiertas: correas, arriostramiento y seguridad en altura",
      duration: "28 min",
      type: "Obra",
      summary: "Montar la cubierta sin improvisar: orden, fijaciones, arriostramiento y trabajo seguro en altura.",
      diagram: "roofSystem",
      content: `
        <h2>La cubierta es la etapa de mayor riesgo</h2>
        <p>Se trabaja en altura, con viento, sobre superficies que todavía no son estables. La planificación de seguridad es tan importante como la estructura. Antes de subir:</p>
        <ul>
          <li>Verificar que los muros estén aplomados, escuadrados y arriostrados.</li>
          <li>Contar con puntos de anclaje para protección contra caídas.</li>
          <li>Definir el orden de montaje y las zonas de acopio.</li>
          <li>Revisar el pronóstico de viento.</li>
          <li>Delimitar la zona inferior.</li>
        </ul>

        <h2>Secuencia de montaje</h2>
        <ol class="steps">
          <li><b>Vigas o cabios</b>Según plano, con apoyos y uniones verificadas.</li>
          <li><b>Cumbrera</b>Unión de faldones y continuidad estructural.</li>
          <li><b>Arriostramiento</b>Diagonales o cruces para estabilizar el plano.</li>
          <li><b>Correas</b>Con separación, solape y fijación especificados.</li>
          <li><b>Barrera hidrófuga</b>Continua, con solapes y drenaje.</li>
          <li><b>Chapa de cubierta</b>Según pendiente, sentido y fijaciones.</li>
          <li><b>Encuentros y remates</b>Cumbrera, limatesas, aleros, canaletas.</li>
          <li><b>Aislación y cielorraso</b>Con ventilación resuelta.</li>
        </ol>

        <h2>Correas: separación y solape</h2>
        <p>La separación de correas depende del cálculo y de la chapa. Una separación excesiva genera flecha, ruido y riesgo de desprendimiento. En zonas de borde y esquina, la succión es mayor: se refuerzan fijaciones.</p>
        <ul>
          <li>Respetá el sentido de montaje del perfil Z.</li>
          <li>Solapá las correas en los apoyos según el fabricante.</li>
          <li>Fijá la chapa en cada correa con la cantidad y tipo de tornillo especificados.</li>
          <li>No dejes correas sin fijar “para después”.</li>
        </ul>

        <h2>Arriostramiento de cubierta</h2>
        <p>El plano de cubierta debe resistir las fuerzas horizontales y evitar que se deforme como un paralelogramo. Los recursos son:</p>
        <ul>
          <li>Diagonales de banda o cruces de San Andrés.</li>
          <li>Correas y cabios conectados de forma continua.</li>
          <li>Tablero o chapa que actúe como diafragma cuando el sistema lo prevé.</li>
          <li>Conexión de la cubierta a los muros y de los muros a la fundación.</li>
        </ul>

        <h2>Seguridad en altura: lo que no se negocia</h2>
        <table>
          <thead><tr><th>Medida</th><th>Detalle</th></tr></thead>
          <tbody>
            <tr><td>Protección contra caídas</td><td>Arnés, línea de vida y punto de anclaje certificado</td></tr>
            <tr><td>Plataformas</td><td>Andamios o tablones estables, con barandas</td></tr>
            <tr><td>Orden</td><td>Herramientas aseguradas, materiales acopiados</td></tr>
            <tr><td>Clima</td><td>No trabajar con viento fuerte, lluvia o chapa mojada</td></tr>
            <tr><td>Zona inferior</td><td>Delimitada para evitar caída de objetos</td></tr>
            <tr><td>Capacitación</td><td>Personal instruido en trabajo en altura</td></tr>
          </tbody>
        </table>
        <div class="callout warn"><strong>Nunca camines sobre la chapa sin protección.</strong> La chapa puede flexionar, las fijaciones pueden ceder y una caída desde cubierta es potencialmente fatal.</div>

        <h2>Encuentros críticos</h2>
        <ul>
          <li><strong>Cumbrera:</strong> solape, sellado y fijación.</li>
          <li><strong>Limatesas y limahoyas:</strong> piezas específicas y drenaje.</li>
          <li><strong>Encuentro con muro:</strong> zócalo, membrana y goterón.</li>
          <li><strong>Aleros:</strong> fijación y protección contra viento.</li>
          <li><strong>Pasos de conductos:</strong> collarín y sello.</li>
          <li><strong>Canaletas:</strong> pendiente y fijación.</li>
        </ul>

        <h2>Control final</h2>
        <ol>
          <li>¿Cabios, cumbrera y correas según plano?</li>
          <li>¿Arriostramiento completo?</li>
          <li>¿Fijaciones de chapa con densidad correcta, especialmente en bordes?</li>
          <li>¿Encuentros sellados y con drenaje?</li>
          <li>¿Aislación y ventilación resueltas?</li>
          <li>¿La cubierta quedó limpia, sin recortes ni tornillos sueltos?</li>
        </ol>
      `,
      checklist: [
        "Planifico la seguridad en altura antes de subir.",
        "Conozco la secuencia de montaje de cubierta.",
        "Respeto separación, solape y fijación de correas.",
        "Entiendo la función del arriostramiento de cubierta.",
        "Controlo encuentros y densidad de fijaciones en bordes."
      ],
      quiz: [
        { q: "¿Qué protección es indispensable para trabajar en cubierta?", options: ["Guantes solamente", "Protección contra caídas con punto de anclaje", "Casco de color claro", "Zapatillas"], answer: 1, why: "El trabajo en altura exige arnés, línea de vida y anclaje certificado." },
        { q: "¿Dónde se refuerza la densidad de fijaciones de la chapa?", options: ["En el centro", "En bordes, esquinas y aleros", "Solo en la cumbrera", "En ningún lado"], answer: 1, why: "Las zonas de borde y esquina tienen mayor succión y requieren más fijaciones." },
        { q: "¿Para qué sirve el arriostramiento de cubierta?", options: ["Para decorar", "Para evitar la deformación del plano y estabilizar la estructura", "Para aumentar la pendiente", "Para aislar"], answer: 1, why: "El arriostramiento evita que la cubierta se deforme y transmite las fuerzas horizontales." }
      ],
      exercise: "Armá una lista de seguridad para el día de montaje de cubierta: 10 puntos que revisarías antes de que suba el primer operario."
    }
  ]
});
