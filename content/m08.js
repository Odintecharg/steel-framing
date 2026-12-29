/* Módulo 8 — Terminaciones, calidad y proyecto */
window.COURSE.modules.push({
  id: "m8",
  title: "Terminaciones, calidad y proyecto",
  goal: "Cerrar la obra con terminaciones correctas, control de calidad y un proyecto integrador que reúna todo lo aprendido.",
  lessons: [
    {
      id: "sf-801",
      title: "Placas interiores y tratamiento de juntas",
      duration: "26 min",
      type: "Terminaciones",
      summary: "La calidad visible de una obra en seco se define en la colocación de placas y en las juntas. Cómo lograr una superficie que no fisure.",
      content: `
        <h2>Antes de colocar placas</h2>
        <ul>
          <li>Estructura aplomada, escuadrada y verificada.</li>
          <li>Instalaciones ejecutadas y probadas.</li>
          <li>Aislación colocada sin huecos.</li>
          <li>Barreras de vapor o aire continuas y selladas.</li>
          <li>Pasos y cajas resueltos.</li>
          <li>Ambiente seco y protegido de la lluvia.</li>
        </ul>
        <div class="callout info"><strong>Nunca cierres antes de las pruebas de instalaciones.</strong> Abrir una placa para corregir una pérdida cuesta mucho más que esperar un día.</div>

        <h2>Tipos de placa para interior</h2>
        <table>
          <thead><tr><th>Placa</th><th>Uso</th><th>Observación</th></tr></thead>
          <tbody>
            <tr><td>Estándar</td><td>Ambientes secos</td><td>La opción habitual en dormitorios y living</td></tr>
            <tr><td>Resistente a humedad (RH)</td><td>Baños, cocinas, lavaderos</td><td>No es impermeable; requiere ventilación y sellos</td></tr>
            <tr><td>Resistente al fuego (RF)</td><td>Garajes, sectores con exigencia</td><td>Usar sistema completo y ensayado</td></tr>
            <tr><td>Alto impacto</td><td>Circulaciones, locales</td><td>Mayor resistencia mecánica</td></tr>
            <tr><td>Acústica</td><td>Tabiques entre ambientes</td><td>Se combina con aislación y desolidarización</td></tr>
          </tbody>
        </table>

        <h2>Colocación de placas</h2>
        <ol class="steps">
          <li><b>Marcar y cortar</b>Medidas exactas, cortes limpios y bordes sanos.</li>
          <li><b>Presentar</b>Verificar que la junta caiga sobre un montante.</li>
          <li><b>Atornillar</b>Tornillos del tipo y largo correcto, con separación especificada.</li>
          <li><b>Controlar hundimiento</b>La cabeza debe quedar ligeramente hundida sin romper el cartón.</li>
          <li><b>Alternar juntas</b>Entre filas y entre caras del tabique.</li>
          <li><b>Dejar separación perimetral</b>Según el sistema, para evitar fisuras por movimiento.</li>
        </ol>

        <h2>Errores de atornillado</h2>
        <ul>
          <li>Tornillo demasiado cerca del borde: rompe la placa.</li>
          <li>Tornillo pasado de rosca: no sujeta y rompe el cartón.</li>
          <li>Tornillo corto: no llega al perfil.</li>
          <li>Separación excesiva: la placa vibra y se fisura.</li>
          <li>Atornillar sobre una junta sin montante: la junta se abre.</li>
        </ul>

        <h2>Tratamiento de juntas</h2>
        <p>La secuencia clásica de tres pasos:</p>
        <ol class="steps">
          <li><b>Primera mano</b>Masilla en la junta, cinta de refuerzo y presión para que quede embebida.</li>
          <li><b>Segunda mano</b>Cubrir la cinta y ampliar el ancho; dejar secar.</li>
          <li><b>Tercera mano</b>Masilla de terminación y lijado suave para dejar la superficie plana.</li>
        </ol>
        <p>En esquinas y ángulos se usa cinta o malla específica. En encuentros con otros materiales se utiliza un sellador elástico o un perfil de transición, no masilla rígida.</p>

        <h2>Por qué se fisuran las juntas</h2>
        <table>
          <thead><tr><th>Causa</th><th>Prevención</th></tr></thead>
          <tbody>
            <tr><td>Estructura que se mueve</td><td>Aplomado, escuadra y arriostramiento correctos</td></tr>
            <tr><td>Junta sin apoyo</td><td>Asegurar montante o refuerzo detrás</td></tr>
            <tr><td>Placa húmeda</td><td>Dejar secar antes de masillar</td></tr>
            <tr><td>Masilla rígida en encuentros</td><td>Sellador elástico donde corresponde</td></tr>
            <tr><td>Falta de cinta</td><td>Usar cinta en todas las juntas</td></tr>
            <tr><td>Movimiento térmico o estructural</td><td>Juntas de control y detalles previstos</td></tr>
          </tbody>
        </table>

        <h2>Placas en baños y cocinas</h2>
        <ul>
          <li>Usar placa resistente a humedad en las zonas húmedas.</li>
          <li>Impermeabilizar la zona de ducha y sectores de salpicadura.</li>
          <li>Sellar encuentros con la bañera o el receptáculo con sellador elástico.</li>
          <li>Ventilar el ambiente para evacuar humedad.</li>
          <li>No apoyar la placa directamente sobre el piso mojado.</li>
        </ul>

        <h2>Control antes de pintar</h2>
        <ol>
          <li>¿Todas las juntas tienen cinta y masilla curada?</li>
          <li>¿Las cabezas de tornillo están cubiertas?</li>
          <li>¿La superficie está plana y sin escalones?</li>
          <li>¿Los encuentros con carpintería están sellados?</li>
          <li>¿Las cajas eléctricas quedaron limpias y al ras?</li>
          <li>¿El ambiente está seco?</li>
        </ol>
      `,
      checklist: [
        "Verifico instalaciones y aislación antes de cerrar.",
        "Elijo el tipo de placa según el ambiente.",
        "Atornillo con separación y hundimiento correctos.",
        "Alterno juntas y aseguro apoyo sobre montantes.",
        "Trato las juntas en tres pasos y uso sellador elástico donde corresponde."
      ],
      quiz: [
        { q: "¿Qué placa se usa en un baño?", options: ["Estándar", "Resistente a humedad (RH)", "Solo placa de yeso común", "Ninguna"], answer: 1, why: "En ambientes húmedos se usa placa RH, junto con impermeabilización y ventilación." },
        { q: "¿Qué pasa si un tornillo queda pasado de rosca?", options: ["Sujeta mejor", "Rompe el cartón y no sujeta correctamente", "Mejora la acústica", "No pasa nada"], answer: 1, why: "El exceso de hundimiento rompe el cartón y reduce la fijación." },
        { q: "¿Por qué se alternan las juntas entre filas?", options: ["Por estética", "Para evitar una línea continua débil y mejorar el comportamiento", "Para ahorrar masilla", "Porque lo pide el cliente"], answer: 1, why: "Alternar juntas evita concentración de debilidades y fisuras." }
      ],
      exercise: "Escribí la secuencia completa de cierre de un dormitorio: desde la verificación de instalaciones hasta la pintura, con los controles de cada etapa."
    },
    {
      id: "sf-802",
      title: "Terminaciones húmedas, pisos y revestimientos",
      duration: "26 min",
      type: "Terminaciones",
      summary: "Cerámicos, revoques, pinturas y pisos sobre steel framing: qué cambia y qué cuidados exige una base liviana.",
      content: `
        <h2>Una base liviana se mueve distinto</h2>
        <p>Las terminaciones rígidas sobre steel framing requieren atención a la flecha, la vibración y las juntas. Un piso cerámico sobre un entrepiso que flexiona se fisura; un revoque rígido sobre un tabique que se mueve se agrieta. La clave es que la estructura esté bien calculada y que la terminación sea compatible con el movimiento esperado.</p>

        <h2>Pisos</h2>
        <table>
          <thead><tr><th>Terminación</th><th>Base</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Cerámica / porcelanato</td><td>Tablero estructural + placa de base</td><td>Flecha controlada, juntas de movimiento, adhesivo adecuado</td></tr>
            <tr><td>Vinílico / laminado</td><td>Tablero nivelado</td><td>Planeidad y junta perimetral</td></tr>
            <tr><td>Microcemento</td><td>Base rígida y estable</td><td>Control de fisuras y juntas</td></tr>
            <tr><td>Madera</td><td>Tablero estructural</td><td>Humedad y ventilación</td></tr>
            <tr><td>Alfombra</td><td>Tablero o base nivelada</td><td>Fijación y limpieza</td></tr>
          </tbody>
        </table>

        <h2>Cerámicos sobre entrepiso liviano</h2>
        <ul>
          <li>Verificar que el cálculo contemple el peso de la terminación.</li>
          <li>Usar tablero estructural continuo y bien fijado.</li>
          <li>Colocar placa de base adecuada para adhesivo.</li>
          <li>Respetar juntas de movimiento en perímetros y paños grandes.</li>
          <li>Usar adhesivo flexible, no mortero rígido, si el sistema lo indica.</li>
          <li>No transitar hasta el curado completo.</li>
        </ul>
        <div class="callout warn"><strong>La cerámica no perdona la flecha.</strong> Si el entrepiso flexiona, la pieza se despega o se fisura. El control es estructural, no de adhesivo.</div>

        <h2>Revoques y revestimientos de pared</h2>
        <ul>
          <li><strong>Revoque sobre placa cementicia:</strong> seguir el sistema del fabricante, con malla y puente de adherencia.</li>
          <li><strong>Yeso proyectado o enlucido:</strong> sobre placa de yeso, con imprimación.</li>
          <li><strong>Pintura:</strong> látex o esmalte según ambiente, sobre superficie curada y limpia.</li>
          <li><strong>Papel mural o revestimiento vinílico:</strong> sobre superficie lisa y sellada.</li>
          <li><strong>Cerámico en pared:</strong> sobre placa resistente a humedad o cementicia, con impermeabilización en duchas.</li>
        </ul>

        <h2>Baños: impermeabilización</h2>
        <p>Es la terminación más crítica. La secuencia típica:</p>
        <ol class="steps">
          <li><b>Base</b>Placa resistente a humedad o cementicia, fija y limpia.</li>
          <li><b>Impermeabilización</b>Membrana líquida o lámina en piso y paredes de ducha.</li>
          <li><b>Refuerzos</b>Malla en encuentros y esquinas.</li>
          <li><b>Prueba</b>Verificar estanqueidad antes de cubrir.</li>
          <li><b>Cerámico</b>Con adhesivo y pastina adecuados.</li>
          <li><b>Sellos</b>Elásticos en encuentros y con artefactos.</li>
        </ol>
        <div class="callout info"><strong>El agua no entra por el cerámico: entra por las juntas.</strong> La impermeabilización debajo es la verdadera barrera.</div>

        <h2>Pintura</h2>
        <ul>
          <li>Superficie seca, limpia y lijada.</li>
          <li>Imprimación adecuada al tipo de placa.</li>
          <li>Masilla de terminación curada y lijada.</li>
          <li>Dos manos de pintura, con tiempo de secado.</li>
          <li>Ventilación durante y después de aplicar.</li>
          <li>Protección de carpinterías y pisos.</li>
        </ul>

        <h2>Encuentros y juntas de movimiento</h2>
        <p>Los cambios de material y los paños grandes necesitan juntas que absorban movimiento:</p>
        <ul>
          <li>Encuentro placa–carpintería: sellador elástico.</li>
          <li>Encuentro piso–pared: zócalo o sellador.</li>
          <li>Paños cerámicos grandes: juntas de dilatación.</li>
          <li>Encuentro entre distintos sistemas: perfil o sellador.</li>
        </ul>

        <h2>Control de calidad de terminaciones</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Qué controlar</th></tr></thead>
          <tbody>
            <tr><td>Piso cerámico</td><td>Planeidad, adherencia, juntas alineadas, sin piezas huecas</td></tr>
            <tr><td>Pintura</td><td>Uniformidad, sin marcas, sin polvo</td></tr>
            <tr><td>Revoque</td><td>Planeidad, sin fisuras, adherencia</td></tr>
            <tr><td>Baño</td><td>Estanqueidad, pendientes, sellos</td></tr>
            <tr><td>Carpinterías</td><td>Apertura, cierre, sellos, niveles</td></tr>
          </tbody>
        </table>
      `,
      checklist: [
        "Entiendo que las terminaciones rígidas exigen control de flecha.",
        "Sé qué base necesita cada tipo de piso.",
        "Conozco la secuencia de impermeabilización de un baño.",
        "Respeto juntas de movimiento y sellos elásticos.",
        "Controlo planeidad, adherencia y estanqueidad."
      ],
      quiz: [
        { q: "¿Qué pasa si se coloca cerámica sobre un entrepiso que flexiona?", options: ["Nada", "Se despega o fisura", "Mejora la adherencia", "Se vuelve más resistente"], answer: 1, why: "La flecha diferencial genera tensiones que el cerámico rígido no absorbe." },
        { q: "¿Dónde está la verdadera barrera de agua en una ducha?", options: ["En el cerámico", "En la impermeabilización bajo el cerámico", "En la pintura", "En la pastina"], answer: 1, why: "El agua atraviesa juntas y pastinas; la membrana impermeable es la barrera real." },
        { q: "¿Qué se usa en el encuentro entre placa y carpintería?", options: ["Masilla rígida", "Sellador elástico", "Cinta de papel", "Nada"], answer: 1, why: "El sellador elástico absorbe el movimiento diferencial y evita fisuras." }
      ],
      exercise: "Diseñá la secuencia de terminación de un baño completo: paredes, piso, ducha, artefactos y sellos. Indicá en qué paso harías la prueba de estanqueidad."
    },
    {
      id: "sf-803",
      title: "Control de calidad y checklist de obra",
      duration: "22 min",
      type: "Calidad",
      summary: "Un sistema de controles por etapa que evita que los errores queden ocultos detrás de las placas.",
      content: `
        <h2>Calidad no es “que se vea bien”</h2>
        <p>En steel framing, la mayor parte de la calidad está oculta: anclajes, arriostramientos, aislación, barreras, tornillos. Cuando se ve el problema, ya es tarde y caro. Por eso el control se organiza por <strong>etapas</strong>, con puntos de inspección antes de cerrar.</p>

        <h2>Puntos de inspección</h2>
        <table>
          <thead><tr><th>Etapa</th><th>Qué se inspecciona</th><th>Quién firma</th></tr></thead>
          <tbody>
            <tr><td>Fundación</td><td>Nivel, cota, anclajes, drenaje</td><td>Director de obra</td></tr>
            <tr><td>Replanteo</td><td>Ejes, escuadra, diagonales</td><td>Director / capataz</td></tr>
            <tr><td>Soleras</td><td>Alineación, anclajes, barrera de humedad</td><td>Capataz</td></tr>
            <tr><td>Muros</td><td>Aplomado, escuadra, uniones, arriostramiento</td><td>Director / capataz</td></tr>
            <tr><td>Entrepiso</td><td>Nivel, bloqueos, tablero, huecos</td><td>Director</td></tr>
            <tr><td>Cubierta</td><td>Correas, arriostramiento, fijaciones, encuentros</td><td>Director</td></tr>
            <tr><td>Instalaciones</td><td>Pasos, pruebas, sellos</td><td>Instaladores + director</td></tr>
            <tr><td>Envolvente</td><td>Barreras, aislación, continuidad</td><td>Director</td></tr>
            <tr><td>Placas</td><td>Fijaciones, juntas, planeidad</td><td>Capataz</td></tr>
            <tr><td>Terminaciones</td><td>Estanqueidad, pintura, carpinterías</td><td>Director</td></tr>
          </tbody>
        </table>

        <h2>El checklist como herramienta, no como trámite</h2>
        <p>Un checklist sirve si:</p>
        <ul>
          <li>Se completa en obra, no en la oficina.</li>
          <li>Tiene fecha, responsable y observaciones.</li>
          <li>Genera acciones cuando algo no cumple.</li>
          <li>Se archiva con fotos.</li>
          <li>Se revisa antes de pasar a la etapa siguiente.</li>
        </ul>

        <h2>No conformidades</h2>
        <p>Cuando un control falla, se abre una no conformidad:</p>
        <ol class="steps">
          <li><b>Identificar</b>Qué pieza, qué sector, qué norma o plano no se cumple.</li>
          <li><b>Evaluar</b>Impacto estructural, funcional o estético.</li>
          <li><b>Consultar</b>Al proyectista si afecta estructura o envolvente.</li>
          <li><b>Corregir</b>Con el detalle aprobado.</li>
          <li><b>Verificar</b>Que la corrección cumple.</li>
          <li><b>Registrar</b>Foto, fecha, responsable y cierre.</li>
        </ol>

        <h2>Controles críticos que no se negocian</h2>
        <ul>
          <li>Anclajes a fundación completos y firmes.</li>
          <li>Aplomado y escuadra de muros.</li>
          <li>Arriostramiento antes de retirar provisional.</li>
          <li>Continuidad de barreras de agua y aire.</li>
          <li>Aislación sin huecos ni compresión.</li>
          <li>Pasos de instalaciones dentro de límites y sellados.</li>
          <li>Fijación de placas estructurales según cálculo.</li>
        </ul>

        <h2>Registro fotográfico</h2>
        <p>La foto es la prueba más simple y económica. Fotografiar:</p>
        <ul>
          <li>Anclajes antes de tapar.</li>
          <li>Arriostramientos y uniones.</li>
          <li>Pasos de instalaciones y sellos.</li>
          <li>Barreras y aislación.</li>
          <li>Cada no conformidad y su corrección.</li>
        </ul>

        <h2>Recepción de la obra</h2>
        <p>Antes de la entrega, recorrer con el cliente y verificar:</p>
        <ul>
          <li>Funcionamiento de puertas y ventanas.</li>
          <li>Estanqueidad de baños y cubierta.</li>
          <li>Instalaciones probadas y certificadas.</li>
          <li>Terminaciones sin defectos visibles.</li>
          <li>Documentación completa y garantías.</li>
        </ul>
      `,
      checklist: [
        "Tengo puntos de inspección definidos por etapa.",
        "Uso el checklist en obra, con fecha y responsable.",
        "Registro no conformidades y sus correcciones.",
        "Conozco los controles críticos que no se negocian.",
        "Documento con fotos las etapas ocultas."
      ],
      quiz: [
        { q: "¿Cuándo se controla la calidad de los anclajes?", options: ["Al final de la obra", "Antes de tapar la etapa", "Cuando el cliente se queja", "Nunca"], answer: 1, why: "Los anclajes quedan ocultos; se controlan antes de cerrar la etapa." },
        { q: "¿Qué es una no conformidad?", options: ["Un error de pintura", "Un incumplimiento respecto de plano, norma o especificación", "Una reunión de obra", "Un tipo de tornillo"], answer: 1, why: "Es un incumplimiento que debe evaluarse, corregirse y registrarse." },
        { q: "¿Para qué sirve el registro fotográfico?", options: ["Para redes sociales", "Como prueba de etapas ocultas y correcciones", "Para vender la casa", "No sirve"], answer: 1, why: "Documenta lo que luego queda tapado y respalda el control de calidad." }
      ],
      exercise: "Armá un checklist de 20 puntos para la etapa de montaje de muros, con columnas de cumple/no cumple, observaciones y responsable."
    },
    {
      id: "sf-804",
      title: "Metrado, presupuesto y compras",
      duration: "28 min",
      type: "Gestión",
      summary: "Cómo pasar de los planos a una lista de materiales y a un presupuesto que no se quede corto.",
      content: `
        <h2>Del plano al número</h2>
        <p>El metrado es la traducción de los planos a cantidades. Un metrado incompleto genera compras de urgencia, desperdicio y sobrecostos. En steel framing, los rubros que más se subestiman son tornillería, anclajes, selladores, aislación y refuerzos.</p>

        <h2>Partidas principales</h2>
        <table>
          <thead><tr><th>Partida</th><th>Unidad</th><th>Qué incluye</th></tr></thead>
          <tbody>
            <tr><td>Movimiento de suelos y platea</td><td>m² / m³</td><td>Excavación, relleno, hormigón, armadura, membrana</td></tr>
            <tr><td>Perfilería</td><td>ml / unidad</td><td>Soleras, montantes, vigas, correas, refuerzos</td></tr>
            <tr><td>Tornillería y anclajes</td><td>unidad</td><td>Tornillos de perfiles, placas, anclajes, clips</td></tr>
            <tr><td>Placas</td><td>m²</td><td>Exteriores, interiores, RH, RF</td></tr>
            <tr><td>Aislación</td><td>m²</td><td>Térmica, acústica, barreras</td></tr>
            <tr><td>Impermeabilización</td><td>m²</td><td>Membranas, selladores, cintas</td></tr>
            <tr><td>Instalaciones</td><td>global / punto</td><td>Electricidad, sanitaria, gas, HVAC</td></tr>
            <tr><td>Terminaciones</td><td>m²</td><td>Pisos, revoques, pintura, cerámicos</td></tr>
            <tr><td>Mano de obra</td><td>m² / hora</td><td>Montaje, instalaciones, terminaciones</td></tr>
            <tr><td>Equipos y andamios</td><td>global</td><td>Alquiler, transporte, izado</td></tr>
          </tbody>
        </table>

        <h2>Ejemplo de metrado de muros</h2>
        <p>Para un muro de 4,00 m de largo y 2,60 m de alto con montantes cada 0,40 m:</p>
        <ul>
          <li>Superficie: 4,00 × 2,60 = <strong>10,4 m²</strong>.</li>
          <li>Montantes: 4,00 / 0,40 = 10 espacios → <strong>11 montantes</strong> (incluye extremos).</li>
          <li>Soleras: 2 × 4,00 = <strong>8,0 ml</strong> (más desperdicio).</li>
          <li>Placas: 10,4 m² por cara; dos caras = <strong>20,8 m²</strong>.</li>
          <li>Aislación: <strong>10,4 m²</strong>.</li>
          <li>Tornillos de placa: según separación; estimar por m² y agregar 10–15 %.</li>
        </ul>
        <div class="callout info"><strong>Siempre sumá desperdicio:</strong> cortes, errores, piezas dañadas y reposición. Un 5–10 % en perfiles y 10–15 % en placas y tornillos es una referencia habitual, pero depende de la complejidad.</div>

        <h2>Cómo presupuestar</h2>
        <ol class="steps">
          <li><b>Metrado</b>Cantidades por partida, con unidad clara.</li>
          <li><b>Precios unitarios</b>Material + mano de obra + equipos + desperdicio.</li>
          <li><b>Costos indirectos</b>Dirección, permisos, seguros, limpieza, imprevistos.</li>
          <li><b>Margen</b>Beneficio e impuestos según corresponda.</li>
          <li><b>Curva de inversión</b>Cuánto se gasta en cada etapa.</li>
          <li><b>Control</b>Comparar comprado vs. consumido vs. presupuestado.</li>
        </ol>

        <h2>Errores que encarecen la obra</h2>
        <table>
          <thead><tr><th>Error</th><th>Impacto</th></tr></thead>
          <tbody>
            <tr><td>No metrar tornillería</td><td>Compras de urgencia y sobreprecio</td></tr>
            <tr><td>Olvidar refuerzos y dinteles</td><td>Falta de material en pleno montaje</td></tr>
            <tr><td>No prever desperdicio</td><td>Compras adicionales</td></tr>
            <tr><td>Cambios sin presupuesto</td><td>Pérdida de margen</td></tr>
            <tr><td>No controlar consumo</td><td>Desvío invisible</td></tr>
            <tr><td>Comprar por “aproximado”</td><td>Faltantes y sobrantes</td></tr>
          </tbody>
        </table>

        <h2>Compras y recepción</h2>
        <ul>
          <li>Comprar con la lista del metrado y el plano de taller.</li>
          <li>Verificar cantidades, espesores y recubrimiento al recibir.</li>
          <li>Separar por etapa y por panel cuando sea posible.</li>
          <li>Guardar fichas técnicas y remitos.</li>
          <li>Registrar faltantes y reclamos.</li>
        </ul>

        <h2>Control de costos en obra</h2>
        <p>Un tablero simple con tres columnas —presupuestado, comprado y consumido— permite detectar desvíos antes de que sean graves. Revisarlo semanalmente es más útil que un informe perfecto al final.</p>
      `,
      checklist: [
        "Sé metrar muros, placas, aislación y tornillería.",
        "Incluyo desperdicio y refuerzos en las cantidades.",
        "Presupuesto con precios unitarios y costos indirectos.",
        "Controlo comprado vs. consumido vs. presupuestado.",
        "Verifico materiales al recibir y guardo fichas."
      ],
      quiz: [
        { q: "Para un muro de 4,00 m con montantes cada 0,40 m, ¿cuántos montantes se necesitan incluyendo extremos?", options: ["10", "11", "8", "12"], answer: 1, why: "4,00 / 0,40 = 10 espacios, más el montante del extremo final = 11." },
        { q: "¿Por qué se agrega desperdicio al metrado?", options: ["Para inflar el precio", "Para cubrir cortes, errores y reposiciones", "Porque lo exige la norma", "No se agrega"], answer: 1, why: "El desperdicio cubre cortes, piezas dañadas y reposiciones reales de obra." },
        { q: "¿Qué columna permite detectar desvíos de costo?", options: ["Solo el presupuesto", "Comparar presupuestado, comprado y consumido", "El color de la factura", "La fecha de pago"], answer: 1, why: "La comparación de las tres columnas muestra dónde se desvía el consumo." }
      ],
      exercise: "Metrá un módulo de 3,00 x 3,00 m con cuatro muros de 2,60 m de alto, una puerta y una ventana. Calculá perfiles, placas, aislación y tornillos con 10 % de desperdicio."
    },
    {
      id: "sf-805",
      title: "Proyecto final: vivienda de 60 m²",
      duration: "40 min",
      type: "Proyecto",
      summary: "Integrá todo el curso en un proyecto completo: programa, estructura, envolvente, instalaciones, presupuesto y plan de obra.",
      diagram: "wallElevation",
      content: `
        <h2>El desafío</h2>
        <p>Proyectar una vivienda unifamiliar de <strong>60 m²</strong> en steel framing, de una planta, para un clima templado. El objetivo no es un proyecto ejecutivo firmado, sino un <strong>expediente integrador</strong> que demuestre que podés tomar decisiones coherentes y documentarlas.</p>

        <h2>Programa</h2>
        <table>
          <thead><tr><th>Ambiente</th><th>Superficie aproximada</th><th>Observaciones</th></tr></thead>
          <tbody>
            <tr><td>Living-comedor</td><td>18 m²</td><td>Integrado con cocina</td></tr>
            <tr><td>Cocina</td><td>7 m²</td><td>Ventilación y extracción</td></tr>
            <tr><td>Dormitorio 1</td><td>11 m²</td><td>Placard</td></tr>
            <tr><td>Dormitorio 2</td><td>9 m²</td><td>Placard</td></tr>
            <tr><td>Baño</td><td>4 m²</td><td>Impermeabilización completa</td></tr>
            <tr><td>Circulación</td><td>5 m²</td><td>Acceso y distribución</td></tr>
            <tr><td>Lavadero</td><td>3 m²</td><td>Acceso exterior</td></tr>
            <tr><td>Muros y tabiques</td><td>3 m²</td><td>Espesores</td></tr>
          </tbody>
        </table>
        <p>Total aproximado: <strong>60 m²</strong>. Ajustá el programa según tu criterio y justificá los cambios.</p>

        <h2>Etapas del proyecto</h2>
        <ol class="steps">
          <li><b>1. Programa y planta</b>Distribución, circulaciones, orientación y aberturas. Planta amoblada a escala.</li>
          <li><b>2. Estructura</b>Definición de muros portantes, luces, separación de montantes, dinteles y arriostramientos. Planta estructural con ejes y paneles codificados.</li>
          <li><b>3. Fundación</b>Platea o vigas, nivel, anclajes y barrera de humedad. Planta y corte de fundación.</li>
          <li><b>4. Envolvente</b>Composición de muros, cubierta, aislación, barreras y carpinterías. Cortes de detalle.</li>
          <li><b>5. Instalaciones</b>Electricidad, sanitaria, gas y ventilación coordinadas con la estructura.</li>
          <li><b>6. Presupuesto</b>Metrado por partidas, precios unitarios y curva de inversión.</li>
          <li><b>7. Plan de obra</b>Secuencia, duración, equipos, personal y controles.</li>
          <li><b>8. Calidad y seguridad</b>Checklists, puntos de inspección y plan de riesgos.</li>
        </ol>

        <h2>Entregables mínimos</h2>
        <table>
          <thead><tr><th>Documento</th><th>Contenido</th></tr></thead>
          <tbody>
            <tr><td>Planta arquitectónica</td><td>Escala 1:50, cotas, aberturas, amoblamiento</td></tr>
            <tr><td>Planta estructural</td><td>Ejes, paneles, perfiles, arriostramientos</td></tr>
            <tr><td>Corte de fundación</td><td>Platea, anclajes, barrera de humedad</td></tr>
            <tr><td>Corte de muro</td><td>Capas, aislación, barreras, placas</td></tr>
            <tr><td>Detalle de cubierta</td><td>Cabios, correas, chapa, aislación, encuentros</td></tr>
            <tr><td>Plano de instalaciones</td><td>Recorridos y pasos coordinados</td></tr>
            <tr><td>Memoria descriptiva</td><td>Decisiones, materiales, criterios</td></tr>
            <tr><td>Metrado y presupuesto</td><td>Partidas, cantidades, precios</td></tr>
            <tr><td>Plan de obra</td><td>Etapas, plazos, controles</td></tr>
          </tbody>
        </table>

        <h2>Criterios de evaluación</h2>
        <ul>
          <li><strong>Coherencia:</strong> la estructura, la envolvente y las instalaciones no se contradicen.</li>
          <li><strong>Continuidad:</strong> las cargas y las barreras tienen un camino completo.</li>
          <li><strong>Documentación:</strong> cada decisión está justificada y medida.</li>
          <li><strong>Viabilidad:</strong> los materiales existen en el mercado local y el presupuesto es realista.</li>
          <li><strong>Seguridad:</strong> el plan contempla los riesgos del montaje.</li>
        </ul>

        <div class="callout gold"><strong>Consejo:</strong> empezá por la planta y la estructura, y no avances a la envolvente hasta que las luces y los muros estén resueltos. Cambiar la estructura al final obliga a rehacer todo.</div>

        <h2>Checklist de cierre del curso</h2>
        <ol>
          <li>¿Puedo explicar el sistema completo sin mirar apuntes?</li>
          <li>¿Sé identificar perfiles, tornillos y placas?</li>
          <li>¿Entiendo cómo se calcula un dintel y un entrepiso?</li>
          <li>¿Puedo replantear y controlar escuadra?</li>
          <li>¿Sé montar un muro y verificar su aplomado?</li>
          <li>¿Puedo resolver la envolvente y los puentes térmicos?</li>
          <li>¿Coordino instalaciones antes de cerrar?</li>
          <li>¿Tengo un sistema de control de calidad?</li>
          <li>¿Puedo metrar y presupuestar?</li>
          <li>¿Tengo un proyecto integrador documentado?</li>
        </ol>
        <p>Si respondiste sí a la mayoría, ya tenés una base profesional sólida. El siguiente paso es la práctica supervisada en obra y la consulta a profesionales matriculados para cada proyecto real.</p>
      `,
      checklist: [
        "Definí el programa y la planta de la vivienda.",
        "Resolví la estructura con ejes, paneles y dinteles.",
        "Documenté fundación, envolvente y cubierta.",
        "Coordiné las instalaciones con la estructura.",
        "Armé metrado, presupuesto y plan de obra.",
        "Revisé coherencia y continuidad de todo el proyecto."
      ],
      quiz: [
        { q: "¿Cuál es el primer paso del proyecto integrador?", options: ["Comprar materiales", "Definir programa y planta", "Elegir pintura", "Montar la cubierta"], answer: 1, why: "El programa y la planta definen todo lo demás: estructura, instalaciones y presupuesto." },
        { q: "¿Qué significa coherencia en el proyecto?", options: ["Que sea bonito", "Que estructura, envolvente e instalaciones no se contradigan", "Que tenga muchos planos", "Que sea barato"], answer: 1, why: "La coherencia implica que las decisiones de cada disciplina son compatibles entre sí." },
        { q: "¿Por qué no conviene cambiar la estructura al final?", options: ["Porque es ilegal", "Porque obliga a rehacer envolvente, instalaciones y presupuesto", "Porque cambia el color", "Porque no se puede"], answer: 1, why: "La estructura condiciona todo; cambiarla tarde genera retrabajo en cadena." }
      ],
      exercise: "Desarrollá el proyecto completo de 60 m² con los ocho entregables. Empezá por la planta y la estructura, y avanzá en el orden propuesto. Al final, escribí una memoria de dos páginas justificando tus decisiones."
    }
  ]
});
