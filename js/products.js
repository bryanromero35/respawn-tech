const PRODUCTS = [
  {
    id: 'gpu-5080',
    name: 'NVIDIA GeForce RTX 5080 OC 16GB',
    category: 'gpus',
    categoryLabel: 'GPUS',
    spec: '16GB GDDR7 · PCIe 5.0',
    price: 1199.00,
    stock: 'DISPONIBLE',
    desc: 'Triple ventilación axial, arquitectura de última generación y trazado de rayos extremo en 4K.',
    svgType: 'gpu',
    specsList: [
      ['Memoria VRAM', '16GB GDDR7 (256-bit)'],
      ['Boost Clock', '2,730 MHz (OC Mode)'],
      ['Interfaz', 'PCI Express 5.0 x16'],
      ['Salidas de Video', '3x DisplayPort 2.1a, 1x HDMI 2.1b'],
      ['Fuente Recomendada', '750W+ (ATX 3.1)'],
      ['Garantía', '36 meses directa en El Salvador']
    ]
  },
  {
    id: 'cpu-9800x3d',
    name: 'AMD Ryzen 7 9800X3D',
    category: 'cpus',
    categoryLabel: 'PROCESADORES',
    spec: '8 Núcleos · 3D V-Cache',
    price: 499.00,
    stock: 'DISPONIBLE',
    desc: 'Procesador de referencia para gaming competitivo con caché 3D apilada de segunda generación.',
    svgType: 'cpu',
    specsList: [
      ['Núcleos / Hilos', '8 Núcleos / 16 Hilos'],
      ['Frecuencia Boost', 'Hasta 5.2 GHz'],
      ['Caché Total', '104 MB (L2 + L3 3D V-Cache)'],
      ['Socket', 'AM5 (Compatible con DDR5)'],
      ['TDP', '120W'],
      ['Garantía', '36 meses']
    ]
  },
  {
    id: 'mb-b650e-aorus',
    name: 'Placa Base B650E AORUS Elite X',
    category: 'motherboards',
    categoryLabel: 'PLACAS BASE',
    spec: 'AM5 · PCIe 5.0 · Wi-Fi 6E',
    price: 279.00,
    stock: 'DISPONIBLE',
    desc: 'VRM digital de 16+2+2 fases, ranura PCIe 5.0 reforzada y disipadores térmicos completos para M.2.',
    svgType: 'motherboard',
    specsList: [
      ['Socket / Chipset', 'AMD AM5 / B650E'],
      ['Memoria', '4x DIMM DDR5 hasta 8000+ MHz (OC)'],
      ['Almacenamiento', '1x M.2 PCIe 5.0 + 2x M.2 PCIe 4.0'],
      ['Red', 'LAN 2.5GbE + Wi-Fi 6E + Bluetooth 5.3'],
      ['Formato', 'ATX Estándar'],
      ['Garantía', '24 meses']
    ]
  },
  {
    id: 'psu-750w-ti',
    name: 'Fuente 750W 80+ Titanium Modular',
    category: 'power-ram',
    categoryLabel: 'ENERGÍA / RAM',
    spec: 'ATX 3.1 · 100% Modular',
    price: 189.00,
    stock: 'DISPONIBLE',
    desc: 'Eficiencia líder de hasta 94%, cable nativo 12V-2x6 y capacitores japoneses de grado industrial.',
    svgType: 'psu',
    specsList: [
      ['Potencia Continua', '750W Reales'],
      ['Certificación', '80 PLUS Titanium'],
      ['Estándar', 'ATX 3.1 / PCIe 5.1 Ready (12V-2x6)'],
      ['Cableado', '100% Modular con malla táctica'],
      ['Ventilador', '135mm Modo Cero RPM silencioso'],
      ['Garantía', '60 meses']
    ]
  },
  {
    id: 'ram-ddr5-32',
    name: 'Kit DDR5 32GB (2x16GB) 6000MHz',
    category: 'power-ram',
    categoryLabel: 'ENERGÍA / RAM',
    spec: 'CL30 · EXPO / XMP 3.0',
    price: 129.00,
    stock: 'DISPONIBLE',
    desc: 'Módulos de baja latencia CL30 con disipador de aluminio anodizado en negro mate y perfil dual.',
    svgType: 'ram',
    specsList: [
      ['Capacidad', '32GB (2 x 16GB Dual Channel)'],
      ['Velocidad', '6000 MT/s'],
      ['Latencia', 'CL30-36-36-76'],
      ['Perfiles', 'AMD EXPO & Intel XMP 3.0'],
      ['Voltaje', '1.35V'],
      ['Garantía', 'Limitada de por vida']
    ]
  },
  {
    id: 'mon-oled-240',
    name: 'Monitor Gaming OLED 27" QHD 240Hz',
    category: 'peripherals',
    categoryLabel: 'PERIFÉRICOS',
    spec: '0.03ms GTG · TrueBlack HDR',
    price: 749.00,
    stock: 'BAJO PEDIDO',
    desc: 'Panel OLED antirreflejo de respuesta instantánea y precisión cromática de torneo profesional.',
    svgType: 'monitor',
    specsList: [
      ['Panel', '27" WOLED QHD (2560 x 1440)'],
      ['Tasa de Refresco', '240 Hz Nativos'],
      ['Tiempo de Respuesta', '0.03 ms GTG'],
      ['Sincronización', 'G-SYNC Compatible & FreeSync Premium'],
      ['Conectividad', '2x HDMI 2.1, 1x DisplayPort 1.4, Hub USB'],
      ['Entrega Estimada', 'Bajo pedido: 5 a 7 días hábiles']
    ]
  },
  {
    id: 'kb-hall-effect',
    name: 'Teclado Mecánico Hall Effect 75%',
    category: 'peripherals',
    categoryLabel: 'PERIFÉRICOS',
    spec: 'Switches Magnéticos · 8000Hz',
    price: 159.00,
    stock: 'DISPONIBLE',
    desc: 'Actuación ajustable de 0.1mm a 4.0mm con Rapid Trigger diseñado para shooters tácticos competitivos.',
    svgType: 'keyboard',
    specsList: [
      ['Switches', 'Magnéticos Hall Effect (Hot-Swap)'],
      ['Tecnología', 'Rapid Trigger + Actuación Dual'],
      ['Polling Rate', '8,000 Hz vía USB-C'],
      ['Chasis', 'Aluminio CNC + Keycaps PBT Double-Shot'],
      ['Formato', '75% Compacto (Español / US)'],
      ['Garantía', '12 meses']
    ]
  },
  {
    id: 'ssd-nvme-2tb',
    name: 'SSD NVMe 2TB PCIe 5.0 Pro',
    category: 'power-ram',
    categoryLabel: 'ENERGÍA / RAM',
    spec: '12,400 MB/s · Disipador CNC',
    price: 215.00,
    stock: 'DISPONIBLE',
    desc: 'Almacenamiento de estado sólido ultrarrápido con caché DRAM dedicada para cargas instantáneas.',
    svgType: 'ssd',
    specsList: [
      ['Capacidad', '2TB M.2 2280'],
      ['Interfaz', 'PCIe Gen 5.0 x4 NVMe 2.0'],
      ['Lectura Secuencial', 'Hasta 12,400 MB/s'],
      ['Escritura Secuencial', 'Hasta 11,800 MB/s'],
      ['Resistencia', '1,400 TBW'],
      ['Garantía', '36 meses']
    ]
  },
  {
    id: 'gpu-rtx-5070ti-frieren',
    name: 'MSI GeForce RTX™ 5070 Ti 16G FRIEREN EDITION OC',
    category: 'gpus',
    categoryLabel: 'GPUS · EDICIÓN LIMITADA',
    spec: '16GB GDDR7 · TRI FROZR 4 · PCIe 5.0',
    price: 1099.00,
    stock: 'BAJO PEDIDO',
    desc: 'Edición coleccionista MSI × Frieren con 16GB GDDR7, refrigeración TRI FROZR 4 y backplate termocrómico Kindled Whisper.',
    svgType: 'gpu',
    image: 'img/rtx-5070ti-frieren.png',
    featuredOnly: true, // Déjalo en true si SOLO quieres verla en el banner especial y no repetida en el catálogo
    specsList: [
      ['GPU', 'NVIDIA GeForce RTX 5070 Ti (Blackwell)'],
      ['Núcleos CUDA', '8,960'],
      ['Memoria VRAM', '16GB GDDR7 (256-bit · 28 Gbps)'],
      ['Boost Clock', '2,580 MHz (Extreme) / 2,572 MHz (Gaming)'],
      ['Refrigeración', 'TRI FROZR 4 + Ventiladores STORMFORCE'],
      ['Backplate', 'Metálico Kindled Whisper (tinta sensible al calor)'],
      ['Salidas de Video', '3x DisplayPort 2.1b · 1x HDMI 2.1b'],
      ['Consumo / PSU', '300W TDP · Fuente recomendada 750W (16-pin)'],
      ['Dimensiones', '338 × 140 × 50 mm · Dual BIOS'],
      ['Garantía', '36 meses directa en El Salvador']
    ]
  }
];

const DEMO_ACCOUNTS = [
  {
    id: 'demo-b2c',
    accountType: 'B2C',
    fullName: 'Carlos Romero',
    email: 'carlos.b2c@respawntech.com',
    phone: '7845-1290',
    password: 'demo',
    department: 'San Salvador',
    municipality: 'San Salvador Centro',
    address: 'Col. Escalón, Calle El Mirador #412'
  },
  {
    id: 'demo-b2b',
    accountType: 'B2B',
    fullName: 'Andrea Martínez',
    email: 'compras@estudioalpha.sv',
    phone: '2264-8800',
    password: 'demo',
    department: 'La Libertad',
    municipality: 'Antiguo Cuscatlán',
    address: 'Blvd. Santa Elena, Edificio Corporativo Nivel 4',
    razonSocial: 'Estudio Alpha Digital S.A. de C.V.',
    nit: '0614-210819-104-5',
    nrc: '284512-9',
    fiscalAddress: 'dte@estudioalpha.sv · Antiguo Cuscatlán'
  }
];

const RIG_BLUEPRINT = {
  gpu: {
    title: 'RTX 5080 OC · 16GB GDDR7',
    desc: 'Aceleración IA, PCIe 5.0 y trazado de rayos nativo para 4K competitivo.',
    cat: 'gpus',
    btnText: 'VER GPUS ›'
  },
  cpu: {
    title: 'RYZEN 7 9800X3D · 5.2 GHZ',
    desc: 'Arquitectura Zen 5 con 3D V-Cache optimizada para máximos FPS estables.',
    cat: 'cpus',
    btnText: 'VER PROCESADORES ›'
  },
  motherboard: {
    title: 'PLACA BASE B650E AORUS · PCIe 5.0',
    desc: 'VRM digital de 16 fases, Wi-Fi 6E y soporte nativo para DDR5 de alta velocidad.',
    cat: 'motherboards',
    btnText: 'VER PLACAS BASE ›'
  },
  psu: {
    title: 'FUENTE 750W 80+ TITANIUM MODULAR',
    desc: 'Estándar ATX 3.1 con conector nativo 12V-2x6 y eficiencia del 94%.',
    cat: 'power-ram',
    btnText: 'VER ENERGÍA / RAM ›'
  }
};

function getProductSVG(type) {
  const svgs = {
    gpu: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="36" y="42" width="248" height="96" fill="#172432" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="28" y="34" width="10" height="112" fill="#9CA6B0"/>
        <rect x="52" y="42" width="216" height="8" fill="#FF4655"/>
        <circle cx="96" cy="94" r="30" fill="#0C131B" stroke="#FF4655" stroke-width="2"/>
        <circle cx="96" cy="94" r="9" fill="#FF4655"/>
        <circle cx="164" cy="94" r="30" fill="#0C131B" stroke="#ECE8E1" stroke-width="1.5"/>
        <circle cx="164" cy="94" r="9" fill="#172432" stroke="#ECE8E1" stroke-width="1.5"/>
        <circle cx="232" cy="94" r="30" fill="#0C131B" stroke="#00F0FF" stroke-width="2"/>
        <circle cx="232" cy="94" r="9" fill="#00F0FF"/>
        <rect x="78" y="138" width="90" height="8" fill="#D4AF37"/>
      </svg>`,
    cpu: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="92" y="22" width="136" height="136" fill="#143A2E" stroke="#00F0FF" stroke-width="1.5"/>
        <polygon points="114,38 206,38 214,46 214,134 206,142 114,142 106,134 106,46" fill="#C4CCD4" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="126" y="60" width="68" height="60" fill="#182533"/>
        <text x="160" y="88" text-anchor="middle" fill="#FF4655" font-family="Inter, sans-serif" font-size="13" font-weight="800">9800X3D</text>
        <text x="160" y="105" text-anchor="middle" fill="#ECE8E1" font-family="Rajdhani, sans-serif" font-size="9" font-weight="700" letter-spacing="1.5">3D V-CACHE</text>
        <polygon points="98,144 106,152 98,152" fill="#D4AF37"/>
      </svg>`,
    motherboard: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="86" y="16" width="148" height="148" fill="#172432" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="96" y="26" width="24" height="72" fill="#0F1923" stroke="#FF4655" stroke-width="1.5"/>
        <rect x="132" y="42" width="42" height="42" fill="#0B1219" stroke="#ECE8E1" stroke-width="1.5"/>
        <rect x="188" y="32" width="6" height="58" fill="#FF4655"/>
        <rect x="198" y="32" width="6" height="58" fill="#9CA6B0"/>
        <rect x="208" y="32" width="6" height="58" fill="#FF4655"/>
        <rect x="218" y="32" width="6" height="58" fill="#9CA6B0"/>
        <rect x="104" y="112" width="96" height="10" fill="#ECE8E1"/>
        <rect x="104" y="132" width="76" height="8" fill="#535A5F"/>
        <rect x="188" y="126" width="36" height="28" fill="#FF4655"/>
      </svg>`,
    psu: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="64" y="30" width="192" height="120" fill="#15212E" stroke="#ECE8E1" stroke-width="2"/>
        <circle cx="136" cy="90" r="42" fill="#0A1017" stroke="#00F0FF" stroke-width="2"/>
        <circle cx="136" cy="90" r="28" stroke="rgba(236,232,225,0.28)" stroke-width="1.5" stroke-dasharray="5 3"/>
        <circle cx="136" cy="90" r="10" fill="#FF4655"/>
        <rect x="196" y="46" width="46" height="16" fill="#FF4655"/>
        <text x="219" y="57" text-anchor="middle" fill="#FFFFFF" font-family="Rajdhani, sans-serif" font-size="9" font-weight="700">750W TI</text>
        <rect x="196" y="74" width="18" height="16" fill="#0B1118" stroke="#9CA6B0"/>
        <rect x="222" y="74" width="18" height="16" fill="#0B1118" stroke="#9CA6B0"/>
        <rect x="196" y="98" width="18" height="16" fill="#0B1118" stroke="#9CA6B0"/>
        <rect x="222" y="98" width="18" height="16" fill="#0B1118" stroke="#00F0FF"/>
        <text x="219" y="134" text-anchor="middle" fill="#9CA6B0" font-family="Rajdhani, sans-serif" font-size="9" font-weight="700">ATX 3.1</text>
      </svg>`,
    ram: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="42" y="38" width="236" height="42" fill="#1B2836" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="42" y="38" width="236" height="8" fill="#FF4655"/>
        <rect x="52" y="80" width="216" height="7" fill="#D4AF37"/>
        <text x="160" y="64" text-anchor="middle" fill="#ECE8E1" font-family="Rajdhani, sans-serif" font-size="13" font-weight="700" letter-spacing="3">DDR5 · 6000 MHZ</text>
        <rect x="42" y="102" width="236" height="42" fill="#16222F" stroke="#00F0FF" stroke-width="1.6"/>
        <rect x="42" y="102" width="236" height="7" fill="#00F0FF"/>
        <rect x="52" y="144" width="216" height="7" fill="#D4AF37"/>
        <text x="160" y="128" text-anchor="middle" fill="#ECE8E1" font-family="Rajdhani, sans-serif" font-size="12" font-weight="700" letter-spacing="3">32GB DUAL KIT · CL30</text>
      </svg>`,
    ssd: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="46" y="54" width="212" height="72" fill="#121D28" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="258" y="68" width="16" height="44" fill="#D4AF37"/>
        <rect x="258" y="92" width="16" height="5" fill="#0F1923"/>
        <rect x="62" y="68" width="44" height="44" fill="#1D2D3D" stroke="#FF4655" stroke-width="1.5"/>
        <rect x="116" y="68" width="44" height="44" fill="#1D2D3D" stroke="#00F0FF" stroke-width="1.5"/>
        <text x="208" y="88" text-anchor="middle" fill="#FF4655" font-family="Anton, sans-serif" font-size="16" letter-spacing="2">2TB</text>
        <text x="208" y="106" text-anchor="middle" fill="#00F0FF" font-family="Rajdhani, sans-serif" font-size="11" font-weight="700">PCIe 5.0 NVMe</text>
      </svg>`,
    keyboard: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="50" width="252" height="84" fill="#16212E" stroke="#ECE8E1" stroke-width="2"/>
        <rect x="44" y="60" width="16" height="12" fill="#FF4655"/>
        <rect x="66" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="88" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="110" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="132" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="154" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="176" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="198" y="60" width="16" height="12" fill="#293A4C"/>
        <rect x="224" y="60" width="52" height="12" fill="#293A4C"/>
        <rect x="44" y="78" width="24" height="12" fill="#293A4C"/>
        <rect x="74" y="78" width="16" height="12" fill="#00F0FF"/>
        <rect x="96" y="78" width="16" height="12" fill="#293A4C"/>
        <rect x="118" y="78" width="110" height="12" fill="#293A4C"/>
        <rect x="234" y="78" width="42" height="12" fill="#FF4655"/>
        <rect x="44" y="96" width="18" height="12" fill="#293A4C"/>
        <rect x="68" y="96" width="16" height="12" fill="#00F0FF"/>
        <rect x="90" y="96" width="16" height="12" fill="#00F0FF"/>
        <rect x="112" y="96" width="16" height="12" fill="#00F0FF"/>
        <rect x="134" y="96" width="142" height="12" fill="#293A4C"/>
        <rect x="96" y="114" width="120" height="10" fill="#ECE8E1"/>
      </svg>`,
    monitor: `
      <svg class="product-svg" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="52" y="20" width="216" height="118" fill="#0B1118" stroke="#ECE8E1" stroke-width="2.2"/>
        <polygon points="58,26 168,26 118,132 58,132" fill="rgba(255,70,85,0.24)"/>
        <polygon points="184,26 262,26 262,132 134,132" fill="rgba(0,240,255,0.14)"/>
        <text x="160" y="78" text-anchor="middle" fill="#ECE8E1" font-family="Anton, sans-serif" font-size="24" letter-spacing="3">240HZ OLED</text>
        <text x="160" y="98" text-anchor="middle" fill="#FF4655" font-family="Rajdhani, sans-serif" font-size="11" font-weight="700" letter-spacing="3">0.03MS · QHD</text>
        <rect x="148" y="138" width="24" height="18" fill="#535A5F"/>
        <polygon points="108,162 212,162 200,154 120,154" fill="#ECE8E1"/>
      </svg>`
  };
  return svgs[type] || svgs.gpu;
}