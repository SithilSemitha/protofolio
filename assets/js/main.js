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
        if (!reduced && !p.hidden) { p.classList.remove("pop"); void p.offsetWidth; p.classList.add("pop"); }
      });
    })
  );

  // Hero headline: split into words so each one rises out of a mask
  const h1 = document.querySelector(".hero h1");
  if (h1 && !reduced) {
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(part);
            const w = document.createElement("span");
            w.className = "w";
            const inner = document.createElement("span");
            inner.textContent = part;
            inner.style.setProperty("--i", i++);
            w.append(inner);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          wrap(n);
        }
      });
    };
    h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());
    wrap(h1);
    h1.classList.add("split");
  }
  if (stage) requestAnimationFrame(() => stage.classList.add("in"));

  // Stagger tags inside revealed blocks
  document.querySelectorAll(".tags").forEach((t) =>
    [...t.children].forEach((c, i) => c.style.setProperty("--i", i))
  );

  // Scroll progress, nav hide-on-scroll and active section
  const bar = document.querySelector(".progress");
  const pill = document.querySelector(".pill");
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? Math.min(1, y / max) : 0);
    if (pill) {
      pill.classList.toggle("scrolled", y > 40);
      const menuOpen = sheet && sheet.classList.contains("open");
      if (!menuOpen && Math.abs(y - lastY) > 6) pill.classList.toggle("away", y > lastY && y > 300);
    }
    lastY = y;
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll(".pill .l")];
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const so = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id === "home" ? "" : `#${e.target.id}`;
        links.forEach((a) => a.classList.toggle("active", a.hash === id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => so.observe(s));
    const home = document.getElementById("home");
    if (home) so.observe(home);
  }

  if (!reduced) {
    // Cursor spotlight in the background
    const spot = document.querySelector(".spot");
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || !spot) return;
      spot.classList.add("on");
      spot.style.setProperty("--cx", `${e.clientX}px`);
      spot.style.setProperty("--cy", `${e.clientY}px`);
    }, { passive: true });

    // Bento cards: glow follows the pointer
    document.querySelectorAll(".b").forEach((el) =>
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      })
    );

    // Magnetic buttons
    document.querySelectorAll(".btn, .pill .cta").forEach((el) => {
      el.classList.add("mag");
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });

    // Count numbers up when they come into view (e.g. 3.991, 2nd, Top 3)
    const counters = document.querySelectorAll(".stats b, .b .big");
    const co = "IntersectionObserver" in window && new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const el = e.target;
        const m = el.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
        if (!m) return;
        const [, pre, num, post] = m;
        const end = parseFloat(num);
        const dec = (num.split(".")[1] || "").length;
        const t0 = performance.now(), dur = 1400;
        const step = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const v = end * (1 - Math.pow(1 - k, 4));
          el.textContent = pre + v.toFixed(dec) + post;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 }
    );
    if (co) counters.forEach((c) => co.observe(c));
  }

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
