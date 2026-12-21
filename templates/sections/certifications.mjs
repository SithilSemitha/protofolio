import { certifications } from "../../data/certifications.mjs";

export function renderCertifications() {
  return `<section id="certifications" style="padding-top:0">
    <div class="wrap">
      <p class="eyebrow rv">Certifications</p>
      <h2 class="rv">Always <span class="serif">learning.</span></h2>
      <div class="certs">
        ${certifications.map((c) => `<a class="b cert rv" href="${c.url}" target="_blank" rel="noopener">
          <span class="cat">${c.category}</span>
          <b>${c.title}</b>
          <span class="meta"><span>${c.provider}</span><span>${c.year}</span></span>
        </a>`).join("")}
      </div>
    </div>
  </section>`;
}
