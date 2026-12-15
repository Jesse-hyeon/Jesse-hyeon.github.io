// Graph view: the records of the list, drawn as a node-link map.
// Edges come from parentId (part of), each page's linked experiences and graphLinks (led to); graphSkip leaves a pair out.
// Helpers such as text(), element() and detailUrl() are defined in app.js and resolved at call time.
const SVG_NS = "http://www.w3.org/2000/svg";
// The side panel halves the canvas; below this window width the half is too narrow for the wide layout.
const GRAPH_PANEL_MIN = 1216;
// The record the side panel shows, kept across a language switch. Starts from ?open=.
let graphPanelId;
const GRAPH_CATEGORIES = ["career", "project", "award", "activity"];
function svgNode(tag, attributes = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}
function graphData() {
  // The legend's "career and leadership" group also takes the 13th-cohort lead and T-LAB, which the list files under activities.
  const nodes = entries.map((entry, index) => ({ id: entry.id, entry, index, degree: 0, links: new Set(), category: graphCareer.includes(entry.id) ? "career" : entry.category }));
  const byId = new Map(nodes.map(node => [node.id, node]));
  const seen = new Set();
  const edges = [];
  const add = (from, to, kind) => {
    const a = byId.get(from), b = byId.get(to);
    const key = [from, to].sort().join("|");
    if (!a || !b || a === b || seen.has(key)) return;
    seen.add(key);
    a.degree += 1; b.degree += 1;
    a.links.add(b.id); b.links.add(a.id);
    // Every connection is drawn the same way; "part of" and "led to" are no longer told apart.
    edges.push({ a, b, kind: "part" });
  };
  for (const pair of graphSkip) seen.add([...pair].sort().join("|"));
  // graphFlow: the record is listed under its parent but grew into it (planning track -> 13th lead), so it is drawn as "led to".
  for (const entry of entries) if (entry.parentId) add(entry.parentId, entry.id, entry.graphFlow ? "flow" : "part");
  for (const entry of entries) {
    for (const item of korean.entries[entry.id]?.related || []) add(entry.id, item.id, "flow");
  }
  for (const [from, to] of graphLinks) add(from, to, "flow");
  // Connected groups. A group sits in the zone of the record it contains.
  const groups = [];
  const placed = new Set();
  for (const node of nodes) {
    if (placed.has(node)) continue;
    const group = [], queue = [node];
    placed.add(node);
    while (queue.length) {
      const current = queue.shift();
      group.push(current);
      for (const id of current.links) {
        const other = byId.get(id);
        if (!placed.has(other)) { placed.add(other); queue.push(other); }
      }
    }
    groups.push(group);
  }
  for (const group of groups) {
    const zone = Object.keys(graphZones).find(name => group.some(node => graphZones[name].includes(node.id)));
    for (const node of group) node.zone = group.length === 1 ? "alone" : zone || "right";
  }
  return { nodes, edges, groups };
}
// Three fixed sizes by importance, not by link count.
function graphTier(entry) {
  if (portfolioViews.careerLeadership.includes(entry.id)) return 1;
  return entry.category === "project" || entry.category === "award" ? 2 : 3;
}
// Hangul counts as one unit wide, Latin as roughly half.
function labelWidth(value) {
  return [...value].reduce((sum, char) => sum + (char.charCodeAt(0) > 0x2e7f ? 1 : 0.56), 0);
}
// Short names wrap between words; nothing is cut.
function labelLines(title, limit = 10) {
  const lines = [""];
  for (const word of title.split(" ")) {
    const current = lines[lines.length - 1];
    const joined = current ? current + " " + word : word;
    if (labelWidth(joined) <= limit || !current) lines[lines.length - 1] = joined;
    else lines.push(word);
  }
  return lines;
}
function showGraph() {
  const { nodes, edges, groups } = graphData();
  const byNode = id => nodes.find(node => node.id === id);
  // A record without a page of its own (the two choir rounds) leads to the page it belongs to.
  for (const node of nodes) node.target = node.entry.detail || !node.entry.parentId ? node.id : node.entry.parentId;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const labels = locales[language].graphLabels || {};

  const heading = element("h1", "visually-hidden", text("ui.graphLabel"));
  const tip = element("div", "graph-tip");
  tip.hidden = true;
  const tipTitle = element("p", "graph-tip-title");
  const tipMeta = element("p", "graph-tip-meta");
  tip.append(tipTitle, tipMeta);

  const frame = element("div", "graph-frame");
  const svg = svgNode("svg", { class: "graph-canvas", role: "group", "aria-label": text("ui.graphLabel") });
  const edgeLayer = svgNode("g", { class: "graph-edges", "aria-hidden": "true" });
  const nodeLayer = svgNode("g", { class: "graph-nodes" });
  svg.append(edgeLayer, nodeLayer);
  frame.append(svg, tip);

  // Legend: categories are toggles that isolate one category.
  let filter = null;
  const legend = element("ul", "graph-legend");
  const filterButtons = [];
  const applyFilter = () => {
    for (const node of nodes) node.anchor.classList.toggle("is-out", Boolean(filter) && node.category !== filter);
    for (const edge of edges) {
      edge.line.classList.toggle("is-out", Boolean(filter) && (edge.a.category !== filter || edge.b.category !== filter));
    }
    for (const button of filterButtons) button.setAttribute("aria-pressed", String(button.dataset.category === filter));
  };
  for (const category of GRAPH_CATEGORIES) {
    const item = element("li");
    const button = element("button", "graph-filter");
    button.type = "button";
    button.dataset.category = category;
    button.setAttribute("aria-pressed", "false");
    const swatch = svgNode("svg", { viewBox: "0 0 12 12", "aria-hidden": "true", class: "graph-swatch graph-node--" + category });
    swatch.append(svgNode("circle", { cx: 6, cy: 6, r: 4.5 }));
    button.append(swatch, text("filters." + category));
    button.addEventListener("click", () => {
      filter = filter === category ? null : category;
      applyFilter();
    });
    filterButtons.push(button);
    item.append(button);
    legend.append(item);
  }
  main.append(heading, frame, legend);

  // Side panel: on a wide screen a click opens the record's page beside the graph instead of leaving it.
  const panel = element("aside", "graph-panel");
  panel.hidden = true;
  const panelBar = element("div", "graph-panel-bar");
  const icon = paths => {
    const svg = svgNode("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", class: "graph-panel-icon" });
    for (const d of paths) svg.append(svgNode("path", { d }));
    return svg;
  };
  // Double chevron: slide the panel away. Corner arrows pointing outward: open the page full size.
  const panelClose = element("button", "graph-panel-button");
  panelClose.type = "button";
  panelClose.append(icon(["M6 6l6 6-6 6", "M13 6l6 6-6 6"]));
  panelClose.setAttribute("aria-label", text("ui.graphClosePanel"));
  panelClose.title = text("ui.graphClosePanel");
  const panelOpen = element("a", "graph-panel-button");
  panelOpen.append(icon(["M4 9V4h5", "M4 4l6.5 6.5", "M20 15v5h-5", "M20 20l-6.5-6.5"]));
  panelOpen.setAttribute("aria-label", text("ui.graphOpenPage"));
  panelOpen.title = text("ui.graphOpenPage");
  const panelFrame = document.createElement("iframe");
  panelFrame.className = "graph-panel-frame";
  panelBar.append(panelClose, panelOpen);
  panel.append(panelBar, panelFrame);
  document.body.append(panel);
  let selected = null, hideTimer = 0;
  const mark = node => {
    selected?.anchor.classList.remove("is-selected");
    selected = node;
    graphPanelId = node.id;
    node.anchor.classList.add("is-selected");
    panelOpen.href = detailUrl(node.id);
    panelFrame.title = localizedEntry(node.entry).title;
    panel.setAttribute("aria-label", localizedEntry(node.entry).title);
    highlight(null);
  };
  // A link followed inside the panel moves the mark to the record now showing there.
  const onMessage = event => {
    if (event.source !== panelFrame.contentWindow || !selected) return;
    if (event.data?.portfolioPanelClose) { closePanel(); return; }
    const node = byNode(event.data?.portfolioPanel);
    if (node && node !== selected) mark(node);
  };
  window.addEventListener("message", onMessage);
  const openPanel = node => {
    mark(node);
    panelFrame.src = detailUrl(node.id) + "&embed=1";
    panel.hidden = false;
    clearTimeout(hideTimer);
    void panel.offsetWidth;
    panel.classList.add("is-open");
    document.body.classList.add("has-panel");
    resize();
  };
  const closePanel = () => {
    if (!selected) return;
    selected.anchor.classList.remove("is-selected");
    selected = null;
    graphPanelId = null;
    highlight(null);
    panel.classList.remove("is-open");
    document.body.classList.remove("has-panel");
    resize();
    // Let the slide-out finish before the panel is taken away.
    hideTimer = setTimeout(() => { panel.hidden = true; panelFrame.removeAttribute("src"); }, reduce ? 0 : 200);
  };
  panelClose.addEventListener("click", closePanel);
  const onKey = event => { if (event.key === "Escape") closePanel(); };
  document.addEventListener("keydown", onKey);

  for (const edge of edges) {
    edge.line = svgNode("path", { class: "graph-edge graph-edge--" + edge.kind });
    edgeLayer.append(edge.line);
  }
  const highlight = node => {
    // With nothing hovered, the record open in the side panel keeps its connections lit.
    const focus = node || selected;
    svg.classList.toggle("is-focused", Boolean(focus));
    const reach = new Set(focus ? graphReach[focus.id] || [] : []);
    for (const other of nodes) {
      other.anchor.classList.toggle("is-active", other === focus);
      other.anchor.classList.toggle("is-near", Boolean(focus) && (focus.links.has(other.id) || reach.has(other.id)));
    }
    for (const edge of edges) {
      const lit = Boolean(focus) && (edge.a === focus || edge.b === focus || (reach.has(edge.a.id) && reach.has(edge.b.id)));
      edge.line.classList.toggle("is-near", lit);
    }
    if (!node) { tip.hidden = true; return; }
    const record = localizedEntry(node.entry);
    tipTitle.textContent = record.title;
    tipMeta.textContent = record.summary || "";
    tipMeta.hidden = !record.summary;
    tip.hidden = false;
    // Sit under the node's label; flip above it when that would run off the bottom.
    const x = node.x + width / 2, y = node.y + height / 2;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const below = y + node.bottom + 6;
    tip.style.left = Math.max(0, Math.min(width - w, x - w / 2)) + "px";
    tip.style.top = (below + h > height ? Math.max(0, y - node.top - h - 6) : below) + "px";
  };

  let width = 0, height = 0, alpha = 1, frameId = 0, dragging = null, scale = 1;
  for (const node of nodes) {
    const record = localizedEntry(node.entry);
    const tier = graphTier(node.entry);
    node.radius = [0, 12, 8, 5][tier];
    node.x = 0; node.y = 0; node.vx = 0; node.vy = 0;
    const anchor = svgNode("a", {
      class: "graph-node graph-node--" + node.category + " graph-node--tier-" + tier,
      href: detailUrl(node.target), "aria-label": record.title,
    });
    anchor.append(svgNode("circle", { class: "graph-hit", r: Math.max(22, node.radius + 8) }), svgNode("circle", { class: "graph-dot", r: node.radius }));
    const label = svgNode("text", { class: "graph-label", "text-anchor": "middle", y: node.radius + 16 });
    const lines = labelLines(labels[node.id] || record.title);
    // The space a node claims: its dot plus the label beneath it, with breathing room.
    node.half = Math.max(node.radius, Math.max(...lines.map(labelWidth)) * 5.8) + 14;
    node.top = node.radius + 10;
    node.bottom = node.radius + 16 + lines.length * 14;
    lines.forEach((line, index) => {
      const span = svgNode("tspan", { x: 0, dy: index ? 14 : 0 });
      span.textContent = line;
      label.append(span);
    });
    anchor.append(label);
    node.anchor = anchor;
    nodeLayer.append(anchor);

    let start = null, moved = false;
    anchor.addEventListener("pointerenter", () => { if (!dragging) highlight(node); });
    anchor.addEventListener("pointerleave", () => { if (!dragging) highlight(null); });
    anchor.addEventListener("focus", () => highlight(node));
    anchor.addEventListener("blur", () => highlight(null));
    anchor.addEventListener("pointerdown", event => {
      if (event.button) return;
      start = { x: event.clientX, y: event.clientY };
      moved = false;
      anchor.setPointerCapture(event.pointerId);
    });
    anchor.addEventListener("pointermove", event => {
      if (!start) return;
      if (!moved && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 5) return;
      moved = true;
      dragging = node;
      highlight(node);
      const box = svg.getBoundingClientRect();
      // A dragged node stays on the canvas, so it can never be dropped out of reach.
      node.x = Math.max(24 - width / 2, Math.min(width / 2 - 24, event.clientX - box.left - width / 2));
      node.y = Math.max(24 - height / 2, Math.min(height / 2 - 50, event.clientY - box.top - height / 2));
      // A dropped node stays where it was put.
      node.homeX = node.x; node.homeY = node.y; node.pull = 0.2;
      node.vx = 0; node.vy = 0;
      alpha = Math.max(alpha, 0.25);
      run();
    });
    const release = event => {
      start = null;
      if (dragging === node) dragging = null;
      // Touch has no pointerleave to clear the highlight after a drag.
      if (moved && event.pointerType !== "mouse") highlight(null);
    };
    anchor.addEventListener("pointerup", release);
    anchor.addEventListener("pointercancel", release);
    // A drag ends on the node it started on; that release is not a visit.
    anchor.addEventListener("click", event => {
      if (moved) { event.preventDefault(); moved = false; return; }
      // Modified clicks and narrow screens keep the plain link.
      if (event.metaKey || event.ctrlKey || event.shiftKey || window.innerWidth < GRAPH_PANEL_MIN) return;
      event.preventDefault();
      openPanel(byNode(node.target));
      panelClose.focus({ preventScroll: true });
    });
    anchor.addEventListener("dragstart", event => event.preventDefault());
  }

  // Each group gets a weak home: LikeLion left, the Impactive / T-LAB / Causal X work in the centre,
  // music and clubs right. Unconnected records line up in one block instead of drifting to the edges.
  // On a narrow screen the same zones stack top to bottom.
  function seed() {
    const narrow = width < 560;
    const side = width / 2 - 118;
    const zones = narrow
      ? { left: [0, -height * 0.4], center: [0, -height * 0.07], right: [0, height * 0.3], alone: [0, height * 0.44] }
      : { left: [-side + 30, -height * 0.2], center: [0, 0], right: [side, 0], alone: [-side + 70, height * 0.37] };
    const stacked = groups.filter(group => group[0].zone === "right");
    const alone = nodes.filter(node => node.zone === "alone");
    const columns = Math.min(3, alone.length);
    const rows = Math.ceil(alone.length / columns);
    for (const group of groups) {
      let [homeX, homeY] = zones[group[0].zone];
      if (group[0].zone === "right" && stacked.length > 1) {
        const offset = stacked.indexOf(group) / (stacked.length - 1) - 0.5;
        if (narrow) homeX += offset * width * 0.5;
        else homeY += offset * height * 0.56;
      }
      group.forEach((node, order) => {
        node.pull = 0.02;
        if (node.zone === "alone") {
          const slot = alone.indexOf(node);
          homeX = zones.alone[0] + (slot % columns - (columns - 1) / 2) * (narrow ? 112 : 118);
          homeY = zones.alone[1] + (Math.floor(slot / columns) - (rows - 1) / 2) * 62;
          node.pull = 0.2;
        }
        node.homeX = homeX; node.homeY = homeY;
        node.x = homeX + Math.cos(order * 2.399963) * order * 7;
        node.y = homeY + Math.sin(order * 2.399963) * order * 7;
        // A hand-set default spot wins on wide screens and holds like a dropped node.
        const spot = !narrow && graphLayout[node.id];
        if (spot) {
          node.homeX = node.x = spot[0] * width; node.homeY = node.y = spot[1] * height;
          node.pull = 0.35;
        }
        node.vx = 0; node.vy = 0;
      });
    }
  }
  function tick() {
    const narrow = width < 560;
    const spread = Math.sqrt(width * height / nodes.length);
    const charge = spread * spread * 1.5;
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        if (!dx && !dy) { dx = 0.5; dy = 0.5; }
        // Labels are wider than tall, so horizontal distance counts for less and neighbours sit further apart sideways.
        const d2 = Math.max(60, dx * dx * 0.42 + dy * dy);
        if (d2 > 78000) continue;
        const force = charge * alpha / d2 / Math.hypot(dx, dy);
        a.vx -= dx * force; a.vy -= dy * force;
        b.vx += dx * force; b.vy += dy * force;
      }
    }
    for (const { a, b, kind } of edges) {
      const dx = b.x - a.x, dy = b.y - a.y;
      const distance = Math.hypot(dx, dy) || 1;
      // Sub-activities stay close to the activity they belong to.
      const leaf = kind === "part" && Math.min(a.radius, b.radius) < 8;
      const rest = spread * (leaf ? 0.6 : kind === "part" ? 0.85 : 1.1);
      const pull = (distance - rest) / distance * 0.08 * alpha;
      a.vx += dx * pull; a.vy += dy * pull;
      b.vx -= dx * pull; b.vy -= dy * pull;
    }
    const padX = narrow ? 44 : 56;
    for (const node of nodes) {
      if (node === dragging) continue;
      node.vx = (node.vx - (node.x - node.homeX) * node.pull * alpha) * 0.62;
      node.vy = (node.vy - (node.y - node.homeY) * node.pull * alpha) * 0.62;
      node.x += node.vx; node.y += node.vy;
    }
    // Labels never sit on each other: overlapping boxes part along their shallower axis.
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i], b = nodes[j];
        const overlapX = a.half + b.half - Math.abs(b.x - a.x);
        if (overlapX <= 0) continue;
        const below = b.y > a.y;
        const overlapY = below ? a.y + a.bottom - (b.y - b.top) : b.y + b.bottom - (a.y - a.top);
        if (overlapY <= 0) continue;
        const moveA = b === dragging ? 1 : a === dragging ? 0 : 0.5;
        if (overlapX < overlapY) {
          const push = overlapX * 0.5 * (b.x >= a.x ? 1 : -1);
          a.x -= push * moveA; b.x += push * (1 - moveA);
        } else {
          const push = overlapY * 0.5 * (below ? 1 : -1);
          a.y -= push * moveA; b.y += push * (1 - moveA);
        }
      }
    }
    for (const node of nodes) {
      if (node === dragging) continue;
      node.x = Math.max(padX - width / 2, Math.min(width / 2 - padX, node.x));
      node.y = Math.max(24 - height / 2, Math.min(height / 2 - 50, node.y));
    }
    alpha *= 0.985;
  }
  function draw() {
    const at = value => (value * scale).toFixed(1);
    for (const node of nodes) node.anchor.setAttribute("transform", "translate(" + at(node.x) + " " + at(node.y) + ")");
    for (const { a, b, line } of edges) {
      // A shallow arc: the control point sits off the midpoint, at right angles to the edge.
      const bend = 0.13;
      const cx = (a.x + b.x) / 2 - (b.y - a.y) * bend, cy = (a.y + b.y) / 2 + (b.x - a.x) * bend;
      line.setAttribute("d", "M" + at(a.x) + " " + at(a.y) + "Q" + at(cx) + " " + at(cy) + " " + at(b.x) + " " + at(b.y));
    }
  }
  function step() {
    frameId = 0;
    tick();
    draw();
    if (alpha > 0.01 || dragging) run();
  }
  function run() {
    if (!frameId) frameId = requestAnimationFrame(step);
  }
  function settle(ticks) {
    for (let i = 0; i < ticks && alpha > 0.01; i += 1) tick();
    draw();
  }
  // The opening is the one authored motion: the settled map unfolds from the centre.
  function unfold() {
    const began = performance.now();
    const next = now => {
      const progress = Math.min(1, (now - began) / 700);
      const eased = 1 - Math.pow(2, -9 * progress);
      scale = progress === 1 ? 1 : 0.45 + 0.55 * eased;
      svg.style.opacity = progress === 1 ? "" : String(Math.min(1, progress * 2.5));
      draw();
      frameId = progress === 1 ? 0 : requestAnimationFrame(next);
    };
    scale = 0.45;
    svg.style.opacity = "0";
    draw();
    frameId = requestAnimationFrame(next);
  }
  function resize() {
    // A window narrowed past the panel's minimum gives the graph its full width back.
    if (selected && window.innerWidth < GRAPH_PANEL_MIN) { closePanel(); return; }
    const nextWidth = frame.clientWidth;
    if (!nextWidth || nextWidth === width) return;
    const first = !width;
    width = nextWidth;
    height = width < 560 ? 980 : Math.max(520, Math.min(820, window.innerHeight - 282));
    frame.style.height = height + "px";
    svg.setAttribute("viewBox", [-width / 2, -height / 2, width, height].join(" "));
    // A new width means new zones, so the map is laid out again from its homes.
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    scale = 1;
    svg.style.opacity = "";
    alpha = 1;
    seed();
    settle(600);
    if (first && !reduce) unfold();
  }
  resize();
  window.addEventListener("resize", resize);
  if (graphPanelId === undefined) graphPanelId = params.get("open");
  const opened = byNode(byNode(graphPanelId)?.target);
  if (opened && window.innerWidth >= GRAPH_PANEL_MIN) openPanel(opened);
  else graphPanelId = null;
  return () => {
    window.removeEventListener("resize", resize);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("message", onMessage);
    clearTimeout(hideTimer);
    document.body.classList.remove("has-panel");
    panel.remove();
    if (frameId) cancelAnimationFrame(frameId);
  };
}
