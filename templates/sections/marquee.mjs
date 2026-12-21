import { skillGroups } from "../../data/skills.mjs";

// Infinite strip of the stack. The list is doubled so the CSS loop is seamless.
export function renderMarquee() {
  const items = skillGroups.flatMap((g) => g.items).filter((s, i, a) => a.indexOf(s) === i);
  const row = items.map((s) => `<span>${s}</span>`).join("");
  return `<div class="marquee" aria-label="Technologies I use"><div class="track">${row}<div aria-hidden="true" style="display:contents">${row}</div></div></div>`;
}
