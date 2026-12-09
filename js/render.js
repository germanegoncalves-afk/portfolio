/* ========================================================================= */
/* RENDERIZADO DEL PORTAFOLIO Y VISTAS PREVIAS DE PROYECTOS                  */
/* Depende de js/config.js (SITE_CONFIG, DEFAULT_HERO_SVG, DEFAULT_AVATAR_SVG) */
/* y utiliza openProjectModal() definido en js/interactions.js al hacer clic. */
/* ========================================================================= */

// Clases del video del Hero compartidas entre el HTML inicial y el render dinámico
const HERO_VIDEO_CLASSES =
  "hero-video-media block w-full aspect-square object-cover object-[46%_50%] scale-[1.10] origin-[50%_54%] bg-transparent select-none pointer-events-none";

// Genera el poster del video usando la imagen personalizada o el SVG original codificado
function getHeroPosterUri() {
  if (SITE_CONFIG.heroImage && SITE_CONFIG.heroImage.trim() !== "") {
    return SITE_CONFIG.heroImage;
  }
  const sizedSvg = DEFAULT_HERO_SVG.trim().replace("<svg ", '<svg width="360" height="320" ');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sizedSvg)}`;
}

// Genera el marcado de la vista previa (imagen propia o maqueta UI temática)
function getPreviewMarkup(project) {
  if (project.image && project.image.trim() !== "") {
    return `<img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" onerror="this.style.display='none'" />`;
  }

  switch (project.previewTheme) {
    case "chat-dental":
      return `
        <div class="w-full h-full bg-[#efeae2] p-5 flex flex-col justify-between select-none relative overflow-hidden">
          <div class="flex items-center justify-between border-b border-black/10 pb-2.5">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span class="font-mono text-[10px] text-[#54656f]">norte-dental.ai</span>
            </div>
            <span class="font-mono text-[9px] font-medium bg-white/80 text-[#008069] border border-black/10 px-2 py-0.5 rounded">Guardrails</span>
          </div>
          <div class="space-y-2 my-auto py-2">
            <div class="flex justify-end">
              <div class="bg-[#d9fdd3] text-[#111b21] text-[10px] leading-snug px-3 py-1.5 rounded-xl rounded-tr-sm max-w-[82%] shadow-[0_1px_0.5px_rgba(11,20,26,0.12)] inline-flex items-end gap-1.5">
                <span>¿Tienen turnos para limpieza esta semana?</span>
                <svg class="w-3 h-2.5 text-[#53bdeb] shrink-0 mb-0.5" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M1.5 6l2.5 2.5L9.5 2" />
                  <path d="M6 6l2.5 2.5L14 2" />
                </svg>
              </div>
            </div>
            <div class="flex justify-start">
              <div class="bg-[#ffffff] text-[#111b21] text-[10px] leading-snug px-3 py-1.5 rounded-xl rounded-tl-sm max-w-[85%] shadow-[0_1px_0.5px_rgba(11,20,26,0.12)]">
                Sí, jueves 10:30 y viernes 15:00 disponibles. ¿Deseas reservar?
              </div>
            </div>
          </div>
          <div class="bg-white/95 border border-black/10 rounded-lg px-3 py-2 flex items-center justify-between">
            <span class="text-[10px] text-[#667781] font-mono">Reglas verificadas &middot; Respuesta inmediata</span>
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
        </div>
      `;

    case "agent-light":
      return `
        <div class="w-full h-full bg-[#F8FAFC] p-5 flex flex-col justify-between select-none relative overflow-hidden">
          <div class="flex items-center justify-between border-b border-neutral-200 pb-2.5">
            <div class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
            </div>
            <span class="font-mono text-[10px] text-neutral-400">agent-canvas.flow</span>
            <span class="text-[10px] font-medium bg-blue-600 text-white px-2 py-0.5 rounded">Run</span>
          </div>
          <div class="grid grid-cols-3 gap-3 my-auto py-3">
            <div class="bg-white border border-neutral-200 rounded-lg p-2.5 shadow-2xs">
              <div class="text-[9px] font-mono text-blue-600 mb-1">PLANNER</div>
              <div class="h-1.5 w-4/5 bg-neutral-200 rounded mb-1.5"></div>
              <div class="h-1.5 w-3/5 bg-neutral-100 rounded"></div>
            </div>
            <div class="bg-white border border-blue-200 rounded-lg p-2.5 shadow-2xs ring-2 ring-blue-50">
              <div class="text-[9px] font-mono text-emerald-600 mb-1">RESEARCH</div>
              <div class="h-1.5 w-full bg-neutral-200 rounded mb-1.5"></div>
              <div class="h-1.5 w-2/3 bg-neutral-100 rounded"></div>
            </div>
            <div class="bg-white border border-neutral-200 rounded-lg p-2.5 shadow-2xs">
              <div class="text-[9px] font-mono text-purple-600 mb-1">SYNTHESIS</div>
              <div class="h-1.5 w-5/6 bg-neutral-200 rounded mb-1.5"></div>
              <div class="h-1.5 w-1/2 bg-neutral-100 rounded"></div>
            </div>
          </div>
          <div class="bg-white border border-neutral-200 rounded-lg px-3 py-2 flex items-center justify-between">
            <span class="text-[10px] text-neutral-400 font-mono">3 agents active &middot; 1.2s</span>
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
        </div>
      `;

    case "code-dark":
      return `
        <div class="w-full h-full bg-[#0F1117] p-5 flex flex-col justify-between select-none text-neutral-300 font-mono">
          <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            </div>
            <span class="text-[10px] text-neutral-500">synthesize.ts</span>
            <span class="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">v2.4</span>
          </div>
          <div class="space-y-1.5 text-[11px] leading-relaxed my-auto py-2">
            <div><span class="text-purple-400">const</span> <span class="text-blue-300">prompt</span> = <span class="text-emerald-300">createStudio</span>({</div>
            <div class="pl-4"><span class="text-neutral-400">model:</span> <span class="text-amber-300">"llm-pro-latest"</span>,</div>
            <div class="pl-4"><span class="text-neutral-400">stream:</span> <span class="text-rose-400">true</span>,</div>
            <div class="pl-4"><span class="text-neutral-400">temperature:</span> <span class="text-blue-300">0.2</span></div>
            <div>});</div>
          </div>
          <div class="flex items-center justify-between text-[10px] text-neutral-500 border-t border-white/10 pt-2">
            <span>TypeScript &middot; Ready</span>
            <span class="text-emerald-400">98 tokens/s</span>
          </div>
        </div>
      `;

    case "analytics-dark":
      return `
        <div class="w-full h-full bg-[#0B0D10] p-5 flex flex-col justify-between select-none text-white">
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10px] text-neutral-400">DELTADB // VECTOR INDEX</span>
            <span class="font-mono text-[10px] text-emerald-400">99.98% recall</span>
          </div>
          <div class="grid grid-cols-3 gap-2.5 my-2">
            <div class="bg-white/5 border border-white/10 rounded-lg p-2">
              <div class="text-[9px] text-neutral-400">Latency</div>
              <div class="text-sm font-bold font-mono">4.2ms</div>
            </div>
            <div class="bg-white/5 border border-white/10 rounded-lg p-2">
              <div class="text-[9px] text-neutral-400">Vectors</div>
              <div class="text-sm font-bold font-mono">1.4M</div>
            </div>
            <div class="bg-white/5 border border-white/10 rounded-lg p-2">
              <div class="text-[9px] text-neutral-400">Dims</div>
              <div class="text-sm font-bold font-mono">1536</div>
            </div>
          </div>
          <div class="flex items-end gap-1.5 h-16 pt-2">
            <div class="flex-1 bg-emerald-500/30 rounded-t h-[35%]"></div>
            <div class="flex-1 bg-emerald-500/45 rounded-t h-[55%]"></div>
            <div class="flex-1 bg-emerald-500/60 rounded-t h-[45%]"></div>
            <div class="flex-1 bg-emerald-500/80 rounded-t h-[80%]"></div>
            <div class="flex-1 bg-emerald-400 rounded-t h-[95%]"></div>
            <div class="flex-1 bg-emerald-500/70 rounded-t h-[65%]"></div>
            <div class="flex-1 bg-emerald-500/50 rounded-t h-[50%]"></div>
            <div class="flex-1 bg-emerald-500/90 rounded-t h-[85%]"></div>
          </div>
        </div>
      `;

    default:
      return `
        <div class="w-full h-full bg-[#1C2331] p-5 flex flex-col justify-between select-none text-slate-200">
          <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span class="font-mono text-[10px] text-slate-400">AUTOMATA // PIPELINE</span>
            <span class="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded font-mono">Active</span>
          </div>
          <div class="flex items-center justify-between gap-2 my-auto py-3">
            <div class="flex-1 bg-slate-800/90 border border-slate-700 rounded-lg p-2.5 text-center">
              <div class="text-[10px] font-mono text-sky-300">Trigger</div>
              <div class="text-[9px] text-slate-400 mt-0.5">Webhook</div>
            </div>
            <div class="w-4 h-px bg-slate-500"></div>
            <div class="flex-1 bg-slate-800/90 border border-sky-500/50 rounded-lg p-2.5 text-center">
              <div class="text-[10px] font-mono text-emerald-300">Process</div>
              <div class="text-[9px] text-slate-400 mt-0.5">LLM Node</div>
            </div>
            <div class="w-4 h-px bg-slate-500"></div>
            <div class="flex-1 bg-slate-800/90 border border-slate-700 rounded-lg p-2.5 text-center">
              <div class="text-[10px] font-mono text-amber-300">Deploy</div>
              <div class="text-[9px] text-slate-400 mt-0.5">Notify</div>
            </div>
          </div>
          <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>14 workflows running</span>
            <span class="text-emerald-400">0 errors</span>
          </div>
        </div>
      `;
  }
}

// Construye una tarjeta accesible de proyecto con apertura por clic o teclado
function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className =
    "group rounded-2xl bg-white border border-neutral-200 overflow-hidden cursor-pointer transition-all duration-200 hover:border-neutral-300 hover:shadow-sm flex flex-col";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open details for ${project.title}`);

  card.innerHTML = `
    <div class="w-full aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-100">
      ${getPreviewMarkup(project)}
    </div>
    <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
      <div>
        <h3 class="text-[17px] font-semibold tracking-tight text-ink group-hover:opacity-80 transition-opacity">
          ${project.title}
        </h3>
        <p class="mt-1.5 text-sm text-muted leading-relaxed">
          ${project.summary}
        </p>
      </div>
      <div>
        <span class="inline-block font-mono text-[11px] text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-md">
          ${project.tag}
        </span>
      </div>
    </div>
  `;

  const openHandler = () => openProjectModal(index);
  card.addEventListener("click", openHandler);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openHandler();
    }
  });

  return card;
}

// Sincroniza el visual del Hero reutilizando el <video> del DOM para evitar parpadeos
function renderHeroVisual() {
  const heroVisualContainer = document.getElementById("hero-visual-container");
  const heroPoster = getHeroPosterUri();

  if (SITE_CONFIG.heroVideo && SITE_CONFIG.heroVideo.trim() !== "") {
    const existingVideo = document.getElementById("hero-video");
    if (existingVideo) {
      existingVideo.poster = heroPoster;
      if (existingVideo.getAttribute("src") !== SITE_CONFIG.heroVideo) {
        existingVideo.src = SITE_CONFIG.heroVideo;
      }
      existingVideo.muted = true;
      existingVideo.play().catch(() => {});
    } else {
      heroVisualContainer.innerHTML = `
        <video id="hero-video" src="${SITE_CONFIG.heroVideo}" poster="${heroPoster}" autoplay muted loop playsinline preload="metadata" aria-label="Ilustración animada de German" class="${HERO_VIDEO_CLASSES}"></video>
      `;
    }
    return;
  }

  if (SITE_CONFIG.heroImage && SITE_CONFIG.heroImage.trim() !== "") {
    heroVisualContainer.innerHTML = `<img src="${SITE_CONFIG.heroImage}" alt="Hero Illustration" class="w-full h-auto object-contain rounded-xl" />`;
    return;
  }

  heroVisualContainer.innerHTML = DEFAULT_HERO_SVG;
}

// Pobla toda la página con los valores definidos en SITE_CONFIG
function renderPortfolio() {
  // 1. Marca y estado en la navegación
  document.getElementById("nav-brand").textContent = SITE_CONFIG.brandName;
  document.getElementById("nav-status").textContent = SITE_CONFIG.statusText;

  // 2. Textos y enlace GitHub del Hero
  document.getElementById("hero-eyebrow").textContent = SITE_CONFIG.heroEyebrow;
  document.getElementById("hero-headline").innerHTML = SITE_CONFIG.heroHeadline.replace(/\n/g, "<br />");
  document.getElementById("hero-bio").textContent = SITE_CONFIG.heroBio;

  const githubSocial = SITE_CONFIG.socials.find((social) =>
    social.name.toLowerCase().includes("github")
  );
  const heroGithubLink = document.getElementById("hero-github-link");
  if (githubSocial) {
    heroGithubLink.href = githubSocial.url;
    document.getElementById("hero-github-label").textContent = "github.com/german";
  } else {
    heroGithubLink.style.display = "none";
  }

  // 3. Visual del Hero (video animado o respaldo)
  renderHeroVisual();

  // 4. Avatares (sección de contacto + modal "Acerca de mí") y biografía
  const hasCustomAvatar = Boolean(SITE_CONFIG.avatarImage && SITE_CONFIG.avatarImage.trim() !== "");
  document.querySelectorAll(".coffee-avatar").forEach((container) => {
    container.innerHTML = hasCustomAvatar
      ? `<img src="${SITE_CONFIG.avatarImage}" alt="German" class="w-full h-full rounded-full object-cover object-center" />`
      : DEFAULT_AVATAR_SVG;
  });
  document.getElementById("about-modal-bio").textContent = SITE_CONFIG.aboutBio;

  // 5. Grilla de proyectos
  document.getElementById("projects-heading").textContent = SITE_CONFIG.projectsSectionTitle;
  const projectsGrid = document.getElementById("projects-grid");
  projectsGrid.innerHTML = "";
  SITE_CONFIG.projects.forEach((project, index) => {
    projectsGrid.appendChild(createProjectCard(project, index));
  });

  // 6. Sección de contacto (correo y redes sociales)
  document.getElementById("chat-email-text").textContent = SITE_CONFIG.email;

  const footerEmailLink = document.getElementById("footer-email-link");
  footerEmailLink.href = `mailto:${SITE_CONFIG.email}`;
  footerEmailLink.textContent = SITE_CONFIG.email;

  const footerSocials = document.getElementById("footer-socials");
  footerSocials.innerHTML = SITE_CONFIG.socials
    .map(
      (social) =>
        `<a href="${social.url}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 decoration-[#222222]/60 hover:decoration-[#222222] transition-colors">${social.name}</a>`
    )
    .join('<span class="text-[#7A7A7A] select-none">&middot;</span>');
}
