/* Módulo 9 — Tinglado + steel framing: vivienda bajo cubierta */
window.COURSE.modules.push({
  id: "m9",
  title: "Tinglado + steel framing: vivienda bajo cubierta",
  goal: "Usar la estructura de un tinglado como cubierta y esqueleto, con piso elevado sobre vigas y columnas nuevas, y paredes de steel framing entre las columnas.",
  lessons: [
    {
      id: "sf-901",
      title: "El esquema: tinglado como cubierta y steel framing como cerramiento",
      duration: "24 min",
      type: "Sistema",
      summary: "Un tinglado elevado hace de cubierta y esqueleto; el piso se arma sobre vigas y columnas nuevas; las paredes de steel framing cierran entre las columnas. Es un esquema muy usado y el peso juega a favor.",
      diagram: "tingladoScheme",
      content: `
        <h2>De qué estamos hablando</h2>
        <p>El esquema consiste en aprovechar una estructura tipo <strong>tinglado</strong> (columnas, vigas o cabios, correas y chapa) como cubierta y esqueleto general de la vivienda. El piso no va sobre el techo: se arma un <strong>piso elevado</strong> sobre vigas de piso, que descansan en <strong>columnas nuevas</strong> que bajan hasta el suelo con sus propios dados o plateas. Las paredes son de <strong>steel framing</strong>, montadas entre las columnas del tinglado y apoyadas en el borde del piso.</p>
        <p>En Argentina y LATAM se ve mucho con mampostería: tinglado + paredes de ladrillo + piso. Si eso funciona, el steel framing parte con ventaja porque pesa bastante menos.</p>

        <h2>Comparación de pesos</h2>
        <table>
          <thead><tr><th>Solución</th><th>Peso aproximado</th><th>Qué implica</th></tr></thead>
          <tbody>
            <tr><td>Pared de ladrillo hueco + revoques</td><td>Del orden de 200 a 250 kg/m²</td><td>Peso alto sobre vigas de borde y piso</td></tr>
            <tr><td>Pared de steel framing con placas y lana</td><td>Del orden de 40 a 70 kg/m²</td><td>Más liviana, rápida y seca</td></tr>
            <tr><td>Piso elevado liviano con tablero</td><td>Menor que carpeta cerámica</td><td>Conviene controlar flecha y vibración</td></tr>
          </tbody>
        </table>
        <p>Los valores son orientativos y dependen de espesores. La conclusión práctica es clara: <strong>el steel framing no es el problema de peso</strong>. El desafío está en el piso elevado, en las columnas nuevas y en cómo se conectan las paredes a la estructura existente.</p>

        <h2>Los tres subsistemas y sus caminos de carga</h2>
        <table>
          <thead><tr><th>Subsistema</th><th>Elementos</th><th>Camino de carga</th></tr></thead>
          <tbody>
            <tr><td>Cubierta del tinglado</td><td>Chapa, correas, cabios o vigas, columnas existentes</td><td>Chapa → correas → cabios → columnas → bases existentes</td></tr>
            <tr><td>Piso elevado</td><td>Viguetas, vigas de piso, columnas nuevas, dados</td><td>Piso → viguetas → vigas → columnas nuevas → dados</td></tr>
            <tr><td>Paredes de steel framing</td><td>Soleras, montantes, dinteles, placas</td><td>Peso de pared → solera inferior → viga de borde del piso</td></tr>
          </tbody>
        </table>
        <div class="callout"><strong>Clave del esquema:</strong> el techo lo sostiene el tinglado; el piso y las paredes los sostiene la estructura nueva del piso. Si se separan bien los caminos, cada sistema trabaja para lo que fue pensado.</div>

        <h2>Cómo se ve en corte</h2>
        <p>En el diagrama:</p>
        <ol class="steps">
          <li><b>Cubierta</b>Chapa sobre correas y cabios, apoyada en las columnas del tinglado.</li>
          <li><b>Columnas del tinglado</b>Son el esqueleto exterior. No se cuelga de ellas el piso: se usan para cerrar y sostener la cubierta.</li>
          <li><b>Viga de piso nueva</b>Corre horizontalmente a la altura del piso elevado.</li>
          <li><b>Columnas nuevas</b>Bajan desde la viga de piso hasta dados de hormigón en el terreno.</li>
          <li><b>Piso</b>Tablero estructural y terminación, con cámara ventilada abajo.</li>
          <li><b>Paredes de steel framing</b>Se arman entre columnas, desde el borde del piso hasta el techo.</li>
        </ol>

        <h2>Cuándo conviene y cuándo revisar</h2>
        <p><strong>Conviene</strong> si ya tenés un tinglado en buen estado, con luces razonables y querés una vivienda de una planta, liviana, bajo cubierta, con piso elevado y cámara ventilada.</p>
        <p><strong>Hay que revisar</strong> si las luces entre pórticos son muy grandes (más de 4–5 m), si el tinglado está corroído o tiene fundaciones dudosas, si la altura del alero es baja, o si el municipio no permite vivienda en ese terreno.</p>

        <h2>Errores de concepto</h2>
        <ul>
          <li>Creer que el steel framing “no aguanta” cuando pesa menos que el ladrillo.</li>
          <li>Apoyar el piso sobre las correas del techo: las correas son para chapa, no para personas.</li>
          <li>Usar los tirantes del tinglado como vigas de piso sin verificar flexión.</li>
          <li>Atar rígidamente las paredes al techo, transmitiéndole cargas que no le corresponden.</li>
          <li>Dejar la cámara de abajo sin ventilación.</li>
        </ul>
      `,
      checklist: [
        "Puedo explicar el esquema en una frase: tinglado para techo, estructura nueva para piso y paredes.",
        "Sé que el steel framing pesa menos que la mampostería.",
        "Identifico los tres subsistemas y sus caminos de carga.",
        "No apoyo el piso sobre correas ni cuelgo paredes del techo."
      ],
      quiz: [
        { q: "En este esquema, ¿qué sostiene el peso del piso elevado?", options: ["Las correas del techo", "Vigas de piso y columnas nuevas con sus dados", "La chapa de cubierta", "Las paredes de ladrillo"], answer: 1, why: "El piso se apoya en vigas y columnas nuevas que bajan a sus propias fundaciones." },
        { q: "¿Por qué el steel framing es favorable respecto de la mampostería en este esquema?", options: ["Porque es más pesado", "Porque pesa bastante menos", "Porque no necesita anclajes", "Porque reemplaza al tinglado"], answer: 1, why: "Una pared de steel framing pesa una fracción de lo que pesa un muro de ladrillo con revoques." },
        { q: "¿Qué elemento NO debe usarse como piso?", options: ["Viga de piso calculada", "Viguetas apoyadas en vigas", "Correas del techo", "Tablero estructural sobre viguetas"], answer: 2, why: "Las correas están diseñadas para sostener la chapa de cubierta, no cargas de piso." }
      ],
      exercise: "Dibujá en corte tu tinglado: marcá columnas, cubierta, viga de piso, columnas nuevas, dados, piso y paredes. Trazá con dos colores distintos el camino de carga del techo y el del piso."
    },
    {
      id: "sf-902",
      title: "Piso elevado: vigas, columnas nuevas y fundaciones",
      duration: "30 min",
      type: "Estructura",
      summary: "El corazón del esquema: cómo se arma un piso elevado firme sobre vigas y columnas nuevas, con dados propios y cámara ventilada.",
      diagram: "floorDetail",
      content: `
        <h2>Qué es el piso elevado</h2>
        <p>Es un <strong>entrepiso liviano</strong> a nivel de piso, separado del terreno: viguetas de steel framing apoyadas en vigas de piso, que a su vez descansan en columnas nuevas con fundaciones propias. Abajo queda una <strong>cámara ventilada</strong> que protege de la humedad.</p>

        <h2>Componentes</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Función</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Viguetas C</td><td>Salvan la luz entre vigas y reciben el tablero</td><td>Separación 400 mm; luces según cálculo</td></tr>
            <tr><td>Vigas de piso</td><td>Reciben viguetas y llevan la carga a columnas</td><td>Sección y flecha calculadas</td></tr>
            <tr><td>Viga de borde</td><td>Cierra el perímetro y recibe la solera de las paredes</td><td>Debe recibir el peso de la pared</td></tr>
            <tr><td>Columnas nuevas</td><td>Bajan la carga hasta el terreno</td><td>Perfil, placa base y arriostramiento</td></tr>
            <tr><td>Dados / plateas</td><td>Fundación de cada columna</td><td>Dimensionados para las cargas nuevas</td></tr>
            <tr><td>Tablero estructural</td><td>Diafragma y base de terminación</td><td>Fijación y juntas apoyadas</td></tr>
            <tr><td>Banda acústica</td><td>Desolidariza la terminación</td><td>Si se busca piso flotante</td></tr>
          </tbody>
        </table>

        <h2>¿Se pueden usar las vigas inferiores del tinglado?</h2>
        <p>Depende de qué sean. Los <strong>tirantes</strong> o vigas inferiores de una cercha están para tracción del techo, no para flexión de piso. Solo se usan como vigas de piso si el ingeniero verifica:</p>
        <ul>
          <li>Momento, corte y flecha para la carga de vivienda.</li>
          <li>Estado de la pieza y de sus uniones.</li>
          <li>Que la nueva carga no altere el equilibrio de la cercha.</li>
        </ul>
        <div class="callout warn"><strong>Lo más seguro:</strong> armar vigas de piso nuevas, paralelas o independientes de las del tinglado, y apoyarlas en columnas nuevas. Si el cálculo permite reutilizar una viga existente, mejor; si no, se agrega.</div>

        <h2>Columnas nuevas y fundaciones</h2>
        <ol class="steps">
          <li><b>Definir luces</b>Separación entre columnas nuevas según el cálculo de las vigas de piso. Cada 2 a 3 m es habitual; con luces mayores hay que aumentar la viga.</li>
          <li><b>Replantear</b>Ubicar cada columna con ejes y escuadra.</li>
          <li><b>Ejecutar los dados</b>Hormigón armado con la dimensión y profundidad del cálculo. Cada columna tiene su dado: no se apoya en el piso de tierra ni en un ladrillo.</li>
          <li><b>Colocar placa base y anclajes</b>Según detalle.</li>
          <li><b>Montar columnas</b>Perfil C doble, tubular o perfil estructural según cálculo.</li>
          <li><b>Arriostrar</b>Diagonales o cruces provisionales y definitivas.</li>
          <li><b>Montar vigas de piso</b>Con uniones y apoyos definidos.</li>
          <li><b>Colocar viguetas y tablero</b>Con control de nivel y flecha.</li>
        </ol>

        <h2>Flecha, vibración y confort</h2>
        <ul>
          <li>La flecha admisible para piso de vivienda con terminación rígida suele ser exigente (del orden de L/360 o más).</li>
          <li>Reducir la luz es la forma más efectiva de bajar flecha y vibración: agregar una columna intermedia y una viga.</li>
          <li>El tablero continuo y bien fijado ayuda como diafragma y reduce la sensación de “piso blando”.</li>
          <li>Si el piso cerámico está previsto, decirlo en el cálculo: pesa y exige más flecha.</li>
        </ul>

        <h2>Cámara ventilada y humedad</h2>
        <ul>
          <li>Dejar 40 a 60 cm entre el terreno y el fondo de las vigas.</li>
          <li>Ventilación cruzada con rejillas o aberturas en el perímetro.</li>
          <li>Terreno con pendiente que saque el agua.</li>
          <li>Barrera de humedad o membrana sobre el terreno si el detalle lo indica.</li>
          <li>Nada de guardar escombros ni tierra en la cámara.</li>
        </ul>

        <div class="callout gold"><strong>Control de calidad del piso:</strong> nivel, flecha, arriostramiento de columnas, planchuelas de apoyo, fijación del tablero y ventilación. Todo antes de colocar las paredes.</div>
      `,
      checklist: [
        "Sé qué elementos forman el piso elevado.",
        "Entiendo que los tirantes del tinglado no son vigas de piso sin verificación.",
        "Cada columna nueva baja a su propio dado de hormigón.",
        "Contemplo flecha, vibración y ventilación de la cámara.",
        "Controlo el piso antes de montar las paredes."
      ],
      quiz: [
        { q: "¿Qué sostiene las vigas de piso en este esquema?", options: ["Las correas del techo", "Columnas nuevas con dados propios", "Las paredes de steel framing", "La chapa de cubierta"], answer: 1, why: "Las vigas de piso descansan en columnas nuevas que transmiten la carga a dados de hormigón." },
        { q: "¿Por qué los tirantes de una cercha no son automáticamente vigas de piso?", options: ["Porque son de madera", "Porque trabajan a tracción del techo y no están verificados para flexión de piso", "Porque están pintados", "Porque no existen"], answer: 1, why: "Su función original es distinta; solo pueden usarse con verificación de flexión, corte y flecha." },
        { q: "¿Qué ayuda a reducir la sensación de piso blando?", options: ["Aumentar la luz de las viguetas", "Reducir la luz con columnas intermedias y usar tablero continuo", "Dejar la cámara cerrada", "Quitar bloqueos"], answer: 1, why: "Menor luz aumenta la rigidez; el tablero continuo y bien fijado aporta diafragma y rigidez." }
      ],
      exercise: "Para un piso de 6,00 x 8,00 m, dibujá la planta: posición de columnas nuevas, vigas de piso y viguetas cada 400 mm. Estimá cuántas columnas y dados necesitás."
    },
    {
      id: "sf-903",
      title: "Paredes de steel framing entre columnas del tinglado",
      duration: "28 min",
      type: "Montaje",
      summary: "Las paredes cierran entre columnas y apoyan en el borde del piso. Uniones deslizantes, refuerzos en aberturas y ninguna carga colgada del techo.",
      content: `
        <h2>Función de las paredes</h2>
        <p>Las paredes de steel framing cumplen dos funciones: <strong>cerrar</strong> la vivienda y <strong>recibir las terminaciones, aislación e instalaciones</strong>. Si se diseña como cerramiento no portante, el techo lo sigue sosteniendo el tinglado y el piso lo sostiene la estructura nueva. Así cada cosa trabaja donde corresponde.</p>

        <h2>Apoyo y encuentros</h2>
        <table>
          <thead><tr><th>Encuentro</th><th>Cómo se resuelve</th><th>Cuidado</th></tr></thead>
          <tbody>
            <tr><td>Solera inferior</td><td>Sobre la viga de borde o el borde del piso</td><td>Anclada; la viga recibe el peso de la pared</td></tr>
            <tr><td>Solera superior</td><td>Bajo la estructura del techo, sin colgar carga</td><td>Unión deslizante o con holgura</td></tr>
            <tr><td>Junto a columna del tinglado</td><td>Montantes próximos y fijación con clips</td><td>Permitir movimiento diferencial</td></tr>
            <tr><td>Esquina</td><td>Montantes dobles o perfil especial</td><td>Continuidad y escuadra</td></tr>
            <tr><td>Aberturas</td><td>Jambas y dinteles propios de la pared</td><td>No cortar la columna del tinglado</td></tr>
          </tbody>
        </table>

        <h2>Unión deslizante: por qué importa</h2>
        <p>El tinglado y el piso nuevo no se mueven exactamente igual: el techo puede flexionar con viento o carga, y el piso asentarse unos milímetros. Si la pared se atora rígidamente entre ambos, se fisura o transmite cargas al techo.</p>
        <ul>
          <li>Usar clips, flejes o ángulos con <strong>ranura</strong> que permitan deslizamiento vertical.</li>
          <li>Dejar holguras previstas en la solera superior.</li>
          <li>No soldar ni atornillar rígidamente la pared al techo.</li>
          <li>No apoyar el techo en la pared: el techo ya tiene sus columnas.</li>
        </ul>
        <div class="callout"><strong>Regla:</strong> la pared de steel framing “flota” entre el piso y el techo, fijada para no caerse pero libre para acompañar movimientos.</div>

        <h2>Montaje entre columnas</h2>
        <ol class="steps">
          <li><b>Medir el vano</b>Distancia libre entre columnas y altura desde el piso hasta el techo.</li>
          <li><b>Armar el panel</b>En el piso o en taller: soleras, montantes cada 400 o 600 mm.</li>
          <li><b>Levantar y presentar</b>Encajado entre columnas, con holguras previstas.</li>
          <li><b>Aplomar y escuadrar</b>Antes de fijar.</li>
          <li><b>Fijar al piso</b>Solera inferior anclada a la viga de borde.</li>
          <li><b>Vincular a columnas</b>Con clips o ángulos deslizantes según detalle.</li>
          <li><b>Resolver aberturas</b>Jambas, dinteles y montantes de dintel.</li>
          <li><b>Arriostrar</b>Hasta colocar las placas estructurales.</li>
        </ol>

        <h2>Alturas grandes</h2>
        <p>Los tinglados suelen tener aleros de 3 a 4 m o más. Una pared más alta necesita:</p>
        <ul>
          <li>Montantes de mayor sección o refuerzo.</li>
          <li>Una línea horizontal de arriostramiento o perfil intermedio.</li>
          <li>Placas estructurales que aporten rigidez.</li>
          <li>Más cuidado con el pandeo y las uniones.</li>
        </ul>

        <h2>Puentes térmicos en las columnas del tinglado</h2>
        <p>Las columnas metálicas atraviesan la pared y son puentes térmicos. Se resuelven con:</p>
        <ul>
          <li>Aislación continua del lado exterior o interior.</li>
          <li>Placa con aislante o cámara que cubra la columna.</li>
          <li>Sellado de encuentros y continuidad de la barrera de aire.</li>
          <li>Evitar que la columna quede expuesta al interior.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Atar la pared rígidamente al techo.</li>
          <li>Apoyar la solera sobre una vigueta sin viga de borde.</li>
          <li>Cortar o perforar columnas del tinglado.</li>
          <li>Usar dinteles menores a los del cálculo.</li>
          <li>Olvidar el arriostramiento antes de las placas.</li>
        </ul>
      `,
      checklist: [
        "Las paredes apoyan en la viga de borde del piso, no en el terreno.",
        "La solera superior se une de forma deslizante, sin colgar cargas del techo.",
        "No corto ni perforo columnas del tinglado sin autorización.",
        "Resuelvo aberturas con jambas y dinteles propios.",
        "Preveo el puente térmico de las columnas metálicas."
      ],
      quiz: [
        { q: "¿Por qué la unión pared-techo debe permitir deslizamiento?", options: ["Para que entre el agua", "Porque el techo y el piso pueden moverse distinto y la pared no debe transmitir cargas", "Para ahorrar tornillos", "Porque lo exige la pintura"], answer: 1, why: "Una unión deslizante evita fisuras y que la pared cargue al techo con movimientos diferenciales." },
        { q: "¿Dónde apoya la solera inferior de la pared?", options: ["Directamente en la tierra", "En la viga de borde del piso elevado", "En las correas del techo", "En el cielorraso"], answer: 1, why: "La pared descansa en el borde del piso, que transmite su peso a vigas y columnas nuevas." },
        { q: "¿Cómo se resuelve una ventana en este esquema?", options: ["Cortando una columna del tinglado", "Con jambas y dintel propios dentro del panel de steel framing", "Colgando el marco del techo", "Sin refuerzos"], answer: 1, why: "La abertura se enmarca dentro de la pared con jambas y dinteles calculados, sin tocar la estructura del tinglado." }
      ],
      exercise: "Dibujá el encuentro entre una columna del tinglado y la pared de steel framing, indicando solera, montante, clip deslizante y aislación continua."
    },
    {
      id: "sf-904",
      title: "Piso flotante, tablero y terminaciones",
      duration: "24 min",
      type: "Terminaciones",
      summary: "Diferencia entre piso elevado y piso flotante acústico, y cómo combinarlos para un piso firme, silencioso y sin fisuras.",
      content: `
        <h2>Dos conceptos que se combinan</h2>
        <ul>
          <li><strong>Piso elevado:</strong> está separado del terreno y apoyado en vigas y columnas nuevas. Es una decisión estructural.</li>
          <li><strong>Piso flotante:</strong> es una terminación que no está rígidamente unida a la estructura; lleva una banda elástica para desolidarizar. Es una decisión acústica y de terminación.</li>
        </ul>
        <p>Se pueden usar juntos: piso elevado estructuralmente y, arriba, una terminación flotante.</p>

        <h2>Capas típicas</h2>
        <table>
          <thead><tr><th>Capa</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td>Terminación</td><td>Cerámico, madera, vinílico o microcemento</td></tr>
            <tr><td>Banda acústica</td><td>Desolidariza la terminación del tablero</td></tr>
            <tr><td>Placa de piso / base</td><td>Reparte carga y da soporte a la terminación</td></tr>
            <tr><td>Tablero estructural</td><td>Diafragma rígido y base del sistema</td></tr>
            <tr><td>Viguetas y vigas</td><td>Estructura del piso</td></tr>
            <tr><td>Aislación entre viguetas</td><td>Confort acústico y térmico</td></tr>
          </tbody>
        </table>

        <h2>Terminaciones sobre piso liviano</h2>
        <ul>
          <li><strong>Cerámico:</strong> exige flecha controlada; usar adhesivo flexible y juntas de movimiento.</li>
          <li><strong>Madera o laminado:</strong> dejar junta perimetral y prever el espesor total.</li>
          <li><strong>Vinílico:</strong> necesita base lisa; verificar planeidad.</li>
          <li><strong>Microcemento:</strong> base estable y juntas previstas.</li>
        </ul>
        <div class="callout warn"><strong>El cerámico no perdona la flecha.</strong> Si el piso del cálculo flexiona de más, la pieza se despega o se fisura. Primero se verifica la estructura; después se elige la terminación.</div>

        <h2>Piso flotante acústico: reglas</h2>
        <ol class="steps">
          <li><b>Banda perimetral</b>En todo el borde, en el encuentro con paredes y columnas.</li>
          <li><b>Placa flotante</b>Va sobre la banda, sin tocar rígidamente la estructura.</li>
          <li><b>Terminación</b>Sobre la placa, con juntas de movimiento.</li>
          <li><b>Nada</b>Se fija atravesando la placa flotante desde la estructura.</li>
          <li><b>Zócalos</b>Van fijados a la pared, no al piso flotante.</li>
          <li><b>Puertas</b>Se ajustan con la holgura para el movimiento.</li>
        </ol>

        <h2>Aislación y acústica del piso elevado</h2>
        <ul>
          <li>Lana mineral entre viguetas.</li>
          <li>Banda elástica bajo el tablero o entre la viga y la vigueta cuando el sistema lo prevé.</li>
          <li>Sellado perimetral.</li>
          <li>Evitar fijaciones rígidas entre la terminación y la estructura.</li>
        </ul>

        <h2>Cámara ventilada y acceso</h2>
        <ul>
          <li>Dejar registros de inspección en el piso para ver la cámara.</li>
          <li>Ventilación cruzada permanente.</li>
          <li>No bloquear las rejillas con terminaciones.</li>
          <li>Iluminación y toma en la cámara si se prevé mantenimiento.</li>
        </ul>

        <h2>Control de calidad</h2>
        <table>
          <thead><tr><th>Punto</th><th>Criterio</th></tr></thead>
          <tbody>
            <tr><td>Nivel</td><td>Uniforme en toda la superficie</td></tr>
            <tr><td>Fijación del tablero</td><td>Separación y tipo de tornillo del sistema</td></tr>
            <tr><td>Juntas del tablero</td><td>Apoyadas y trabadas</td></tr>
            <tr><td>Fisuras</td><td>Sin fisuras visibles antes de la terminación</td></tr>
            <tr><td>Ventilación</td><td>Rejillas libres</td></tr>
            <tr><td>Acústica</td><td>Sin puentes rígidos</td></tr>
          </tbody>
        </table>
      `,
      checklist: [
        "Distingo piso elevado (estructura) de piso flotante (terminación).",
        "Elijo la terminación según la flecha calculada.",
        "Coloco banda perimetral y no fijo nada atravesando el piso flotante.",
        "Aíslo entre viguetas y sello perimetral.",
        "Dejo registros y ventilación accesibles."
      ],
      quiz: [
        { q: "¿Qué es un piso flotante?", options: ["Un piso apoyado en el terreno", "Una terminación desolidarizada de la estructura con banda elástica", "Un piso de hormigón", "Un techo invertido"], answer: 1, why: "El piso flotante es una terminación que no está rígidamente unida a la estructura." },
        { q: "¿Qué necesita un piso cerámico sobre entrepiso liviano?", options: ["Nada especial", "Flecha controlada, adhesivo flexible y juntas de movimiento", "Más peso", "Quitar la aislación"], answer: 1, why: "La rigidez debe estar en el cálculo; el adhesivo flexible y las juntas absorben movimientos menores." },
        { q: "¿Dónde se fija el zócalo en un piso flotante?", options: ["Atravesando la placa flotante", "A la pared", "Al tablero estructural", "No se fija"], answer: 1, why: "El zócalo se fija a la pared para no rigidizar la placa flotante." }
      ],
      exercise: "Escribí de abajo hacia arriba las capas de tu piso definitivo e indicá cuáles son estructurales y cuáles son de terminación."
    },
    {
      id: "sf-905",
      title: "Envolvente: cubierta de chapa, aislación y encuentros",
      duration: "26 min",
      type: "Envolvente",
      summary: "La cubierta de tinglado protege la casa, pero no aísla por sí sola. Cómo resolver térmica, condensación, sellos y encuentros con las paredes.",
      diagram: "wallPlan",
      content: `
        <h2>Una cubierta de tinglado no es una cubierta de vivienda</h2>
        <p>La chapa sobre correas es una excelente barrera de agua, pero una vivienda necesita además:</p>
        <ul>
          <li><strong>Aislación térmica</strong> continua debajo de la chapa.</li>
          <li><strong>Barrera de vapor</strong> del lado cálido (interior).</li>
          <li><strong>Cámara de aire ventilada</strong> entre aislación y chapa.</li>
          <li><strong>Cielorraso</strong> o terminación interior.</li>
          <li><strong>Sellos</strong> en todos los encuentros.</li>
        </ul>

        <h2>Esquema de cubierta para vivienda</h2>
        <ol class="steps">
          <li><b>Chapa de cubierta</b>Sobre correas, con pendiente y fijaciones.</li>
          <li><b>Cámara ventilada</b>Entre chapa y aislación, con entrada de aire en el alero y salida en la cumbrera.</li>
          <li><b>Aislación térmica</b>Lana mineral o placa continua, sin huecos.</li>
          <li><b>Barrera de vapor / aire</b>Del lado interior, continua.</li>
          <li><b>Estructura de sostén</b>Cabios o correas del cielorraso.</li>
          <li><b>Cielorraso</b>Placa de yeso o similar, con sellos.</li>
        </ol>
        <div class="callout info"><strong>El orden importa.</strong> Si la barrera de vapor queda del lado de la chapa, el vapor condensa dentro de la aislación. La posición se define según el clima y el proyecto.</div>

        <h2>Encuentro de pared con cubierta</h2>
        <p>Es el punto donde se juntan dos sistemas distintos. Debe resolver:</p>
        <ul>
          <li><strong>Continuidad de la barrera de aire</strong> entre pared y techo.</li>
          <li><strong>Continuidad de la aislación</strong> sin cortes.</li>
          <li><strong>Sellado exterior</strong> contra el viento y la lluvia.</li>
          <li><strong>Goterón o remate</strong> que impida el ingreso de agua.</li>
          <li><strong>Holgura</strong> para el movimiento diferencial entre tinglado y piso.</li>
        </ul>

        <h2>Puentes térmicos del tinglado</h2>
        <table>
          <thead><tr><th>Elemento</th><th>Problema</th><th>Solución</th></tr></thead>
          <tbody>
            <tr><td>Columnas metálicas</td><td>Atraviesan la aislación de la pared</td><td>Capa continua exterior o interior</td></tr>
            <tr><td>Cabios y correas</td><td>Puente entre chapa y cielorraso</td><td>Aislación por debajo, no entre correas</td></tr>
            <tr><td>Encuentro alero</td><td>Zona fría y húmeda</td><td>Sello y aislación del perímetro</td></tr>
            <tr><td>Piso elevado</td><td>Piso frío por cámara ventilada</td><td>Aislación bajo el tablero y entre viguetas</td></tr>
          </tbody>
        </table>

        <h2>Paredes exteriores entre columnas</h2>
        <ul>
          <li>Barrera de agua y viento por fuera de los montantes.</li>
          <li>Aislación continua que cubra también las columnas.</li>
          <li>Placa exterior o revestimiento ventilado.</li>
          <li>Cinta y sellador en todos los encuentros y pasos.</li>
          <li>Zócalo separado del terreno, con goterón.</li>
        </ul>

        <h2>Ventilación y condensación</h2>
        <ul>
          <li>La cámara de la cubierta debe tener entrada y salida de aire.</li>
          <li>Baños y cocinas necesitan extracción.</li>
          <li>No bloquear la ventilación con aislación mal colocada.</li>
          <li>La cámara del piso también ventila.</li>
          <li>Revisar puentes térmicos antes de cerrar.</li>
        </ul>

        <h2>Errores frecuentes</h2>
        <ul>
          <li>Aislar solo entre correas, dejando el puente de la correa.</li>
          <li>Poner la barrera de vapor del lado equivocado.</li>
          <li>Dejar la cámara de techo sin ventilación.</li>
          <li>No sellar el encuentro pared-techo.</li>
          <li>Apoyar el cielorraso de la pared de steel framing cargándola.</li>
        </ul>
      `,
      checklist: [
        "La cubierta de chapa lleva aislación, barrera de vapor y cámara ventilada.",
        "Resuelvo la continuidad de aire y aislación en el encuentro pared-techo.",
        "Cubro las columnas metálicas con aislación continua.",
        "Verifico ventilación de cubierta, cámara de piso y baños.",
        "Sello todos los pasos de instalaciones."
      ],
      quiz: [
        { q: "¿Qué necesita la cubierta de chapa para ser una cubierta de vivienda?", options: ["Solo pintura", "Aislación térmica, barrera de vapor, cámara ventilada y cielorraso", "Más correas", "Nada más"], answer: 1, why: "La chapa es barrera de agua, pero el confort y la condensación exigen las demás capas." },
        { q: "¿Dónde suele ir la barrera de vapor en la cubierta?", options: ["Del lado de la chapa", "Del lado cálido, es decir, hacia el interior", "Sobre el terreno", "No se usa"], answer: 1, why: "En climas fríos la barrera de vapor se ubica del lado cálido para evitar condensación dentro de la aislación." },
        { q: "¿Qué problema generan las columnas metálicas del tinglado?", options: ["Aumentan la aislación", "Son puentes térmicos que atraviesan la pared", "No influyen", "Impiden ventilar"], answer: 1, why: "El acero conduce calor; la columna debe quedar cubierta por aislación continua." }
      ],
      exercise: "Dibujá un corte del encuentro entre la pared de steel framing y la cubierta del tinglado, indicando chapa, correa, aislación, barrera de vapor, sello y goterón."
    },
    {
      id: "sf-906",
      title: "Secuencia de obra, refuerzos y control",
      duration: "26 min",
      type: "Gestión",
      summary: "El orden correcto para construir: verificar el tinglado, hacer las fundaciones nuevas, el piso, las paredes y recién después cerrar.",
      content: `
        <h2>Antes de empezar: verificar o proyectar</h2>
        <p>Si el tinglado ya existe, hay que relevarlo:</p>
        <ul>
          <li>Perfiles, secciones y estado de columnas, vigas y correas.</li>
          <li>Luces entre pórticos y altura del alero.</li>
          <li>Tipo y estado de las fundaciones existentes.</li>
          <li>Corrosión, bulones, soldaduras y anclajes.</li>
          <li>Cubierta: chapa, correas, filtraciones y pendientes.</li>
          <li>Ubicación, vientos y sismo de la zona.</li>
        </ul>
        <p>Si el tinglado se proyecta nuevo, se calcula junto con la vivienda desde el principio: es la situación más favorable.</p>
        <div class="callout warn"><strong>Cambio de uso:</strong> un tinglado suele estar habilitado como depósito, galpón o uso rural. Para vivienda necesitás consultar el municipio: habitabilidad, retiros, uso del suelo y planos firmados por profesional.</div>

        <h2>Secuencia recomendada</h2>
        <ol class="steps">
          <li><b>Proyecto y permisos</b>Arquitectura, estructura, instalaciones y aprobación municipal.</li>
          <li><b>Relevamiento y refuerzos del tinglado</b>Si el ingeniero lo indica: refuerzo de columnas, bases o uniones.</li>
          <li><b>Fundaciones nuevas</b>Dados o plateas para las columnas del piso.</li>
          <li><b>Columnas nuevas del piso</b>Montadas, aplomadas y arriostradas.</li>
          <li><b>Vigas de piso y viguetas</b>Niveladas y verificadas.</li>
          <li><b>Piso elevado</b>Tablero, aislación, cámara ventilada y servicios previstos.</li>
          <li><b>Paredes de steel framing</b>Entre columnas, con uniones deslizantes y refuerzos.</li>
          <li><b>Instalaciones</b>Electricidad, sanitaria, gas y ventilación, coordinadas antes de cerrar.</li>
          <li><b>Envolvente</b>Aislación, barreras, placas y cubierta terminada.</li>
          <li><b>Terminaciones</b>Pisos, pintura, carpinterías y sellos.</li>
          <li><b>Pruebas y habilitación</b>Estanqueidad, instalaciones y recepción.</li>
        </ol>

        <h2>Refuerzos en la estructura existente</h2>
        <table>
          <thead><tr><th>Situación</th><th>Refuerzo posible</th></tr></thead>
          <tbody>
            <tr><td>Columna con carga adicional</td><td>Agregar columna nueva al lado o encamisar según cálculo</td></tr>
            <tr><td>Base insuficiente</td><td>Dado o platea nueva independiente</td></tr>
            <tr><td>Unión débil</td><td>Placas de refuerzo y bulones adicionales</td></tr>
            <tr><td>Corrosión</td><td>Limpieza, tratamiento y protección; reemplazo si es estructural</td></tr>
            <tr><td>Falta de arriostramiento</td><td>Diagonales o cruces calculadas</td></tr>
          </tbody>
        </table>
        <p>Todo refuerzo lo define un ingeniero. No se agrega “un fierro más” por intuición.</p>

        <h2>Puntos de control</h2>
        <ul>
          <li>Replanteo de columnas nuevas y ejes.</li>
          <li>Dados: dimensiones, armadura, nivel y curado.</li>
          <li>Columnas: aplomo, arriostramiento, placas base.</li>
          <li>Vigas y viguetas: nivel, uniones, flecha.</li>
          <li>Piso: fijación del tablero, ventilación, aislación.</li>
          <li>Aberturas: medidas, jambas y dinteles.</li>
          <li>Envolvente: barreras, sellos, continuidad de aislación.</li>
          <li>Instalaciones: pruebas antes de cerrar.</li>
        </ul>

        <h2>Ventajas del esquema</h2>
        <ul>
          <li>Se aprovecha una cubierta amplia y ya resuelta.</li>
          <li>El steel framing aporta liviandad, velocidad y precisión.</li>
          <li>El piso elevado evita platea húmeda y permite ventilación.</li>
          <li>El costo puede ser competitivo si el tinglado existe y está sano.</li>
        </ul>

        <h2>Riesgos a controlar</h2>
        <ul>
          <li>Asumir que el tinglado aguanta todo sin verificar.</li>
          <li>Mezclar cargas de techo y piso.</li>
          <li>Fundaciones nuevas mal dimensionadas.</li>
          <li>Puentes térmicos en columnas y correas.</li>
          <li>No tramitar el cambio de uso.</li>
        </ul>
      `,
      checklist: [
        "Relevo o proyecto el tinglado con datos de perfiles, luces y fundaciones.",
        "Consulto el municipio por el cambio de uso antes de empezar.",
        "Ejecuto primero fundaciones y columnas nuevas del piso.",
        "Dejo las instalaciones previstas antes de cerrar.",
        "Tengo puntos de control definidos por etapa."
      ],
      quiz: [
        { q: "¿Cuál es el primer paso si el tinglado ya existe?", options: ["Comprar placas", "Relevar perfiles, estado y fundaciones y verificar la estructura", "Pintar la chapa", "Montar las paredes"], answer: 1, why: "Antes de sumar cargas hay que conocer la estructura existente y su estado." },
        { q: "¿Qué se ejecuta primero en la obra nueva?", options: ["Las terminaciones", "Las fundaciones y columnas nuevas del piso", "Los cielorrasos", "La pintura"], answer: 1, why: "La estructura del piso se ejecuta primero porque sostiene el resto." },
        { q: "¿Por qué es importante el trámite municipal?", options: ["Porque cambia el color de la chapa", "Porque el uso de vivienda debe estar habilitado y aprobado", "Porque reduce la aislación", "No es importante"], answer: 1, why: "Un tinglado puede estar habilitado para otro uso; la vivienda exige aprobación y habitabilidad." }
      ],
      exercise: "Armá el cronograma de obra en 10 pasos para tu caso, indicando qué control harías al final de cada paso y qué datos pedirías al ingeniero."
    }
  ]
});
