(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && nav) {
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      nav.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      setMenu(!open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const loadVideo = (frame) => {
    if (!frame || frame.classList.contains("is-loaded")) return;
    const id = frame.dataset.youtubeId;
    if (!id) return;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    iframe.title = frame.dataset.title || "Vídeo AMSAL Music";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    frame.appendChild(iframe);
    frame.classList.add("is-loaded");
    frame.setAttribute("aria-label", "Reproduzindo vídeo");
  };

  document.querySelectorAll(".video-frame").forEach((frame) => {
    const id = frame.dataset.youtubeId;
    if (id) {
      frame.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
    }

    frame.addEventListener("click", () => loadVideo(frame));
    frame.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadVideo(frame);
      }
    });
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    const status = document.querySelector("#form-status");
    const fields = ["name", "email", "phone", "message"];

    const setError = (name, message) => {
      const el = form.querySelector(`[data-error-for="${name}"]`);
      if (el) el.textContent = message || "";
    };

    const validate = () => {
      let ok = true;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();

      fields.forEach((f) => setError(f, ""));

      if (name.length < 2) {
        setError("name", "Informe seu nome.");
        ok = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "Informe um e-mail válido.");
        ok = false;
      }

      if (phone.length < 8) {
        setError("phone", "Informe um telefone válido.");
        ok = false;
      }

      if (message.length < 10) {
        setError("message", "Escreva uma mensagem com pelo menos 10 caracteres.");
        ok = false;
      }

      return ok;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validate()) {
        if (status) status.textContent = "Revise os campos destacados.";
        return;
      }

      const subject = encodeURIComponent(`Contato AMSAL Music — ${form.name.value.trim()}`);
      const body = encodeURIComponent(
        [
          `Nome: ${form.name.value.trim()}`,
          `E-mail: ${form.email.value.trim()}`,
          `Telefone: ${form.phone.value.trim()}`,
          "",
          form.message.value.trim(),
        ].join("\n")
      );

      if (status) {
        status.textContent = "Abrindo seu aplicativo de e-mail...";
      }

      window.location.href = `mailto:g.amsalmusic@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
