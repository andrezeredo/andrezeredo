(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5547992143981";
  const header = document.querySelector("[data-header]");
  const menu = document.querySelector("[data-menu]");
  const menuButton = document.querySelector("[data-menu-button]");
  const quoteForm = document.querySelector("[data-quote-form]");
  const serviceSelect = document.querySelector("[data-service-select]");
  const formStatus = document.querySelector("[data-form-status]");
  const projectDialog = document.querySelector("[data-project-dialog]");
  const projectDialogImage = document.querySelector("[data-project-dialog-image]");
  const projectDialogTitle = document.querySelector("[data-project-dialog-title]");
  const projectDialogDescription = document.querySelector("[data-project-dialog-description]");

  function updateHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
  }

  function setMenu(open) {
    if (!menu || !menuButton) return;
    menu.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
    if (open) {
      window.requestAnimationFrame(() => menu.querySelector("a")?.focus());
    }
  }

  menuButton?.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  menu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }

    if (event.key === "Tab" && menuButton?.getAttribute("aria-expanded") === "true" && menu) {
      const focusable = [menuButton, ...menu.querySelectorAll("a")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1040) setMenu(false);
  });

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const sectionLinks = [...document.querySelectorAll("[data-section-nav]")];
  const sectionTargets = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sectionTargets.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      if (!active) return;
      sectionLinks.forEach((link) => {
        const current = link.getAttribute("href") === `#${active.target.id}`;
        if (current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });
    sectionTargets.forEach((section) => sectionObserver.observe(section));
  }

  document.querySelectorAll("[data-service]").forEach((card) => {
    card.addEventListener("click", () => {
      if (serviceSelect) serviceSelect.value = card.dataset.service || "";
    });
  });

  document.querySelectorAll("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!projectDialog || typeof projectDialog.showModal !== "function") return;
      if (projectDialogImage) {
        projectDialogImage.src = button.dataset.image || "";
        projectDialogImage.alt = button.dataset.title || "Projeto AJZ";
      }
      if (projectDialogTitle) projectDialogTitle.textContent = button.dataset.title || "Projeto AJZ";
      if (projectDialogDescription) projectDialogDescription.textContent = button.dataset.description || "";
      projectDialog.showModal();
    });
  });

  document.querySelector("[data-project-dialog-close]")?.addEventListener("click", () => projectDialog?.close());
  document.querySelector("[data-project-dialog-quote]")?.addEventListener("click", () => projectDialog?.close());
  projectDialog?.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });

  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) return;

    const data = new FormData(quoteForm);
    const nome = String(data.get("nome") || "").trim();
    const cidade = String(data.get("cidade") || "").trim();
    const servico = String(data.get("servico") || "").trim();
    const medidas = String(data.get("medidas") || "").trim();
    const detalhes = String(data.get("detalhes") || "").trim();

    const message = [
      "Olá, AJZ! Gostaria de solicitar um orçamento.",
      "",
      `Nome: ${nome}`,
      `Cidade: ${cidade}`,
      `Serviço: ${servico}`,
      medidas ? `Medidas aproximadas: ${medidas}` : null,
      `Detalhes: ${detalhes}`,
      "",
      "Posso enviar fotos e referências por aqui."
    ].filter(Boolean).join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    if (formStatus) {
      formStatus.textContent = "Sua mensagem foi preparada. Continue o atendimento no WhatsApp.";
    }
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
