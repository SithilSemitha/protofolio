import { site } from "../data/site.mjs";
import { icons } from "./icons.mjs";

const fonts =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap";

export function renderHead({ title, description, path = "/", ogImage = "/assets/img/profile.png", jsonLd = null }) {
  const canonical = new URL(path, site.url).toString();
  const image = new URL(ogImage, site.url).toString();
  return `<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta name="theme-color" content="#0a0a0b" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:site_name" content="${site.name}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="${fonts}" rel="stylesheet" />
    <link rel="stylesheet" href="/assets/css/style.css" />
    ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
  </head>`;
}

export function renderNav() {
  return `<a class="skip-link" href="#main">Skip to content</a>
  <nav class="pill" aria-label="Primary">
    <a href="/" class="logo"><span class="logo-mark" aria-hidden="true"></span>${site.shortName}</a>
    ${site.nav.map((n) => `<a class="l" href="${n.href}">${n.label}</a>`).join("")}
    <a class="cta" href="/#contact">Let's talk</a>
    <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="sheet">${icons.menu}</button>
  </nav>
  <div class="sheet" id="sheet">
    ${site.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
    <a href="${site.cvUrl}" target="_blank" rel="noopener">Download CV</a>
  </div>`;
}

export function renderFooter() {
  return `<footer class="wrap foot">
    <span>© ${new Date().getFullYear()} ${site.name} · ${site.location}</span>
    <nav aria-label="Social">
      <a href="${site.github}" target="_blank" rel="noopener">GitHub</a>
      <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a>
      <a href="mailto:${site.email}">Email</a>
    </nav>
  </footer>`;
}

export function page({ head, body }) {
  return `<!DOCTYPE html>
<html lang="en">
${head}
<body>
<div class="progress" aria-hidden="true"></div><div class="glow" aria-hidden="true"></div><div class="grid-bg" aria-hidden="true"></div><div class="spot" aria-hidden="true"></div>
${renderNav()}
<main id="main">
${body}
</main>
${renderFooter()}
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}
