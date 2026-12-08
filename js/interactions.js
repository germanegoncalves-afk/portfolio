/* ========================================================================= */
/* INTERACCIONES: MODALES, PORTAPAPELES E INICIALIZACIÓN                     */
/* Depende de js/config.js (SITE_CONFIG) y js/render.js                      */
/* (getPreviewMarkup, renderPortfolio).                                      */
/* ========================================================================= */

const projectModal = document.getElementById("project-modal");
const aboutModal = document.getElementById("about-modal");

let toastTimeout;
let copyFeedbackTimeout;

/* ========================================================================= */
/* 1. MODALES (PROYECTOS Y "ACERCA DE MÍ")                                   */
/* ========================================================================= */

function showModal(modalElement) {
  modalElement.classList.remove("hidden");
  modalElement.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function openProjectModal(index) {
  const project = SITE_CONFIG.projects[index];
  if (!project) return;

  document.getElementById("modal-project-tag").textContent = project.tag;
  document.getElementById("modal-project-title").textContent = project.title;
  document.getElementById("modal-project-desc").textContent =
    project.fullDescription || project.summary;
  document.getElementById("modal-project-preview").innerHTML = getPreviewMarkup(project);

  const linksContainer = document.getElementById("modal-project-links");
  linksContainer.innerHTML = "";

  if (project.liveUrl) {
    linksContainer.innerHTML += `
      <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer"
         class="inline-flex items-center gap-1.5 bg-ink text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-neutral-800 transition-colors">
        Live Demo <span aria-hidden="true">&#8599;</span>
      </a>
    `;
  }
  if (project.repoUrl) {
    linksContainer.innerHTML += `
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer"
         class="inline-flex items-center gap-1.5 bg-neutral-100 text-ink text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-neutral-200 transition-colors">
        GitHub <span aria-hidden="true">&#8599;</span>
      </a>
    `;
  }

  showModal(projectModal);
}

function openAboutModal() {
  showModal(aboutModal);
}

function closeAllModals() {
  [projectModal, aboutModal].forEach((modal) => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  });
  document.body.style.overflow = "";
}

/* ========================================================================= */
/* 2. PORTAPAPELES Y FEEDBACK VISUAL                                         */
/* ========================================================================= */

// Notificación flotante de respaldo si falla la copia automática al portapapeles
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("opacity-0", "translate-y-2");
  toast.classList.add("opacity-100", "translate-y-0");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2000);
}

/*
 * Intenta copiar con la Clipboard API moderna y usa un <textarea> temporal
 * con `document.execCommand("copy")` como respaldo para entornos locales
 * abiertos con `file://` o dentro de iframes sin permisos de portapapeles.
 */
async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Continúa con el respaldo compatible con contextos sin HTTPS
    }
  }

  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  tempInput.setAttribute("readonly", "");
  tempInput.style.position = "fixed";
  tempInput.style.opacity = "0";
  tempInput.style.left = "-9999px";
  document.body.appendChild(tempInput);
  tempInput.focus();
  tempInput.select();

  const copied = document.execCommand("copy");
  document.body.removeChild(tempInput);
  return copied;
}

// Copia el correo y muestra el check (✓) + tooltip "Copiado" durante 2 segundos
async function handleCopyEmail() {
  const envelopeIcon = document.getElementById("copy-email-icon-envelope");
  const checkIcon = document.getElementById("copy-email-icon-check");
  const tooltip = document.getElementById("copy-email-tooltip");

  try {
    await copyTextToClipboard(SITE_CONFIG.email);

    envelopeIcon.classList.add("hidden");
    checkIcon.classList.remove("hidden");
    tooltip.classList.remove("opacity-0", "translate-y-1");
    tooltip.classList.add("opacity-100", "translate-y-0");

    clearTimeout(copyFeedbackTimeout);
    copyFeedbackTimeout = setTimeout(() => {
      envelopeIcon.classList.remove("hidden");
      checkIcon.classList.add("hidden");
      tooltip.classList.add("opacity-0", "translate-y-1");
      tooltip.classList.remove("opacity-100", "translate-y-0");
    }, 2000);
  } catch (_) {
    showToast(SITE_CONFIG.email);
  }
}

/* ========================================================================= */
/* 3. REGISTRO DE EVENTOS E INICIALIZACIÓN                                   */
/* ========================================================================= */

function initEventListeners() {
  // Apertura y cierre de modales
  document.getElementById("close-project-modal").addEventListener("click", closeAllModals);
  document.getElementById("close-about-modal").addEventListener("click", closeAllModals);
  document.getElementById("nav-about-btn").addEventListener("click", openAboutModal);
  document.getElementById("hero-about-btn").addEventListener("click", openAboutModal);

  // Cierre al hacer clic en el fondo oscurecido o al presionar Escape
  [projectModal, aboutModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeAllModals();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  // Botón de copiado de correo en la tarjeta de chat
  document.getElementById("copy-email-btn").addEventListener("click", handleCopyEmail);
}

initEventListeners();
renderPortfolio();
