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

// Theme toggle (defaults to dark; remembers choice)
const root = document.documentElement, tbtn = $("#theme");
const setTheme = t => {
  root.dataset.theme = t;
  const isLight = t === "light";
  tbtn.textContent = isLight ? "Dark mode" : "Light mode";
  tbtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
};
try { setTheme(localStorage.getItem("theme") || "dark"); } catch { setTheme("dark"); }
tbtn.onclick = () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch {}
};