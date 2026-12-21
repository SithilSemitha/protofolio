import { site } from "../../data/site.mjs";
import { icons } from "../icons.mjs";

export function renderContact() {
  return `<div class="wrap contact" id="contact">
    <p class="eyebrow rv">Contact</p>
    <h2 class="rv">Let's build <span class="serif">something.</span></h2>
    <p class="lede rv">Open to software engineering, full-stack and AI engineering roles, collaborations and interesting projects.</p>
    <div class="ctas rv">
      <a class="btn btn-p" href="mailto:${site.email}">${icons.mail} Email me</a>
      <a class="btn btn-g" href="${site.linkedin}" target="_blank" rel="noopener">${icons.linkedin} LinkedIn</a>
      <a class="btn btn-g" href="${site.cvUrl}" target="_blank" rel="noopener">${icons.file} CV</a>
    </div>
    <span class="mail rv">${site.email}</span>
  </div>`;
}
