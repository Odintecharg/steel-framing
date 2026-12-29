/* Módulo 2 — Perfiles, acero y fijaciones */
window.COURSE.modules.push({
  id: "m2",
  title: "Perfiles, acero y fijaciones",
  goal: "Reconocer el material, elegir correctamente perfiles y tornillos, y proteger la estructura contra la corrosión.",
  lessons: [
    {
      id: "sf-201",
      title: "Acero conformado en frío: comportamiento y espesores",
      duration: "24 min",
      type: "Materiales",
      summary: "Por qué el acero de perfiles livianos se comporta distinto según su forma y espesor, y por qué la resolución de la chapa no es un detalle menor.",
      content: `
        <h2>Qué significa “conformado en frío”</h2>
        <p>El acero de un perfil de steel framing no viene de una barra maciza: viene de una <strong>chapa de acero laminada en frío y galvanizada</strong>, que después se pasa por rodillos o prensas que la doblan en frío para darle la forma de C, U, omega o Z. Al doblarse en frío, el acero gana resistencia en las esquinas, pero también queda con <strong>tensiones internas</strong> y es más sensible al <strong>pandeo local</strong> de sus alas y labios.</p>
        <p>De ahí la regla práctica más importante del curso: <strong>la forma y el espesor trabajan juntos</strong>. Un perfil C de 100 mm puede ser notablemente más resistente que uno de 90 mm, pero un C de 100 mm con chapa de 0,8 mm puede tener menos capacidad que uno de 90 mm con 1,2 mm. No se elige “por la altura” ni “por el espesor”: se elige por las propiedades que surgen de ambos y por la luz o carga que debe soportar.</p>

        <h2>Propiedades que importan</h2>
        <table>
          <thead><tr><th>Concepto</th><th>Qué es</th><th>Por qué importa en obra</th></tr></thead>
          <tbody>
            <tr><td>Espesor nominal (t)</td><td>Espesor de la chapa antes de conformar (mm)</td><td>Define el tornillo adecuado y la capacidad de la sección</td></tr>
            <tr><td>Límite de fluencia (Fy)</td><td>Tensión a la que el acero empieza a deformarse de forma permanente</td><td>Es un dato de la certificación del producto (por ejemplo 230 o 270 MPa según norma y fabricante)</td></tr>
            <tr><td>Resistencia a tracción (Fu)</td><td>Tensión máxima antes de la rotura</td><td>Interviene en el cálculo de uniones y anclajes</td></tr>
            <tr><td>Recubrimiento de zinc</td><td>Masa de zinc por área (g/m²) o clase de recubrimiento</td><td>Determina la durabilidad frente a la corrosión</td></tr>
            <tr><td>Tolerancias dimensionales</td><td>Variación admitida en altura, alas, longitud y ángulos</td><td>Define si el perfil es apto para el sistema y cómo calza</td></tr>
          </tbody>
        </table>

        <h2>El pandeo local: por qué no alcanza con “más espesor”</h2>
        <p>Las alas y los labios de un perfil son chapas delgadas. Bajo compresión, esas chapas pueden abollarse antes de que el acero fluya: ese fenómeno se llama <strong>pandeo local</strong>. La geometría (relación ancho/espesor) y el adecuado diseño de rigidizadores y uniones determinan cuánto castiga ese efecto al perfil. Por eso:</p>
        <ul>
          <li>Un ala ancha con espesor fino se abolla antes.</li>
          <li>Los labios (el doblez del borde del perfil C) rigidizan el ala y mejoran la capacidad.</li>
          <li>Cortar el labio o perforar el ala debilita mucho más de lo que parece.</li>
          <li>El proyectista verifica la sección con las propiedades de la norma aplicable (por ejemplo CIRSOC 303 o AISI S100).</li>
        </ul>

        <div class="callout gold"><strong>Lo que tenés que grabarte:</strong> no hay “perfil bueno” y “perfil malo” en abstracto. Hay perfil adecuado o inadecuado para una función, una carga y una luz. El proveedor te muestra fichas técnicas; el cálculo dice cuál usar.</div>

        <h2>Espesores usuales en Argentina y LATAM</h2>
        <p>En perfilería conformada en frío se manejan rangos aproximados de 0,8 a 2,0 mm y más para piezas especiales. Como referencia de órdenes de magnitud:</p>
        <ul>
          <li><strong>0,8 – 1,0 mm:</strong> cerramientos no portantes, laqueados, cielorrasos, algunos paneles livianos.</li>
          <li><strong>1,0 – 1,2 mm:</strong> muros portantes de vivienda de una o dos plantas según cálculo, dinteles, correas.</li>
          <li><strong>1,2 – 1,6 mm y mayores:</strong> vigas de entrepiso, piezas de mayor solicitación, refuerzos y estructuras especiales.</li>
        </ul>
        <p>Estos rangos son orientativos: la decisión está en el <strong>cálculo</strong> y en las <strong>fichas del fabricante</strong>. El espesor real puede diferir del nominal por tolerancias, por lo que los tornillos y accesorios se eligen según la tabla del fabricante del tornillo y del perfil.</p>

        <h2>Qué revisar en la ficha técnica de un perfil</h2>
        <ul>
          <li>Designación exacta y norma de fabricación.</li>
          <li>Dimensiones: altura, ancho de alas, labios, radios de doblez.</li>
          <li>Espesor nominal y tolerancia.</li>
          <li>Límite de fluencia y recubrimiento.</li>
          <li>Propiedades de sección: área, momentos de inercia, módulos resistentes, radios de giro.</li>
          <li>Propiedades reducidas por pandeo local si el fabricante las publica.</li>
          <li>Longitud de corte disponible (barra estándar).</li>
        </ul>

        <h2>Error frecuente en obra</h2>
        <p>Sustituir un perfil por otro “parecido” que llegó al depósito. Dos perfiles que se ven iguales pueden tener espesores diferentes y recubrimientos distintos. Si el proveedor no entrega el mismo perfil, se consulta al proyectista antes de montar: nunca se sustituye a ojo.</p>
      `,
      checklist: [
        "Sé explicar qué es un perfil conformado en frío y por qué tiene tensiones internas.",
        "Entiendo que forma y espesor van juntos: no alcanza mirar uno solo.",
        "Puedo nombrar las propiedades que debo leer en una ficha técnica.",
        "Sé qué es el pandeo local y por qué los labios y rigidizadores importan.",
        "Nunca sustituiría un perfil sin consultar al proyectista."
      ],
      quiz: [
        { q: "¿Por qué un perfil de mayor altura con chapa más fina puede ser menos resistente que uno más bajo y más grueso?", options: ["Porque el acero cambia de calidad", "Porque las alas delgadas pueden pandear localmente", "Porque el galvanizado pesa más", "Porque la altura no influye en nada"], answer: 1, why: "La relación ancho/espesor del ala define el pandeo local; un ala delgada se abolla antes de aprovechar la resistencia del acero." },
        { q: "¿Qué dato NO sirve para identificar un perfil en obra?", options: ["La forma de la sección", "El espesor de chapa", "El color de la etiqueta del paquete", "El recubrimiento de zinc"], answer: 2, why: "La etiqueta puede ayudar a la trazabilidad, pero el color no identifica propiedades del perfil." },
        { q: "¿Qué efecto tiene cortar el labio de un perfil C?", options: ["Ninguno", "Mejora el pandeo local", "Reduce la rigidez del ala y la capacidad de la sección", "Aumenta el recubrimiento"], answer: 2, why: "El labio rigidiza el ala; eliminarlo reduce la capacidad frente a pandeo local." }
      ],
      exercise: "Conseguí (o buscá online) la ficha técnica de dos perfiles C de la misma altura y distinto espesor. Armá una tabla comparando área, inercia, módulo resistente, Fy y recubrimiento. ¿Cuál elegirías para un dintel y por qué?"
    },
    {
      id: "sf-202",
      title: "Familia de perfiles: C, U, omega y Z",
      duration: "22 min",
      type: "Materiales",
      summary: "Cómo se llaman, para qué sirve cada familia y cómo leer una designación comercial sin confundirse.",
      content: `
        <h2>Las cuatro familias básicas</h2>
        <p>La perfilería de steel framing se organiza en familias según la forma de su sección. Cada una resuelve un problema distinto:</p>

        <table>
          <thead><tr><th>Perfil</th><th>Forma</th><th>Usos principales</th><th>Observaciones</th></tr></thead>
          <tbody>
            <tr><td><strong>C (montante/viga)</strong></td><td>Canal con alas y labios rigidizadores</td><td>Montantes, vigas, dinteles, cabios</td><td>El labio mejora el pandeo; las perforaciones para instalaciones suelen estar en el alma</td></tr>
            <tr><td><strong>U (solera)</strong></td><td>Canal simple sin labios</td><td>Soleras superiores e inferiores, cierres, remates</td><td>Se usa como guía: los C se alojan dentro de la U</td></tr>
            <tr><td><strong>Omega</strong></td><td>Sección con alas laterales y canal central</td><td>Soporte de placas, cielorrasos, fijaciones, bandejas</td><td>No es estructural principal salvo cálculo específico</td></tr>
            <tr><td><strong>Z (correa)</strong></td><td>Canal con labios asimétricos y alas inclinadas</td><td>Correas de cubierta, fijaciones de chapa</td><td>Permite solapar correas consecutivas y alinear los montantes</td></tr>
          </tbody>
        </table>

        <h2>Cómo se forma un muro</h2>
        <p>Un muro típico se arma con:</p>
        <ul>
          <li>Una <strong>U inferior</strong> anclada a la platea.</li>
          <li>Una <strong>U superior</strong> que recibe el entrepiso o correas.</li>
          <li><strong>C montantes</strong> que entran dentro de ambas U, separados a 400 o 600 mm.</li>
          <li><strong>Dinteles</strong> formados por uno o dos C (o perfiles combinados) con montantes de refuerzo.</li>
        </ul>
        <p>El montante C entra “a presión” dentro de la U; se fija con tornillos autoperforantes a través de las alas de la solera. Esta unión es la que transmite las cargas entre montante y solera, por lo que el tornillo y la cantidad no son un detalle estético.</p>

        <h2>Cómo se lee una designación</h2>
        <p>Las denominaciones comerciales cambian entre fabricantes y países. Un ejemplo frecuente es <strong>“C 90 x 0,90”</strong>: perfil C con altura nominal de 90 mm y espesor de chapa de 0,90 mm. Para un perfil U, “U 90 x 0,90” es la guía que corresponde al C 90. Siempre verificá:</p>
        <ul>
          <li>Que la U tenga el ancho interior compatible con el C (para que encaje sin forzar).</li>
          <li>Que el espesor de la U sea coherente con la fijación.</li>
          <li>Que el fabricante aclare la norma y la tolerancia del espesor.</li>
          <li>Si la designación incluye recubrimiento (por ejemplo Z275) o calidad de acero.</li>
        </ul>

        <div class="callout info"><strong>Ojo con los “perfiles equivalentes”:</strong> una U de 90 no es lo mismo que un C de 90. Tienen formas distintas y funciones distintas. El muro se diseña con la combinación que indica el proyecto.</div>

        <h2>Perfiles especiales y accesorios</h2>
        <ul>
          <li><strong>Perfiles de anclaje:</strong> ángulos y placas para fijar soleras a hormigón.</li>
          <li><strong>Perfiles de refuerzo:</strong> ángulos, canales y piezas plegadas para dinteles y encuentros.</li>
          <li><strong>Perfiles de cielorraso:</strong> omega y perfiles de borde para placas.</li>
          <li><strong>Contramarcos:</strong> perfiles específicos para puertas y ventanas, o piezas plegadas a medida.</li>
          <li><strong>Conectores:</strong> clips, ángulos, puentes térmicos y cintas.</li>
        </ul>

        <h2>Verificación en obra: lista rápida</h2>
        <ol>
          <li>¿El perfil que llegó coincide con el del plano y la ficha?</li>
          <li>¿La U entra sin deformarse?</li>
          <li>¿El espesor responde al calibre de la ficha (control con calibre, no a ojo)?</li>
          <li>¿El recubrimiento está sano, sin rayas profundas ni óxido?</li>
          <li>¿Las perforaciones del alma coinciden con lo previsto?</li>
        </ol>

        <p>Si algo no coincide, se separa la partida, se etiqueta y se avisa al proyectista. Un error de perfil detectado antes de montar se corrige; después, se convierte en un refuerzo improvisado.</p>
      `,
      checklist: [
        "Reconozco las cuatro familias de perfiles y sus usos.",
        "Sé que la solera U guía a los montantes C y que ambos se fijan con tornillos.",
        "Puedo leer una designación como C 90 x 0,90 sin confundir forma, altura y espesor.",
        "Verifico que la U y el C calcen sin deformarse.",
        "Separo y aviso cualquier partida que no coincida con la ficha técnica."
      ],
      quiz: [
        { q: "¿Qué perfil se usa habitualmente como solera superior e inferior?", options: ["Perfil C con labios", "Perfil U", "Perfil omega", "Perfil Z"], answer: 1, why: "La solera es un perfil U simple que guía y aloja a los montantes C." },
        { q: "Un perfil Z se usa principalmente para…", options: ["Puertas", "Correas de cubierta que se solapan", "Soleras inferiores", "Cielorrasos"], answer: 1, why: "La asimetría del Z permite solapar correas y fijar la chapa de cubierta." },
        { q: "¿Qué significa C 90 x 0,90?", options: ["Perfil C de 90 cm de largo y 0,9 kg", "Perfil C de 90 mm de altura y 0,90 mm de espesor", "Perfil C de 90 tornillos y 0,9 mm", "Canal de 90 mm de ancho y 90 cm de largo"], answer: 1, why: "La designación habitual indica altura nominal y espesor de chapa." }
      ],
      exercise: "Hacé una lista de compras para el muro de una habitación de 3,50 x 2,60 m con una puerta de 0,80 m: perfiles U, C, tornillos, refuerzos. Indicá cuántas barras estimás de cada perfil si las barras vienen de 6 m."
    },
    {
      id: "sf-203",
      title: "Tornillos, anclajes y uniones",
      duration: "26 min",
      type: "Fijaciones",
      summary: "El tornillo correcto, en la cantidad correcta y en el lugar correcto. Las uniones son el eslabón que hace funcionar todo el cálculo.",
      content: `
        <h2>Por qué las uniones son críticas</h2>
        <p>En steel framing las cargas pasan de una pieza a otra por <strong>tornillos y anclajes</strong>. Un panel puede ser resistente, pero si la fijación a la solera o el anclaje a la platea falla, el conjunto falla. Por eso el proyecto indica: tipo de tornillo, diámetro, largo, separación, borde y número por unión.</p>

        <h2>Familias de tornillos autoperforantes</h2>
        <table>
          <thead><tr><th>Tipo</th><th>Uso típico</th><th>Qué mirar</th></tr></thead>
          <tbody>
            <tr><td><strong>Punta aguda / broca</strong></td><td>Fijar perfiles entre sí (C a U, refuerzos)</td><td>Espesor total de las chapas a unir; debe perforar sin deformar</td></tr>
            <tr><td><strong>Autoperforante para placas</strong></td><td>Fijar placas de yeso, cementicias o tableros a perfiles</td><td>Rosca fina o gruesa según placa, largo para atravesar placa y entrar al perfil</td></tr>
            <tr><td><strong>Cabezales</strong></td><td>Lenteja, wafer, hexagonal con arandela</td><td>Superficie que debe quedar a ras o con arandela según aplicación</td></tr>
            <tr><td><strong>Para cubierta y chapa</strong></td><td>Fijar chapa a correas</td><td>Arandela de goma EPDM y largo con penetración suficiente</td></tr>
          </tbody>
        </table>

        <h2>Reglas prácticas de fijación</h2>
        <ul>
          <li><strong>Diámetro y largo:</strong> el tornillo debe atravesar las piezas y sobresalir lo suficiente para que la rosca agarre. Un tornillo corto no sujeta.</li>
          <li><strong>Penetración:</strong> seguí la recomendación del fabricante del tornillo y del perfil; en uniones de corte y tracción no se acepta “apenas agarrado”.</li>
          <li><strong>Separación y distancia al borde:</strong> respetá el mínimo del proyecto o de la norma. Un tornillo demasiado cerca del borde del ala rasga la chapa.</li>
          <li><strong>Cantidad:</strong> respetá el número por unión indicado; “dos tornillos por lado” no se decide en obra.</li>
          <li><strong>Herramienta:</strong> atornillador con embrague regulado y punta adecuada. Si patina o deforma la chapa, la unión ya no sirve.</li>
          <li><strong>Nunca soldar perfiles galvanizados</strong> sin autorización del proyecto: se quema el zinc y se altera el acero; las uniones soldadas en obra se usan solo con proyectista y medidas de protección.</li>
        </ul>

        <div class="callout warn"><strong>Error grave:</strong> taladrar de más o “agrandar” un agujero para que entre un tornillo elimina material y debilita el perfil. Si no coincide, se revisa la geometría del panel, no se agranda el agujero.</div>

        <h2>Anclajes a la fundación</h2>
        <p>La solera inferior se fija a la platea o fundación con anclajes. Los más usados son:</p>
        <ul>
          <li><strong>Pernos de anclaje embebidos en el hormigón</strong> durante el colado (con placa o tuerca).</li>
          <li><strong>Anclajes mecánicos post-instalados</strong> (expansión o químicos) colocados según ficha y diámetro.</li>
          <li><strong>Clavos de impacto / tiros de pólvora</strong> en aplicaciones permitidas y con la base adecuada.</li>
        </ul>
        <p>La elección, el diámetro, la profundidad de empotramiento y la separación dependen del cálculo y del tipo de hormigón. Un anclaje instalado a destiempo, con el taladro incorrecto o en el borde de la platea puede arrancar el hormigón.</p>

        <h2>Otros sistemas de unión</h2>
        <ul>
          <li><strong>Remaches:</strong> para piezas especiales y accesorios, cuando el proyecto lo indica.</li>
          <li><strong>Clips y ángulos:</strong> para arriostramientos, dinteles y conexiones que el fabricante especifica.</li>
          <li><strong>Adhesivos estructurales / selladores:</strong> complementan, no reemplazan fijaciones mecánicas salvo indicación expresa del sistema.</li>
        </ul>

        <h2>Control de calidad de uniones</h2>
        <ol>
          <li>Verificá en el plano: tipo, número y ubicación de tornillos por unión.</li>
          <li>Antes de atornillar, escuadrá y sujetá provisionalmente el panel.</li>
          <li>Atornillá con la herramienta adecuada y presión controlada.</li>
          <li>Comprobá que la cabeza quede en contacto (o ligeramente hundida en placas, según sistema) y que no se haya “pelado” la rosca.</li>
          <li>Registrá en el checklist de etapa antes de colocar placas.</li>
        </ol>
      `,
      checklist: [
        "Sé que el plano debe indicar tipo, cantidad y ubicación de tornillos por unión.",
        "Conozco la diferencia entre tornillo para perfiles y tornillo para placas.",
        "Verifico penetración, separación y distancia al borde antes de atornillar.",
        "No agrando agujeros ni perforo donde no corresponde.",
        "Sé que los anclajes a la platea se definen por cálculo y tipo de hormigón."
      ],
      quiz: [
        { q: "¿Qué ocurre si se usa un tornillo demasiado corto para perfiles?", options: ["Queda mejor terminado", "No penetra lo suficiente y la unión no transmite la carga prevista", "Aumenta el galvanizado", "Se puede soldar después"], answer: 1, why: "Sin penetración y agarre de rosca adecuados, la unión falla aunque parezca colocada." },
        { q: "¿Por qué no conviene soldar perfiles galvanizados en obra sin proyecto?", options: ["Porque se quema el recubrimiento de zinc y se altera el acero", "Porque la soldadura es más lenta", "Porque el acero no conductor", "Porque el hilo no existe"], answer: 0, why: "La soldadura daña el galvanizado y modifica las propiedades; requiere autorización y protecciones especiales." },
        { q: "¿Qué define la separación y el tipo de anclaje a la platea?", options: ["El gusto del operario", "El cálculo estructural y el tipo de hormigón", "La cantidad de placas interiores", "El color de la solera"], answer: 1, why: "Los anclajes son parte del cálculo estructural: diámetro, empotramiento y separación surgen del proyecto." }
      ],
      exercise: "Elegí una unión típica (por ejemplo montante C a solera U) y armar un procedimiento de 6 pasos para atornillarla correctamente, incluyendo qué controlarías antes y después."
    },
    {
      id: "sf-204",
      title: "Corrosión, galvanizado y protección en obra",
      duration: "22 min",
      type: "Materiales",
      summary: "El acero galvanizado no es inmune para siempre. Aprender a cuidar el recubrimiento en corte, montaje y vida útil.",
      content: `
        <h2>Cómo se protege al acero</h2>
        <p>Los perfiles de steel framing se fabrican con <strong>acero galvanizado</strong>: un recubrimiento de zinc aplicado en forma continua sobre la chapa que actúa como barrera y como ánodo de sacrificio. El zinc se corroe primero, protegiendo al acero. El recubrimiento se expresa habitualmente por la masa de zinc por área (por ejemplo <strong>Z275</strong>: 275 g/m² repartidos entre ambas caras) o por clase según la norma del fabricante.</p>

        <h2>Los enemigos de la durabilidad</h2>
        <table>
          <thead><tr><th>Factor</th><th>Cómo actúa</th><th>Qué hacer</th></tr></thead>
          <tbody>
            <tr><td>Humedad permanente</td><td>Mantiene el electrolito que acelera la corrosión</td><td>Drenaje, zócalos ventilados, barreras y sellos continuos</td></tr>
            <tr><td>Cloruros (costa, sal)</td><td>Rompen la película pasiva del zinc</td><td>Recubrimiento superior, lavado, protecciones y detalles preventivos</td></tr>
            <tr><td>Cortes y perforaciones</td><td>Dejan el acero expuesto sin zinc</td><td>Retirar rebabas y aplicar pintura o spray de zinc en cortes</td></tr>
            <tr><td>Contacto con otros metales</td><td>Par galvánico: cobre, aluminio o acero no protegido aceleran la corrosión</td><td>Separar con aislantes o usar el sistema de fijación especificado</td></tr>
            <tr><td>Químicos de obra</td><td>Lavandina, ácidos, morteros frescos y pinturas agresivas</td><td>Limpiar y neutralizar; usar morteros compatibles y sellos</td></tr>
            <tr><td>Soldadura</td><td>Quema el zinc y deja zona vulnerable</td><td>Evitar en obra; si corresponde, limpiar y recubrir con sistema adecuado</td></tr>
          </tbody>
        </table>

        <h2>Qué significa “proteger en obra”</h2>
        <ol class="steps">
          <li><b>Almacenar bien</b>Los paquetes se apoyan en tarimas, bajo techo o cubiertos, con ventilación. Evitá el contacto con el suelo y el agua estancada.</li>
          <li><b>Cuidar al manipular</b>No arrastres paquetes ni golpees los bordes más de lo necesario; las rayas profundas abren la protección.</li>
          <li><b>Cortar con herramienta adecuada</b>Sierra o punzonado que no sobrecaliente el recubrimiento. Las virutas calientes se retiran.</li>
          <li><b>Tratar los cortes</b>Limpieza de rebabas y aplicación de reparador de zinc o pintura según especificación.</li>
          <li><b>Evitar el agua de obra</b>Nada de soleras sumergidas en barro o apoyos mojados durante días.</li>
          <li><b>Proteger antes del cierre</b>Verificar la estructura seca y sin oxidación superficial antes de colocar placas y aislamiento.</li>
        </ol>

        <div class="callout warn"><strong>Oxidación “blanca”:</strong> si el acero galvanizado nuevo se moja y se apila sin ventilación, puede aparecer una capa blanca de óxido de zinc. Es señal de humedad retenida. Se limpie y se seca antes de continuar; no es lo mismo que la corrosión roja del acero base, que indica daño del recubrimiento.</div>

        <h2>El detalle constructivo es la mejor protección</h2>
        <p>Ningún galvanizado resiste años de agua estancada contra una solera inferior. Las medidas más eficientes son constructivas:</p>
        <ul>
          <li>Platea por encima del terreno, con pendiente y drenaje perimetral.</li>
          <li>Barrera de humedad entre platea y solera.</li>
          <li>Encuentros de cubierta y fachada con goterones, solapas y sellos.</li>
          <li>Ventilación de cámaras y zócalos donde el sistema lo prevea.</li>
          <li>Capilares cortados en mamposterías que toquen la estructura.</li>
        </ul>

        <h2>Inspección antes de cerrar</h2>
        <p>Hacé una recorrida sistemática: ¿hay soleras con óxido rojo por agua retenida? ¿Cortes sin tratar? ¿Tornillos de un metal distinto en contacto directo? ¿Hay manchas de lavandina o mortero fresco sobre perfiles? Cada hallazgo se corrige y se registra antes de instalar aislación y placas.</p>
      `,
      checklist: [
        "Entiendo que el galvanizado no hace al acero inmune a la corrosión.",
        "Sé cómo almacenar y manipular los perfiles para no dañar el recubrimiento.",
        "Trato los cortes y retiro rebabas antes de cerrar.",
        "Evito el contacto directo con cobre y aluminio sin separación.",
        "Reviso la estructura seca y sin óxido rojo antes de colocar placas."
      ],
      quiz: [
        { q: "¿Qué es el oxido blanco en perfiles galvanizados?", options: ["Corrosión del acero base", "Producto de humedad retenida sin ventilación sobre el zinc", "Una falla del hormigón", "Una película de pintura"], answer: 1, why: "Es un producto de corrosión del zinc asociado a humedad y falta de ventilación; no indica aún corrosión del acero base." },
        { q: "¿Por qué se debe tratar un corte en un perfil galvanizado?", options: ["Para que se vea mejor", "Porque el corte deja acero sin zinc y puede iniciar corrosión", "Porque aumenta el peso", "Porque el corte impide atornillar"], answer: 1, why: "El corte expone acero desnudo; aplicar reparador de zinc o pintura restituye protección." },
        { q: "¿Qué contacto metálico puede acelerar la corrosión?", options: ["Acero galvanizado con zinc", "Acero galvanizado con cobre o aluminio sin separación", "Zinc con zinc", "Acero con aire seco"], answer: 1, why: "Metales distintos en contacto con humedad forman un par galvánico que acelera la corrosión del menos noble." }
      ],
      exercise: "Hacé un plano simple del encuentro de solera inferior con platea y marcá tres medidas de protección contra la humedad. Explicá qué pasa si falta cada una."
    }
  ]
});
