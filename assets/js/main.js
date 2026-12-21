// sithil.me — small progressive enhancements. The site is fully readable without this file.
(() => {
  document.documentElement.classList.add("js");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const sheet = document.getElementById("sheet");
  if (menuBtn && sheet) {
    const set = (open) => {
      sheet.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", () => set(!sheet.classList.contains("open")));
    sheet.addEventListener("click", (e) => e.target.closest("a") && set(false));
    addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  }

  // 3D profile card: follows the pointer, sways gently when idle
  const stage = document.getElementById("stage");
  const rig = document.getElementById("rig");
  const card = document.getElementById("card");
  if (stage && rig && card && !reduced) {
    let tx = null, ty = null, cx = 0, cy = 0;
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) / r.width;
      ty = (e.clientY - (r.top + r.height / 2)) / r.height;
    });
    const loop = (t) => {
      const gx = tx ?? Math.sin(t / 2200) * 0.12;
      const gy = ty ?? Math.cos(t / 2800) * 0.08;
      cx += (Math.max(-1, Math.min(1, gx)) - cx) * 0.08;
      cy += (Math.max(-1, Math.min(1, gy)) - cy) * 0.08;
      rig.style.transform = `rotateY(${cx * 28}deg) rotateX(${-cy * 22}deg)`;
      card.style.setProperty("--gx", `${50 + cx * 80}%`);
      card.style.setProperty("--gy", `${30 + cy * 80}%`);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Project cards: tilt + spotlight under the pointer
  if (!reduced) {
    document.querySelectorAll(".proj").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(1100px) rotateY(${(x - 0.5) * 7}deg) rotateX(${(0.5 - y) * 7}deg) translateY(-4px)`;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  // Project filters
  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      const f = b.dataset.f;
      buttons.forEach((x) => {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      document.querySelectorAll("#workGrid .proj").forEach((p) => {
        p.hidden = !(f === "all" || p.dataset.group === f);
        // The featured layout only makes sense when every project is shown
        p.classList.toggle("feat", f === "all" && p.dataset.featured === "true");
      });
    })
  );

  // Scroll reveal
  const items = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) || reduced) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 6) * 70}ms`; io.observe(el); });
  }
})();
