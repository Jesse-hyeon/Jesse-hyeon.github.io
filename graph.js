// Graph view: the records of the list, drawn as a node-link map.
// Edges come from parentId (part of), each page's linked experiences and graphLinks (led to).
// Helpers such as text(), element() and detailUrl() are defined in app.js and resolved at call time.
const SVG_NS = "http://www.w3.org/2000/svg";
function svgNode(tag, attributes = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}
function graphData() {
  const nodes = entries.map((entry, index) => ({ id: entry.id, entry, index, degree: 0, links: new Set() }));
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
    edges.push({ a, b, kind });
  };
  for (const entry of entries) if (entry.parentId) add(entry.parentId, entry.id, "part");
  for (const entry of entries) {
    for (const item of korean.entries[entry.id]?.related || []) add(entry.id, item.id, "flow");
  }
  for (const [from, to] of graphLinks) add(from, to, "flow");
  return { nodes, edges };
}
// Up to two lines per label; Hangul counts as one unit wide, Latin as roughly half.
function labelWidth(value) {
  return [...value].reduce((sum, char) => sum + (char.charCodeAt(0) > 0x2e7f ? 1 : 0.56), 0);
}
function labelLines(title, limit = 11) {
  const width = labelWidth;
  const lines = [""];
  for (const word of title.split(" ")) {
    const current = lines[lines.length - 1];
    const joined = current ? current + " " + word : word;
    if (width(joined) <= limit || !current) lines[lines.length - 1] = joined;
    else lines.push(word);
  }
  if (lines.length <= 2) return lines;
  let last = lines[1] + " " + lines.slice(2).join(" ");
  while (width(last) > limit - 1) last = last.slice(0, -1);
  return [lines[0], last.trimEnd() + "…"];
}
function graphPeriod(entry) {
  return [entry.startDate, entry.endDate].filter(Boolean).map(value => value.replaceAll("-", ".")).join(" – ");
}
function showGraph() {
  const { nodes, edges } = graphData();
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const heading = element("h1", "graph-title", text("ui.graphTitle"));
  const meta = element("p", "graph-meta", text("ui.graphHint"));
  const readout = element("div", "graph-readout");
  readout.append(heading, meta);

  const frame = element("div", "graph-frame");
  const svg = svgNode("svg", { class: "graph-canvas", role: "group", "aria-label": text("ui.graphLabel") });
  const edgeLayer = svgNode("g", { class: "graph-edges", "aria-hidden": "true" });
  const nodeLayer = svgNode("g", { class: "graph-nodes" });
  svg.append(edgeLayer, nodeLayer);
  frame.append(svg);

  const legend = element("ul", "graph-legend");
  for (const category of ["career", "project", "award", "activity"]) {
    const item = element("li");
    const swatch = svgNode("svg", { viewBox: "0 0 12 12", "aria-hidden": "true", class: "graph-swatch graph-node--" + category });
    swatch.append(svgNode("circle", { cx: 6, cy: 6, r: 4.5 }));
    item.append(swatch, text("filters." + category));
    legend.append(item);
  }
  for (const kind of ["part", "flow"]) {
    const item = element("li");
    const swatch = svgNode("svg", { viewBox: "0 0 24 12", "aria-hidden": "true", class: "graph-swatch graph-swatch--edge graph-edge--" + kind });
    swatch.append(svgNode("line", { x1: 1, y1: 6, x2: 23, y2: 6 }));
    item.append(swatch, text(kind === "part" ? "ui.graphPart" : "ui.graphFlow"));
    legend.append(item);
  }
  main.append(readout, frame, legend);

  for (const edge of edges) {
    edge.line = svgNode("line", { class: "graph-edge graph-edge--" + edge.kind });
    edgeLayer.append(edge.line);
  }
  let active = null;
  const highlight = node => {
    active = node;
    svg.classList.toggle("is-focused", Boolean(node));
    for (const other of nodes) {
      other.group.classList.toggle("is-active", other === node);
      other.group.classList.toggle("is-near", Boolean(node) && node.links.has(other.id));
    }
    for (const edge of edges) edge.line.classList.toggle("is-near", Boolean(node) && (edge.a === node || edge.b === node));
    if (!node) {
      heading.textContent = text("ui.graphTitle");
      meta.textContent = text("ui.graphHint");
      return;
    }
    const record = localizedEntry(node.entry);
    heading.textContent = record.title;
    meta.textContent = [
      text("filters." + node.entry.category), graphPeriod(node.entry),
      text("ui.graphLinks").replace("{count}", node.degree), record.summary,
    ].filter(Boolean).join(" · ");
  };

  let width = 0, height = 0, alpha = 1, frameId = 0, dragging = null, scale = 1;
  for (const node of nodes) {
    const record = localizedEntry(node.entry);
    node.radius = Math.min(13, 4.5 + node.degree * 1.5);
    node.x = 0; node.y = 0; node.vx = 0; node.vy = 0;
    const anchor = svgNode("a", { class: "graph-node graph-node--" + node.entry.category, href: detailUrl(node.id), "aria-label": record.title });
    anchor.append(svgNode("circle", { class: "graph-hit", r: Math.max(22, node.radius + 8) }), svgNode("circle", { class: "graph-dot", r: node.radius }));
    const label = svgNode("text", { class: "graph-label", "text-anchor": "middle", y: node.radius + 15 });
    const lines = labelLines(record.title);
    // The space a node claims: its dot plus the label beneath it.
    node.half = Math.max(node.radius, Math.max(...lines.map(labelWidth)) * 5.6) + 7;
    node.top = node.radius + 6;
    node.bottom = node.radius + 12 + lines.length * 14;
    lines.forEach((line, index) => {
      const span = svgNode("tspan", { x: 0, dy: index ? 14 : 0 });
      span.textContent = line;
      label.append(span);
    });
    anchor.append(label);
    node.group = anchor;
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
      node.x = event.clientX - box.left - width / 2;
      node.y = event.clientY - box.top - height / 2;
      node.vx = 0; node.vy = 0;
      alpha = Math.max(alpha, 0.25);
      run();
    });
    const release = () => { start = null; if (dragging === node) dragging = null; };
    anchor.addEventListener("pointerup", release);
    anchor.addEventListener("pointercancel", release);
    // A drag ends on the node it started on; that release is not a visit.
    anchor.addEventListener("click", event => { if (moved) { event.preventDefault(); moved = false; } });
    anchor.addEventListener("dragstart", event => event.preventDefault());
  }

  // Deterministic start: the largest connected group opens at the centre and the others around it,
  // so groups never begin tangled in each other and the layout is the same on every visit.
  function seed() {
    const groups = [];
    const placed = new Set();
    for (const node of nodes) {
      if (placed.has(node)) continue;
      const group = [], queue = [node];
      placed.add(node);
      while (queue.length) {
        const current = queue.shift();
        group.push(current);
        for (const other of nodes) {
          if (current.links.has(other.id) && !placed.has(other)) { placed.add(other); queue.push(other); }
        }
      }
      groups.push(group);
    }
    groups.sort((a, b) => b.length - a.length);
    groups.forEach((group, index) => {
      const turn = -Math.PI / 2 + (index - 1) / (groups.length - 1 || 1) * Math.PI * 2;
      const cx = index ? Math.cos(turn) * width * 0.36 : 0;
      const cy = index ? Math.sin(turn) * height * 0.36 : 0;
      group.forEach((node, order) => {
        node.x = cx + Math.cos(order * 2.399963) * order * 6;
        node.y = cy + Math.sin(order * 2.399963) * order * 6;
      });
    });
  }
  function tick() {
    const narrow = width < 560;
    const spread = Math.sqrt(width * height / nodes.length);
    const charge = spread * spread * 0.9;
    // Labels are wider than tall, so horizontal distance counts for less and neighbours sit further apart sideways.
    const squash = narrow ? 0.8 : 0.6;
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        if (!dx && !dy) { dx = 0.5; dy = 0.5; }
        const d2 = Math.max(60, dx * dx * squash * squash + dy * dy);
        const force = charge * alpha / d2 / Math.sqrt(dx * dx + dy * dy);
        a.vx -= dx * force; a.vy -= dy * force;
        b.vx += dx * force; b.vy += dy * force;
      }
    }
    for (const { a, b, kind } of edges) {
      const dx = b.x - a.x, dy = b.y - a.y;
      const distance = Math.hypot(dx, dy) || 1;
      const rest = spread * (kind === "part" ? 0.62 : 0.86);
      const pull = (distance - rest) / distance * 0.09 * alpha;
      a.vx += dx * pull; a.vy += dy * pull;
      b.vx -= dx * pull; b.vy -= dy * pull;
    }
    const gx = 0.012 * alpha * (height / width), gy = 0.012 * alpha * (width / height);
    const padX = narrow ? 44 : 64;
    for (const node of nodes) {
      if (node === dragging) continue;
      node.vx = (node.vx - node.x * gx) * 0.62;
      node.vy = (node.vy - node.y * gy) * 0.62;
      node.x = Math.max(padX - width / 2, Math.min(width / 2 - padX, node.x + node.vx));
      node.y = Math.max(24 - height / 2, Math.min(height / 2 - 50, node.y + node.vy));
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
    alpha *= 0.985;
  }
  function draw() {
    const at = value => (value * scale).toFixed(1);
    for (const node of nodes) node.group.setAttribute("transform", "translate(" + at(node.x) + " " + at(node.y) + ")");
    for (const { a, b, line } of edges) {
      line.setAttribute("x1", at(a.x)); line.setAttribute("y1", at(a.y));
      line.setAttribute("x2", at(b.x)); line.setAttribute("y2", at(b.y));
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
    const frame = now => {
      const progress = Math.min(1, (now - began) / 700);
      const eased = 1 - Math.pow(2, -9 * progress);
      scale = progress === 1 ? 1 : 0.45 + 0.55 * eased;
      svg.style.opacity = progress === 1 ? "" : String(Math.min(1, progress * 2.5));
      draw();
      frameId = progress === 1 ? 0 : requestAnimationFrame(frame);
    };
    scale = 0.45;
    svg.style.opacity = "0";
    draw();
    frameId = requestAnimationFrame(frame);
  }
  function resize() {
    const nextWidth = frame.clientWidth;
    if (!nextWidth || nextWidth === width) return;
    const first = !width;
    width = nextWidth;
    height = width < 560 ? 860 : Math.max(520, Math.min(680, window.innerHeight - 260));
    frame.style.height = height + "px";
    svg.setAttribute("viewBox", [-width / 2, -height / 2, width, height].join(" "));
    if (first) {
      seed();
      settle(600);
      if (!reduce) unfold();
    } else {
      alpha = Math.max(alpha, 0.4);
      if (reduce) settle(600); else run();
    }
  }
  resize();
  window.addEventListener("resize", resize);
  return () => {
    window.removeEventListener("resize", resize);
    if (frameId) cancelAnimationFrame(frameId);
  };
}
