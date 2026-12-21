import { experience, leadership } from "../../data/experience.mjs";

export function renderExperience() {
  return `<section id="experience">
    <div class="wrap">
      <p class="eyebrow rv">Experience</p>
      <h2 class="rv">Where I've been <span class="serif">putting it to work.</span></h2>
      <div class="xp">
        ${experience.map((x) => `<div class="b rv">
          <div class="role"><div><b>${x.role}</b><p>${x.org} · ${x.type}</p></div><small>${x.period}</small></div>
          <ul>${x.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        </div>`).join("")}
        <div class="b rv">
          <h3>Leadership &amp; community</h3>
          ${leadership.map((l) => `<div class="org"><b>${l.org}</b><p>${l.focus}</p></div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}
