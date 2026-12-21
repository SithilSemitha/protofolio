import { education, academicRecord } from "../../data/education.mjs";
import { experience } from "../../data/experience.mjs";
import { skillGroups, exploring } from "../../data/skills.mjs";

// "AI AGENTS" -> "AI Agents", keeping acronyms intact.
const ACRONYMS = { AI: "AI", LLMS: "LLMs", RAG: "RAG", MCP: "MCP", DEVOPS: "DevOps" };
const nice = (s) => s.split(" ").map((w) => ACRONYMS[w.toUpperCase()] ?? w[0] + w.slice(1).toLowerCase()).join(" ");

export function renderAbout() {
  const [y1, y2] = academicRecord;
  const now = experience[0];
  return `<section id="about">
    <div class="wrap">
      <p class="eyebrow rv">About</p>
      <h2 class="rv">Engineer by training, <span class="serif">builder</span> by habit.</h2>
      <div class="bento">
        <div class="b s4 r2 bio rv">
          <h3>Who I am</h3>
          <p>I'm a third-year ${education.primary.degree.replace("Applied Artificial Intelligence", "<em>Applied AI</em>")} student. I like taking ideas from a whiteboard sketch to a deployed product.</p>
          <p>Most of my work falls into three areas: full-stack apps with real backend architecture, microservice systems that scale independently, and AI engineering — RAG pipelines, local LLMs and agent tooling. I care about how systems work underneath: databases, algorithms and architecture, not just the UI.</p>
        </div>
        <div class="b s2 rv"><h3>${y1.year} GPA</h3><div class="big">${y1.gpa}</div><p>${y1.note} · ${y1.rank} in batch</p></div>
        <div class="b s2 tint rv"><h3>${y2.year}</h3><div class="big">${y2.rank}</div><p>Batch rank · GPA ${y2.gpa}</p></div>
        <div class="b s3 rv">
          <h3>Now</h3>
          <div class="role"><div><b>${now.role}</b><p>${now.org} · ${now.type}</p></div><small>${now.period.split("—")[0].trim()} →</small></div>
          <p style="margin-top:14px">${now.points.slice(0, 2).join(" ")}</p>
        </div>
        <div class="b s3 rv">
          <h3>Education</h3>
          <div class="edu-row"><b>${education.primary.degree}</b><span>${education.primary.period} · ${education.primary.status}</span></div>
          ${education.previous.map((e) => `<div class="edu-row"><b>${e.degree}</b><span>${e.period === "Completed" ? e.status : `${e.period} · ${e.status}`}</span></div>`).join("")}
        </div>
        <div class="b s6 rv" id="stack">
          <h3>Toolbox</h3>
          <div class="skills">
            ${skillGroups.map((g) => `<div><h4>${g.group}</h4><div class="tags">${g.items.map((i) => `<span>${i}</span>`).join("")}</div></div>`).join("")}
          </div>
          <p style="margin-top:24px">Currently exploring: ${exploring.map(nice).join(" · ")}</p>
        </div>
      </div>
    </div>
  </section>`;
}
