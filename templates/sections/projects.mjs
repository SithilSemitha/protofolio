import { projects } from "../../data/projects.mjs";
import { site } from "../../data/site.mjs";
import { icons } from "../icons.mjs";

// Filter groups, derived from each project's tag.
const GROUPS = [
  ["ai", "AI / LLM", (p) => p.tag === "AI"],
  ["full", "Full-stack", (p) => ["MICRO", "FEATURED"].includes(p.tag)],
  ["mobile", "Mobile", (p) => p.tag === "MOBILE"],
  ["algo", "Algorithms", (p) => p.tag === "ALGO"],
];
const groupOf = (p) => (GROUPS.find(([, , test]) => test(p)) ?? ["full"])[0];
const pad = (n) => String(n).padStart(2, "0");

function card(p) {
  const featured = Boolean(p.badge);
  const url = `/projects/${p.slug}/`;
  return `<article class="proj rv${featured ? " feat" : ""}" data-group="${groupOf(p)}" data-featured="${featured}">
    <a class="thumb" href="${url}" tabindex="-1" aria-hidden="true"><img src="/assets/img/covers/${p.slug}.jpg" alt="" width="1200" height="750" loading="lazy" /></a>
    <div class="info">
      ${featured ? `<span class="award">${icons.star}Best Project of the Academic Year</span>` : ""}
      <span class="cat">${p.category}</span>
      <h3><a href="${url}">${p.title}</a></h3>
      <p>${p.summary}</p>
      <div class="stack">${p.stack.slice(0, featured ? 6 : 4).map((s) => `<span>${s}</span>`).join("")}</div>
      <div class="links">
        <a href="${url}">Case study</a>
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">${icons.github}GitHub</a>` : `<span class="private">● private repo</span>`}
        <a class="go" href="${url}" aria-label="Open ${p.title} case study">${icons.arrowRight}</a>
      </div>
    </div>
  </article>`;
}

export function renderProjects() {
  // Featured project first, then newest (highest id) first.
  const ordered = [...projects].sort((a, b) => Boolean(b.badge) - Boolean(a.badge) || b.id.localeCompare(a.id));
  return `<section id="work" style="padding-top:40px">
    <div class="wrap">
      <p class="eyebrow rv">Selected work · ${pad(projects.length)}</p>
      <div class="work-head">
        <h2 class="rv">Things I've <span class="serif">designed &amp; shipped.</span></h2>
        <div class="filters rv" aria-label="Filter projects">
          <button class="on" data-f="all" aria-pressed="true">All<sup>${pad(projects.length)}</sup></button>
          ${GROUPS.map(([id, label]) => `<button data-f="${id}" aria-pressed="false">${label}<sup>${pad(projects.filter((p) => groupOf(p) === id).length)}</sup></button>`).join("")}
        </div>
      </div>
      <div class="work" id="workGrid">${ordered.map(card).join("")}</div>
      <p class="note">Cover images are illustrative mock-ups of each project.</p>
      <div class="more rv"><a class="btn btn-g" href="${site.github}" target="_blank" rel="noopener">${icons.github} More on GitHub</a></div>
    </div>
  </section>`;
}
