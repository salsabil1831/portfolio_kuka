/* Portfolio KUKA — interactions */
document.addEventListener("DOMContentLoaded", () => {

  /* ---- navbar: shrink on scroll + active link ---- */
  const navbar = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-links a");
  const sections = [...links].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
    let current = sections[0];
    for (const s of sections) {
      if (window.scrollY >= s.offsetTop - 140) current = s;
    }
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- burger menu ---- */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  links.forEach(a => a.addEventListener("click", () => {
    burger.classList.remove("open");
    navLinks.classList.remove("open");
  }));

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---- animated counters ---- */
  const counters = document.querySelectorAll("[data-count]");
  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("fr-FR");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { animate(e.target); cio.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  /* ---- clic sur un binôme : affiche son projet ---- */
  const cards = document.querySelectorAll(".b-card[data-target]");
  const panels = document.querySelectorAll(".proj-panel");
  const select = (id, scroll) => {
    panels.forEach(p => p.classList.toggle("active", p.id === "panel-" + id));
    cards.forEach(c => c.classList.toggle("selected", c.dataset.target === id));
    if (scroll) document.getElementById("projPanels").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  cards.forEach(c => {
    c.addEventListener("click", () => select(c.dataset.target, true));
    c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c.dataset.target, true); } });
  });
  select("b1", false);

  /* ---- tilt effect on binome cards ---- */
  document.querySelectorAll(".b-card").forEach(card => {
    card.addEventListener("mousemove", (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
});
