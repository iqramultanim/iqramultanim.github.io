const $ = (s, el = document) => el.querySelector(s);
const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === "class" ? el.className = v : el.setAttribute(k, v);
  kids.flat().forEach(c => el.append(c.nodeType ? c : document.createTextNode(c)));
  return el;
};
const ext = { target: "_blank", rel: "noopener noreferrer" };

document.title = `${SITE.name} | ${SITE.role}`;
$("#name").textContent = SITE.name;
$("#headline").textContent = SITE.headline;
$("#role").textContent = SITE.role;
$("#year").textContent = new Date().getFullYear();
$("#foot-name").textContent = SITE.name;

const shown = PROJECTS.filter(p => p.show !== false);
const facts = [["Based in", SITE.location], ["Open to", SITE.openTo], ["Focus", SITE.focus]];
$("#facts").append(...facts.flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)]));

const cta = $("#cta");
cta.append(
  h("a", { class: "btn primary", href: "#projects" }, "See projects"),
  ...(SITE.resume ? [h("a", { class: "btn", href: SITE.resume, ...ext }, "Download CV")] : []),
  h("a", { class: "btn", href: `mailto:${SITE.email}` }, "Email me")
);

// Projects + filters
const cats = ["All", ...new Set(shown.map(p => p.category))];
const filters = $("#filters"), grid = $("#grid");
function renderProjects(cat) {
  grid.replaceChildren(...shown.filter(p => cat === "All" || p.category === cat).map(p =>
    h("article", { class: "card" },
      h("div", { class: "meta" },
        h("span", { class: `pill ${p.status}` }, p.status === "ongoing" ? "In progress" : "Completed"),
        h("span", { class: "cat" }, p.category)),
      h("h3", {}, p.title),
      h("p", { class: "sum" }, p.summary),
      h("ul", {}, p.highlights.map(t => h("li", {}, t))),
      h("div", { class: "tags" }, p.tools.map(t => h("span", {}, t))),
      h("a", { class: "link", href: p.repo, ...ext }, "View on GitHub")
    )));
}
cats.forEach((c, i) => {
  const b = h("button", { type: "button", "aria-pressed": i === 0 }, c);
  b.onclick = () => { filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); renderProjects(c); };
  filters.append(b);
});
renderProjects("All");

// About
$("#about").append(...SITE.about.map(t => h("p", {}, t)));

// Contact
$("#contact-links").append(
  h("a", { class: "btn primary", href: `mailto:${SITE.email}` }, SITE.email),
  h("a", { class: "btn", href: SITE.linkedin, ...ext }, "LinkedIn"),
  h("a", { class: "btn", href: SITE.github, ...ext }, "GitHub")
);

// Theme toggle (defaults to light; remembers choice)
const root = document.documentElement, tbtn = $("#theme");
const sunIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const moonIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
const setTheme = t => {
  root.dataset.theme = t;
  const isLight = t === "light";
  const label = isLight ? "Switch to dark mode" : "Switch to light mode";
  tbtn.innerHTML = isLight ? moonIcon : sunIcon;
  tbtn.setAttribute("aria-label", label);
  tbtn.setAttribute("title", label);
  $('meta[name="theme-color"]')?.setAttribute("content", isLight ? "#f6f3ea" : "#0b0d0e");
};
try { setTheme(localStorage.getItem("theme") || "light"); } catch { setTheme("light"); }
tbtn.onclick = () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch {}
};
