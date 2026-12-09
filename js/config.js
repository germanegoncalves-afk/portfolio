/* ========================================================================= */
/* CONFIGURACIÓN CENTRALIZADA Y RECURSOS SVG DE RESPALDO                     */
/* Modifica los textos, rutas multimedia, redes y proyectos desde            */
/* SITE_CONFIG sin necesidad de tocar el HTML ni la lógica de renderizado.   */
/* Nota: todas las rutas relativas de medios se resuelven desde index.html.  */
/* ========================================================================= */

const SITE_CONFIG = {
  // Marca y estado en la barra superior
  brandName: "german.",
  statusText: "Creando algo nuevo",

  // Textos principales de la sección Hero
  heroEyebrow: "PORTFOLIO 2026 // BUILDER",
  heroHeadline: "Construyo soluciones con tecnología.\nIA, automatizaciones y software.",
  heroBio:
    "Hola, soy German. Disfruto buscar mejores formas de hacer las cosas, probar ideas nuevas y llevarlas a la práctica. Hoy dedico mi tiempo a diseñar soluciones prácticas que simplifiquen el día a día.",

  // Video animado del Hero (si queda vacío "", usa heroImage o DEFAULT_HERO_SVG)
  heroVideo: "german-animation.mp4",

  // Imagen alternativa del Hero (también se usa como poster del video si está definida)
  heroImage: "",

  // Foto de perfil para las burbujas del chat y el modal "Acerca de mí"
  avatarImage: "avatar.jpg",

  // Correo de contacto (usado en la burbuja, botón de copiado y fila inferior)
  email: "germangt.tech@gmail.com",

  // Redes sociales (mostradas en la sección de contacto y enlace GitHub del Hero)
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/gtdev/" },
    { name: "Twitter", url: "https://x.com/your-username" },
    { name: "GitHub", url: "https://github.com/germanegoncalves-afk" },
  ],

  // Biografía del modal "Acerca de mí"
  aboutBio:
    "Soy una persona apasionada por la tecnología, la resolución de problemas y la mejora continua. Me interesa la administración de sistemas, la infraestructura cloud y la automatización, explorando constantemente nuevas herramientas y soluciones.",

  // Título de la sección de proyectos
  projectsSectionTitle: "Ideas, IA & proyectos",

  // Listado de proyectos (grilla responsiva; si `image` está vacío, se genera una maqueta UI)
  projects: [
    {
      title: "Norte Dental Studio",
      summary: "Asistente de IA con reglas estrictas para resolver consultas comerciales y de pacientes con precisión.",
      fullDescription:
        "Asistente virtual con reglas estrictas (guardrails) diseñado para automatizar consultas comerciales y de pacientes sin salirse de contexto. Responde al instante en el idioma del usuario con información verificada de servicios, horarios y ubicación.",
      tag: "IA / Chat",
      image: "",
      liveUrl: "https://business-bot-demo.vercel.app",
      repoUrl: "https://github.com/germanegoncalves-afk/business-bot-demo",
      previewTheme: "chat-dental",
    },
    {
      title: "AI Agent Workspace",
      summary: "Parallel LLM reasoning environment for automating multi-step workflows.",
      fullDescription:
        "A visual node-based workspace designed to run multiple AI agents in parallel. Built to move beyond linear chat threads by letting users branch prompts, compare outputs side-by-side, and chain automated tool calls.",
      tag: "AI / Python",
      image: "",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/german",
      previewTheme: "agent-light",
    },
    {
      title: "Synthesize",
      summary: "Interactive prompt studio and generative code playground.",
      fullDescription:
        "A fast, keyboard-first prompt engineering studio with live TypeScript code execution, structured JSON output validation, and versioned prompt diffs for rapid AI prototyping.",
      tag: "AI / TypeScript",
      image: "",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/german",
      previewTheme: "code-dark",
    },
    {
      title: "DeltaDB Studio",
      summary: "Lightweight vector search visualizer and indexing engine.",
      fullDescription:
        "A high-performance local vector database explorer built in Rust. Visualizes high-dimensional embeddings, latency metrics, and nearest-neighbor clusters in real time.",
      tag: "Software / Rust",
      image: "",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/german",
      previewTheme: "analytics-dark",
    },
    {
      title: "Automata",
      summary: "Self-hosted workflow pipeline and personal developer tooling suite.",
      fullDescription:
        "A lightweight automation orchestrator for connecting webhooks, scheduled scripts, and AI summarization pipelines with clean telemetry and zero external lock-in.",
      tag: "Tech / DevOps",
      image: "",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/german",
      previewTheme: "pipeline-slate",
    },
  ],
};

/* ========================================================================= */
/* ILUSTRACIONES SVG DE RESPALDO                                             */
/* ========================================================================= */

// Ilustración monocromática usada como poster inicial del video y respaldo del Hero
const DEFAULT_HERO_SVG = `
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto select-none">
    <text x="242" y="48" fill="#111111" font-family="Caveat, cursive" font-size="25" font-weight="600">hi, I'm</text>
    <text x="236" y="72" fill="#111111" font-family="Caveat, cursive" font-size="27" font-weight="600">German</text>
    <path d="M270 84 C268 104, 256 114, 240 120" stroke="#111111" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M246 112 L238 121 L249 124" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M88 180 C82 180, 78 175, 80 170 C77 164, 83 157, 90 159 C94 153, 104 155, 105 162 C111 163, 113 171, 107 175 C106 181, 95 183, 88 180 Z" stroke="#111111" stroke-width="2" fill="#FFFFFF"/>
    <path d="M22 262 L338 262" stroke="#111111" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M138 262 C140 218, 152 198, 178 198 C206 198, 224 214, 232 262 Z" fill="#18181B" stroke="#111111" stroke-width="2.2"/>
    <path d="M168 184 L168 202 C168 208, 188 208, 188 202 L188 184 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
    <g fill="#18181B" stroke="#111111" stroke-width="2">
      <circle cx="136" cy="136" r="14"/>
      <circle cx="132" cy="116" r="15"/>
      <circle cx="144" cy="96" r="16"/>
      <circle cx="166" cy="86" r="17"/>
      <circle cx="192" cy="88" r="16"/>
      <circle cx="212" cy="102" r="15"/>
      <circle cx="220" cy="124" r="14"/>
      <circle cx="216" cy="146" r="12"/>
    </g>
    <path d="M136 142 C136 86, 218 86, 218 142" stroke="#111111" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M136 142 C136 86, 218 86, 218 142" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M144 134 C144 106, 208 106, 208 138 C208 172, 192 190, 174 190 C156 190, 144 170, 144 134 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2.2"/>
    <g fill="#18181B" stroke="#111111" stroke-width="1.8">
      <circle cx="152" cy="112" r="10"/>
      <circle cx="168" cy="108" r="11"/>
      <circle cx="186" cy="110" r="10"/>
      <circle cx="200" cy="118" r="9"/>
      <path d="M174 114 C170 122, 178 126, 173 134" stroke="#18181B" stroke-width="3" stroke-linecap="round" fill="none"/>
    </g>
    <rect x="148" y="138" width="22" height="17" rx="4" fill="#FFFFFF" fill-opacity="0.6" stroke="#111111" stroke-width="2"/>
    <rect x="178" y="138" width="22" height="17" rx="4" fill="#FFFFFF" fill-opacity="0.6" stroke="#111111" stroke-width="2"/>
    <path d="M170 146 L178 146" stroke="#111111" stroke-width="2"/>
    <circle cx="159" cy="147" r="2.6" fill="#111111"/>
    <circle cx="188" cy="147" r="2.6" fill="#111111"/>
    <path d="M168 171 Q174 176 181 171" stroke="#111111" stroke-width="2" stroke-linecap="round" fill="none"/>
    <rect x="129" y="136" width="13" height="28" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="2.2"/>
    <rect x="208" y="136" width="14" height="28" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="2.2"/>
    <path d="M48 202 L126 202 C130 202, 132 205, 133 209 L144 262 L66 262 L44 209 C43 205, 45 202, 48 202 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="92" cy="232" r="6" fill="#18181B"/>
    <path d="M144 262 L188 262" stroke="#111111" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M196 268 L234 256 L258 264 L220 278 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2" stroke-linejoin="round"/>
    <rect x="274" y="226" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="2.2"/>
    <path d="M306 234 C317 234, 317 252, 306 252" stroke="#111111" stroke-width="2.2" fill="none"/>
    <g class="animate-steam" stroke="#111111" stroke-width="1.6" stroke-linecap="round" fill="none">
      <path d="M284 218 C282 212, 286 208, 284 202"/>
      <path d="M294 218 C292 212, 296 208, 294 202"/>
    </g>
  </svg>
`;

// Avatar monocromático de respaldo cuando SITE_CONFIG.avatarImage está vacío
const DEFAULT_AVATAR_SVG = `
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
    <rect width="100" height="100" fill="#FAFAFA"/>
    <path d="M18 100 C20 76, 34 68, 50 68 C66 68, 80 76, 82 100 Z" fill="#18181B"/>
    <circle cx="30" cy="40" r="10" fill="#18181B"/>
    <circle cx="36" cy="28" r="11" fill="#18181B"/>
    <circle cx="50" cy="24" r="12" fill="#18181B"/>
    <circle cx="64" cy="28" r="11" fill="#18181B"/>
    <circle cx="70" cy="40" r="10" fill="#18181B"/>
    <path d="M26 46 C26 18, 74 18, 74 46" stroke="#111111" stroke-width="4.5" fill="none"/>
    <circle cx="50" cy="48" r="19" fill="#FFFFFF" stroke="#111111" stroke-width="2"/>
    <circle cx="40" cy="33" r="6" fill="#18181B"/>
    <circle cx="50" cy="31" r="6.5" fill="#18181B"/>
    <circle cx="60" cy="33" r="6" fill="#18181B"/>
    <rect x="35" y="44" width="12" height="9" rx="2.5" stroke="#111111" stroke-width="1.8" fill="#FFFFFF" fill-opacity="0.7"/>
    <rect x="53" y="44" width="12" height="9" rx="2.5" stroke="#111111" stroke-width="1.8" fill="#FFFFFF" fill-opacity="0.7"/>
    <line x1="47" y1="48" x2="53" y2="48" stroke="#111111" stroke-width="1.8"/>
    <circle cx="41" cy="48.5" r="1.6" fill="#111111"/>
    <circle cx="59" cy="48.5" r="1.6" fill="#111111"/>
    <path d="M45 58 Q50 61.5 55 58" stroke="#111111" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <rect x="24" y="43" width="6" height="14" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.8"/>
    <rect x="70" y="43" width="6" height="14" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.8"/>
  </svg>
`;
