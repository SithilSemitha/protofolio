import { icons } from "./icons.mjs";

const parts = [
  ["problem", "Problem"],
  ["objective", "Objective"],
  ["architecture", "Architecture"],
  ["implementation", "Implementation"],
  ["challenges", "Challenges"],
  ["result", "Result"],
  ["learned", "What I learned"],
];

function repoLinks(p) {
  if (!p.repo) return "Private";
  const main = `<a href="${p.repo}" target="_blank" rel="noopener">${p.repoFrontend ? "Backend" : "View source"} ↗</a>`;
  const front = p.repoFrontend ? ` · <a href="${p.repoFrontend}" target="_blank" rel="noopener">Frontend ↗</a>` : "";
  return main + front;
}

function partBody(id, p) {
  if (id !== "architecture") return `<p>${p[id]}</p>`;
  const flow = p.architecture.map((n) => `<span>${n}</span>`).join("<i>→</i>");
  return `<div class="flow" role="img" aria-label="Architecture: ${p.architecture.join(", then ")}">${flow}</div><p>${p.architectureNote}</p>`;
}

export function renderCaseStudy(p, { prev, next }) {
  return `<div class="wrap case">
    <a class="back-link" href="/#work">${icons.arrowRight} Back to work</a>
    <p class="eyebrow">${p.id} · ${p.category}</p>
    <h1>${p.title}</h1>
    ${p.badge ? `<span class="award">${icons.star}Best Project of the Academic Year</span>` : ""}
    <p class="lede" style="margin-top:20px">${p.summary}</p>
    <div class="case-cover"><img src="/assets/img/covers/${p.slug}.jpg" alt="Illustrative mock-up of ${p.title}" width="1200" height="750" /></div>
    <dl class="facts">
      <div class="b"><dt>Category</dt><dd>${p.category}</dd></div>
      <div class="b"><dt>Stack</dt><dd><div class="stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div></dd></div>
      <div class="b"><dt>Repository</dt><dd>${repoLinks(p)}</dd></div>
    </dl>
    <div class="case-body">
      <nav class="toc" aria-label="Case study sections">${parts.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("")}</nav>
      <div>
        ${parts.map(([id, label]) => `<div class="part" id="${id}"><h2>${label}</h2>${partBody(id, p)}</div>`).join("")}
        <div class="pager">
          ${prev ? `<a href="/projects/${prev.slug}/"><small>← Previous</small><b>${prev.title}</b></a>` : ""}
          ${next ? `<a class="next" href="/projects/${next.slug}/"><small>Next →</small><b>${next.title}</b></a>` : ""}
        </div>
      </div>
    </div>
  </div>`;
}
