const params = new URLSearchParams(location.search);
const locales = { ko: korean, en: english };
let language = params.get("lang");
if (!Object.hasOwn(locales, language)) {
  try { language = localStorage.getItem("portfolio-language"); } catch { language = null; }
}
if (!Object.hasOwn(locales, language)) language = "ko";

const currentPage = document.body.dataset.page === "about" ? "experience" : document.body.dataset.page;
const main = document.querySelector("#page-content");

function text(key) {
  return key.split(".").reduce((value, part) => value[part], locales[language]);
}
function localizedEntry(entry) {
  return { ...entry, ...(locales[language].entries[entry.id] || korean.entries[entry.id]) };
}
function rememberLanguage() {
  try { localStorage.setItem("portfolio-language", language); } catch { /* Links also carry the language. */ }
}
function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function link(className, value, href) {
  const node = element("a", className, value);
  node.href = href;
  return node;
}
function pageUrl(page) {
  const filename = page === "about" ? "index" : page;
  return "./" + filename + ".html?lang=" + language;
}
function detailUrl(id) {
  const query = new URLSearchParams({ id, lang: language, from: currentPage === "projects" ? "projects" : "experience" });
  return "./detail.html?" + query;
}
function childrenOf(id) {
  return entries.filter(entry => entry.parentId === id).sort(byStartDate);
}
function byStartDate(a, b) {
  return b.startDate.localeCompare(a.startDate) || a.order - b.order;
}
function entryHref(source) {
  return source.url || detailUrl(source.id);
}
function entryDate(entry) {
  const range = element("span", "entry-range");
  const end = entry.endDate || (entry.ongoing ? text("labels.present") : null);
  for (const value of [entry.startDate, end].filter(Boolean)) {
    if (range.childElementCount) range.append(" – ");
    const node = element(value.includes("-") ? "time" : "span", "", value.replaceAll("-", "."));
    if (node.tagName === "TIME") node.dateTime = value;
    range.append(node);
  }
  return range;
}
function entryRow(source, { project = false, compact = false } = {}) {
  const entry = localizedEntry(source);
  const row = element("li", compact ? "cv-row compact-row" : "cv-row");
  const href = entryHref(source);
  const content = link("entry-content entry-link", "", href);
  const title = project && entry.projectTitle ? entry.projectTitle : entry.title;
  content.append(element("h3", "", title));
  if (entry.role) content.append(element("p", "entry-role", entry.role));
  const summary = project && entry.projectSummary ? entry.projectSummary : entry.summary;
  if (summary && !compact) content.append(element("p", "entry-summary", summary));
  row.append(entryDate(entry), content);
  row.id = source.id;
  return row;
}
function entryList(data, options) {
  const list = element("ul", "cv-list");
  for (const entry of [...data].sort(byStartDate)) list.append(entryRow(entry, options));
  return list;
}
function section(title, id) {
  const node = element("section", "content-section");
  if (id) node.id = id;
  node.append(element("h2", "", title));
  return node;
}
function selectedEntries(ids) {
  return ids.map(id => entries.find(entry => entry.id === id)).filter(Boolean);
}
function backgroundSection(key, records) {
  const node = section(text("headings." + (key === "militaryService" ? "military" : key)), key);
  const list = element("ul", "background-list");
  for (const source of records) {
    const item = element("li", "");
    item.append(element("h3", "", text(key + ".title")));
    const period = element("p", "background-period");
    period.append(entryDate(source));
    if (source.expectedGraduation) period.append(" (" + text("labels.expectedGraduation") + ")");
    item.append(period, element("p", "entry-summary", text(key + ".summary")));
    if (source.endDateUnverified) item.append(element("p", "record-note", text("labels.dischargeUnverified")));
    list.append(item);
  }
  node.append(list);
  return node;
}
function showExperience() {
  const heading = element("h1", "page-title", text("ui.experience"));
  heading.id = "timeline";
  main.append(heading);
  const career = section(text("ui.careerLeadership"), "career");
  const careerEntries = selectedEntries(portfolioViews.careerLeadership);
  for (const entry of entries.filter(item => item.category === "research" && !item.parentId)) {
    if (!careerEntries.some(item => item.id === entry.id)) careerEntries.push(entry);
  }
  career.append(entryList(careerEntries));
  const awards = section(text("ui.honorsAwards"), "honors");
  awards.append(entryList(entries.filter(entry => entry.category === "award"), { compact: true }));
  const activities = section(text("ui.additionalActivities"), "activities");
  activities.append(entryList(entries.filter(entry =>
    entry.category === "activity" && !entry.parentId && !portfolioViews.careerLeadership.includes(entry.id)
  ), { compact: true }));
  const columns = element("div", "experience-columns");
  columns.append(awards, activities);
  main.append(career, columns, backgroundSection("education", education), backgroundSection("militaryService", militaryService));
}
function projectCard(source) {
  const entry = localizedEntry(source);
  const row = element("li", "");
  const href = entryHref(source);
  const card = link("project-card entry-link", "", href);
  card.append(entryDate(entry), element("h3", "", entry.projectTitle || entry.title));
  if (entry.projectSummary || entry.summary) card.append(element("p", "entry-summary", entry.projectSummary || entry.summary));
  row.append(card);
  return row;
}
function showProjects() {
  main.append(element("h1", "page-title", text("ui.projects")));
  const featured = section(text("ui.featuredProjects"), "featured");
  const cards = element("ul", "project-grid");
  for (const entry of selectedEntries(portfolioViews.featuredProjects)) cards.append(projectCard(entry));
  featured.append(cards);
  const industry = section(text("ui.industryProjects"), "industry");
  industry.append(entryList(childrenOf("impactive-internship"), { project: true }));
  const other = section(text("ui.otherProjects"), "other");
  other.append(entryList(selectedEntries(portfolioViews.otherProjects), { project: true, compact: true }));
  main.append(featured, industry, other);
}
function fact(label, value) {
  const row = element("div", "detail-fact");
  row.append(element("dt", "", label), value);
  return row;
}
function formatValue(value, format) {
  return format === "percent" ? value + "%" : value.toFixed(2);
}
function barChart(chart) {
  const figure = element("figure", "chart chart--" + (chart.type === "bars" ? "bars" : "grouped"));
  figure.append(element("figcaption", "chart-title", chart.title));
  const series = chart.series || [];
  let tone = 0;
  const tones = series.map(item => item.emphasis || series.length === 1 ? "is-emphasis" : "tone-" + tone++);
  if (series.length > 1) {
    const legend = element("ul", "chart-legend");
    legend.setAttribute("aria-hidden", "true");
    series.forEach((item, index) => {
      const key = element("li", tones[index]);
      key.append(element("span", "chart-swatch"), item.label);
      legend.append(key);
    });
    figure.append(legend);
  }
  const table = element("table", "chart-table");
  table.append(element("caption", "visually-hidden", chart.title));
  const head = element("thead", "visually-hidden");
  const headRow = element("tr");
  headRow.append(element("th", "", chart.groupLabel || ""));
  for (const item of series) headRow.append(element("th", "", item.label));
  if (chart.detailLabel) headRow.append(element("th", "", chart.detailLabel));
  head.append(headRow);
  const body = element("tbody");
  for (const group of chart.groups || []) {
    const row = element("tr");
    const label = element("th", "chart-label", group.label);
    label.setAttribute("scope", "row");
    row.append(label);
    group.values.forEach((value, index) => {
      const cell = element("td", "chart-cell " + tones[index]);
      cell.setAttribute("title", (series[index]?.label ? series[index].label + " · " : "") + formatValue(value, chart.format));
      const track = element("span", "chart-track");
      const bar = element("span", "chart-bar");
      bar.setAttribute("style", "--share: " + Math.max(0, Math.min(1, value / chart.max)));
      track.append(bar);
      cell.append(track, element("span", "chart-value", formatValue(value, chart.format)));
      row.append(cell);
    });
    if (chart.detailLabel) row.append(element("td", "chart-detail", group.detail || ""));
    body.append(row);
  }
  table.append(head, body);
  figure.append(table);
  if (chart.note) figure.append(element("p", "chart-note", chart.note));
  return figure;
}
function paperFigure(item) {
  const figure = element("figure", "detail-figure");
  const zoom = link("detail-figure-link", "", item.src);
  zoom.target = "_blank";
  zoom.rel = "noopener noreferrer";
  const image = element("img");
  image.src = item.src;
  image.alt = item.alt || "";
  image.loading = "lazy";
  image.decoding = "async";
  if (item.width) image.setAttribute("width", String(item.width));
  if (item.height) image.setAttribute("height", String(item.height));
  zoom.append(image);
  figure.append(zoom);
  if (item.caption) figure.append(element("figcaption", "", item.caption));
  return figure;
}
function detailSection(block) {
  const hasContent = block.text?.trim() || block.items?.length || block.chart || block.figures?.length;
  if (!hasContent) return null;
  const node = element("section", "detail-section");
  node.append(element("h2", "", block.title));
  const body = element("div", "detail-section-body");
  if (block.text?.trim()) body.append(element("p", "detail-copy", block.text));
  if (block.items?.length) {
    const list = element("ul", "detail-items");
    for (const item of block.items) list.append(element("li", "", item));
    body.append(list);
  }
  if (block.chart) body.append(barChart(block.chart));
  if (block.figures?.length) {
    const figures = element("div", block.figures.length > 1 ? "detail-figures detail-figures--pair" : "detail-figures");
    for (const item of block.figures) figures.append(paperFigure(item));
    body.append(figures);
  }
  node.append(body);
  return node;
}
function showDetail() {
  const source = entries.find(entry => entry.id === params.get("id"));
  const from = params.get("from") === "projects" ? "projects" : "experience";
  const back = link("back-link", "", pageUrl(from));
  back.setAttribute("aria-label", text("ui.back"));
  back.setAttribute("title", text("ui.back"));
  const backIcon = element("span", "back-icon");
  backIcon.setAttribute("aria-hidden", "true");
  back.append(backIcon);
  main.append(back);
  if (!source) {
    main.append(element("h1", "page-title", text("labels.missing")));
    return;
  }
  const entry = localizedEntry(source);
  document.title = entry.title + " | " + text("profile.name");
  const header = element("header", "detail-header");
  header.append(element("h1", "page-title", entry.title));
  if (entry.summary) header.append(element("p", "detail-summary", entry.summary));
  const facts = element("dl", "detail-facts");
  const period = element("dd", "fact-period");
  period.append(entryDate(entry));
  const role = entry.detailRole || entry.role;
  if (role) facts.append(fact(text("ui.role"), element("dd", "", role)));
  facts.append(fact(text("ui.period"), period));
  if (entry.skills?.length) facts.append(fact(text("ui.skills"), element("dd", "", entry.skills.join(", "))));
  if (entry.domain) facts.append(fact(text("ui.domain"), element("dd", "", entry.domain)));
  header.append(facts);
  const actions = (entry.links || []).filter(item => item.url);
  if (actions.length) {
    const list = element("ul", "detail-actions");
    for (const item of actions) {
      const row = element("li");
      const anchor = link("detail-action", item.label || item.url, item.url);
      if (/\.pdf$/i.test(item.url) || /^https?:/.test(item.url)) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
      row.append(anchor);
      list.append(row);
    }
    header.append(list);
  }
  main.append(header);
  for (const block of entry.sections || []) {
    const node = detailSection(block);
    if (node) main.append(node);
  }
  if (entry.qa?.length) {
    const node = section(text("ui.projectDetails"));
    const list = element("dl", "detail-qa");
    for (const item of entry.qa) {
      if (item.question && item.answer) list.append(element("dt", "", item.question), element("dd", "", item.answer));
    }
    if (list.childElementCount) { node.append(list); main.append(node); }
  }
  for (const media of entry.media || []) {
    if (!media.src || !["image", "video"].includes(media.type)) continue;
    const figure = element("figure", "detail-media");
    const asset = element(media.type === "video" ? "video" : "img");
    asset.src = media.src;
    if (media.type === "image") { asset.alt = media.alt || entry.title; asset.loading = "lazy"; }
    else { asset.controls = true; asset.preload = "metadata"; }
    figure.append(asset);
    if (media.caption) figure.append(element("figcaption", "", media.caption));
    main.append(figure);
  }
  const children = childrenOf(entry.id);
  if (children.length) {
    const title = children.some(item => item.category === "project") ? text("ui.relatedProjects") : text("ui.relatedAchievements");
    const related = section(title);
    related.append(entryList(children));
    main.append(related);
  }
  if (entry.related?.length) {
    const related = section(text("labels.related"));
    related.append(entryList(selectedEntries(entry.related.map(item => item.id))));
    main.append(related);
  }
  if (entry.parentId) {
    const parent = entries.find(item => item.id === entry.parentId);
    if (parent) {
      const related = section(text("ui.parentActivity"));
      related.append(entryList([parent]));
      main.append(related);
    }
  }
}
function applyTranslations() {
  document.documentElement.lang = language;
  document.title = text("pageTitle");
  document.querySelector('meta[name="description"]').content = text("description");
  document.querySelectorAll("[data-i18n]").forEach(node => { node.textContent = text(node.dataset.i18n); });
  for (const attribute of ["aria-label", "alt"]) {
    document.querySelectorAll("[data-i18n-" + attribute + "]").forEach(node => {
      node.setAttribute(attribute, text(node.getAttribute("data-i18n-" + attribute)));
    });
  }
  document.querySelector(".language-switch").dataset.language = language;
  document.querySelectorAll("[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  document.querySelectorAll("[data-nav]").forEach(node => {
    node.href = pageUrl(node.dataset.nav);
    const selected = currentPage === node.dataset.nav || currentPage === "detail" &&
      node.dataset.nav === (params.get("from") === "projects" ? "projects" : "experience");
    if (selected) node.setAttribute("aria-current", "page");
    else node.removeAttribute("aria-current");
  });
}
function renderPage() {
  applyTranslations();
  main.replaceChildren();
  if (currentPage === "experience") showExperience();
  else if (currentPage === "projects") showProjects();
  else showDetail();
}
rememberLanguage();
renderPage();
document.querySelectorAll("button[data-language]").forEach(button => {
  button.addEventListener("click", () => {
    if (language === button.dataset.language) return;
    language = button.dataset.language;
    rememberLanguage();
    if (location.protocol !== "file:") {
      const query = new URLSearchParams(location.search);
      query.set("lang", language);
      history.replaceState(null, "", location.pathname + "?" + query + location.hash);
    }
    renderPage();
  });
});
document.querySelectorAll(".contact-icon").forEach(icon => {
  icon.addEventListener("keydown", event => {
    if (event.key === "Escape") icon.dataset.tooltipDismissed = "true";
  });
  for (const event of ["mouseleave", "blur"]) icon.addEventListener(event, () => delete icon.dataset.tooltipDismissed);
});
function scrollToFragment() {
  const id = location.hash.slice(1);
  if (id) document.getElementById(id)?.scrollIntoView();
}
requestAnimationFrame(scrollToFragment);
window.addEventListener("hashchange", scrollToFragment);
