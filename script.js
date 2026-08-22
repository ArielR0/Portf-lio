document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------
     Ano dinâmico no rodapé
  ------------------------------------------------------ */
  const anoEl = document.getElementById("ano");
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------
     Menu mobile
  ------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("menu-open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("menu-open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------
     Scroll spy — destaca o link da seção ativa
  ------------------------------------------------------ */
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((section) => spyObserver.observe(section));

  /* ------------------------------------------------------
     Reveal on scroll
  ------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(
    ".area-card, .stack-col, .destaque-card, .projeto-card, .timeline-item, .curso-card, .avaliacao-card"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

    /* ------------------------------------------------------
     Carrossel de projetos (setas + autoplay lento)
  ------------------------------------------------------ */
  document.querySelectorAll(".carrossel-track").forEach((track) => {
    const wrapper = track.closest(".projetos-categoria");
    if (!wrapper) return;
    const setas = wrapper.querySelectorAll(".carrossel-seta");
    const prevBtn = wrapper.querySelector('.carrossel-seta[data-dir="-1"]');
    const nextBtn = wrapper.querySelector('.carrossel-seta[data-dir="1"]');

    const getMax = () => track.scrollWidth - track.clientWidth;
    const scrollAmount = () => track.clientWidth * 0.8;

    const updateButtons = () => {
      if (!prevBtn || !nextBtn) return;
      const max = getMax();
      if (max <= 2) {
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
      }
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= max - 4;
    };

    setas.forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.dataset.dir);
        track.scrollBy({ left: dir * scrollAmount(), behavior: "smooth" });
        pos = track.scrollLeft; // ressincroniza o acumulador após clique
      });
    });

    track.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);
    updateButtons();

    /* Autoplay lento — acumulador em ponto flutuante,
       porque scrollLeft é sempre truncado para inteiro pelo navegador */
    const SPEED = 0.6; // pixels por frame — menor = mais lento
    let pos = track.scrollLeft;
    let isPaused = false;

    const step = () => {
      const max = getMax();

      if (max > 2 && !isPaused) {
        pos += SPEED;
        if (pos >= max) pos = 0;
        track.scrollLeft = pos;
      }
      requestAnimationFrame(step);
    };

    const pause = () => { isPaused = true; };
    const resume = () => {
      isPaused = false;
      pos = track.scrollLeft; // ressincroniza caso o usuário tenha arrastado manualmente
    };

    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchend", resume);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", resume);
    setas.forEach((btn) => {
      btn.addEventListener("mouseenter", pause);
      btn.addEventListener("mouseleave", resume);
    });

    requestAnimationFrame(step);
  });
  /* ------------------------------------------------------
     Botão voltar ao topo
  ------------------------------------------------------ */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});