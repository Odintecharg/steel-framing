/* Módulo 5 — Cimentación y replanteo */
window.COURSE.modules.push({
  id: "m5",
  title: "Cimentación y replanteo",
  goal: "Resolver el apoyo de la estructura, replantear con precisión y preparar la solera inferior para recibir el montaje.",
  lessons: [
    {
      id: "sf-501",
      title: "Platea, vigas y encuentro con el hormigón",
      duration: "26 min",
      type: "Fundaciones",
      summary: "El steel framing no se apoya directamente sobre el suelo: necesita una base estable, seca y nivelada. Cómo se resuelve el encuentro.",
      diagram: "baseAnchor",
      content: `
        <h2>Qué debe resolver la fundación</h2>
        <p>La fundación de una vivienda de steel framing cumple cuatro funciones:</p>
        <ul>
          <li><strong>Recibir las cargas</strong> de muros y anclajes y transmitirlas al terreno.</li>
          <li><strong>Nivelar</strong> la base para que la estructura se monte sin forzar.</li>
          <li><strong>Aislar la humedad</strong> para que la solera no viva mojada.</li>
          <li><strong>Fijar la estructura</strong> contra el viento y el sismo mediante anclajes.</li>
        </ul>
        <p>La solución más común en vivienda es una <strong>platea de hormigón armado</strong> con vigas de borde o un sistema de fundación calculado según el terreno. En suelos de baja capacidad o con napas altas, el proyecto puede exigir pilotes, vigas de fundación o soluciones especiales.</p>

        <h2>El detalle del encuentro</h2>
        <p>El encuentro típico se compone, de abajo hacia arriba:</p>
        <ol class="steps">
          <li><b>Terreno preparado</b>Limpio, compactado y con drenaje. Nunca se apoya sobre relleno suelto.</li>
          <li><b>Base de hormigón</b>Platea o viga calculada, curada y nivelada.</li>
          <li><b>Barrera de humedad</b>Película o membrana entre hormigón y solera.</li>
          <li><b>Solera inferior</b>Perfil U anclado, con aislamiento o banda si el sistema lo prevé.</li>
          <li><b>Anclajes</b>Pernos embebidos o anclajes post-instalados según cálculo.</li>
        </ol>

        <h2>Nivel: la obsesión justificada</h2>
        <p>Una platea fuera de nivel obliga a compensar con suplementos, deformar soleras o cortar montantes. Todo eso termina en un muro fuera de escuadra. La tolerancia de nivel debe estar definida en el proyecto; en la práctica se controla con nivel láser o manguera y se corrige antes de anclar.</p>
        <ul>
          <li>Verificá el nivel en varios puntos, no solo en un extremo.</li>
          <li>Medí la altura de la platea respecto del terreno exterior para evitar ingreso de agua.</li>
          <li>Controlá que no haya sectores bajos donde se acumule agua.</li>
          <li>Dejá registrada la cota de referencia.</li>
        </ul>

        <h2>Aislación y humedad</h2>
        <p>La solera inferior es el punto más vulnerable a la corrosión. Por eso:</p>
        <ul>
          <li>La platea debe quedar por encima del nivel del terreno y con pendiente hacia afuera.</li>
          <li>Se coloca una barrera de humedad continua bajo la solera.</li>
          <li>Se evita el contacto directo con morteros frescos o agua de lavado.</li>
          <li>Los anclajes se sellan si el detalle lo requiere.</li>
          <li>Se prevé drenaje perimetral y zócalo ventilado cuando corresponda.</li>
        </ul>
        <div class="callout warn"><strong>No rellenes con escombros ni con material suelto.</strong> Una platea sobre relleno mal compactado se asienta y agrieta; el steel framing transmite esa deformación a toda la estructura.</div>

        <h2>Platea con vigas de borde</h2>
        <p>En viviendas de steel framing es frecuente una platea con <strong>vigas de borde</strong> o un perímetro reforzado que recibe los muros. El borde debe:</p>
        <ul>
          <li>Tener el ancho y la armadura del cálculo.</li>
          <li>Estar aislado de la humedad del terreno.</li>
          <li>Permitir el anclaje de la solera con la separación prevista.</li>
          <li>Quedar por encima del terreno natural.</li>
        </ul>

        <h2>Anclajes: cuándo se colocan</h2>
        <table>
          <thead><tr><th>Momento</th><th>Ventaja</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Pernos embebidos antes del colado</td><td>Buena resistencia y posición controlada</td><td>Deben quedar en la posición exacta; corregir después es costoso</td></tr>
            <tr><td>Anclajes post-instalados</td><td>Permiten ajustar según replanteo real</td><td>Requieren taladro y limpieza correctos; verificar tipo de hormigón</td></tr>
            <tr><td>Clavos de impacto</td><td>Rápidos</td><td>Solo donde el sistema y la base lo permitan</td></tr>
          </tbody>
        </table>

        <h2>Interacción con el replanteo</h2>
        <p>Los anclajes deben coincidir con la posición de los muros, no al revés. Si la platea se hormigonó sin prever los ejes, el replanteo puede quedar condicionado. Lo ideal es que el plano de fundación incluya la posición de soleras y anclajes, coordinada con el plano de montaje.</p>

        <h2>Control antes de montar</h2>
        <ol>
          <li>¿La platea está nivelada y limpia?</li>
          <li>¿La cota permite que el piso terminado quede donde indica el proyecto?</li>
          <li>¿Los anclajes están completos, firmes y en posición?</li>
          <li>¿La barrera de humedad está colocada y continua?</li>
          <li>¿Hay drenaje para el agua de lluvia?</li>
          <li>¿El hormigón alcanzó la resistencia prevista antes de cargar?</li>
        </ol>
      `,
      checklist: [
        "Conozco las cuatro funciones de la fundación.",
        "Sé describir el encuentro típico entre platea y solera.",
        "Controlo nivel y cota antes de anclar.",
        "Entiendo por qué la barrera de humedad es crítica en la solera inferior.",
        "Verifico posición y estado de los anclajes antes de montar."
      ],
      quiz: [
        { q: "¿Dónde se coloca la barrera de humedad en el encuentro con la platea?", options: ["Sobre la cubierta", "Entre el hormigón y la solera inferior", "Dentro de la cámara de aire", "Sobre la placa interior"], answer: 1, why: "La barrera se ubica entre la platea y la solera para evitar que la humedad ascienda al acero." },
        { q: "¿Qué problema genera una platea fuera de nivel?", options: ["Ninguno, se compensa con pintura", "Muros fuera de escuadra y compensaciones indebidas", "Mejor drenaje", "Menor peso"], answer: 1, why: "Compensar el nivel con suplementos o cortes deforma el panel y afecta la escuadra." },
        { q: "¿Qué debe definirse antes de hormigonar para no condicionar el montaje?", options: ["El color del hormigón", "La posición de muros y anclajes coordinada con el replanteo", "El tipo de pintura", "La marca de las placas"], answer: 1, why: "La fundación debe prever ejes y anclajes según el plano de montaje." }
      ],
      exercise: "Dibujá en corte el encuentro platea-solera con cinco capas o elementos y explicá qué función cumple cada uno."
    },
    {
      id: "sf-502",
      title: "Replanteo: ejes, escuadra y niveles",
      duration: "26 min",
      type: "Obra",
      summary: "El replanteo define la geometría de toda la obra. Un error de 2 cm acá se convierte en un problema de 20 cm al final.",
      content: `
        <h2>Qué es replantear</h2>
        <p>Replantear es trasladar el proyecto del plano al terreno: marcar ejes, muros, aberturas y niveles con precisión. Es la primera actividad de obra y la que más influye en todo lo que sigue, porque define dónde van los anclajes, las soleras y los paneles.</p>

        <h2>Antes de marcar</h2>
        <ul>
          <li>Verificá el plano aprobado y la revisión vigente.</li>
          <li>Identificá un <strong>eje de referencia</strong> confiable (línea municipal, eje de vecino, mojón).</li>
          <li>Confirmá cotas, retiros y niveles.</li>
          <li>Revisá que el terreno esté limpio y accesible.</li>
          <li>Armá un croquis de replanteo con las medidas que vas a usar.</li>
        </ul>

        <h2>El método 3-4-5</h2>
        <p>Para trazar una perpendicular sin instrumentos sofisticados se usa el triángulo rectángulo 3-4-5 (o múltiplos: 6-8-10, 9-12-15).</p>
        <ol class="steps">
          <li><b>Marcá un eje base</b>Con dos puntos bien definidos y una cuerda tensa.</li>
          <li><b>Medí 3 unidades</b>Sobre el eje base, desde el punto de intersección.</li>
          <li><b>Medí 4 unidades</b>Sobre la línea que querés trazar como perpendicular.</li>
          <li><b>Ajustá hasta 5</b>Movés el punto hasta que la distancia entre ambos extremos sea exactamente 5. Ese es el ángulo recto.</li>
        </ol>
        <p>En obra se usan metros o centímetros según la escala; lo importante es mantener la proporción y tensar bien las cuerdas. Con láser de líneas, el procedimiento se simplifica, pero conviene verificar igual con una medición cruzada.</p>

        <h2>La verificación que nunca falla: diagonales</h2>
        <p>Para un rectángulo, medí las dos diagonales. Si son iguales, el rectángulo está bien trazado. Si no, corregí antes de marcar los muros interiores. Este control es rápido y detecta errores que el 3-4-5 solo no ve.</p>
        <div class="callout gold"><strong>Regla de obra:</strong> nunca empieces a anclar una solera sin haber cerrado el rectángulo con diagonales y sin haber verificado los ejes contra el plano.</div>

        <h2>Niveles</h2>
        <p>El nivel horizontal se controla con nivel láser, nivel de burbuja o manguera. En steel framing interesa:</p>
        <ul>
          <li>El nivel de la platea (apoyo de soleras).</li>
          <li>La cota de piso terminado.</li>
          <li>La altura de dinteles y aberturas.</li>
          <li>La cota de entrepiso y cubierta.</li>
        </ul>
        <p>Marcá una <strong>cota de referencia única</strong> (por ejemplo +0,00) y trabajá siempre desde ella. Cambiar de referencia a mitad de obra es una fuente clásica de errores.</p>

        <h2>Marcado de muros y aberturas</h2>
        <p>Una vez cerrado el rectángulo principal:</p>
        <ol>
          <li>Marcá los ejes de muros interiores con medidas desde un eje confiable.</li>
          <li>Verificá que las sumas de ambientes coincidan con el plano.</li>
          <li>Marcá el ancho de cada muro (espesor de panel + placas + terminación).</li>
          <li>Ubicá las aberturas con su medida libre y su holgura.</li>
          <li>Marcá la posición de anclajes y refuerzos.</li>
          <li>Fotografiá y registrá el replanteo antes de tapar.</li>
        </ol>

        <h2>Errores frecuentes de replanteo</h2>
        <table>
          <thead><tr><th>Error</th><th>Consecuencia</th></tr></thead>
          <tbody>
            <tr><td>Medir desde dos referencias distintas</td><td>Muros desplazados y ambientes que no cierran</td></tr>
            <tr><td>No verificar diagonales</td><td>Plantas en paralelogramo</td></tr>
            <tr><td>Olvidar el espesor de placas y terminaciones</td><td>Ambientes más chicos y muebles que no entran</td></tr>
            <tr><td>Marcar aberturas sin holgura</td><td>Marcos que no calzan</td></tr>
            <tr><td>No registrar la cota de referencia</td><td>Desniveles entre etapas</td></tr>
          </tbody>
        </table>

        <h2>Herramientas de replanteo</h2>
        <ul>
          <li>Cinta métrica de 30 m o más, calibrada.</li>
          <li>Cuerdas, estacas y clavos.</li>
          <li>Nivel láser o nivel de burbuja.</li>
          <li>Escuadra grande.</li>
          <li>Tiza y marcador de obra.</li>
          <li>Planos impresos y croquis de replanteo.</li>
        </ul>
      `,
      checklist: [
        "Sé qué es un eje de referencia y por qué no se cambia a mitad de obra.",
        "Puedo trazar una perpendicular con el método 3-4-5.",
        "Verifico siempre con diagonales antes de anclar.",
        "Marco las aberturas con su holgura.",
        "Registro y fotografío el replanteo terminado."
      ],
      quiz: [
        { q: "¿Qué verificación confirma que un rectángulo está bien trazado?", options: ["Medir un solo lado", "Igualdad de las diagonales", "Contar las estacas", "Mirar desde la calle"], answer: 1, why: "Si las diagonales son iguales y los lados opuestos coinciden, el rectángulo está en escuadra." },
        { q: "¿Para qué sirve el método 3-4-5?", options: ["Para calcular cargas", "Para trazar un ángulo recto en obra", "Para medir humedad", "Para elegir tornillos"], answer: 1, why: "El triángulo 3-4-5 permite materializar una perpendicular con cuerdas y medidas." },
        { q: "¿Por qué se debe considerar el espesor de placas al marcar?", options: ["Porque cambia el color", "Porque afecta las medidas libres de los ambientes", "Porque pesa más", "No influye"], answer: 1, why: "Las placas y terminaciones reducen la medida libre; si no se consideran, los ambientes quedan más chicos." }
      ],
      exercise: "Trazá en papel el replanteo de una vivienda de 8,00 x 10,00 m con dos ambientes interiores. Indicá ejes, medidas de control y diagonales que verificarías."
    },
    {
      id: "sf-503",
      title: "Soleras, anclajes y barrera de humedad",
      duration: "24 min",
      type: "Obra",
      summary: "La solera inferior es la base de todo el sistema. Cómo colocarla, anclarla y protegerla para que dure.",
      content: `
        <h2>La pieza que nadie mira y todos sufren</h2>
        <p>La solera inferior recibe a todos los montantes, transfiere las cargas a la fundación y resiste el arrancamiento por viento. Si queda mal alineada, todo el muro se torció. Si queda mal anclada, el panel se mueve. Si queda húmeda, se corroe.</p>

        <h2>Preparación de la base</h2>
        <ol class="steps">
          <li><b>Limpiar</b>Retirar escombros, polvo, mortero y agua libre.</li>
          <li><b>Verificar nivel y cota</b>Corregir antes de colocar nada.</li>
          <li><b>Colocar barrera de humedad</b>Continua, sin perforaciones innecesarias, con solape en uniones.</li>
          <li><b>Marcar ejes</b>Transferir el replanteo a la platea.</li>
          <li><b>Presentar la solera</b>Sin anclar, para verificar encuentros y aberturas.</li>
          <li><b>Anclar</b>Con el tipo, diámetro y separación del plano.</li>
        </ol>

        <h2>Alineación y escuadra</h2>
        <p>La solera debe seguir exactamente el eje del muro. Para verificarlo:</p>
        <ul>
          <li>Tensá una cuerda sobre el eje y controlá la separación en varios puntos.</li>
          <li>Verificá la perpendicularidad con los muros vecinos.</li>
          <li>Comprobá que la solera no tenga ondulaciones ni dobleces.</li>
          <li>Controlá que la unión entre tramos quede alineada y con continuidad.</li>
        </ul>
        <p>En las esquinas, las soleras se encuentran y se fijan entre sí. La continuidad de la solera en esquinas y encuentros es parte de la cadena resistente.</p>

        <h2>Anclajes: cantidad y ubicación</h2>
        <p>La separación de anclajes la define el cálculo. En obra se controla:</p>
        <ul>
          <li>Que el anclaje atraviese la solera y penetre en el hormigón según ficha.</li>
          <li>Que la arandela o cabeza apoye correctamente.</li>
          <li>Que no queden anclajes flojos ni “de adorno”.</li>
          <li>Que la distancia al borde de la platea sea la especificada.</li>
          <li>Que los anclajes en esquinas y extremos de muro estén reforzados si el plano lo indica.</li>
        </ul>
        <div class="callout warn"><strong>Nunca reemplaces un anclaje calculado por un tarugo plástico o un clavo.</strong> La función del anclaje es estructural: resiste corte y arrancamiento.</div>

        <h2>Barrera de humedad: cómo se coloca bien</h2>
        <ul>
          <li>Extendé la membrana sobre toda la superficie de apoyo, con solape entre rollos.</li>
          <li>Evitá que quede arrugada o perforada por escombros.</li>
          <li>Dejá que la membrana suba ligeramente en el borde exterior si el detalle lo prevé.</li>
          <li>Sellá los pasos de anclajes si el sistema lo requiere.</li>
          <li>No uses la membrana como “impermeabilización de platea”: su función es separar y cortar la capilaridad en el apoyo.</li>
        </ul>

        <h2>Encuentros especiales</h2>
        <table>
          <thead><tr><th>Encuentro</th><th>Cuidado principal</th></tr></thead>
          <tbody>
            <tr><td>Esquina de muros</td><td>Continuidad de soleras y fijación entre sí</td></tr>
            <tr><td>Muro con puerta</td><td>Solera interrumpida: prever refuerzo y anclaje a ambos lados</td></tr>
            <tr><td>Muro sobre platea con desnivel</td><td>Corregir nivel antes de anclar; no suplementar con madera</td></tr>
            <tr><td>Encuentro con mampostería existente</td><td>Anclaje y separación de humedad; junta de movimiento si corresponde</td></tr>
            <tr><td>Paso de instalaciones</td><td>No cortar la solera sin refuerzo aprobado</td></tr>
          </tbody>
        </table>

        <h2>Control antes de montar montantes</h2>
        <ol>
          <li>¿La solera sigue el eje y está escuadrada?</li>
          <li>¿Todos los anclajes están colocados y firmes?</li>
          <li>¿La barrera de humedad está continua y sin daños?</li>
          <li>¿Las uniones entre tramos están alineadas y fijadas?</li>
          <li>¿Las aberturas y refuerzos están marcados?</li>
          <li>¿La solera está limpia y seca?</li>
        </ol>
      `,
      checklist: [
        "Sé preparar la base antes de colocar la solera.",
        "Verifico alineación y escuadra de la solera con cuerda y medidas.",
        "Controlo tipo, cantidad y penetración de anclajes.",
        "Coloco la barrera de humedad de forma continua y sin daños.",
        "No corto la solera sin refuerzo aprobado."
      ],
      quiz: [
        { q: "¿Qué función cumple la barrera de humedad bajo la solera?", options: ["Aislar térmicamente", "Evitar el paso de humedad hacia el acero", "Fijar los montantes", "Reemplazar el anclaje"], answer: 1, why: "La barrera corta la capilaridad y protege la solera de la humedad del hormigón." },
        { q: "¿Qué se debe hacer si la platea tiene un desnivel localizado?", options: ["Suplementar con madera", "Corregir el nivel antes de anclar", "Forzar la solera", "Ignorarlo"], answer: 1, why: "Forzar o suplementar deforma el panel; el nivel se corrige en la base." },
        { q: "¿Quién define la separación de los anclajes?", options: ["El montador", "El cálculo estructural y el plano", "El proveedor de pintura", "El vecino"], answer: 1, why: "La separación y el tipo de anclaje son parte del cálculo estructural." }
      ],
      exercise: "Escribí el procedimiento de colocación de una solera inferior en 8 pasos, indicando qué control harías al final de cada uno."
    },
    {
      id: "sf-504",
      title: "Prefabricación de paneles y logística",
      duration: "26 min",
      type: "Taller",
      summary: "Armar paneles en el suelo, con medidas y códigos, reduce errores y acelera el montaje. Cómo organizar el taller y el transporte.",
      content: `
        <h2>Por qué prefabricar</h2>
        <p>Armar los paneles en una superficie plana y controlada permite:</p>
        <ul>
          <li>Verificar medidas y escuadra antes de subir.</li>
          <li>Atornillar con mejor acceso y postura.</li>
          <li>Reducir el tiempo de montaje en altura.</li>
          <li>Detectar faltantes de perfiles antes de empezar.</li>
          <li>Estandarizar paneles repetidos.</li>
        </ul>
        <p>En obras pequeñas se prefabrica en el suelo, junto a la platea. En obras mayores se usa un taller con mesas de armado.</p>

        <h2>La mesa de armado</h2>
        <p>Una mesa o superficie plana, nivelada y limpia es la base de la precisión. Debe permitir:</p>
        <ul>
          <li>Apoyar el panel completo sin que se flexione.</li>
          <li>Fijar topes o escuadras para repetir medidas.</li>
          <li>Marcar ejes y posiciones de montantes.</li>
          <li>Trabajar con espacio para cortar y atornillar.</li>
        </ul>
        <div class="callout info"><strong>Consejo:</strong> una mesa con topes fijos para el ancho del panel y una escuadra grande permite armar paneles repetidos en serie con muy poca variación.</div>

        <h2>Secuencia de armado de un panel</h2>
        <ol class="steps">
          <li><b>Leer el plano de taller</b>Identificar código, medidas, aberturas y refuerzos.</li>
          <li><b>Cortar las piezas</b>Soleras, montantes, dinteles y refuerzos con las longitudes indicadas.</li>
          <li><b>Marcar las soleras</b>Posición de cada montante desde un extremo de referencia.</li>
          <li><b>Presentar en la mesa</b>Soleras arriba y abajo, montantes en su posición.</li>
          <li><b>Verificar escuadra</b>Diagonales iguales y medidas generales.</li>
          <li><b>Fijar montantes a soleras</b>Con el tornillaje especificado.</li>
          <li><b>Colocar refuerzos y dinteles</b>Jambas, king studs y montantes de dintel.</li>
          <li><b>Control final</b>Medidas, escuadra, tornillos y código.</li>
          <li><b>Etiquetar</b>Código, posición, sentido y peso aproximado.</li>
        </ol>

        <h2>Códigos y trazabilidad</h2>
        <p>Cada panel debe tener un código que coincida con el plano de montaje. Un sistema simple:</p>
        <ul>
          <li><strong>Nivel:</strong> PB (planta baja), PA (planta alta).</li>
          <li><strong>Tipo:</strong> M (muro), E (entrepiso), C (cubierta).</li>
          <li><strong>Número:</strong> 01, 02, 03…</li>
          <li><strong>Ejemplo:</strong> PB-M03.</li>
        </ul>
        <p>La etiqueta se coloca en un lugar visible y se repite en la lista de carga. Así el montador sabe qué panel va en cada posición sin adivinar.</p>

        <h2>Transporte y acopio</h2>
        <ul>
          <li>Transportá los paneles en posición vertical u horizontal según su rigidez, con apoyos que eviten deformaciones.</li>
          <li>No los apoyes sobre el borde de un solo montante.</li>
          <li>Amarrá la carga para que no se desplace.</li>
          <li>Descargá en el orden de montaje para no mover todo dos veces.</li>
          <li>Acopiá sobre tarimas, bajo cubierta y lejos del tránsito.</li>
        </ul>

        <h2>Seguridad en el taller</h2>
        <ul>
          <li>Guantes anticorte y gafas al cortar.</li>
          <li>Herramientas con cable y enchufe en buen estado.</li>
          <li>Orden y limpieza: las virutas y recortes cortan.</li>
          <li>No levantar paneles grandes sin ayuda o equipo.</li>
          <li>Delimitar la zona de corte y de armado.</li>
        </ul>

        <h2>Control de calidad del panel</h2>
        <table>
          <thead><tr><th>Control</th><th>Criterio</th></tr></thead>
          <tbody>
            <tr><td>Medidas generales</td><td>Según plano de taller</td></tr>
            <tr><td>Escuadra</td><td>Diagonales iguales</td></tr>
            <tr><td>Posición de montantes</td><td>Según marca desde el extremo de referencia</td></tr>
            <tr><td>Aberturas</td><td>Medida libre y refuerzos completos</td></tr>
            <tr><td>Tornillos</td><td>Tipo, cantidad y penetración</td></tr>
            <tr><td>Estado del perfil</td><td>Sin golpes, óxido rojo ni cortes no previstos</td></tr>
            <tr><td>Etiqueta</td><td>Código legible y coincidente</td></tr>
          </tbody>
        </table>
      `,
      checklist: [
        "Sé por qué conviene prefabricar paneles en el suelo.",
        "Conozco la secuencia de armado de un panel.",
        "Uso códigos que coinciden con el plano de montaje.",
        "Transporto y acopio los paneles sin deformarlos.",
        "Controlo medidas, escuadra, tornillos y etiqueta antes de subir."
      ],
      quiz: [
        { q: "¿Cuál es la ventaja principal de prefabricar paneles?", options: ["Usar menos tornillos", "Controlar medidas y escuadra antes del montaje", "Evitar el cálculo", "No necesitar planos"], answer: 1, why: "El armado en mesa plana permite verificar geometría y fijaciones con mejor acceso." },
        { q: "¿Qué debe incluir la etiqueta de un panel?", options: ["Solo el nombre del cliente", "Código, posición y sentido de montaje", "El precio", "La marca de pintura"], answer: 1, why: "El código y la posición permiten identificar el panel y colocarlo sin errores." },
        { q: "¿Cómo se verifica la escuadra de un panel armado?", options: ["Contando montantes", "Comparando diagonales", "Midiendo el espesor", "Mirando la etiqueta"], answer: 1, why: "La igualdad de diagonales confirma que el panel es rectangular." }
      ],
      exercise: "Armá la lista de piezas y la etiqueta para un panel PB-M05 de 3,20 x 2,60 m con una puerta de 0,90 m. Indicá cuántos montantes, soleras y refuerzos necesitás."
    }
  ]
});
