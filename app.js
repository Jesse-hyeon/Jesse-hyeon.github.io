const params = new URLSearchParams(location.search);
const locales = { ko: korean, en: english };
let language = params.get("lang");
if (!Object.hasOwn(locales, language)) {
  try { language = localStorage.getItem("portfolio-language"); } catch { language = null; }
}
if (!Object.hasOwn(locales, language)) language = "ko";

// The graph is the landing view; the list is reached with ?view=list.
let view = params.get("view") === "list" ? "list" : "graph";
// embed=1: the page is shown inside the graph view's side panel, without the site header or back link.
const embedded = params.get("embed") === "1";
if (embedded) document.body?.classList?.add("is-embed");
const currentPage = document.body.dataset.page;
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
function detailUrl(id) {
  // A page reached from the graph keeps that origin through further links, so Back returns to the graph.
  const fromGraph = view === "graph" || (currentPage === "detail" && params.get("from") === "graph");
  const query = new URLSearchParams({ id, lang: language, from: fromGraph ? "graph" : "experience" });
  // Inside the graph's side panel every further page stays in the panel's bare layout.
  if (embedded) query.set("embed", "1");
  return "./detail.html?" + query;
}
// Pointing at or focusing a link is a sign its page is next.
function warmOnIntent(node, id) {
  for (const type of ["pointerenter", "focus"]) node.addEventListener?.(type, () => warmEntry(id), { once: true });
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
  warmOnIntent(content, source.id);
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
// Bullets like the body lists: title, then the page's own note or the record's summary.
function linkedList(data, notes = {}) {
  const list = element("ul", "article-list");
  for (const source of [...data].sort(byStartDate)) {
    const record = localizedEntry(source);
    const note = notes[source.id] || record.summary;
    const parts = [element("strong", "", record.title)];
    if (note) parts.push(": " + note);
    // The whole line is the link; the arrow after the last word says so.
    const row = link("note-link", "", entryHref(source));
    warmOnIntent(row, source.id);
    const arrow = element("span", "note-arrow", "\u2197\uFE0E");
    arrow.setAttribute("aria-hidden", "true");
    row.append(...parts, "\u00a0", arrow);
    const item = element("li");
    item.append(row);
    list.append(item);
  }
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
  const heading = element("h1", "visually-hidden", text("ui.experience"));
  heading.id = "timeline";
  main.append(heading);
  const career = section(text("ui.careerLeadership"), "career");
  const careerEntries = selectedEntries(portfolioViews.careerLeadership);
  for (const entry of entries.filter(item => item.category === "research" && !item.parentId)) {
    if (!careerEntries.some(item => item.id === entry.id)) careerEntries.push(entry);
  }
  career.append(entryList(careerEntries));
  const industry = section(text("ui.industryProjects"), "industry");
  industry.append(entryList(childrenOf("impactive-internship"), { project: true }));
  const awards = section(text("ui.honorsAwards"), "honors");
  awards.append(entryList(entries.filter(entry => entry.category === "award"), { compact: true }));
  const activities = section(text("ui.additionalActivities"), "activities");
  activities.append(entryList(entries.filter(entry =>
    entry.category === "activity" && !entry.parentId && !portfolioViews.careerLeadership.includes(entry.id)
  )));
  const educationSection = backgroundSection("education", education);
  const militarySection = backgroundSection("militaryService", militaryService);
  main.append(career, industry, awards, activities, educationSection, militarySection);
}
function richText(node, value) {
  for (const part of String(value).split(/(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`)/)) {
    if (!part) continue;
    if (part.startsWith("**")) node.append(element("strong", "", part.slice(2, -2)));
    else if (part.startsWith("==")) node.append(element("strong", "text-accent", part.slice(2, -2)));
    else if (part.startsWith("`")) node.append(element("code", "", part.slice(1, -1)));
    else node.append(part);
  }
  return node;
}
function metaItem(label, value) {
  const row = element("div", "detail-fact");
  const term = element("dt", "", label);
  const description = element("dd");
  description.append(value);
  row.append(term, description);
  return row;
}
function compactRange(entry) {
  const range = element("span", "meta-range");
  const start = entry.startDate;
  const end = entry.endDate || (entry.ongoing ? null : "");
  const startNode = element("time", "", start.replaceAll("-", "."));
  startNode.dateTime = start;
  range.append(startNode);
  if (end === null) range.append(" – " + text("labels.present"));
  else if (end) {
    const sameYear = end.slice(0, 4) === start.slice(0, 4);
    const endNode = element("time", "", sameYear ? end.slice(5).replaceAll("-", ".") : end.replaceAll("-", "."));
    endNode.dateTime = end;
    range.append(" – ", endNode);
  }
  return range;
}
function formatValue(value, format) {
  return format === "percent" ? value.toFixed(1) + "%" : value.toFixed(2);
}
function chartCard(chart) {
  const figure = element("figure", "chart-card");
  const head = element("figcaption", "chart-card-head");
  head.append(element("span", "chart-title", chart.title));
  if (chart.tag) head.append(element("span", "chart-tag", chart.tag));
  figure.append(head);
  const series = chart.series || [];
  const sets = chart.type === "bars"
    ? [{ rows: (chart.groups || []).map(group => ({ label: group.label, value: group.values[0], detail: group.detail, tone: group.emphasis ? "is-emphasis" : "tone-1" })) }]
    : (chart.groups || []).map(group => ({
      label: group.label,
      rows: series.map((item, index) => ({
        label: item.label, value: group.values[index], tone: item.emphasis ? "is-emphasis" : "tone-" + Math.min(index, 1),
      })),
    }));
  const table = element("table", "chart-table");
  table.append(element("caption", "visually-hidden", chart.title));
  const head2 = element("thead", "visually-hidden");
  const headRow = element("tr");
  headRow.append(element("th", "", chart.rowLabel || ""), element("th", "", chart.valueLabel || ""));
  if (chart.detailLabel) headRow.append(element("th", "", chart.detailLabel));
  head2.append(headRow);
  table.append(head2);
  for (const set of sets) {
    const body = element("tbody");
    if (set.label) {
      const groupRow = element("tr", "chart-group");
      const groupHead = element("th", "", set.label);
      groupHead.setAttribute("colspan", chart.detailLabel ? "3" : "2");
      groupHead.setAttribute("scope", "rowgroup");
      groupRow.append(groupHead);
      body.append(groupRow);
    }
    for (const row of set.rows) {
      const tr = element("tr", "chart-row " + row.tone);
      const label = element("th", "chart-label", row.label);
      label.setAttribute("scope", "row");
      const cell = element("td", "chart-cell");
      cell.setAttribute("title", row.label + " · " + formatValue(row.value, chart.format));
      const track = element("span", "chart-track");
      const bar = element("span", "chart-bar");
      bar.setAttribute("style", "--share: " + Math.max(0, Math.min(1, row.value / chart.max)));
      track.append(bar);
      cell.append(track, element("span", "chart-value", formatValue(row.value, chart.format)));
      tr.append(label, cell);
      if (chart.detailLabel) tr.append(element("td", "chart-detail", row.detail || ""));
      body.append(tr);
    }
    table.append(body);
  }
  figure.append(table);
  return figure;
}
function dataTable(data) {
  const card = element("div", "chart-card");
  const table = element("table", "data-table");
  table.append(element("caption", "visually-hidden", data.label));
  const head = element("thead");
  const headRow = element("tr");
  for (const column of data.columns) {
    const th = element("th", "", column);
    th.setAttribute("scope", "col");
    headRow.append(th);
  }
  head.append(headRow);
  const body = element("tbody");
  data.rows.forEach((values, index) => {
    const tr = element("tr", index === data.emphasis ? "is-emphasis" : "");
    values.forEach((value, column) => {
      const cell = element(column ? "td" : "th", "", value);
      if (!column) cell.setAttribute("scope", "row");
      tr.append(cell);
    });
    body.append(tr);
  });
  table.append(head, body);
  card.append(table);
  return card;
}
let figureCount = 0;
let imageCount = 0;
// Only captioned figures take a number, so the visible numbering has no gaps.
function figureCaption(figure, value) {
  if (!value) return;
  figureCount += 1;
  const caption = element("figcaption");
  caption.append(element("span", "figure-number", "Figure " + figureCount + ". "), value);
  figure.append(caption);
}
function articleFigure(item) {
  const figure = element("figure", "article-figure");
  const frame = element("div", "article-figure-frame");
  if (item.src) {
    const image = element("img");
    image.alt = item.alt || "";
    image.decoding = "async";
    // The first two images are usually on screen at once; the rest load as the reader nears them.
    imageCount += 1;
    if (imageCount > 2) image.loading = "lazy";
    else if (imageCount === 1) image.setAttribute("fetchpriority", "high");
    if (item.width) image.setAttribute("width", String(item.width));
    if (item.height) image.setAttribute("height", String(item.height));
    image.src = item.src;
    frame.append(image);
  } else {
    // A picture still to come keeps its place and shape.
    frame.className += " article-figure-slot";
    frame.setAttribute("style", "aspect-ratio: " + (item.width || 16) + " / " + (item.height || 9));
    frame.append(element("span", "", item.placeholder || text("ui.figurePending")));
  }
  figure.append(frame);
  figureCaption(figure, item.caption);
  return figure;
}
// Every image a record's page shows, in reading order.
function entryImages(entry) {
  const found = [];
  for (const block of (entry.sections || []).flatMap(sectionBlocks)) {
    for (const image of block.figures || block.gallery || []) if (image.src) found.push(image.src);
  }
  return found;
}
// Fetch images ahead of need so they come from the browser cache when shown. Skipped on a data-saving connection.
const warmed = new Set();
function warmImages(sources) {
  if (typeof Image !== "function" || globalThis.navigator?.connection?.saveData) return;
  const queue = sources.filter(src => !warmed.has(src));
  for (const src of queue) warmed.add(src);
  // One at a time, so warming never competes with what the reader is looking at.
  const next = () => {
    const src = queue.shift();
    if (!src) return;
    const image = new Image();
    image.onload = image.onerror = next;
    image.src = src;
  };
  next();
}
// Pointing at or focusing a record's link fetches the first images of its page.
function warmEntry(id) {
  const source = entries.find(entry => entry.id === id);
  if (source) warmImages(entryImages(localizedEntry(source)).slice(0, 3));
}
function sectionBlocks(block) {
  if (block.blocks) return block.blocks;
  const blocks = [];
  if (block.text?.trim()) blocks.push({ p: block.text });
  if (block.items?.length) blocks.push({ list: block.items });
  if (block.chart) blocks.push({ chart: block.chart });
  if (block.figures?.length) blocks.push({ figures: block.figures });
  return blocks;
}
function sectionNumber(number) {
  return String(number).padStart(2, "0") + ". ";
}
function articleSection(block, number, numbered) {
  const blocks = sectionBlocks(block).filter(item => item.p?.trim() || item.list?.length || item.chart || item.table || item.subheading || item.figures?.length || item.gallery?.length || item.quote?.trim());
  if (!blocks.length && !block.headingOnly) return null;
  const node = element("section", "article-section");
  node.id = "section-" + number;
  node.append(element("h2", "", (numbered ? sectionNumber(number) : "") + (block.heading || block.title)));
  for (const item of blocks) {
    if (item.p) node.append(richText(element("p", item.justify ? "article-copy article-copy--justify" : "article-copy"), item.p));
    else if (item.list) {
      const list = element("ul", "article-list");
      for (const value of item.list) list.append(richText(element("li"), value));
      node.append(list);
    } else if (item.chart) node.append(chartCard(item.chart));
    else if (item.table) node.append(dataTable(item.table));
    else if (item.subheading) node.append(element("h3", "article-subheading", item.subheading));
    else if (item.figures) for (const figure of item.figures) node.append(articleFigure(figure));
    else if (item.gallery) {
      // A shared caption makes the whole row one numbered figure.
      const gallery = element(item.caption ? "figure" : "div", item.even ? "article-gallery article-gallery--even" : "article-gallery");
      // Differently shaped images share one frame height, so their captions line up.
      if (item.stretch) gallery.className += " article-gallery--stretch";
      // Columns follow each image's shape, so a portrait and a landscape end at the same height.
      if (item.proportional) gallery.setAttribute("style", "grid-template-columns: " + item.gallery.map(image => "minmax(0, " + (image.width / image.height).toFixed(3) + "fr)").join(" "));
      const before = figureCount;
      for (const image of item.gallery) gallery.append(articleFigure(image));
      if (item.caption) figureCount = before;
      figureCaption(gallery, item.caption);
      node.append(gallery);
    }
    else if (item.quote) node.append(richText(element("blockquote", "article-quote"), item.quote));
  }
  return node;
}
let graphCleanup = null;
let tocCleanup = null;
let tocLocked = false;
function showDetail() {
  tocCleanup?.();
  tocCleanup = null;
  figureCount = 0;
  imageCount = 0;
  const source = entries.find(entry => entry.id === params.get("id"));
  // In the graph's side panel, tell the graph which record is showing so it can mark that node.
  if (embedded && source && window.parent !== window) window.parent.postMessage({ portfolioPanel: source.id }, "*");
  // Coming from the graph, Back returns to the graph.
  const back = link("back-link", "", "./experience.html?lang=" + language + (params.get("from") === "graph" ? "" : "&view=list"));
  const backIcon = element("span", "back-icon");
  backIcon.setAttribute("aria-hidden", "true");
  back.append(backIcon, text("ui.backShort"));
  if (!source) {
    main.append(back, element("h1", "page-title", text("labels.missing")));
    return;
  }
  const entry = localizedEntry(source);
  document.title = entry.title + " | " + text("profile.name");
  const layout = element("div", "article-layout");
  const toc = element("nav", "article-toc");
  toc.setAttribute("aria-label", text("ui.contents"));
  const article = element("article", "article-body");

  const header = element("header", "detail-header");
  header.id = "overview";
  const title = element("h1", "page-title article-title", entry.title + (entry.subtitle ? ":" : ""));
  if (entry.subtitle) title.append(element("span", "article-subtitle", entry.subtitle));
  header.append(title);
  if (entry.summary) header.append(element("p", "detail-summary", entry.summary));
  const facts = element("dl", "detail-facts");
  facts.append(metaItem(text("ui.metaPeriod"), compactRange(entry)));
  // Every detail page carries period and role; an unfilled role shows a dash.
  facts.append(metaItem(text("ui.metaRole"), entry.detailRole || entry.role || "—"));
  header.append(facts);
  article.append(header);
  const citation = entry.source || entry.paper;
  if (citation?.title) {
    const paper = element("div", "article-paper");
    paper.append(element("p", "article-paper-label", citation.label || text("ui.metaPaper")));
    const body = element("div", "article-paper-body");
    body.append(element("p", "article-paper-title", citation.title));
    if (citation.venue) body.append(element("p", "article-paper-venue", citation.venue));
    paper.append(body);
    article.append(paper);
  }

  const tocItems = [{ id: "overview", label: entry.overviewTitle || text("ui.overview") }];
  const sections = entry.sections || [];
  // A page whose only section is the linked-experience list still gets "01." when it has child or related entries.
  const numbered = entry.numbered || sections.length > 1 || (!sections.length && (childrenOf(entry.id).length > 0 || (entry.related || []).length > 0));
  sections.forEach((block, index) => {
    const node = articleSection(block, index + 1, numbered);
    if (!node) return;
    article.append(node);
    tocItems.push({ id: node.id, label: (numbered ? sectionNumber(index + 1) : "") + block.title });
  });
  const actions = (entry.links || []).filter(item => item.url);
  // Children, related entries and the parent share one section, numbered after the body.
  const linked = new Map([
    ...childrenOf(entry.id),
    ...selectedEntries((entry.related || []).map(item => item.id)),
    ...selectedEntries(entry.hideParent ? [] : [entry.parentId]),
  ].map(item => [item.id, item]));
  if (linked.size && !entry.hideLinked) {
    const number = sections.length + 1;
    const label = (numbered ? sectionNumber(number) : "") + (entry.relatedTitle || text("labels.related"));
    const node = section(label, "section-" + number);
    if (numbered) node.className = "content-section article-section";
    node.append(linkedList([...linked.values()], entry.relatedNotes));
    article.append(node);
    if (numbered) tocItems.push({ id: node.id, label });
  }

  toc.append(element("p", "toc-label", text("ui.contents")));
  const list = element("ol", "toc-list");
  const tocLinks = new Map();
  const setCurrent = current => {
    for (const [id, anchor] of tocLinks) {
      if (id === current) anchor.setAttribute("aria-current", "true");
      else anchor.removeAttribute("aria-current");
    }
  };
  for (const item of tocItems) {
    const row = element("li");
    const anchor = link("", item.label, "#" + item.id);
    anchor.addEventListener("click", event => {
      const target = document.getElementById(item.id);
      if (!target) return;
      event.preventDefault();
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      tocLocked = true;
      const unlock = () => { tocLocked = false; };
      window.addEventListener("scrollend", unlock, { once: true });
      setTimeout(unlock, 1200);
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", location.pathname + location.search + "#" + item.id);
      setCurrent(item.id);
    });
    tocLinks.set(item.id, anchor);
    row.append(anchor);
    list.append(row);
  }
  setCurrent("overview");
  toc.append(list);
  if (actions.length) {
    // Papers and outside pages: listed under the index, and again at the end of the article. Each opens in a new tab.
    const documentLinks = (listClass, linkClass) => {
      const list = element("ul", listClass);
      for (const item of actions) {
        const row = element("li");
        const anchor = link(linkClass, item.label || item.url, item.url);
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        row.append(anchor);
        list.append(row);
      }
      return list;
    };
    toc.append(documentLinks("toc-docs", "toc-doc"));
    article.append(documentLinks("detail-actions", "detail-action"));
  }
  layout.append(toc, article);
  main.append(back, layout);
  // Once the page has settled, the images further down are fetched ahead of the reader.
  const later = () => warmImages(entryImages(entry).slice(2));
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });

  if (tocItems.length > 1) {
    const update = () => {
      if (tocLocked) return;
      // The first part showing between the top edge and mid-screen is the one being read.
      const line = window.innerHeight * 0.45;
      let current = tocItems.find(item => {
        const box = document.getElementById(item.id)?.getBoundingClientRect();
        return box && box.bottom > 96 && box.top < line;
      });
      // A short last section never reaches the line, so the end of the page selects it.
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd) current = tocItems[tocItems.length - 1];
      if (current) setCurrent(current.id);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    tocCleanup = () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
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
  const viewSwitch = document.querySelector(".view-switch");
  if (viewSwitch) viewSwitch.dataset.view = view;
  document.querySelectorAll("button[data-view]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
  document.querySelectorAll("button[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}
// "?a=b", or nothing when there is no parameter left.
function queryString(query) {
  const value = String(query);
  return value ? "?" + value : "";
}
// The resume card floats at the bottom left on a roomy screen. On a narrow or short one it would cover the text
// or the social links, so it moves into the profile column instead.
function placeResume() {
  const card = document.querySelector(".resume-float");
  const profile = document.querySelector(".profile");
  const query = window.matchMedia?.("(max-width: 900px), (max-height: 700px)");
  if (!card || !profile || !query || !card.parentNode?.insertBefore) return;
  const home = card.parentNode, next = card.nextSibling;
  const place = () => {
    if (query.matches) profile.append(card);
    else home.insertBefore(card, next);
    document.body.classList.toggle("resume-inline", query.matches);
  };
  place();
  query.addEventListener?.("change", place);
}
function renderPage() {
  applyTranslations();
  graphCleanup?.();
  graphCleanup = null;
  main.replaceChildren();
  // The graph takes the whole width: the profile column and resume card are hidden while it shows.
  document.body?.classList?.toggle("is-graph", currentPage === "experience" && view === "graph" && typeof showGraph === "function");
  if (currentPage !== "experience") showDetail();
  else if (view === "graph" && typeof showGraph === "function") graphCleanup = showGraph();
  else showExperience();
}
rememberLanguage();
renderPage();
placeResume();
// Inside the graph's side panel, Escape closes the panel even while focus is in this page.
if (embedded && window.parent !== window) {
  document.addEventListener?.("keydown", event => {
    if (event.key === "Escape") window.parent.postMessage({ portfolioPanelClose: true }, "*");
  });
}
document.querySelectorAll("button[data-language]").forEach(button => {
  button.addEventListener("click", () => {
    if (language === button.dataset.language) return;
    language = button.dataset.language;
    rememberLanguage();
    if (location.protocol !== "file:") {
      const query = new URLSearchParams(location.search);
      query.set("lang", language);
      history.replaceState(null, "", location.pathname + queryString(query) + location.hash);
    }
    renderPage();
  });
});
document.querySelectorAll("button[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    if (view === button.dataset.view) return;
    view = button.dataset.view;
    if (location.protocol !== "file:") {
      const query = new URLSearchParams(location.search);
      if (view === "list") query.set("view", "list");
      else query.delete("view");
      history.replaceState(null, "", location.pathname + queryString(query));
    }
    // Leaving the graph forgets which record its side panel was showing.
    if (typeof graphPanelId !== "undefined") graphPanelId = null;
    renderPage();
    window.scrollTo?.(0, 0);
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
  if (!id) return;
  document.getElementById(id)?.scrollIntoView();
}
requestAnimationFrame(scrollToFragment);
window.addEventListener("hashchange", scrollToFragment);
// Repeat visits read images, scripts and styles from a local cache (see sw.js).
if (location.protocol === "https:" && !embedded) globalThis.navigator?.serviceWorker?.register("./sw.js").catch(() => {});
