/* Módulo 7 — Envolvente e instalaciones */
window.COURSE.modules.push({
  id: "m7",
  title: "Envolvente e instalaciones",
  goal: "Cerrar la estructura con una envolvente que controle agua, aire, vapor, calor y ruido, coordinando las instalaciones.",
  lessons: [
    {
      id: "sf-701",
      title: "Control de agua, aire y vapor",
      duration: "28 min",
      type: "Envolvente",
      summary: "Una pared no es una barrera: es un sistema de capas con funciones distintas. Si el orden o la continuidad fallan, aparece humedad.",
      diagram: "wallPlan",
      content: `
        <h2>Las cuatro funciones de la envolvente</h2>
        <p>Una envolvente bien resuelta controla cuatro cosas al mismo tiempo:</p>
        <table>
          <thead><tr><th>Función</th><th>Qué controla</th><th>Elemento típico</th></tr></thead>
          <tbody>
            <tr><td>Agua líquida</td><td>Lluvia, nieve, salpicaduras</td><td>Revestimiento exterior, membrana, goterones, sellos</td></tr>
            <tr><td>Aire</td><td>Infiltraciones y fugas</td><td>Barrera de aire continua, cintas, selladores</td></tr>
            <tr><td>Vapor</td><td>Difusión de humedad desde el interior</td><td>Barrera o retardador de vapor según clima</td></tr>
            <tr><td>Calor</td><td>Pérdidas y ganancias térmicas</td><td>Aislación continua y entre montantes</td></tr>
          </tbody>
        </table>
        <p>El error clásico es pensar que “una membrana lo hace todo”. Cada capa tiene una función y una posición. Cambiar el orden puede crear condensación dentro del muro.</p>

        <h2>El principio: secar hacia afuera, no hacia adentro</h2>
        <p>En climas fríos, el vapor de agua generado adentro (cocina, baño, respiración) tiende a moverse hacia el exterior. Si encuentra una capa fría e impermeable, condensa. Por eso:</p>
        <ul>
          <li>La barrera de vapor se ubica del lado cálido, con continuidad.</li>
          <li>Las capas exteriores deben permitir el secado.</li>
          <li>La ventilación de cámaras y cubiertas ayuda a evacuar humedad.</li>
          <li>En climas cálidos y húmedos, el criterio puede invertirse: lo define el proyecto y la norma.</li>
        </ul>
        <div class="callout info"><strong>No copies detalles de otro clima.</strong> La posición de la barrera de vapor depende de la zona bioambiental, el uso del edificio y el sistema de climatización. Es una decisión de proyecto.</div>

        <h2>Continuidad: la palabra clave</h2>
        <p>Una barrera con un solo agujero deja de funcionar como barrera. Los puntos donde se corta la continuidad son:</p>
        <ul>
          <li>Encuentro de muro con platea.</li>
          <li>Encuentro de muro con cubierta.</li>
          <li>Marcos de puertas y ventanas.</li>
          <li>Pasos de caños, cables y conductos.</li>
          <li>Encuentros entre paneles y esquinas.</li>
          <li>Uniones de la membrana (solapes y cintas).</li>
        </ul>
        <p>Cada uno de esos puntos necesita un detalle: cinta compatible, sellador, membrana autoadhesiva, pieza de transición o espuma de sellado.</p>

        <h2>El encuentro con la platea</h2>
        <p>Es el punto más crítico por la humedad ascendente y el lavado. Un detalle típico incluye:</p>
        <ol class="steps">
          <li><b>Platea elevada</b>Por encima del terreno y con pendiente hacia afuera.</li>
          <li><b>Barrera de humedad</b>Bajo la solera, continua.</li>
          <li><b>Zócalo o membrana</b>Que suba por el borde del muro y se solape con la barrera exterior.</li>
          <li><b>Sellado</b>De la unión entre membrana y platea.</li>
          <li><b>Protección mecánica</b>Del zócalo contra golpes y salpicaduras.</li>
        </ol>

        <h2>Ventanas y puertas</h2>
        <p>Una abertura es una interrupción de todas las capas. La secuencia correcta suele ser:</p>
        <ul>
          <li>Preparar la abertura con la holgura y el refuerzo previstos.</li>
          <li>Colocar el marco nivelado y aplomado.</li>
          <li>Sellar la unión interior con barrera de aire.</li>
          <li>Resolver el escurrimiento exterior con membrana y goterón.</li>
          <li>Aislar el espacio entre marco y estructura sin comprimir.</li>
          <li>Verificar que el agua que entre pueda salir.</li>
        </ul>
        <div class="callout warn"><strong>El agua entra por arriba y por los costados, y sale por abajo.</strong> Si el alféizar no tiene pendiente ni goterón, el agua vuelve al muro.</div>

        <h2>Pruebas y verificación</h2>
        <ul>
          <li>Revisión visual de continuidad antes de cerrar.</li>
          <li>Prueba de estanqueidad en ventanas cuando el proyecto lo exige.</li>
          <li>Control de sellos en pasos de instalaciones.</li>
          <li>Verificación de que las cámaras ventiladas tengan entrada y salida de aire.</li>
          <li>Registro fotográfico de cada encuentro antes de tapar.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <table>
          <thead><tr><th>Error</th><th>Consecuencia</th></tr></thead>
          <tbody>
            <tr><td>Barrera de vapor perforada y sin sellar</td><td>Condensación dentro del muro</td></tr>
            <tr><td>Membrana exterior mal solapada</td><td>Ingreso de agua por capilaridad</td></tr>
            <tr><td>Zócalo sin goterón</td><td>Humedad ascendente y manchas</td></tr>
            <tr><td>Sellador aplicado sobre superficie sucia</td><td>Desprendimiento y filtraciones</td></tr>
            <tr><td>Cámara sin ventilación</td><td>Humedad retenida y moho</td></tr>
          </tbody>
        </table>
      `,
      checklist: [
        "Puedo nombrar las cuatro funciones de la envolvente.",
        "Entiendo que la posición de la barrera de vapor depende del clima.",
        "Sé identificar los puntos donde se corta la continuidad.",
        "Conozco la secuencia de sellado de una ventana.",
        "Registro fotográficamente los encuentros antes de cerrar."
      ],
      quiz: [
        { q: "¿Qué controla una barrera de aire?", options: ["El paso de agua líquida", "Las infiltraciones y fugas de aire", "La radiación solar", "El peso de la estructura"], answer: 1, why: "La barrera de aire limita las fugas que arrastran humedad y reducen el rendimiento térmico." },
        { q: "¿Dónde suele ubicarse la barrera de vapor en climas fríos?", options: ["Del lado exterior", "Del lado cálido, con continuidad", "En la cubierta solamente", "No se usa"], answer: 1, why: "En climas fríos se ubica del lado cálido para evitar condensación dentro del muro." },
        { q: "¿Por qué es crítico el encuentro de la ventana con el muro?", options: ["Porque es decorativo", "Porque interrumpe todas las capas y es el punto típico de filtración", "Porque pesa más", "Porque cambia el color"], answer: 1, why: "La abertura corta barreras y aislación; el sellado y el escurrimiento definen la estanqueidad." }
      ],
      exercise: "Dibujá el detalle de una ventana en corte: marco, aislación, barrera interior, membrana exterior, alféizar con pendiente y goterón. Marcá por dónde escurre el agua."
    },
    {
      id: "sf-702",
      title: "Aislación térmica y puentes térmicos",
      duration: "28 min",
      type: "Envolvente",
      summary: "El acero conduce calor. Aislar entre montantes no alcanza: hay que resolver la continuidad de la aislación y los encuentros.",
      diagram: "thermalBridge",
      content: `
        <h2>El problema del acero</h2>
        <p>El acero tiene una conductividad térmica muy alta comparada con el aislante. Un montante de acero que atraviesa la aislación funciona como un puente: el calor lo usa para pasar de un lado al otro. El resultado es una superficie interior más fría en las zonas de montante, mayor consumo y riesgo de condensación.</p>
        <p>Por eso en steel framing la aislación no se resuelve solo “rellenando la cámara”: se necesita una <strong>capa continua</strong> por fuera de los montantes o un sistema que reduzca el puente.</p>

        <h2>Soluciones habituales</h2>
        <table>
          <thead><tr><th>Solución</th><th>Cómo actúa</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Aislación entre montantes</td><td>Rellena la cámara</td><td>No elimina el puente del acero</td></tr>
            <tr><td>Aislación exterior continua</td><td>Cubre los montantes por fuera</td><td>Requiere revestimiento y fijación adecuados</td></tr>
            <tr><td>Perfil con rotura de puente</td><td>Separa el alma conductora</td><td>Disponibilidad y costo</td></tr>
            <tr><td>Doble montante con cámara</td><td>Reduce la continuidad del acero</td><td>Más espesor y costo</td></tr>
            <tr><td>Placa con aislante incorporado</td><td>Aporta capa continua</td><td>Verificar espesor y desempeño</td></tr>
          </tbody>
        </table>

        <h2>Materiales de aislación</h2>
        <ul>
          <li><strong>Lana mineral (vidrio o roca):</strong> buena aislación, incombustible, permeable al vapor; ideal en cámaras.</li>
          <li><strong>Poliestireno expandido (EPS):</strong> liviano y económico; puede usarse en placas continuas.</li>
          <li><strong>Poliestireno extruido (XPS):</strong> resistente a la humedad; útil en sectores húmedos.</li>
          <li><strong>Poliuretano (PU):</strong> alto desempeño por espesor; requiere protección y cuidado ambiental.</li>
          <li><strong>Espumas proyectadas:</strong> sellan y aíslan; deben aplicarse con control de espesor y compatibilidad.</li>
        </ul>
        <p>La elección depende del clima, del presupuesto, del comportamiento al fuego y de la permeabilidad al vapor del conjunto.</p>

        <h2>Reglas de colocación</h2>
        <ul>
          <li>Cortar el aislante a la medida de la cámara, sin comprimirlo.</li>
          <li>Evitar huecos entre el aislante y los montantes.</li>
          <li>Cubrir detrás de marcos, cajas y encuentros.</li>
          <li>No interrumpir la capa continua en esquinas ni en el encuentro con cubierta.</li>
          <li>Mantener la ventilación donde el sistema la prevea.</li>
          <li>Usar guantes, gafas y protección respiratoria al manipular lana mineral.</li>
        </ul>

        <h2>Puentes térmicos en los encuentros</h2>
        <p>Además de los montantes, hay puntos donde la aislación se corta:</p>
        <table>
          <thead><tr><th>Encuentro</th><th>Riesgo</th><th>Medida</th></tr></thead>
          <tbody>
            <tr><td>Muro con platea</td><td>Puente y humedad ascendente</td><td>Aislación perimetral y barrera de humedad</td></tr>
            <tr><td>Muro con entrepiso</td><td>Continuidad interrumpida</td><td>Aislación y banda en el borde</td></tr>
            <tr><td>Muro con cubierta</td><td>Encuentro frío y filtraciones</td><td>Aislación continua y sello</td></tr>
            <tr><td>Marcos de aberturas</td><td>Marco frío y condensación</td><td>Aislación perimetral y rotura de puente</td></tr>
            <tr><td>Esquinas</td><td>Superficie fría y moho</td><td>Aislación adicional y continuidad</td></tr>
          </tbody>
        </table>

        <div class="callout gold"><strong>Cómo se nota un puente térmico:</strong> manchas de humedad o moho en esquinas, en el perímetro de ventanas o en líneas verticales coincidentes con montantes; superficies frías al tacto; mayor consumo de calefacción. Si aparece, se diagnostica antes de pintar.</div>

        <h2>Verificación térmica</h2>
        <p>La norma aplicable (por ejemplo IRAM 11604/11605 en Argentina) permite verificar la transmitancia y el riesgo de condensación. El proyecto debe incluir:</p>
        <ul>
          <li>Composición de cada cerramiento con espesores y materiales.</li>
          <li>Transmitancia térmica calculada.</li>
          <li>Verificación de condensación superficial e intersticial.</li>
          <li>Tratamiento de puentes térmicos.</li>
          <li>Datos de carpinterías y vidrios.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Comprimir el aislante para que “entre”.</li>
          <li>Dejar la cámara a medio llenar.</li>
          <li>Olvidar la aislación detrás de marcos y cajas.</li>
          <li>Interrumpir la capa continua en el encuentro con cubierta.</li>
          <li>Usar barrera de vapor en el lado equivocado.</li>
          <li>No ventilar la cámara cuando el sistema lo requiere.</li>
        </ul>
      `,
      checklist: [
        "Entiendo por qué el acero genera puentes térmicos.",
        "Conozco al menos tres soluciones para reducirlos.",
        "Sé colocar el aislante sin comprimirlo ni dejar huecos.",
        "Identifico los encuentros donde se corta la aislación.",
        "Sé que la verificación térmica se documenta en el proyecto."
      ],
      quiz: [
        { q: "¿Por qué aislar solo entre montantes no es suficiente?", options: ["Porque el aislante es caro", "Porque el acero sigue conduciendo calor por los montantes", "Porque no cabe", "Porque no aísla nada"], answer: 1, why: "Los montantes de acero forman puentes térmicos que la aislación de la cámara no interrumpe." },
        { q: "¿Qué indica una mancha de moho en línea vertical sobre un muro?", options: ["Que hay un caño roto siempre", "Posible puente térmico en un montante", "Que la pintura es vieja", "Que falta pintura"], answer: 1, why: "La superficie fría sobre el montante condensa y favorece moho; es un signo típico de puente térmico." },
        { q: "¿Cómo se debe colocar el aislante en la cámara?", options: ["Comprimido para que entre", "Ajustado a la medida, sin comprimir ni dejar huecos", "Solo en el centro", "Suelto"], answer: 1, why: "Comprimir reduce el espesor efectivo; los huecos generan convección y pérdida de rendimiento." }
      ],
      exercise: "Elegí un muro de tu vivienda y escribí su composición capa por capa. Marcá dónde hay acero continuo y proponé una medida para reducir el puente térmico."
    },
    {
      id: "sf-703",
      title: "Placas exteriores y fachadas",
      duration: "26 min",
      type: "Envolvente",
      summary: "Qué placas se usan afuera, cómo se fijan y cómo se termina una fachada que dure y no se fisure.",
      content: `
        <h2>La placa exterior no es solo terminación</h2>
        <p>En un muro de steel framing, la placa exterior puede cumplir varias funciones a la vez:</p>
        <ul>
          <li><strong>Estructural:</strong> actuar como diafragma y resistir corte.</li>
          <li><strong>Base de terminación:</strong> recibir revoque, pintura o revestimiento.</li>
          <li><strong>Protección:</strong> colaborar con la barrera de agua y el impacto.</li>
          <li><strong>Superficie:</strong> dar planeidad y continuidad.</li>
        </ul>
        <p>El tipo de placa debe corresponder a la función. Una placa de yeso común no es apta para exterior; una placa cementicia o un tablero estructural tienen usos y fijaciones específicos.</p>

        <h2>Tipos frecuentes</h2>
        <table>
          <thead><tr><th>Placa / tablero</th><th>Uso</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Placa cementicia</td><td>Exterior, base de revoque o pintura</td><td>Fijación, juntas y sellado; consultar el sistema</td></tr>
            <tr><td>Tablero de OSB</td><td>Diafragma estructural, base de fachada</td><td>Protección contra humedad durante la obra</td></tr>
            <tr><td>Tablero de yeso resistente a humedad</td><td>Interiores húmedos, no exposición directa</td><td>No es para exterior sin protección</td></tr>
            <tr><td>Placa de fibrocemento</td><td>Fachadas y sectores húmedos</td><td>Seguir el sistema del fabricante</td></tr>
            <tr><td>Siding / revestimiento</td><td>Terminación exterior ventilada</td><td>Permitir drenaje y ventilación</td></tr>
          </tbody>
        </table>

        <h2>Fijación</h2>
        <p>La fijación depende de la placa y del perfil. En general:</p>
        <ul>
          <li>Tornillos autoperforantes con cabeza y rosca adecuadas.</li>
          <li>Separación perimetral y en el campo según el fabricante.</li>
          <li>Distancia al borde de la placa respetada.</li>
          <li>Juntas apoyadas sobre montantes o refuerzos.</li>
          <li>Trabas alternadas entre filas.</li>
          <li>No atornillar sobre placas dañadas o húmedas.</li>
        </ul>
        <div class="callout info"><strong>La placa estructural forma parte del cálculo:</strong> cambiar su espesor, tipo o separación de tornillos puede alterar la resistencia del muro. Cualquier cambio se consulta.</div>

        <h2>Juntas y terminación</h2>
        <p>Una fachada se fisura en las juntas si no se resuelven correctamente. El sistema típico incluye:</p>
        <ol class="steps">
          <li><b>Separación de placas</b>La junta prevista por el fabricante (no “bien cerrada”).</li>
          <li><b>Cinta y masilla</b>Compatible con el tipo de placa y exposición.</li>
          <li><b>Malla en esquinas</b>Refuerzo en encuentros y ángulos.</li>
          <li><b>Imprimación</b>Antes de la terminación final.</li>
          <li><b>Terminación</b>Revoque, pintura o revestimiento según sistema.</li>
        </ol>
        <p>En exterior, la junta debe permitir pequeños movimientos y resistir agua. No se usa la misma masilla que en interior sin verificar compatibilidad.</p>

        <h2>Fachada ventilada</h2>
        <p>Un sistema de fachada ventilada deja una cámara de aire entre el revestimiento y la placa, con entrada y salida de aire. Ventajas:</p>
        <ul>
          <li>Evacua humedad.</li>
          <li>Reduce puentes térmicos si se combina con aislación continua.</li>
          <li>Protege la placa de la lluvia directa.</li>
          <li>Permite revestimientos livianos y desmontables.</li>
        </ul>
        <p>Requiere una estructura de soporte (omega o montantes secundarios), fijaciones correctas y detalles de drenaje.</p>

        <h2>Control de calidad de fachada</h2>
        <table>
          <thead><tr><th>Control</th><th>Criterio</th></tr></thead>
          <tbody>
            <tr><td>Placa correcta</td><td>Tipo y espesor según proyecto</td></tr>
            <tr><td>Fijaciones</td><td>Tipo, cantidad y separación</td></tr>
            <tr><td>Juntas</td><td>Apoyadas, trabadas y tratadas</td></tr>
            <tr><td>Encuentros</td><td>Sellados y con drenaje</td></tr>
            <tr><td>Planeidad</td><td>Dentro de tolerancia para la terminación</td></tr>
            <tr><td>Protección</td><td>Sin humedad ni daños antes de terminar</td></tr>
          </tbody>
        </table>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Usar placa interior en exterior.</li>
          <li>Atornillar sin respetar bordes y separación.</li>
          <li>Dejar juntas sin apoyo.</li>
          <li>No sellar encuentros con carpinterías.</li>
          <li>Aplicar terminación sobre placa húmeda.</li>
          <li>Olvidar la cámara de drenaje en fachada ventilada.</li>
        </ul>
      `,
      checklist: [
        "Sé que la placa exterior puede cumplir función estructural.",
        "Conozco los tipos de placa y para qué sirve cada una.",
        "Respeto fijaciones, bordes y juntas del fabricante.",
        "Entiendo cómo funciona una fachada ventilada.",
        "Controlo planeidad, juntas y sellos antes de terminar."
      ],
      quiz: [
        { q: "¿Se puede usar una placa de yeso común en el exterior?", options: ["Sí, siempre", "No, no es apta para exposición exterior", "Solo si se pinta", "Solo en verano"], answer: 1, why: "La placa de yeso común no resiste la intemperie; se usan placas específicas para exterior." },
        { q: "¿Qué ventaja tiene una fachada ventilada?", options: ["Es más barata siempre", "Evacua humedad y protege la placa", "Elimina la necesidad de aislación", "No necesita fijaciones"], answer: 1, why: "La cámara ventilada permite evacuar humedad y protege la placa de la lluvia directa." },
        { q: "Si se cambia el espesor de la placa estructural, ¿qué hay que hacer?", options: ["Nada", "Consultar al proyectista porque afecta el cálculo", "Pintarla", "Agregar tornillos al azar"], answer: 1, why: "La placa estructural integra el diafragma; cambios de tipo o espesor afectan la resistencia." }
      ],
      exercise: "Compará dos sistemas de fachada (revoque sobre placa cementicia y fachada ventilada con siding) en una tabla: capas, ventajas, cuidados y costo relativo."
    },
    {
      id: "sf-704",
      title: "Instalaciones: electricidad, sanitaria, gas y HVAC",
      duration: "30 min",
      type: "Instalaciones",
      summary: "Coordinar los servicios con la estructura antes de cerrar. Pasos, refuerzos, sellos y seguridad.",
      content: `
        <h2>La regla de oro: coordinar antes de cerrar</h2>
        <p>En steel framing, las instalaciones atraviesan una estructura de chapa delgada con límites precisos. Si se ejecutan después de colocar placas, aparecen perforaciones no previstas, refuerzos improvisados y riesgos. La coordinación debe ocurrir en el proyecto y en la etapa previa al cierre.</p>

        <h2>Electricidad</h2>
        <p>Requisitos generales (siempre según reglamentación local y profesional habilitado):</p>
        <ul>
          <li>Caños y cajas fijados a la estructura, no a las placas.</li>
          <li>Pasos por montantes dentro de los límites permitidos.</li>
          <li>Protección mecánica de conductores donde corresponda.</li>
          <li>Continuidad de puesta a tierra y uniones equipotenciales.</li>
          <li>Separación de circuitos y protecciones diferenciales.</li>
          <li>Cajas y tableros accesibles y con espacio de trabajo.</li>
        </ul>
        <div class="callout warn"><strong>Nunca perforar un montante en cualquier lugar para pasar un caño.</strong> Los límites de perforación son parte del cálculo; si el paso no está previsto, se consulta.</div>

        <h2>Instalación sanitaria</h2>
        <ul>
          <li>Cañerías con pendiente y ventilación según proyecto.</li>
          <li>Pasos por perfiles con refuerzo si superan el límite.</li>
          <li>Protección contra condensación en caños de agua fría.</li>
          <li>Sellado de pasos en muros y pisos.</li>
          <li>Registros accesibles.</li>
          <li>Prueba de estanqueidad antes de cerrar.</li>
        </ul>
        <p>En baños y cocinas, la humedad es permanente: la barrera de agua y la ventilación son tan importantes como la cañería.</p>

        <h2>Gas</h2>
        <p>La instalación de gas es crítica para la seguridad y debe ejecutarla un <strong>gasista matriculado</strong> según la reglamentación vigente. Consideraciones:</p>
        <ul>
          <li>Materiales y uniones aprobados.</li>
          <li>Ventilación de ambientes y evacuación de productos de combustión.</li>
          <li>Distancias a materiales combustibles y a instalaciones eléctricas.</li>
          <li>Pruebas de hermeticidad y certificación.</li>
          <li>Llaves de paso accesibles.</li>
        </ul>
        <div class="callout warn"><strong>El gas no se improvisa.</strong> No se permiten uniones no habilitadas ni pasos sin protección. La habilitación y la prueba son obligatorias.</div>

        <h2>HVAC y ventilación</h2>
        <ul>
          <li>Conductos con dimensiones y recorridos coordinados.</li>
          <li>Retornos y filtros accesibles.</li>
          <li>Aislación de conductos en sectores no climatizados.</li>
          <li>Ventilación de ambientes húmedos y de combustión.</li>
          <li>Equipos apoyados en refuerzos, no en placas.</li>
          <li>Drenaje de condensado.</li>
        </ul>

        <h2>Pasos y sellos</h2>
        <p>Cada paso de instalación debe resolverse en tres niveles:</p>
        <ol class="steps">
          <li><b>Estructural</b>¿La perforación está permitida? ¿Necesita refuerzo?</li>
          <li><b>Aire y vapor</b>¿Cómo se sella para no cortar la barrera?</li>
          <li><b>Fuego</b>¿Requiere sello cortafuego según el sector?</li>
        </ol>

        <h2>Refuerzos para equipos</h2>
        <table>
          <thead><tr><th>Equipo</th><th>Refuerzo</th></tr></thead>
          <tbody>
            <tr><td>Termotanque / calefón</td><td>Base estructural y anclajes; ventilación</td></tr>
            <tr><td>Aire acondicionado split</td><td>Mensulas fijadas a montantes o refuerzo</td></tr>
            <tr><td>Extractor de cocina</td><td>Conducto y soporte según peso</td></tr>
            <tr><td>Tanque de agua</td><td>Estructura calculada y acceso</td></tr>
            <tr><td>Tablero eléctrico</td><td>Fijación a montantes y espacio reglamentario</td></tr>
          </tbody>
        </table>

        <h2>Secuencia recomendada</h2>
        <ol>
          <li>Planos de instalaciones coordinados con estructura.</li>
          <li>Pasos y refuerzos ejecutados durante el montaje.</li>
          <li>Instalación de caños y cajas antes del cierre.</li>
          <li>Pruebas de estanqueidad y continuidad.</li>
          <li>Sellado de pasos y barreras.</li>
          <li>Colocación de placas y terminaciones.</li>
          <li>Habilitación y certificados.</li>
        </ol>
      `,
      checklist: [
        "Coordino las instalaciones antes de cerrar placas.",
        "Conozco los límites de perforación de los montantes.",
        "Sé que gas y electricidad requieren instaladores habilitados.",
        "Resuelvo cada paso en tres niveles: estructural, aire/vapor y fuego.",
        "Preveo refuerzos para equipos pesados."
      ],
      quiz: [
        { q: "¿Qué se debe hacer antes de perforar un montante para un caño?", options: ["Perforar y luego ver", "Verificar que el paso esté permitido o consultar al proyectista", "Agrandar el agujero", "Cortar el montante"], answer: 1, why: "Las perforaciones tienen límites; si no están previstas, se consulta y se refuerza." },
        { q: "¿Quién debe ejecutar la instalación de gas?", options: ["Cualquier albañil", "Un gasista matriculado según reglamentación", "El pintor", "El cliente"], answer: 1, why: "La instalación de gas exige profesional habilitado, pruebas y certificación." },
        { q: "¿Qué tres aspectos se resuelven en un paso de instalación?", options: ["Color, forma y precio", "Estructural, aire/vapor y fuego", "Peso, marca y garantía", "Solo estético"], answer: 1, why: "Un paso debe verificar la estructura, la continuidad de barreras y la compartimentación de fuego." }
      ],
      exercise: "Para un baño completo, listá todos los pasos de instalación (agua, desagüe, ventilación, electricidad) y marcá cuáles deben quedar resueltos antes de colocar placas."
    },
    {
      id: "sf-705",
      title: "Fuego y acústica",
      duration: "26 min",
      type: "Envolvente",
      summary: "El acero no arde, pero pierde resistencia con el calor. Y un tabique liviano puede ser acústicamente excelente si se resuelve bien.",
      content: `
        <h2>Comportamiento frente al fuego</h2>
        <p>El acero es incombustible, pero eso no significa que una estructura de acero resista el fuego sin protección. A altas temperaturas el acero pierde resistencia y rigidez; un perfil sin protección puede deformarse y colapsar. La <strong>resistencia al fuego</strong> de un sistema se logra con la combinación de perfiles, placas y aislación, y se expresa en minutos (por ejemplo 30, 60 o 90 minutos).</p>

        <h2>Qué determina la resistencia al fuego</h2>
        <ul>
          <li>Tipo y cantidad de placas (simple, doble, placas especiales).</li>
          <li>Tipo de aislación (lana mineral mejora el desempeño).</li>
          <li>Detalles de juntas y encuentros.</li>
          <li>Protección de perfiles y uniones.</li>
          <li>Continuidad en encuentros con losas y cubierta.</li>
          <li>Uso del edificio y exigencia normativa.</li>
        </ul>
        <p>Los fabricantes publican sistemas ensayados con su resistencia al fuego. Es importante usar <strong>sistemas completos</strong> y no mezclar componentes sin verificar.</p>

        <h2>Dónde suele exigirse</h2>
        <ul>
          <li>Medianeras y muros entre unidades.</li>
          <li>Garajes y locales con riesgo.</li>
          <li>Sectores de calderas y calefacción.</li>
          <li>Escaleras y vías de escape.</li>
          <li>Salas de máquinas y tableros.</li>
          <li>Edificios con exigencias de compartimentación.</li>
        </ul>
        <div class="callout warn"><strong>Los pasos de instalaciones también son parte de la resistencia al fuego.</strong> Un sello cortafuego mal ejecutado anula la compartimentación.</div>

        <h2>Acústica: el sistema, no la placa</h2>
        <p>El desempeño acústico de un tabique depende de varios factores combinados:</p>
        <table>
          <thead><tr><th>Factor</th><th>Efecto</th></tr></thead>
          <tbody>
            <tr><td>Masa de las placas</td><td>Más masa, mejor aislación (dobles placas)</td></tr>
            <tr><td>Desolidarización</td><td>Evita puentes rígidos entre caras</td></tr>
            <tr><td>Aislación en la cámara</td><td>Absorbe y reduce resonancia</td></tr>
            <tr><td>Sellado perimetral</td><td>Evita fugas que arruinan el aislamiento</td></tr>
            <tr><td>Juntas trabadas</td><td>Evita caminos directos de sonido</td></tr>
            <tr><td>Espesor de la cámara</td><td>Mayor cámara, mejor desempeño en frecuencias bajas</td></tr>
          </tbody>
        </table>

        <h2>Errores que arruinan la acústica</h2>
        <ul>
          <li>Dejar grietas en el perímetro o en las cajas eléctricas.</li>
          <li>Usar el mismo montante rígido sin desolidarización en tabiques dobles.</li>
          <li>Atornillar placas de ambas caras al mismo montante sin sistema adecuado.</li>
          <li>No aislar las cajas y pasos de instalaciones.</li>
          <li>Comprimir la lana mineral.</li>
          <li>Olvidar el ruido de impacto en entrepisos.</li>
        </ul>

        <h2>Ruido de impacto en entrepisos</h2>
        <p>En pisos, el ruido de impacto (pasos, caídas de objetos) se controla con:</p>
        <ul>
          <li>Banda acústica bajo el tablero o sobre las viguetas.</li>
          <li>Contrapiso flotante o terminación desolidarizada.</li>
          <li>Aislación en la cámara del entrepiso.</li>
          <li>Cielorraso desolidarizado con perfiles y clips acústicos.</li>
          <li>Evitar fijaciones rígidas entre piso y cielorraso.</li>
        </ul>

        <h2>Verificación y documentación</h2>
        <ul>
          <li>Identificar las exigencias de fuego y acústica del proyecto.</li>
          <li>Usar sistemas ensayados y documentados.</li>
          <li>Registrar la composición exacta (placas, aislación, fijaciones).</li>
          <li>Controlar sellos y pasos antes de cerrar.</li>
          <li>Realizar mediciones acústicas cuando se requieran.</li>
        </ul>

        <h2>Equilibrio de decisiones</h2>
        <p>Más masa y más capas mejoran fuego y acústica, pero aumentan peso, espesor y costo. La decisión se toma con el proyecto y las exigencias normativas, no por intuición. Un tabique de 100 mm puede tener un desempeño excelente si está bien compuesto y sellado.</p>
      `,
      checklist: [
        "Entiendo que el acero pierde resistencia con el calor.",
        "Sé que la resistencia al fuego se logra con el sistema completo.",
        "Conozco los factores que mejoran la acústica de un tabique.",
        "Evito los errores típicos de sellado y desolidarización.",
        "Documento la composición exacta de cada sistema."
      ],
      quiz: [
        { q: "¿Por qué un perfil de acero necesita protección contra el fuego?", options: ["Porque se quema", "Porque pierde resistencia y rigidez a altas temperaturas", "Porque cambia de color", "Porque se oxida"], answer: 1, why: "El acero no arde, pero a alta temperatura reduce su capacidad resistente." },
        { q: "¿Qué mejora la acústica de un tabique?", options: ["Pintar más grueso", "Dobles placas, aislación y sellado perimetral", "Dejar grietas para ventilar", "Usar menos tornillos"], answer: 1, why: "Masa, aislación, desolidarización y sellado son los factores clave." },
        { q: "¿Qué es el ruido de impacto en un entrepiso?", options: ["El ruido del viento", "El generado por pasos y golpes transmitido por la estructura", "El ruido de la televisión", "El ruido de la calle"], answer: 1, why: "El impacto se transmite por la estructura y se controla con desolidarización y aislación." }
      ],
      exercise: "Elegí un tabique entre dormitorios y proponé una composición de capas que mejore acústica y fuego. Justificá cada capa y su función."
    }
  ]
});
