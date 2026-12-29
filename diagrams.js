/* Diagramas técnicos en SVG. Se insertan dentro de <figure> en las lecciones. */
window.DIAGRAMS = {

  wallElevation: `
  <svg viewBox="0 0 720 420" role="img" aria-label="Esquema de un muro de steel framing con sus componentes">
    <rect width="720" height="420" fill="#fbfbf7"/>
    <g stroke="#8fa196" stroke-width="1" fill="none">
      <line x1="60" y1="352" x2="660" y2="352"/>
    </g>
    <rect x="60" y="64" width="600" height="11" fill="#2f7a5b" stroke="#1d4f3b"/>
    <rect x="60" y="341" width="600" height="11" fill="#2f7a5b" stroke="#1d4f3b"/>
    <g fill="#dfe7de" stroke="#7f9488" stroke-width="1">
      <rect x="70" y="75" width="10" height="266"/>
      <rect x="160" y="75" width="10" height="266"/>
      <rect x="250" y="75" width="10" height="105"/>
      <rect x="250" y="180" width="10" height="161" fill="#c9d8cc"/>
      <rect x="430" y="75" width="10" height="105"/>
      <rect x="430" y="180" width="10" height="161" fill="#c9d8cc"/>
      <rect x="520" y="75" width="10" height="266"/>
      <rect x="610" y="75" width="10" height="266"/>
      <rect x="238" y="75" width="9" height="266" fill="#b9cbbd"/>
      <rect x="443" y="75" width="9" height="266" fill="#b9cbbd"/>
    </g>
    <rect x="236" y="158" width="220" height="22" fill="#e3ac4f" stroke="#a97c25"/>
    <rect x="252" y="182" width="188" height="159" fill="#fffefb" stroke="#c9d3cb" stroke-dasharray="4 3"/>
    <g stroke="#7f9488" stroke-width="1" fill="#e9eee6">
      <rect x="265" y="84" width="10" height="74"/>
      <rect x="312" y="84" width="10" height="74"/>
      <rect x="359" y="84" width="10" height="74"/>
      <rect x="406" y="84" width="10" height="74"/>
    </g>
    <text x="360" y="272" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#6b7a73">abertura</text>
    <text x="360" y="292" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#93a09a">ventana / puerta</text>

    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <line x1="420" y1="40" x2="420" y2="62" stroke="#9aa89f"/>
      <text x="426" y="44">Solera superior</text>
      <line x1="600" y1="120" x2="640" y2="120" stroke="#9aa89f"/>
      <text x="644" y="124">Montante</text>
      <line x1="350" y1="150" x2="470" y2="128" stroke="#9aa89f"/>
      <text x="474" y="132">Dintel</text>
      <line x1="226" y1="200" x2="120" y2="200" stroke="#9aa89f"/>
      <text x="58" y="204" text-anchor="start">Jamba</text>
      <line x1="320" y1="382" x2="320" y2="356" stroke="#9aa89f"/>
      <text x="326" y="380">Solera inferior</text>
      <line x1="330" y1="110" x2="330" y2="86" stroke="#9aa89f"/>
      <text x="336" y="108" font-size="10.5" fill="#7c8b83">Montante de dintel</text>
    </g>
    <g font-family="Inter, sans-serif" font-size="10" fill="#93a09a">
      <text x="60" y="404">Separación entre montantes según proyecto (típicamente 400 o 600 mm)</text>
    </g>
  </svg>`,

  wallPlan: `
  <svg viewBox="0 0 720 380" role="img" aria-label="Sección horizontal de un muro con sus capas de envolvente">
    <rect width="720" height="380" fill="#fbfbf7"/>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <rect x="90" y="60" width="26" height="240" fill="#d9c9a8" stroke="#a9906a"/>
      <rect x="116" y="60" width="18" height="240" fill="#cfe0d5" stroke="#8fa196"/>
      <rect x="134" y="60" width="120" height="240" fill="#f4f1e6" stroke="#c9d3cb"/>
      <g fill="#dfe7de" stroke="#7f9488">
        <rect x="146" y="60" width="10" height="240"/>
        <rect x="216" y="60" width="10" height="240"/>
        <rect x="286" y="60" width="10" height="240" opacity="0"/>
      </g>
      <rect x="134" y="60" width="120" height="240" fill="url(#ins)" opacity=".85" stroke="none"/>
      <rect x="254" y="60" width="7" height="240" fill="#9fc3d6" stroke="#6f97ab"/>
      <rect x="261" y="60" width="18" height="240" fill="#e8e4d6" stroke="#b9b19c"/>
      <rect x="279" y="60" width="14" height="240" fill="#fffefb" stroke="#c9d3cb"/>
    </g>
    <defs>
      <pattern id="ins" width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 14 L14 0" stroke="#e6ddc4" stroke-width="3"/>
      </pattern>
    </defs>
    <g font-family="Inter, sans-serif" font-size="11" fill="#3c4a43">
      <line x1="103" y1="70" x2="46" y2="70" stroke="#9aa89f"/><text x="44" y="74" text-anchor="end">Revestimiento exterior</text>
      <line x1="125" y1="96" x2="46" y2="96" stroke="#9aa89f"/><text x="44" y="100" text-anchor="end">Placa / tablero</text>
      <line x1="190" y1="122" x2="120" y2="122" stroke="#9aa89f"/><text x="44" y="126" text-anchor="end">Aislación en cámara</text>
      <line x1="257" y1="150" x2="46" y2="150" stroke="#9aa89f"/><text x="44" y="154" text-anchor="end">Barrera de vapor</text>
      <line x1="286" y1="176" x2="46" y2="176" stroke="#9aa89f"/><text x="44" y="180" text-anchor="end">Placa interior</text>
    </g>
    <g font-family="Inter, sans-serif" font-size="11" fill="#3c4a43">
      <line x1="151" y1="300" x2="151" y2="330" stroke="#9aa89f"/><text x="151" y="346" text-anchor="middle">montante</text>
      <line x1="225" y1="300" x2="225" y2="330" stroke="#9aa89f"/><text x="225" y="346" text-anchor="middle">cámara</text>
    </g>
    <text x="470" y="70" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1d4f3b">Orden de capas</text>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#4b5f55">
      <text x="470" y="96">1. Terminación exterior</text>
      <text x="470" y="118">2. Barrera de agua y viento</text>
      <text x="470" y="140">3. Tablero estructural</text>
      <text x="470" y="162">4. Aislación entre montantes</text>
      <text x="470" y="184">5. Barrera de vapor / aire</text>
      <text x="470" y="206">6. Placa interior</text>
      <text x="470" y="240" fill="#93a09a" font-size="10.5">La posición de la barrera de vapor</text>
      <text x="470" y="256" fill="#93a09a" font-size="10.5">depende del clima y del proyecto.</text>
    </g>
  </svg>`,

  openingFrame: `
  <svg viewBox="0 0 720 420" role="img" aria-label="Detalle de refuerzo de una abertura con montantes y dintel">
    <rect width="720" height="420" fill="#fbfbf7"/>
    <rect x="70" y="56" width="580" height="10" fill="#2f7a5b" stroke="#1d4f3b"/>
    <rect x="70" y="348" width="580" height="10" fill="#2f7a5b" stroke="#1d4f3b"/>
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="80" y="66" width="10" height="282"/>
      <rect x="170" y="66" width="10" height="282"/>
      <rect x="260" y="66" width="10" height="282" fill="#b9cbbd"/>
      <rect x="272" y="66" width="10" height="282" fill="#b9cbbd"/>
      <rect x="440" y="66" width="10" height="282" fill="#b9cbbd"/>
      <rect x="452" y="66" width="10" height="282" fill="#b9cbbd"/>
      <rect x="530" y="66" width="10" height="282"/>
      <rect x="620" y="66" width="10" height="282"/>
    </g>
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="282" y="66" width="10" height="84"/>
      <rect x="352" y="66" width="10" height="84"/>
      <rect x="422" y="66" width="10" height="84"/>
    </g>
    <rect x="256" y="150" width="212" height="24" fill="#e3ac4f" stroke="#a97c25"/>
    <rect x="282" y="174" width="150" height="174" fill="#fffefb" stroke="#c9d3cb" stroke-dasharray="4 3"/>
    <rect x="258" y="174" width="24" height="174" fill="#f0dfbc" stroke="#c9a86a"/>
    <rect x="432" y="174" width="24" height="174" fill="#f0dfbc" stroke="#c9a86a"/>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <line x1="292" y1="140" x2="292" y2="120" stroke="#9aa89f"/><text x="292" y="112" text-anchor="middle">Montante de dintel</text>
      <line x1="362" y1="140" x2="362" y2="120" stroke="#9aa89f"/>
      <line x1="432" y1="140" x2="432" y2="120" stroke="#9aa89f"/>
      <line x1="480" y1="138" x2="560" y2="118" stroke="#9aa89f"/><text x="564" y="122">Dintel</text>
      <line x1="270" y1="260" x2="180" y2="260" stroke="#9aa89f"/><text x="176" y="264" text-anchor="end">Jamba / trimmer</text>
      <line x1="250" y1="300" x2="150" y2="320" stroke="#9aa89f"/><text x="146" y="324" text-anchor="end">King stud</text>
      <line x1="350" y1="250" x2="350" y2="232" stroke="#9aa89f"/><text x="350" y="226" text-anchor="middle">Luz libre</text>
      <line x1="330" y1="366" x2="330" y2="380" stroke="#9aa89f"/><text x="330" y="396" text-anchor="middle">Solera inferior</text>
    </g>
    <g stroke="#c9a86a" stroke-width="1" fill="none" stroke-dasharray="3 3">
      <line x1="256" y1="150" x2="468" y2="150"/>
    </g>
    <text x="600" y="300" font-family="Inter, sans-serif" font-size="10.5" fill="#93a09a" text-anchor="middle">Cada abertura</text>
    <text x="600" y="316" font-family="Inter, sans-serif" font-size="10.5" fill="#93a09a" text-anchor="middle">según plano</text>
  </svg>`,

  floorSystem: `
  <svg viewBox="0 0 720 360" role="img" aria-label="Esquema de entrepiso liviano con vigas y tablero">
    <rect width="720" height="360" fill="#fbfbf7"/>
    <rect x="70" y="70" width="580" height="16" fill="#d9c9a8" stroke="#a9906a"/>
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="90" y="86" width="14" height="120"/>
      <rect x="170" y="86" width="14" height="120"/>
      <rect x="250" y="86" width="14" height="120"/>
      <rect x="330" y="86" width="14" height="120"/>
      <rect x="410" y="86" width="14" height="120"/>
      <rect x="490" y="86" width="14" height="120"/>
      <rect x="570" y="86" width="14" height="120"/>
    </g>
    <rect x="86" y="70" width="14" height="136" fill="#b9cbbd" stroke="#7f9488"/>
    <rect x="620" y="70" width="14" height="136" fill="#b9cbbd" stroke="#7f9488"/>
    <rect x="250" y="206" width="14" height="30" fill="#e3ac4f" stroke="#a97c25"/>
    <rect x="410" y="206" width="14" height="30" fill="#e3ac4f" stroke="#a97c25"/>
    <rect x="70" y="236" width="580" height="14" fill="#2f7a5b" stroke="#1d4f3b"/>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <line x1="120" y1="60" x2="120" y2="44" stroke="#9aa89f"/><text x="120" y="38" text-anchor="middle">Tablero estructural</text>
      <line x1="177" y1="150" x2="220" y2="176" stroke="#9aa89f"/><text x="224" y="180">Viga / solera de borde</text>
      <line x1="257" y1="250" x2="300" y2="276" stroke="#9aa89f"/><text x="304" y="280">Bloqueo / rigidizador</text>
      <line x1="500" y1="120" x2="560" y2="100" stroke="#9aa89f"/><text x="564" y="104">Vigueta</text>
      <line x1="430" y1="150" x2="500" y2="150" stroke="#c07a5a" stroke-width="1.4"/>
      <line x1="500" y1="150" x2="493" y2="145" stroke="#c07a5a" stroke-width="1.4"/>
      <line x1="500" y1="150" x2="493" y2="155" stroke="#c07a5a" stroke-width="1.4"/>
      <text x="465" y="140" text-anchor="middle" fill="#a35d3d" font-size="11">luz</text>
    </g>
  </svg>`,

  roofSystem: `
  <svg viewBox="0 0 720 380" role="img" aria-label="Sección de cubierta liviana con cumbrera y correas">
    <rect width="720" height="380" fill="#fbfbf7"/>
    <g stroke="#7f9488" fill="#dfe7de">
      <path d="M110 250 L360 90 L610 250 L596 250 L360 112 L124 250 Z"/>
    </g>
    <g stroke="#7f9488" fill="#e9eee6">
      <rect x="352" y="84" width="16" height="28"/>
    </g>
    <g stroke="#7f9488" fill="#dfe7de">
      <rect x="200" y="196" width="14" height="60" transform="rotate(29 207 226)"/>
      <rect x="300" y="130" width="14" height="60" transform="rotate(29 307 160)"/>
      <rect x="420" y="130" width="14" height="60" transform="rotate(-29 427 160)"/>
      <rect x="520" y="196" width="14" height="60" transform="rotate(-29 527 226)"/>
    </g>
    <g stroke="#7f9488" fill="#f4f1e6">
      <rect x="120" y="252" width="480" height="12"/>
    </g>
    <g stroke="#8fa196" fill="none">
      <line x1="120" y1="264" x2="120" y2="300"/>
      <line x1="600" y1="264" x2="600" y2="300"/>
      <line x1="100" y1="300" x2="620" y2="300"/>
    </g>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <line x1="360" y1="70" x2="360" y2="52" stroke="#9aa89f"/><text x="360" y="46" text-anchor="middle">Cumbrera</text>
      <line x1="250" y1="150" x2="200" y2="132" stroke="#9aa89f"/><text x="196" y="128" text-anchor="end">Cabio / rafter</text>
      <line x1="430" y1="150" x2="500" y2="128" stroke="#9aa89f"/><text x="504" y="124">Correa</text>
      <line x1="360" y1="258" x2="430" y2="278" stroke="#9aa89f"/><text x="434" y="282">Cielorraso</text>
      <line x1="140" y1="256" x2="90" y2="236" stroke="#9aa89f"/><text x="86" y="232" text-anchor="end">Alero</text>
      <line x1="600" y1="210" x2="648" y2="196" stroke="#9aa89f"/><text x="652" y="192">Barrera</text>
      <text x="652" y="206" font-size="10.5" fill="#7c8b83">hidrófuga</text>
    </g>
    <g font-family="Inter, sans-serif" font-size="10.5" fill="#93a09a">
      <text x="360" y="330" text-anchor="middle">Pendiente mínima según cubierta y normativa local</text>
    </g>
  </svg>`,

  baseAnchor: `
  <svg viewBox="0 0 720 340" role="img" aria-label="Encuentro de solera inferior con platea de hormigón">
    <rect width="720" height="340" fill="#fbfbf7"/>
    <rect x="80" y="220" width="560" height="80" fill="#e6e2d8" stroke="#b9b3a3"/>
    <rect x="80" y="204" width="560" height="16" fill="#d5cfc0" stroke="#b9b3a3"/>
    <rect x="150" y="186" width="420" height="10" fill="#2f7a5b" stroke="#1d4f3b"/>
    <rect x="150" y="176" width="420" height="10" fill="#9fc3d6" stroke="#6f97ab"/>
    <g stroke="#8c8577" fill="#c9c3b3">
      <rect x="250" y="170" width="7" height="46"/>
      <rect x="470" y="170" width="7" height="46"/>
      <rect x="243" y="166" width="21" height="8" rx="2"/>
      <rect x="463" y="166" width="21" height="8" rx="2"/>
    </g>
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="200" y="60" width="10" height="116"/>
      <rect x="320" y="60" width="10" height="116"/>
      <rect x="440" y="60" width="10" height="116"/>
      <rect x="510" y="60" width="10" height="116"/>
    </g>
    <rect x="140" y="54" width="440" height="10" fill="#2f7a5b" stroke="#1d4f3b"/>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <line x1="570" y1="181" x2="640" y2="164" stroke="#9aa89f"/><text x="644" y="160">Barrera de humedad</text>
      <line x1="477" y1="190" x2="580" y2="210" stroke="#9aa89f"/><text x="584" y="214">Anclaje mecánico</text>
      <line x1="360" y1="192" x2="360" y2="240" stroke="#9aa89f"/><text x="360" y="258" text-anchor="middle">Solera inferior</text>
      <line x1="160" y1="260" x2="120" y2="282" stroke="#9aa89f"/><text x="116" y="286" text-anchor="end">Platea</text>
      <line x1="250" y1="160" x2="200" y2="136" stroke="#9aa89f"/><text x="196" y="132" text-anchor="end">Perno / químico</text>
    </g>
    <g font-family="Inter, sans-serif" font-size="10.5" fill="#93a09a">
      <text x="360" y="322" text-anchor="middle">La separación y el tipo de anclaje los define el cálculo estructural</text>
    </g>
  </svg>`,

  diaphragm: `
  <svg viewBox="0 0 720 360" role="img" aria-label="Acción de diafragma y arriostramiento en un tabique">
    <rect width="720" height="360" fill="#fbfbf7"/>
    <rect x="110" y="50" width="500" height="240" fill="#f1f3ec" stroke="#8fa196"/>
    <g stroke="#c9d3cb" stroke-width="1">
      <line x1="110" y1="130" x2="610" y2="130"/>
      <line x1="110" y1="210" x2="610" y2="210"/>
      <line x1="277" y1="50" x2="277" y2="290"/>
      <line x1="443" y1="50" x2="443" y2="290"/>
    </g>
    <rect x="110" y="50" width="500" height="240" fill="none" stroke="#5f7a6b" stroke-width="2"/>
    <g stroke="#2f7a5b" stroke-width="2.4" fill="none" marker-end="url(#ar)">
      <line x1="150" y1="80" x2="560" y2="80"/>
      <line x1="560" y1="80" x2="560" y2="250"/>
    </g>
    <defs>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="#2f7a5b"/>
      </marker>
      <marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="#a34a39"/>
      </marker>
    </defs>
    <g stroke="#a34a39" stroke-width="2" fill="none" marker-end="url(#ar2)" stroke-dasharray="5 4">
      <line x1="610" y1="120" x2="610" y2="250"/>
      <line x1="610" y1="250" x2="640" y2="250"/>
    </g>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <text x="340" y="70" text-anchor="middle" fill="#1d4f3b" font-weight="600">Fuerza horizontal (viento / sismo)</text>
      <text x="626" y="180" fill="#a34a39" transform="rotate(90 626 180)">reacción en apoyos</text>
      <line x1="277" y1="300" x2="277" y2="326" stroke="#9aa89f"/><text x="277" y="342" text-anchor="middle">panel de revestimiento = diafragma</text>
      <text x="110" y="36" font-size="10.5" fill="#93a09a">Placas clavadas/tornilladas trabajan como membrana</text>
    </g>
  </svg>`,

  thermalBridge: `
  <svg viewBox="0 0 720 330" role="img" aria-label="Comparación de puente térmico en montante y aislación exterior continua">
    <rect width="720" height="330" fill="#fbfbf7"/>
    <g font-family="Inter, sans-serif" font-size="11.5" fill="#3c4a43">
      <text x="180" y="34" text-anchor="middle" font-weight="700" fill="#a34a39">Puente térmico</text>
      <text x="540" y="34" text-anchor="middle" font-weight="700" fill="#1d4f3b">Aislación continua</text>
    </g>
    <g>
      <rect x="80" y="60" width="200" height="200" fill="#f4f1e6" stroke="#c9d3cb"/>
      <rect x="80" y="60" width="200" height="200" fill="url(#ins2)" opacity=".7"/>
      <g fill="#9fb0a5" stroke="#6d8578">
        <rect x="110" y="60" width="16" height="200"/>
        <rect x="172" y="60" width="16" height="200"/>
        <rect x="234" y="60" width="16" height="200"/>
      </g>
      <path d="M118 100 q14 20 0 40 q-14 20 0 40 q14 20 0 40" stroke="#c07a5a" fill="none" stroke-width="2"/>
      <path d="M180 100 q14 20 0 40 q-14 20 0 40 q14 20 0 40" stroke="#c07a5a" fill="none" stroke-width="2"/>
    </g>
    <g>
      <rect x="440" y="60" width="200" height="200" fill="#f4f1e6" stroke="#c9d3cb"/>
      <rect x="440" y="60" width="200" height="200" fill="url(#ins2)" opacity=".7"/>
      <g fill="#9fb0a5" stroke="#6d8578">
        <rect x="470" y="60" width="16" height="200"/>
        <rect x="532" y="60" width="16" height="200"/>
        <rect x="594" y="60" width="16" height="200"/>
      </g>
      <rect x="404" y="60" width="36" height="200" fill="#cfe0d5" stroke="#6d8578"/>
      <path d="M422 90 q10 26 0 50 q-10 26 0 50" stroke="#2f7a5b" fill="none" stroke-width="2"/>
    </g>
    <defs>
      <pattern id="ins2" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 12 L12 0" stroke="#e6ddc4" stroke-width="3"/>
      </pattern>
    </defs>
    <g font-family="Inter, sans-serif" font-size="10.5" fill="#93a09a">
      <text x="180" y="286" text-anchor="middle">el calor fluye por el acero</text>
      <text x="540" y="286" text-anchor="middle">capa exterior reduce el efecto</text>
    </g>
  </svg>`,

  tingladoScheme: `
  <svg viewBox="0 0 720 440" role="img" aria-label="Sección de vivienda de steel framing bajo cubierta de tinglado con piso elevado">
    <rect width="720" height="440" fill="#fbfbf7"/>
    <line x1="20" y1="390" x2="700" y2="390" stroke="#b9b3a3" stroke-width="2"/>
    <!-- cubierta -->
    <polyline points="70,160 360,60 650,160" fill="none" stroke="#2f7a5b" stroke-width="7" stroke-linejoin="round"/>
    <g stroke="#a97c25" stroke-width="2" fill="none">
      <line x1="128" y1="160" x2="360" y2="80"/>
      <line x1="592" y1="160" x2="360" y2="80"/>
      <line x1="360" y1="80" x2="360" y2="160"/>
    </g>
    <rect x="120" y="156" width="480" height="8" fill="#e3ac4f" stroke="#a97c25"/>
    <!-- columnas existentes del tinglado -->
    <rect x="120" y="160" width="16" height="230" fill="#e3ac4f" stroke="#a97c25"/>
    <rect x="584" y="160" width="16" height="230" fill="#e3ac4f" stroke="#a97c25"/>
    <!-- piso elevado -->
    <rect x="120" y="288" width="480" height="12" fill="#d9c9a8" stroke="#a9906a"/>
    <rect x="120" y="300" width="480" height="16" fill="#2f7a5b" stroke="#1d4f3b"/>
    <!-- columnas nuevas y dados -->
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="236" y="316" width="12" height="74"/>
      <rect x="352" y="316" width="12" height="74"/>
      <rect x="468" y="316" width="12" height="74"/>
    </g>
    <g fill="#e6e2d8" stroke="#b9b3a3">
      <rect x="226" y="390" width="32" height="22"/>
      <rect x="342" y="390" width="32" height="22"/>
      <rect x="458" y="390" width="32" height="22"/>
    </g>
    <!-- paredes -->
    <rect x="112" y="176" width="10" height="112" fill="#e8f0ea" stroke="#7f9488"/>
    <rect x="598" y="176" width="10" height="112" fill="#e8f0ea" stroke="#7f9488"/>
    <rect x="354" y="176" width="8" height="112" fill="#e8f0ea" stroke="#7f9488"/>
    <!-- etiquetas -->
    <g font-family="Inter, sans-serif" font-size="11" fill="#3c4a43">
      <line x1="430" y1="50" x2="466" y2="96" stroke="#9aa89f"/><text x="434" y="46">Cubierta de chapa</text>
      <line x1="150" y1="76" x2="190" y2="108" stroke="#9aa89f"/><text x="146" y="72" text-anchor="end">Correas y cabios</text>
      <line x1="612" y1="248" x2="636" y2="248" stroke="#9aa89f"/><text x="640" y="242">Columna</text><text x="640" y="256">del tinglado</text><text x="640" y="270" fill="#93a09a" font-size="10">existente</text>
      <line x1="600" y1="306" x2="636" y2="306" stroke="#9aa89f"/><text x="640" y="302">Viga de piso</text><text x="640" y="316">nueva</text>
      <line x1="86" y1="196" x2="112" y2="216" stroke="#9aa89f"/><text x="82" y="190" text-anchor="end">Pared steel</text><text x="82" y="204" text-anchor="end">framing</text><text x="82" y="218" text-anchor="end" fill="#93a09a" font-size="10">no portante</text>
      <line x1="80" y1="280" x2="120" y2="294" stroke="#9aa89f"/><text x="76" y="284" text-anchor="end">Piso elevado</text>
      <line x1="206" y1="346" x2="236" y2="346" stroke="#9aa89f"/><text x="202" y="350" text-anchor="end">Columna nueva</text>
      <line x1="200" y1="404" x2="226" y2="402" stroke="#9aa89f"/><text x="196" y="408" text-anchor="end">Dado de hormigón</text>
      <line x1="370" y1="366" x2="462" y2="366" stroke="#9aa89f" stroke-dasharray="4 3"/>
      <text x="416" y="360" text-anchor="middle" fill="#93a09a" font-size="10">cámara ventilada</text>
    </g>
  </svg>`,

  floorDetail: `
  <svg viewBox="-100 0 900 360" role="img" aria-label="Detalle del piso elevado: terminación, tablero, viguetas, viga, columna nueva y dado">
    <rect x="-100" width="900" height="360" fill="#fbfbf7"/>
    <line x1="-80" y1="300" x2="760" y2="300" stroke="#b9b3a3" stroke-width="2"/>
    <!-- piso flotante y capas -->
    <rect x="70" y="90" width="580" height="14" fill="#e6dcc8" stroke="#b9b19c"/>
    <rect x="70" y="104" width="580" height="6" fill="#c07a5a" stroke="#a35d3d"/>
    <rect x="70" y="110" width="580" height="18" fill="#d9c9a8" stroke="#a9906a"/>
    <!-- viguetas -->
    <g fill="#dfe7de" stroke="#7f9488">
      <rect x="140" y="128" width="12" height="40"/>
      <rect x="260" y="128" width="12" height="40"/>
      <rect x="446" y="128" width="12" height="40"/>
      <rect x="566" y="128" width="12" height="40"/>
    </g>
    <!-- viga de piso -->
    <rect x="70" y="168" width="580" height="36" fill="#2f7a5b" stroke="#1d4f3b"/>
    <!-- columna nueva -->
    <rect x="352" y="204" width="16" height="92" fill="#dfe7de" stroke="#7f9488"/>
    <rect x="338" y="294" width="44" height="8" fill="#2f7a5b" stroke="#1d4f3b"/>
    <!-- dado -->
    <rect x="300" y="300" width="120" height="44" fill="#e6e2d8" stroke="#b9b3a3"/>
    <!-- ventilación -->
    <g stroke="#8fa196" stroke-width="1.6" fill="none" marker-end="url(#arV)">
      <line x1="130" y1="266" x2="300" y2="266"/>
      <line x1="420" y1="266" x2="590" y2="266"/>
    </g>
    <defs>
      <marker id="arV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="#8fa196"/>
      </marker>
    </defs>
    <g font-family="Inter, sans-serif" font-size="11" fill="#3c4a43">
      <line x1="62" y1="96" x2="70" y2="97" stroke="#9aa89f"/><text x="58" y="100" text-anchor="end">Piso flotante / terminación</text>
      <line x1="62" y1="108" x2="70" y2="107" stroke="#9aa89f"/><text x="58" y="112" text-anchor="end">Banda acústica</text>
      <line x1="62" y1="122" x2="70" y2="120" stroke="#9aa89f"/><text x="58" y="126" text-anchor="end">Tablero estructural</text>
      <line x1="658" y1="148" x2="578" y2="148" stroke="#9aa89f"/><text x="662" y="152">Vigueta C</text>
      <line x1="658" y1="186" x2="652" y2="186" stroke="#9aa89f"/><text x="662" y="184">Viga de piso</text>
      <line x1="376" y1="238" x2="560" y2="238" stroke="#9aa89f"/><text x="564" y="242">Columna nueva</text>
      <line x1="428" y1="322" x2="470" y2="322" stroke="#9aa89f"/><text x="474" y="326">Dado de hormigón</text>
      <text x="215" y="258" text-anchor="middle" fill="#93a09a" font-size="10.5">ventilación cruzada</text>
      <text x="500" y="258" text-anchor="middle" fill="#93a09a" font-size="10.5">cámara ventilada</text>
    </g>
  </svg>`
};
