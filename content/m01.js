/* Módulo 1 — Fundamentos del sistema */
window.COURSE.modules.push({
  id: "m1",
  title: "Fundamentos del sistema",
  goal: "Entender qué es el steel framing, cómo trabaja estructuralmente y cuándo conviene usarlo.",
  lessons: [
    {
      id: "sf-101",
      title: "Qué es el steel framing y cómo funciona",
      duration: "20 min",
      type: "Teoría",
      summary: "El steel framing es un sistema constructivo liviano de perfiles de acero conformados en frío que trabajan en conjunto con placas, aislación y fijaciones. Antes de cortar un solo perfil, necesitás entender la lógica del sistema completo.",
      diagram: "wallElevation",
      content: `
        <h2>Definición y principio de trabajo</h2>
        <p>El <strong>steel framing</strong> (o construcción en seco con acero) es un sistema constructivo basado en perfiles de <strong>acero galvanizado conformado en frío</strong>: chapas delgadas que se doblan en frío para obtener secciones con forma de C, U, omega o Z. Esos perfiles forman una estructura tridimensional liviana que después se reviste con placas, se aísla y se termina.</p>
        <p>El principio es el mismo que el de un esqueleto: los <strong>perfiles</strong> transmiten las cargas hasta la cimentación, las <strong>placas estructurales</strong> rigidizan los muros y actúan como diafragma, y la <strong>envolvente</strong> (barreras, aislación, revestimientos) controla agua, aire, vapor y temperatura. Ninguno de esos tres grupos funciona bien por separado: el sistema es la combinación.</p>

        <h2>Cómo viajan las cargas</h2>
        <p>Mirá una vivienda de dos plantas y seguí el camino de una carga vertical, por ejemplo el peso de los muebles y el piso:</p>
        <ol class="steps">
          <li><b>Del tablero al entrepiso</b>Las cargas de uso llegan al tablero, que las reparte entre las viguetas.</li>
          <li><b>De las viguetas a los muros</b>Las viguetas apoyan sobre vigas de borde o directamente sobre los muros portantes.</li>
          <li><b>De los muros a la platea</b>Cada montante baja su carga hasta la solera inferior y los anclajes.</li>
          <li><b>De la platea al suelo</b>Los anclajes transfieren la carga a la fundación y al terreno.</li>
        </ol>
        <p>Las <strong>cargas horizontales</strong> (viento, sismo) tienen otro recorrido: entran por la fachada, las placas de revestimiento actúan como diafragma y llevan la fuerza a los muros arriostrados, y de ahí a los anclajes y a la fundación. Si falta un anclaje o una placa está mal clavada, ese camino se corta.</p>

        <div class="callout"><strong>Idea central:</strong> todo el sistema trabaja por continuidad. Soleras, montantes, dinteles, arriostramientos, placas y anclajes forman una cadena; el eslabón más débil define el comportamiento del conjunto.</div>

        <h2>Los tres subsistemas</h2>
        <table>
          <thead><tr><th>Subsistema</th><th>Integrantes</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td><strong>Estructura</strong></td><td>Soleras, montantes, dinteles, vigas, correas, arriostramientos, tornillos y anclajes</td><td>Resistir y transmitir cargas gravitatorias y laterales</td></tr>
            <tr><td><strong>Envolvente</strong></td><td>Tableros, placas, barreras de agua y viento, aislación, barrera de vapor, sellos</td><td>Controlar agua, aire, vapor, temperatura y fuego</td></tr>
            <tr><td><strong>Terminaciones e instalaciones</strong></td><td>Revestimientos, electricidad, sanitaria, gas, HVAC, carpinterías</td><td>Habilitar el uso y proteger la estructura</td></tr>
          </tbody>
        </table>

        <h2>Qué lo diferencia de otros sistemas</h2>
        <p>Frente a la mampostería tradicional, el steel framing es más liviano, más preciso y más rápido de montar en seco, pero exige un <strong>proyecto de detalle</strong> mucho más fino: un plano que no dice dónde va cada tornillo o cada refuerzo es un plano incompleto. Frente al <em>wood framing</em>, cambia el material: el acero tiene resistencia homogénea, no tiene nudos ni grietas, es incombustible, pero conduce mucho más el calor (de ahí la importancia de los puentes térmicos) y se corroe si no se protege.</p>

        <h2>La cadena de trabajo</h2>
        <p>Un steel framing bien hecho sigue siempre el mismo orden:</p>
        <ol>
          <li><strong>Diseño y documentación:</strong> arquitectura, estructura, instalaciones y detalles coordinados.</li>
          <li><strong>Planos de taller:</strong> cada panel, cada pieza y cada unión con medidas, códigos y tornillaje.</li>
          <li><strong>Prefabricación:</strong> corte, punzonado, armado y etiquetado de paneles.</li>
          <li><strong>Replanteo y fundación:</strong> ejes, niveles y anclajes.</li>
          <li><strong>Montaje:</strong> muros, entrepisos y cubierta con estabilidad provisional.</li>
          <li><strong>Envolvente e instalaciones:</strong> barreras, aislación, placas, servicios.</li>
          <li><strong>Terminaciones y control:</strong> revestimientos, pruebas y cierre documental.</li>
        </ol>

        <h2>Errores de concepto frecuentes</h2>
        <ul>
          <li>Creer que el steel framing es solo “chapa y durlock”: las placas estructurales y los arriostramientos son parte del cálculo.</li>
          <li>Pensar que cuanto más espesor de perfil, mejor: el perfil debe corresponder al cálculo y a la geometría.</li>
          <li>Tratar la aislación como algo opcional: en acero el control térmico es parte de la seguridad y el confort.</li>
          <li>Improvisar perforaciones y cortes en obra, reduciendo la capacidad de los perfiles.</li>
        </ul>
      `,
      checklist: [
        "Puedo explicar con mis palabras la diferencia entre estructura, envolvente y terminaciones.",
        "Identifico cómo llega una carga vertical desde el entrepiso hasta la platea.",
        "Entiendo por qué las placas estructurales forman parte del sistema resistente.",
        "Reconozco al menos cuatro errores de concepto que debo evitar en obra."
      ],
      quiz: [
        { q: "¿Qué función cumple una placa estructural en un muro de steel framing?", options: ["Solo estética y terminación", "Actúa como diafragma y ayuda a resistir cargas laterales", "Reemplaza a los montantes", "Solo aísla térmicamente"], answer: 1, why: "Las placas estructurales, junto con sus fijaciones, trabajan como diafragma rígido y transfieren cargas horizontales." },
        { q: "¿Cuál de estos integra el subsistema de envolvente?", options: ["Tornillos y anclajes", "Solera superior e inferior", "Barrera de vapor y aislación", "Tarraxas de marcos"], answer: 2, why: "La envolvente controla agua, aire, vapor y temperatura: barreras, aislación, tableros y sellos." },
        { q: "En el steel framing, ¿qué define el comportamiento del conjunto?", options: ["El perfil más grueso", "La continuidad de la cadena estructura-fijaciones-envolvente", "Solo la marca del acero", "El color del galvanizado"], answer: 1, why: "La cadena resistente trabaja por continuidad; cualquier eslabón débil reduce la capacidad del conjunto." }
      ],
      exercise: "Tomá una vivienda de dos plantas que conozcas (o un croquis simple). Dibujá dos flechas: una que muestre el camino de una carga vertical hasta el suelo y otra el de una carga de viento lateral. Marcá qué componente trabaja en cada tramo."
    },
    {
      id: "sf-102",
      title: "Origen, aplicaciones y tipos de sistemas",
      duration: "18 min",
      type: "Teoría",
      summary: "De dónde viene el sistema, qué variantes existen y en qué tipo de obras se justifica. Elegir el sistema correcto empieza por entender qué problema resuelve cada uno.",
      content: `
        <h2>Un sistema que viene del siglo XIX</h2>
        <p>El acero conformado en frío empezó a usarse masivamente en Estados Unidos a finales del siglo XIX y principios del XX, en secciones delgadas para viviendas y galpones. La producción industrial de perfiles livianos, tornillos autoperforantes y placas de yeso consolidó en las décadas siguientes lo que hoy conocemos como steel framing. En Argentina y LATAM el sistema llegó con fuerza en los años 90 y creció de la mano de la construcción en seco, la autoconstrucción asistida y las viviendas de rápida ejecución.</p>
        <p>Su lógica industrial es la clave: los perfiles se compran rectos, con espesor controlado y tolerancias mucho menores que la mampostería; se cortan en taller o en obra; se montan con tornillos; y las placas se atornillan sobre una estructura que ya está escuadrada.</p>

        <h2>Los dos grandes esquemas de muros</h2>
        <h3>1. Muros portantes (plataforma o platform framing)</h3>
        <p>Es el sistema más difundido para viviendas. Se arman muros de planta baja, se montan, se coloca el entrepiso, y sobre él se montan los muros de planta alta. Cada nivel se apoya en el anterior. Es simple, repetitivo y muy apto para vivienda unifamiliar y dúplex.</p>
        <h3>2. Muros con estructura independiente</h3>
        <p>Cuando las luces son grandes, los ambientes amplios o el edificio es en altura, la estructura se resuelve con pórticos o vigas de acero y los muros de steel framing actúan como cerramiento no portante. El cálculo estructural es distinto y lo define el ingeniero.</p>

        <h2>Variantes constructivas</h2>
        <table>
          <thead><tr><th>Variante</th><th>Cómo se resuelve</th><th>Uso típico</th></tr></thead>
          <tbody>
            <tr><td>Vivienda unifamiliar</td><td>Muros portantes, entrepiso liviano o platea, cubierta liviana</td><td>Casa de 1 o 2 plantas, lotes urbanos</td></tr>
            <tr><td>Dúplex / planta alta liviana</td><td>Planta baja de mampostería u hormigón y planta alta de steel framing</td><td>Ampliaciones, segundos pisos</td></tr>
            <tr><td>Vivienda de gran luz</td><td>Cubierta con cabios y vigas, estructura calculada</td><td>Galpones, SUM, locales</td></tr>
            <tr><td>Edificios en altura</td><td>Estructura principal de acero o hormigón y cerramientos livianos</td><td>Oficinas, vivienda colectiva</td></tr>
            <tr><td>Módulos prefabricados</td><td>Paneles o volúmenes armados en taller y montados en obra</td><td>Campamentos, viviendas rápidas, ampliaciones</td></tr>
          </tbody>
        </table>

        <h2>¿Cuándo conviene y cuándo no?</h2>
        <p><strong>Conviene</strong> cuando necesitás velocidad de montaje, precisión geométrica, liviandad (por ejemplo, ampliaciones sobre estructuras existentes que no admiten mucho peso), buena aislación con espesores acotados y una obra más limpia y seca.</p>
        <p><strong>Conviene revisar</strong> cuando el terreno es de difícil acceso para camiones, cuando hay gran humedad o ambientes corrosivos (costas, industrias), cuando el presupuesto es muy ajustado y la mano de obra local no está capacitada, o cuando se exige resistencia al fuego muy alta sin proyecto específico. En esos casos el sistema se puede adaptar, pero requiere detalles y protecciones especiales.</p>

        <div class="callout info"><strong>En Argentina y LATAM:</strong> la variedad de perfiles disponibles y las prácticas locales varían mucho entre provincias y países. Antes de proyectar, confirmá qué perfiles, espesores y sistemas de placas se consiguen en tu zona y qué exige el código local.</div>

        <h2>La decisión empieza por las preguntas correctas</h2>
        <ul>
          <li>¿Cuántas plantas y qué luces libres necesito?</li>
          <li>¿Qué nivel de aislación térmica y acústica exige el clima?</li>
          <li>¿Aguas superficiales y napas están controladas?</li>
          <li>¿Hay mano de obra capacitada o debo supervisar cada paso?</li>
          <li>¿Qué equipo y acceso tengo para izar paneles?</li>
          <li>¿Qué plazo y presupuesto son realistas?</li>
        </ul>
      `,
      checklist: [
        "Puedo nombrar las dos grandes variantes de estructura y sus diferencias.",
        "Sé reconocer tres situaciones donde el steel framing es especialmente conveniente.",
        "Identifico situaciones donde el sistema requiere detalles especiales.",
        "Conozco las preguntas básicas que debo responder antes de elegir el sistema."
      ],
      quiz: [
        { q: "En el sistema de muros portantes tipo plataforma, ¿cómo se organiza el montaje?", options: ["Primero la cubierta, luego los muros", "Se montan los muros de planta baja, el entrepiso y luego planta alta", "Todos los muros se cuelgan de una viga central", "Se arma la estructura completa en el suelo y se iza"], answer: 1, why: "El platform framing monta por niveles: muros de planta baja, entrepiso y muros de planta alta." },
        { q: "¿Cuándo un muro de steel framing puede ser no portante?", options: ["Cuando el perfil es más grueso", "Cuando la estructura principal del edificio son pórticos o vigas calculadas", "Cuando se usan placas de yeso", "Nunca, siempre es portante"], answer: 1, why: "Si la estructura principal (pórticos, vigas) resiste las cargas, los muros livianos pueden actuar como cerramiento." },
        { q: "¿Cuál de estos es un motivo para revisar el uso del steel framing?", options: ["Clima con gran amplitud térmica", "Necesidad de ampliación liviana", "Ambiente costero con gran corrosión y sin protección adecuada", "Plazo corto de obra"], answer: 2, why: "En ambientes corrosivos el sistema exige protecciones y detalles especiales; sin ellos, la durabilidad se compromete." }
      ],
      exercise: "Elegí dos obras distintas (por ejemplo, una vivienda en un lote urbano y un galpón de 8 metros de luz). Para cada una anotá qué variante de sistema usarías y tres motivos."
    },
    {
      id: "sf-103",
      title: "Componentes y función estructural",
      duration: "26 min",
      type: "Teoría",
      summary: "Recorrido por cada pieza del sistema: qué es, dónde va, qué carga toma y qué pasa cuando falta o está mal colocada.",
      diagram: "openingFrame",
      content: `
        <h2>El vocabulario de obra</h2>
        <p>En steel framing cada pieza tiene un nombre y una función. Confundirlas no es un problema de vocabulario: es un problema constructivo. Si un montante se reemplaza por un montante de dintel más corto, o si se omite un arriostramiento, el panel pierde capacidad.</p>

        <table>
          <thead><tr><th>Componente</th><th>Dónde va</th><th>Función principal</th><th>Si falta o falla</th></tr></thead>
          <tbody>
            <tr><td><strong>Montante</strong></td><td>Vertical en muros</td><td>Toma cargas verticales del muro o entrepiso y estabiliza placas</td><td>Deformación, pandeo, pérdida de apoyo</td></tr>
            <tr><td><strong>Solera superior / inferior</strong></td><td>Horizontales en el borde del muro</td><td>Distribuyen cargas, cierran el panel, reciben anclajes</td><td>Desarma la cadena de apoyo</td></tr>
            <tr><td><strong>Dintel (header)</strong></td><td>Sobre aberturas</td><td>Descarga el peso sobre jambas</td><td>Flecha y fisuras sobre puertas y ventanas</td></tr>
            <tr><td><strong>Jamba / trimmer / king stud</strong></td><td>Laterales de aberturas</td><td>Bajan cargas del dintel y resisten empujes</td><td>Aberturas deformadas, marcos que no cierran</td></tr>
            <tr><td><strong>Viga / vigueta</strong></td><td>Entrepisos y cubiertas</td><td>Salvan luces y reciben tablero o correas</td><td>Flecha excesiva, vibración</td></tr>
            <tr><td><strong>Correa</strong></td><td>Sobre cabios o vigas de techo</td><td>Reciben la chapa de cubierta y fijan separación</td><td>Chapa inestable, filtraciones</td></tr>
            <tr><td><strong>Arriostramiento</strong></td><td>Diagonales o cruces de San Andrés</td><td>Estabilizan el panel durante el montaje y toman corte</td><td>Volcamiento, paneles fuera de escuadra</td></tr>
            <tr><td><strong>Placa estructural</strong></td><td>Muro, piso o cubierta</td><td>Diafragma rígido, cortante, protección</td><td>Se pierde la resistencia lateral</td></tr>
            <tr><td><strong>Anclaje</strong></td><td>Encuentro con la platea</td><td>Transfiere tracción y corte a la fundación</td><td>Desplazamiento del muro, falla global</td></tr>
          </tbody>
        </table>

        <h2>Leer un muro como un panel</h2>
        <p>Un muro no es una suma de perfiles sueltos: es un <strong>panel</strong> compuesto por:</p>
        <ul>
          <li>Dos soleras horizontales (superior e inferior) que cierran el marco.</li>
          <li>Montantes verticales separados, generalmente, 400 o 600 mm entre ejes.</li>
          <li>Refuerzos locales en aberturas y puntos de carga.</li>
          <li>Arriostramientos donde el proyecto lo indique.</li>
          <li>Placas estructurales clavadas o atornilladas con un patrón definido.</li>
        </ul>
        <p>El panel toma cargas <strong>en su plano</strong> (cortante y axil) y, cuando las placas forman diafragma, también rigidez lateral. Fuera del plano, la resistencia depende de los arriostramientos y de las placas.</p>

        <div class="callout gold"><strong>Regla de oro de la lectura de planos:</strong> antes de cortar, respondé tres preguntas por cada pieza: ¿qué sección es?, ¿qué carga toma?, ¿qué la conecta? Si una de las tres no tiene respuesta en el plano, falta información.</div>

        <h2>Sección, espesor y tipo: lo que hay que nombrar siempre</h2>
        <p>Un perfil se identifica por su <strong>forma</strong> (C, U, omega, Z), su <strong>altura de alas</strong> (por ejemplo 90 mm, 100 mm, 140 mm) y el <strong>espesor</strong> de chapa (0,8 mm, 1,0 mm, 1,2 mm, 1,6 mm son valores frecuentes). Decir “perfil C de 100” sin espesor es información incompleta: dos perfiles con la misma altura y distinto espesor tienen capacidades muy diferentes.</p>
        <ul>
          <li><strong>Perfil C:</strong> montantes, vigas y dinteles. Tiene alas con labios que rigidizan.</li>
          <li><strong>Perfil U:</strong> soleras y cierres. Se ajusta por fuera o por dentro del C según el ancho.</li>
          <li><strong>Perfil omega:</strong> soporte de cielorrasos, placas, bandejas y perfiles de fijación.</li>
          <li><strong>Perfil Z:</strong> correas de cubierta, que permiten solapamiento entre piezas.</li>
        </ul>

        <h2>Ejercicio de identificación</h2>
        <p>En el detalle superior, ubicá: solera superior, solera inferior, montante, dintel, montante de dintel, jamba y king stud. Explicá qué carga tomaría cada uno si el muro sostuviera un entrepiso.</p>
      `,
      checklist: [
        "Puedo nombrar al menos ocho componentes del sistema y su función.",
        "Sé qué es un panel y por qué funciona como conjunto.",
        "Entiendo la diferencia entre perfil C, U, omega y Z.",
        "Sé que identificar un perfil exige forma, altura y espesor.",
        "Reconozco la función de jamba, king stud y montante de dintel."
      ],
      quiz: [
        { q: "¿Qué pieza se coloca sobre una abertura para descargar el peso hacia las jambas?", options: ["Montante de dintel", "Correa", "Arriostramiento", "Solera inferior"], answer: 0, why: "El dintel (header) descarga el peso sobre las jambas; los montantes de dintel o cripples completan el paño superior." },
        { q: "¿Cuál es la función de una placa estructural en el panel?", options: ["Solo aislar", "Formar el diafragma rígido y resistir cortante", "Reemplazar los anclajes", "Cerrar las juntas de dilatación"], answer: 1, why: "La placa estructural con sus fijaciones forma el diafragma que resiste fuerzas laterales en el plano." },
        { q: "¿Qué información mínima identifica a un perfil?", options: ["Solo la marca comercial", "Forma, altura de sección y espesor (más acero y recubrimiento)", "Únicamente el color", "El largo del corte"], answer: 1, why: "Forma, geometría y espesor —junto con calidad del acero y recubrimiento— definen el perfil." }
      ],
      exercise: "Dibujá un muro con una puerta y una ventana. Asigná a cada pieza su nombre técnico y escribí al lado qué carga recibe."
    },
    {
      id: "sf-104",
      title: "Ventajas, límites y errores de concepto",
      duration: "22 min",
      type: "Teoría",
      summary: "Diez mitos frecuentes sobre el steel framing, sus ventajas reales y los límites que un buen proyecto debe respetar.",
      diagram: "thermalBridge",
      content: `
        <h2>Ventajas reales (no las de folleto)</h2>
        <table>
          <thead><tr><th>Ventaja</th><th>Por qué ocurre</th><th>Qué exige a cambio</th></tr></thead>
          <tbody>
            <tr><td>Precisión y escuadra</td><td>Perfiles industriales y paneles controlados</td><td>Buen replanteo y control en cada etapa</td></tr>
            <tr><td>Velocidad de montaje</td><td>Paneles livianos, uniones con tornillos, sin fragües</td><td>Planos de taller completos y orden de secuencia</td></tr>
            <tr><td>Liviandad</td><td>Acero delgado y bajo peso propio</td><td>Anclajes y fundación correctamente diseñados</td></tr>
            <tr><td>Obra limpia y seca</td><td>Menos hormigón, escombros y tiempos muertos</td><td>Gestión de residuos y protección de placas</td></tr>
            <tr><td>Aislación en poco espesor</td><td>Cámaras continuas con aislante</td><td>Resolver puentes térmicos y sellos</td></tr>
          </tbody>
        </table>

        <h2>Mitos vs realidad</h2>
        <table>
          <thead><tr><th>Mito</th><th>Realidad</th></tr></thead>
          <tbody>
            <tr><td>“Es una casa de chapa que se calienta”</td><td>El confort depende de la envolvente: aislación continua, barreras y sellos. Sin ellos, cualquier sistema se calienta.</td></tr>
            <tr><td>“Es más barato en todos los casos”</td><td>Puede ser competitivo, pero el costo real incluye planos, perfiles, tornillería, placas, aislación y mano de obra capacitada.</td></tr>
            <tr><td>“Se puede hacer sin ingeniero”</td><td>La estructura requiere cálculo y verificación; en muchos casos, firma profesional y aprobación municipal.</td></tr>
            <tr><td>“El acero no se oxida porque está galvanizado”</td><td>El galvanizado protege dentro de un rango; cortes, soldaduras, humedad permanente y cloruros pueden iniciar corrosión.</td></tr>
            <tr><td>“Cualquier corte es válido”</td><td>Las perforaciones y cortes tienen límites; alteran la sección resistente y la rigidez.</td></tr>
            <tr><td>“Se puede colgar cualquier cosa del durlock”</td><td>Los muebles pesados y cargas puntuales se fijan al montante o a refuerzos previstos.</td></tr>
            <tr><td>“Es incombustible, así que no hay que protegerlo”</td><td>Aunque el acero no arda, la acción térmica reduce su resistencia. Las placas y protecciones definen el desempeño ante fuego.</td></tr>
            <tr><td>“Hace más ruido que la mampostería”</td><td>Con doble placa, aislación, sellos y desolidarización acústica los valores son muy buenos. Un tabique simple mal sellado, no.</td></tr>
            <tr><td>“Se humedece e hincha”</td><td>El acero no se hincha; las placas de yeso sí pueden dañarse. El control de agua es del detalle de la envolvente.</td></tr>
            <tr><td>“El techo se vuela por el viento”</td><td>Si los anclajes, correas y arriostramientos están calculados, resiste. El problema es la falta de fijación y de continuidad de diafragma.</td></tr>
          </tbody>
        </table>

        <h2>Los límites que hay que respetar</h2>
        <ul>
          <li><strong>Puentes térmicos:</strong> el acero conduce mucho más que la madera o el aislante. Sin capa externa continua o rotura de puente, la aislación pierde rendimiento (mirá el diagrama).</li>
          <li><strong>Agua y humedad:</strong> la platea debe estar por encima del terreno y con drenaje. Las barreras cortan el paso de agua y vapor, pero no evitan un zócalo mal resuelto.</li>
          <li><strong>Corrosión:</strong> costas, ambientes salinos, quinchos con humo y sectores con lavandina exigen acero con recubrimiento mayor o protecciones locales.</li>
          <li><strong>Fuego:</strong> en sectores de garaje, cocina, calefacción o medianeras, hay que respetar exigencias de resistencia al fuego con placas o tratamientos específicos.</li>
          <li><strong>Acústica:</strong> entre ambientes y especialmente entre pisos, las juntas, los sellos y los desolidarizados son tan importantes como la masa de las placas.</li>
        </ul>

        <div class="callout warn"><strong>Advertencia de obra:</strong> un buen steel framing no es “hacer lo mismo que con madera pero con chapa”. Requiere planos, coordinación de instalaciones, controles de escuadra y un equipo que entienda que cada tornillo está en un plan.</div>

        <h2>Tu primera decisión profesional</h2>
        <p>Cuando un cliente te pregunta “¿conviene steel framing?”, la respuesta útil no es sí ni no: es explicar el sistema, el alcance, los requisitos de proyecto y las condiciones del sitio. Eso es lo que diferencia a un constructor capacitado de un vendedor.</p>
      `,
      checklist: [
        "Puedo explicar tres ventajas reales y lo que cada una exige a cambio.",
        "Sé desarmar al menos cinco mitos con argumentos técnicos.",
        "Entiendo por qué el acero requirió atención a los puentes térmicos.",
        "Conozco los casos que exigen protecciones especiales contra corrosión y fuego."
      ],
      quiz: [
        { q: "¿Por qué el acero exige una atención especial en la aislación térmica?", options: ["Porque genera humedad", "Porque conduce mucho más calor que el aislante y crea puentes térmicos", "Porque es pesado", "Porque se contrae con el frío"], answer: 1, why: "El acero es muy buen conductor; sin una capa externa continua, el calor se escapa por los montantes." },
        { q: "Si se perfora un montante fuera de las zonas permitidas, ¿qué puede ocurrir?", options: ["Nada, el acero es resistente", "Se reduce la sección resistente y la capacidad del panel", "Mejora la ventilación interior", "Se pierde únicamente estética"], answer: 1, why: "Cortes y perforaciones reducen la sección y la rigidez; deben cumplir límites del cálculo." },
        { q: "¿Cuál de estas es una condición que exige protecciones especiales?", options: ["Vivienda en clima frío", "Ambiente costero con gran exposición a cloruros", "Cubierta liviana", "Vivienda de una planta"], answer: 1, why: "El ambiente salino acelera la corrosión; requiere mayor recubrimiento y detalles de protección." }
      ],
      exercise: "Escribí una respuesta breve (8 a 10 líneas) a un cliente que dice: “Me dijeron que el steel framing se calienta y se vuela con el viento”. Usá al menos tres argumentos técnicos de esta lección."
    }
  ]
});
