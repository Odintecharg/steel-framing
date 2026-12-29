/* Módulo 3 — Normativa, planos y documentación */
window.COURSE.modules.push({
  id: "m3",
  title: "Normativa, planos y documentación",
  goal: "Trabajar con el marco normativo correcto y producir documentación que permita fabricar y montar sin improvisar.",
  lessons: [
    {
      id: "sf-301",
      title: "Marco normativo en Argentina y LATAM",
      duration: "26 min",
      type: "Normativa",
      summary: "Qué normas intervienen en un proyecto de steel framing, qué cubre cada una y cómo verificar su vigencia y aplicación local.",
      content: `
        <h2>Una advertencia inicial</h2>
        <p>La normativa cambia, se actualiza y se aplica de forma distinta según el municipio, la provincia y el país. Todo lo que sigue es una guía de referencia para saber <strong>qué buscar</strong>, no un reemplazo del asesoramiento profesional ni de la consulta a la edición vigente. Antes de un proyecto real, verificá las normas aplicables con el organismo local y un profesional matriculado.</p>

        <h2>El núcleo estructural</h2>
        <table>
          <thead><tr><th>Referencia</th><th>Alcance general</th><th>Cuándo interviene</th></tr></thead>
          <tbody>
            <tr><td><strong>CIRSOC 303</strong></td><td>Estructuras de acero conformadas en frío</td><td>Diseño de perfiles, uniones, paneles, correas y vigas livianas</td></tr>
            <tr><td><strong>CIRSOC 301</strong></td><td>Estructuras de acero (perfiles laminados y armados)</td><td>Cuando hay acero estructural pesado combinado con el sistema liviano</td></tr>
            <tr><td><strong>CIRSOC 102</strong></td><td>Acción del viento</td><td>Cargas de viento sobre fachadas y cubiertas</td></tr>
            <tr><td><strong>CIRSOC 103 / INPRES-CIRSOC 103</strong></td><td>Acción sísmica</td><td>Zonas sísmicas; verificación y detalles de ductilidad</td></tr>
            <tr><td><strong>AISI S100 / S240</strong></td><td>Especificaciones norteamericanas de acero conformado en frío</td><td>Referencia técnica muy usada en LATAM y por fabricantes</td></tr>
          </tbody>
        </table>
        <p>En la práctica profesional argentina, el proyecto estructural de una vivienda de steel framing se apoya en CIRSOC 303 para los elementos conformados en frío, CIRSOC 102 para viento y, donde corresponda, CIRSOC 103 para sismo. Los fabricantes suelen publicar tablas basadas en AISI, que sirven como referencia pero deben verificarse con el reglamento aplicable.</p>

        <h2>Las normas de confort y envolvente</h2>
        <ul>
          <li><strong>IRAM 11603:</strong> clasificación bioambiental de la Argentina (zonas climáticas).</li>
          <li><strong>IRAM 11604:</strong> verificación de la aislación térmica de edificios.</li>
          <li><strong>IRAM 11605:</strong> condiciones de higiene (riesgo de condensación).</li>
          <li><strong>IRAM 11630:</strong> puentes térmicos en la construcción.</li>
          <li><strong>IRAM 11601:</strong> propiedades térmicas de componentes y elementos de construcción.</li>
        </ul>
        <p>Estas normas son clave en steel framing porque el acero genera puentes térmicos y porque la envolvente liviana debe demostrar que cumple con las exigencias de ahorro energético y condensación. En muchas jurisdicciones su aplicación es obligatoria para la aprobación de planos.</p>

        <h2>Instalaciones y seguridad</h2>
        <ul>
          <li><strong>Electricidad:</strong> reglamentación nacional y provincial (por ejemplo, reglamentos de la AEA y normas locales), con instalador habilitado.</li>
          <li><strong>Gas:</strong> reglamentación del ente regulador y normas técnicas; gasista matriculado.</li>
          <li><strong>Sanitaria y pluvial:</strong> códigos municipales y buenas prácticas de instalación.</li>
          <li><strong>Fuego:</strong> exigencias de resistencia al fuego según destino del edificio y normativa de seguridad.</li>
          <li><strong>Seguridad e higiene:</strong> normativa laboral y plan de seguridad de obra.</li>
        </ul>

        <h2>Cómo armar tu matriz normativa</h2>
        <p>Para cada proyecto, armá una tabla como esta y completala antes de empezar:</p>
        <table>
          <thead><tr><th>Norma / exigencia</th><th>Organismo</th><th>Aplica a</th><th>Edición</th><th>Responsable</th><th>Verificación</th></tr></thead>
          <tbody>
            <tr><td>CIRSOC 303</td><td>—</td><td>Estructura de perfiles</td><td>Vigente</td><td>Ingeniero</td><td>Memoria de cálculo</td></tr>
            <tr><td>CIRSOC 102</td><td>—</td><td>Viento</td><td>Vigente</td><td>Ingeniero</td><td>Memoria de cálculo</td></tr>
            <tr><td>IRAM 11604/11605</td><td>—</td><td>Envolvente</td><td>Vigente</td><td>Arquitecto</td><td>Planilla térmica</td></tr>
            <tr><td>Código municipal</td><td>Municipio</td><td>Permiso y uso</td><td>Vigente</td><td>Profesional</td><td>Expediente</td></tr>
          </tbody>
        </table>

        <div class="callout info"><strong>Regla de trabajo:</strong> ninguna decisión de obra se apoya en “lo que dice internet”. Cada dato normativo se cita con norma, edición y artículo, y se archiva en el expediente del proyecto.</div>

        <h2>Normas y responsabilidad profesional</h2>
        <p>El cumplimiento normativo no es un trámite: es la forma de garantizar seguridad, habitabilidad y valor de la vivienda. Un proyecto sin memoria de cálculo, sin verificación térmica o sin planos de detalle es un proyecto incompleto, aunque la obra “funcione”.</p>
      `,
      checklist: [
        "Sé qué cubre CIRSOC 303 y cuándo intervienen CIRSOC 301, 102 y 103.",
        "Puedo nombrar al menos tres normas IRAM vinculadas a la envolvente.",
        "Entiendo que la normativa local puede cambiar la aplicación.",
        "Tengo claro qué documentación exige mi municipio.",
        "Sé que toda referencia debe citarse con norma, edición y artículo."
      ],
      quiz: [
        { q: "¿Qué reglamento se usa como referencia para el diseño de perfiles conformados en frío en Argentina?", options: ["CIRSOC 201", "CIRSOC 303", "CIRSOC 501", "IRAM 11603"], answer: 1, why: "CIRSOC 303 trata las estructuras de acero conformadas en frío." },
        { q: "¿Para qué sirve la IRAM 11605?", options: ["Para calcular el viento", "Para verificar condiciones de higiene y riesgo de condensación", "Para dimensionar tornillos", "Para aprobar el permiso municipal"], answer: 1, why: "IRAM 11605 verifica condiciones de higiene, especialmente condensación superficial e intersticial." },
        { q: "¿Qué hacer si el municipio aplica una edición distinta de una norma?", options: ["Ignorarla y usar la más nueva", "Verificar la edición vigente y consultar al organismo antes de proyectar", "Usar la norma de otro país", "Decidirlo en obra"], answer: 1, why: "La jurisdicción define la edición aplicable; hay que confirmarla y documentarla." }
      ],
      exercise: "Armá la matriz normativa de tu municipio con al menos seis filas: estructura, viento, sismo, térmica, electricidad y permiso de obra. Completá organismo, edición y responsable."
    },
    {
      id: "sf-302",
      title: "Documentación de proyecto y planos de taller",
      duration: "28 min",
      type: "Documentación",
      summary: "Qué debe contener un juego de planos para que el taller y la obra no dependan de interpretaciones.",
      content: `
        <h2>Del anteproyecto al plano de taller</h2>
        <p>Un proyecto de steel framing se documenta en capas. Cada capa responde una pregunta distinta y ninguna reemplaza a la otra:</p>
        <table>
          <thead><tr><th>Documento</th><th>Responde</th><th>Contenido mínimo</th></tr></thead>
          <tbody>
            <tr><td>Planos de arquitectura</td><td>Qué se quiere construir</td><td>Plantas, cortes, vistas, cotas, carpinterías, niveles</td></tr>
            <tr><td>Memoria de cálculo</td><td>Por qué resiste</td><td>Hipótesis de carga, combinaciones, verificación de perfiles y uniones</td></tr>
            <tr><td>Planos estructurales</td><td>Cómo se organiza la estructura</td><td>Ejes, paneles, perfiles, arriostramientos, anclajes</td></tr>
            <tr><td>Planos de taller / fabricación</td><td>Cómo se corta y arma cada panel</td><td>Código de panel, medidas, cortes, perforaciones, tornillaje</td></tr>
            <tr><td>Detalles constructivos</td><td>Cómo se resuelven los encuentros</td><td>Base, dinteles, entrepiso, cubierta, aberturas, impermeabilización</td></tr>
            <tr><td>Planos de instalaciones</td><td>Cómo pasan los servicios</td><td>Electricidad, sanitaria, gas, HVAC y sus pasos por perfiles</td></tr>
            <tr><td>Especificaciones y cómputo</td><td>Con qué materiales y cuánto</td><td>Calidades, fichas, metrados, lista de compras</td></tr>
          </tbody>
        </table>

        <h2>El plano de taller: la pieza que casi nadie hace bien</h2>
        <p>El plano de taller es la traducción del proyecto a instrucciones de fabricación. Debe permitir que un operario arme el panel sin preguntar nada. Un panel bien documentado incluye:</p>
        <ul>
          <li><strong>Código único</strong> (por ejemplo P-01, M2-P03) que coincida con el plano de montaje.</li>
          <li><strong>Dimensiones generales</strong>: ancho, alto y escuadra.</li>
          <li><strong>Lista de piezas</strong>: perfil, longitud, cantidad y extremo de corte.</li>
          <li><strong>Posición de montantes</strong>: desde un eje de referencia, no “a ojo”.</li>
          <li><strong>Aberturas y refuerzos</strong>: medidas, dinteles, jambas y montantes de dintel.</li>
          <li><strong>Perforaciones</strong>: diámetro, posición y límites permitidos.</li>
          <li><strong>Tornillaje</strong>: tipo, cantidad y separación por unión.</li>
          <li><strong>Arriostramientos y placas</strong>: dónde y con qué fijación.</li>
          <li><strong>Sentido de montaje</strong> y lado hacia el exterior.</li>
          <li><strong>Observaciones</strong>: tolerancias, tratamientos de corte, protecciones.</li>
        </ul>

        <div class="callout gold"><strong>Prueba del plano:</strong> si dos personas capacitadas leen el mismo plano y obtienen dos paneles distintos, el plano está incompleto. La documentación no admite “se entiende”.</div>

        <h2>Coordinación con instalaciones</h2>
        <p>Las instalaciones se coordinan <strong>antes</strong> de fabricar, no después de montar. Los pasos por el alma de los montantes tienen límites y posiciones; las bajadas, cajas y caños deben estar en el plano. Si el electricista llega cuando las placas están puestas, va a perforar donde no debe.</p>
        <ul>
          <li>Definí recorridos horizontales y verticales.</li>
          <li>Ubicá cajas y tableros con medidas desde ejes.</li>
          <li>Verificá que los pasos cumplan los límites del cálculo.</li>
          <li>Preveé refuerzos para artefactos pesados y soportes.</li>
          <li>Coordiná cámaras de aire y espesores de aislación.</li>
        </ul>

        <h2>Control de versiones</h2>
        <p>Una obra con planos “viejos” en el celular y “nuevos” en el taller es una obra con errores. Establecé:</p>
        <ul>
          <li>Un responsable de emitir y distribuir planos.</li>
          <li>Un código de revisión (R0, R1, R2…) y fecha.</li>
          <li>Un registro de cambios y de quién los aprobó.</li>
          <li>Una copia oficial en obra, protegida y actualizada.</li>
        </ul>

        <h2>Lista de verificación antes de fabricar</h2>
        <ol>
          <li>¿Todos los planos tienen la misma revisión?</li>
          <li>¿Las cotas cierran entre arquitectura y estructura?</li>
          <li>¿Cada panel tiene código y lista de piezas?</li>
          <li>¿Las instalaciones están coordinadas?</li>
          <li>¿Los perfiles y tornillos están especificados?</li>
          <li>¿Los detalles de base, cubierta y aberturas están resueltos?</li>
          <li>¿El responsable aprobó la versión para fabricación?</li>
        </ol>
      `,
      checklist: [
        "Puedo enumerar los documentos que forman un proyecto completo.",
        "Sé qué debe contener un plano de taller para no depender de interpretaciones.",
        "Entiendo que las instalaciones se coordinan antes de fabricar.",
        "Conozco el sistema de revisiones y registro de cambios.",
        "Aplico la lista de verificación antes de emitir una orden de fabricación."
      ],
      quiz: [
        { q: "¿Cuál es la función principal del plano de taller?", options: ["Mostrar el diseño a los clientes", "Permitir fabricar cada panel sin interpretaciones", "Reemplazar la memoria de cálculo", "Tramitar el permiso"], answer: 1, why: "El plano de taller traduce el proyecto a instrucciones de fabricación: piezas, medidas, cortes y tornillaje." },
        { q: "¿Cuándo se coordinan las instalaciones con la estructura?", options: ["Después de colocar placas", "Antes de fabricar los paneles", "Al final de la obra", "Solo si el cliente lo pide"], answer: 1, why: "Los pasos y refuerzos deben estar previstos en el panel; coordinar después implica perforar fuera de límites." },
        { q: "¿Qué indica una revisión R2 en un plano?", options: ["Que es el segundo plano del proyecto", "Que es la versión revisada y vigente para esa emisión", "Que tiene dos errores", "Que se puede usar cualquier versión"], answer: 1, why: "El código de revisión identifica la versión vigente; hay que trabajar siempre con la última aprobada." }
      ],
      exercise: "Dibujá el plano de taller de un panel de 3,00 x 2,60 m con una ventana de 1,20 x 1,00 m. Incluí código, lista de piezas, posición de montantes, dintel y tornillaje."
    },
    {
      id: "sf-303",
      title: "Tolerancias, control dimensional y trazabilidad",
      duration: "22 min",
      type: "Calidad",
      summary: "Qué se mide, cuándo se mide y cuánto error es aceptable. El control antes de cerrar es la única forma de corregir barato.",
      content: `
        <h2>Por qué las tolerancias importan más en seco</h2>
        <p>En mampostería, un muro fuera de escuadra se corrige con revoque grueso. En steel framing, las placas son rígidas y delgadas: un panel torcido se traduce en juntas abiertas, muebles que no calzan y puertas que rozan. Las tolerancias no son capricho: son el margen dentro del cual el sistema sigue funcionando y las terminaciones cierran.</p>

        <h2>Qué se controla en cada etapa</h2>
        <table>
          <thead><tr><th>Etapa</th><th>Control</th><th>Criterio de referencia</th></tr></thead>
          <tbody>
            <tr><td>Replanteo</td><td>Ejes, escuadra, diagonales</td><td>Igualdad de diagonales; diferencia según plano (habitualmente pocos milímetros)</td></tr>
            <tr><td>Soleras</td><td>Nivel, alineación, anclajes</td><td>Nivel y posición según plano; anclajes completos</td></tr>
            <tr><td>Montaje de muros</td><td>Aplomado, escuadra, altura</td><td>Tolerancia definida en especificación; control con nivel y plomada</td></tr>
            <tr><td>Aberturas</td><td>Medidas libres, horizontalidad de dintel, verticalidad de jambas</td><td>Medidas de carpintería con holgura prevista</td></tr>
            <tr><td>Entrepiso</td><td>Nivel, flecha, uniones</td><td>Contraflecha si el proyecto la indica; flecha dentro de límite</td></tr>
            <tr><td>Placas</td><td>Juntas, tornillos, planeidad</td><td>Según sistema de placas y terminación</td></tr>
          </tbody>
        </table>

        <div class="callout info"><strong>Importante:</strong> las tolerancias exactas deben surgir de la especificación del proyecto, de la norma aplicable y de las recomendaciones del fabricante. Los valores que se usan en obra son criterios prácticos acordados; no los inventes ni los tomes de este curso como norma.</div>

        <h2>Instrumentos mínimos</h2>
        <ul>
          <li>Cinta métrica calibrada y flexible.</li>
          <li>Nivel láser o nivel de burbuja de precisión.</li>
          <li>Plomada o láser vertical.</li>
          <li>Escuadra grande y regla.</li>
          <li>Calibre para espesores de chapa y diámetros de tornillo.</li>
          <li>Mira o regla para control de planeidad.</li>
        </ul>

        <h2>La regla de las diagonales</h2>
        <p>Para verificar que un panel es rectangular, medí las dos diagonales. Si son iguales, el panel está en escuadra (siempre que los lados opuestos sean iguales). Si difieren, corregí antes de fijar. Este control es rápido, no requiere instrumentos especiales y evita la mayoría de los problemas de montaje.</p>
        <ol class="steps">
          <li><b>Medí el ancho y el alto</b>Verificá que coincidan con el plano en varios puntos.</li>
          <li><b>Medí las dos diagonales</b>Anotá los valores; no confíes en la memoria.</li>
          <li><b>Compará</b>Si la diferencia supera lo aceptable, revisá apoyos y escuadra.</li>
          <li><b>Corregí antes de fijar</b>Una vez atornillado y con placas, el error se multiplica.</li>
        </ol>

        <h2>Trazabilidad: saber qué se colocó y cuándo</h2>
        <p>La trazabilidad permite responder preguntas meses después: ¿qué lote de perfiles se usó en el muro sur? ¿qué tornillos se colocaron en el entrepiso? ¿quién montó el panel y en qué fecha? Un sistema simple alcanza:</p>
        <ul>
          <li>Código de panel en el plano y en la pieza.</li>
          <li>Registro de recepción de materiales (fecha, proveedor, lote, ficha).</li>
          <li>Planilla de montaje por etapa, con firma del responsable.</li>
          <li>Fotos de etapas ocultas: anclajes, arriostramientos, pasos de instalaciones.</li>
          <li>Registro de no conformidades y su corrección.</li>
        </ul>

        <h2>No conformidades: qué hacer</h2>
        <p>Cuando algo no cumple, no se “disimula”. Se identifica la pieza, se evalúa el impacto, se consulta al proyectista si corresponde y se corrige con un refuerzo aprobado. Después se registra la corrección. Una obra sin registro de no conformidades no es una obra perfecta: es una obra sin control.</p>
      `,
      checklist: [
        "Sé qué se controla en replanteo, soleras, muros, aberturas y entrepiso.",
        "Uso la igualdad de diagonales para verificar escuadra.",
        "Entiendo que las tolerancias exactas surgen del proyecto y la norma.",
        "Tengo un sistema simple de trazabilidad por panel y por lote.",
        "Registro las no conformidades y sus correcciones."
      ],
      quiz: [
        { q: "¿Cómo se verifica rápidamente que un panel está en escuadra?", options: ["Midiendo solo el alto", "Comparando las dos diagonales", "Contando los tornillos", "Mirando desde lejos"], answer: 1, why: "Si las diagonales son iguales y los lados opuestos coinciden, el panel es rectangular." },
        { q: "¿Cuándo conviene corregir una desviación?", options: ["Después de colocar las placas", "Antes de fijar definitivamente y cerrar la etapa", "Al final de la obra", "Nunca, se disimula con terminación"], answer: 1, why: "Corregir antes de fijar y cerrar es más simple y barato; después el error queda oculto." },
        { q: "¿Qué permite la trazabilidad?", options: ["Aumentar el precio", "Saber qué material, panel y responsable intervinieron en cada etapa", "Evitar el cálculo estructural", "Reemplazar los planos"], answer: 1, why: "La trazabilidad documenta materiales, montaje y controles para responder ante dudas o fallas." }
      ],
      exercise: "Diseñá una planilla de control de montaje de una planta: columnas para panel, fecha, responsable, diagonales, aplomado, anclajes, observaciones y firma."
    },
    {
      id: "sf-304",
      title: "Permisos, responsabilidades y seguridad legal",
      duration: "20 min",
      type: "Gestión",
      summary: "Quién firma qué, qué exige el municipio y cómo se protege el profesional y el comitente.",
      content: `
        <h2>Los roles en una obra de steel framing</h2>
        <table>
          <thead><tr><th>Rol</th><th>Responsabilidad principal</th><th>Documento que firma</th></tr></thead>
          <tbody>
            <tr><td>Arquitecto</td><td>Diseño arquitectónico, coordinación, envolvente</td><td>Planos, especificaciones, dirección de obra</td></tr>
            <tr><td>Ingeniero estructural</td><td>Cálculo y verificación de la estructura</td><td>Memoria de cálculo y planos estructurales</td></tr>
            <tr><td>Instaladores matriculados</td><td>Electricidad, gas, sanitaria</td><td>Planos y certificados de instalación</td></tr>
            <tr><td>Constructor / ejecutor</td><td>Ejecución según documentación y seguridad</td><td>Plan de trabajo, registros de calidad</td></tr>
            <tr><td>Comitente</td><td>Contratación, definición del programa, aprobaciones</td><td>Contrato y conformidad</td></tr>
          </tbody>
        </table>

        <h2>El expediente municipal</h2>
        <p>Los requisitos varían por jurisdicción, pero en general una obra nueva o una ampliación requiere:</p>
        <ul>
          <li>Plano de obra y planos complementarios firmados por profesionales habilitados.</li>
          <li>Memoria descriptiva y memoria de cálculo cuando corresponde.</li>
          <li>Verificación de superficies, retiros y usos según el código urbano.</li>
          <li>Certificados de instalaciones y de tratamiento térmico cuando se exigen.</li>
          <li>Pago de tasas y aprobación previa al inicio.</li>
          <li>Inspecciones de etapas y certificado final.</li>
        </ul>
        <div class="callout warn"><strong>No empieces sin permiso.</strong> Una obra iniciada sin aprobación puede ser intimada a detenerse, multada o regularizada con costos y demoras mucho mayores. El “después lo arreglamos” no existe en expedientes.</div>

        <h2>Responsabilidad civil y profesional</h2>
        <p>El profesional que firma asume responsabilidad por el proyecto y, según el contrato y la legislación, por la dirección de obra. Esa responsabilidad puede extenderse años después de terminada la obra. Por eso:</p>
        <ul>
          <li>Documentá todas las decisiones y cambios.</li>
          <li>No firmes planos que no controlaste.</li>
          <li>Dejá por escrito las observaciones y las instrucciones a la constructora.</li>
          <li>Guardá memoria de cálculo, planos, fichas técnicas y registros de inspección.</li>
          <li>Contratá el seguro profesional que corresponda.</li>
        </ul>

        <h2>Seguridad e higiene en obra</h2>
        <p>El steel framing tiene riesgos específicos: cortes, proyección de virutas, caídas de altura, manipulación de paneles grandes y trabajos con herramientas eléctricas. Un plan mínimo incluye:</p>
        <ul>
          <li>Análisis de riesgos por etapa y por tarea.</li>
          <li>Elementos de protección personal y colectiva.</li>
          <li>Capacitación y autorización para tareas críticas.</li>
          <li>Andamios y plataformas verificados.</li>
          <li>Orden y limpieza; gestión de residuos y virutas.</li>
          <li>Procedimiento ante accidentes y números de emergencia.</li>
        </ul>

        <h2>Contrato y alcance</h2>
        <p>El contrato debe decir con claridad qué incluye y qué no: proyecto, permisos, fundación, estructura, envolvente, instalaciones, terminaciones, limpieza y garantías. La ambigüedad en el alcance es la principal fuente de conflictos en obras de construcción en seco.</p>
        <ul>
          <li>Documentación que se entrega y revisiones incluidas.</li>
          <li>Materiales y calidades comprometidas.</li>
          <li>Plazos, forma de pago y ajustes.</li>
          <li>Responsables de cada rubro.</li>
          <li>Garantías y procedimiento de recepción.</li>
        </ul>

        <h2>Checklist antes de firmar el inicio</h2>
        <ol>
          <li>¿El expediente está aprobado y completo?</li>
          <li>¿Cada rubro tiene responsable habilitado?</li>
          <li>¿El contrato define alcance, plazos y garantías?</li>
          <li>¿Existe plan de seguridad y análisis de riesgos?</li>
          <li>¿Están definidos los canales de comunicación y registro?</li>
        </ol>
      `,
      checklist: [
        "Conozco los roles y qué documento firma cada uno.",
        "Sé qué contiene un expediente municipal típico.",
        "Entiendo que la firma profesional implica responsabilidad de largo plazo.",
        "Tengo claro el plan mínimo de seguridad para steel framing.",
        "Verifico el alcance del contrato antes de iniciar."
      ],
      quiz: [
        { q: "¿Quién firma la memoria de cálculo estructural?", options: ["El comitente", "El ingeniero estructural habilitado", "El proveedor de perfiles", "El electricista"], answer: 1, why: "El cálculo y la verificación estructural son responsabilidad del ingeniero habilitado." },
        { q: "¿Qué riesgo es específico del montaje de steel framing?", options: ["Caída de paneles y cortes con virutas", "Fraguado del hormigón", "Humedad del ladrillo", "Retracción del revoque"], answer: 0, why: "Paneles livianos pero grandes, cortes de chapa y virutas calientes son riesgos propios del sistema." },
        { q: "¿Qué debe definir el contrato además del precio?", options: ["Solo la fecha de inicio", "Alcance, materiales, plazos, responsables y garantías", "El color de la pintura", "Nada más"], answer: 1, why: "La claridad de alcance, materiales, plazos, responsables y garantías evita conflictos." }
      ],
      exercise: "Hacé una lista de los documentos que pedirías antes de iniciar una vivienda de steel framing en tu municipio. Marcá cuáles dependen del arquitecto, cuáles del ingeniero y cuáles del constructor."
    }
  ]
});
