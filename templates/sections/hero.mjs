import { site } from "../../data/site.mjs";
import { experience } from "../../data/experience.mjs";
import { academicRecord } from "../../data/education.mjs";
import { projects } from "../../data/projects.mjs";
import { icons } from "../icons.mjs";

export function renderHero() {
  const now = experience[0];
  const y1 = academicRecord[0];
  return `<div class="wrap hero" id="home">
    <div>
      <span class="badge rv"><span class="dot" aria-hidden="true"></span>${now.role} @ ${now.org}</span>
      <h1 class="rv">Building software<br />that <span class="serif">thinks.</span></h1>
      <p class="lede rv">I'm <b>${site.name}</b> — a ${site.discipline} undergraduate in ${site.specialization} from ${site.location}, building LLM-powered tools, RAG systems and full-stack products end to end.</p>
      <div class="ctas rv">
        <a class="btn btn-p" href="#work">View my work ${icons.arrowRight}</a>
        <a class="btn btn-g" href="${site.cvUrl}" target="_blank" rel="noopener">Download CV</a>
      </div>
      <div class="stats rv">
        <div><b>${y1.gpa}</b><span>GPA · ${y1.year}</span></div>
        <div><b>${y1.rank}</b><span>Batch rank · ${y1.year}</span></div>
        <div><b>${projects.length}</b><span>Featured projects</span></div>
      </div>
    </div>

    <div class="stage" id="stage" aria-hidden="true">
      <div class="orbit"><span class="planet p1"></span><span class="planet p2"></span></div>
      <div class="rig" id="rig">
        <div class="layer back"></div>
        <div class="layer frame"></div>
        <div class="layer card3d" id="card">
          <img src="/assets/img/profile-card.jpg" alt="" width="720" height="768" fetchpriority="high" />
          <div class="card-meta">
            <div><strong>${site.name}</strong><small>Software &amp; AI Engineer</small></div>
            <span class="loc mono">LK · GMT+5:30</span>
          </div>
        </div>
        <div class="chip c1"><i>AI</i>LLMs · RAG · Agents</div>
        <div class="chip c2"><i>{}</i>React · Spring Boot</div>
        <div class="chip c3"><i>☁</i>OCI Certified</div>
        <div class="chip c4">● ${site.status.toLowerCase()} in public</div>
      </div>
    </div>
  </div>`;
}
