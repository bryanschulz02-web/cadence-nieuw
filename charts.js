/* Grafieken in de stijl van style.css. Geen andere bibliotheken nodig.
   Elke functie tekent in het element dat je meegeeft en kan opnieuw worden aangeroepen met nieuwe data. */
(() => {
  const W = 310;
  let count = 0;
  const f = (n) => Number(n.toFixed(1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const draw = (target, height, label, body) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el.innerHTML = `<svg class="chart" role="img" aria-label="${esc(label)}" viewBox="0 0 ${W} ${height}" fill="none">${body}</svg>`;
  };

  // Vloeiende lijn die nooit boven of onder de echte meetpunten uitschiet
  const smooth = (p) => {
    if (p.length < 2) return p.length ? `M${f(p[0][0])} ${f(p[0][1])}` : "";
    const d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0]));
    const m = p.map((_, i) => {
      if (i === 0) return d[0];
      if (i === d.length) return d[i - 1];
      return d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    });
    let out = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < d.length; i++) {
      const h = (p[i + 1][0] - p[i][0]) / 3;
      out += `C${f(p[i][0] + h)} ${f(p[i][1] + m[i] * h)} ${f(p[i + 1][0] - h)} ${f(p[i + 1][1] - m[i + 1] * h)} ${f(p[i + 1][0])} ${f(p[i + 1][1])}`;
    }
    return out;
  };

  /* Trendlijn met kleur per hoogte (blauw is hoog, geel is laag); het laatste punt is vandaag.
     trend("#week", { label, values: [54, 31], labels: ["Fri", "Sat"], min: 0, max: 100, guides: [100, 67, 33, 0] }) */
  const trend = (target, { label, values, labels, min = 0, max = 100, guides = [100, 67, 33, 0] }) => {
    const id = `trend-${++count}`;
    const x = (i) => (values.length < 2 ? 300 : 30 + (i * 270) / (values.length - 1));
    const y = (v) => 84 - ((v - min) / (max - min)) * 80;
    const last = values.length - 1;
    const stops = [0.22, 0.33, 0.45, 0.57, 0.69].map((o, i) => `<stop offset="${o}" style="stop-color: var(--trend-${i + 1})"/>`).join("");
    draw(target, 108, label,
      `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="84">${stops}</linearGradient></defs>` +
      guides.map((g) => `<path class="grid" d="M30 ${f(y(g))}H300"/><text class="axis" x="0" y="${f(y(g) + 3.5)}">${esc(g)}</text>`).join("") +
      `<path d="${smooth(values.map((v, i) => [x(i), y(v)]))}" stroke="url(#${id})" stroke-width="1.5" stroke-linecap="round"/>` +
      `<path class="marker" d="M300 4V84"/><circle class="dot" cx="300" cy="${f(y(values[last]))}" r="3.5"/>` +
      labels.map((t, i) => `<text${i === last ? ' class="now"' : ""} x="${i === last ? W : f(x(i))}" y="104" text-anchor="${i === last ? "end" : "middle"}">${esc(t)}</text>`).join(""));
  };

  /* Slaapfases op volgorde, met minuten per stuk.
     stages("#nacht", { label, segments: [["awake", 12], ["light", 34], ["deep", 38], ["rem", 14]] }) */
  const stages = (target, { label, segments }) => {
    const lanes = ["awake", "rem", "light", "deep"];
    const total = segments.reduce((sum, s) => sum + s[1], 0);
    const y = (stage) => lanes.indexOf(stage) * 24 + 6;
    let x = 0, links = "", bars = "";
    segments.forEach(([stage, minutes], i) => {
      const w = (minutes / total) * W;
      if (i) links += `<path d="M${f(x)} ${y(segments[i - 1][0])}V${y(stage)}" stroke="#52626B"/>`;
      bars += `<path d="M${f(x)} ${y(stage)}h${f(w)}" style="stroke: var(--${esc(stage)})" stroke-width="4"/>`;
      x += w;
    });
    draw(target, 84, label, lanes.map((l) => `<path class="grid" d="M0 ${y(l)}H${W}"/>`).join("") + links + bars);
  };

  /* Strain door de dag, met verwachting (stippellijn) en doelband. Punten zijn [uur, Strain].
     strain("#dag", { label, done: [[6.3, 0], [14.2, 6.2]], plan: [[14.2, 6.2], [22, 13.6]], target: [12.5, 14.5], start, end, labels }) */
  const strain = (target, { label, done, plan = [], target: band, start = 6, end = 22, max = 21, labels = ["", "Now", ""] }) => {
    const x = (t) => ((t - start) / (end - start)) * W;
    const y = (s) => 80 - (s / max) * 78;
    const xy = (p) => p.map(([t, s]) => [x(t), y(s)]);
    const line = smooth(xy(done));
    const [nx, ny] = xy(done.slice(-1))[0];
    draw(target, 102, label,
      (band ? `<rect x="0" y="${f(y(band[1]))}" width="${W}" height="${f(y(band[0]) - y(band[1]))}" fill="#FFFFFF" fill-opacity=".07"/><path d="M0 ${f(y(band[1]))}H${W}M0 ${f(y(band[0]))}H${W}" stroke="#52626B" stroke-width=".75" stroke-dasharray="2 3"/>` : "") +
      `<path class="grid" d="M0 80H${W}"/><path d="${line}V80H${f(x(done[0][0]))}Z" style="fill: var(--strain)" fill-opacity=".12"/>` +
      `<path d="${line}" style="stroke: var(--strain)" stroke-width="1.5"/>` +
      `<path d="${smooth(xy(plan))}" style="stroke: var(--strain)" stroke-width="1.5" stroke-dasharray="3 3"/>` +
      `<circle class="dot" cx="${f(nx)}" cy="${f(ny)}" r="3.5"/>` +
      `<text x="0" y="98">${esc(labels[0])}</text><text class="now" x="${f(nx)}" y="98" text-anchor="middle">${esc(labels[1])}</text><text x="${W}" y="98" text-anchor="end">${esc(labels[2])}</text>`);
  };

  /* Toerenteller: laat zien welke waarden goed zijn. Elke zone loopt tot en met `to`; de laatste mag Infinity zijn.
     gauge("#stress", { label: "Stress", value: 27, min: 0, max: 100, note: "Daggemiddelde", ends: ["0", "100"],
       zones: [{ to: 25, name: "Rust", color: "var(--low)" }, { to: 50, name: "Laag", color: "var(--good)" }, { to: Infinity, name: "Hoog", color: "var(--caution)" }] })
     Opnieuw aanroepen met een andere waarde laat de wijzer soepel doorschuiven. */
  const HALF = 115;
  const swing = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((list) => list.forEach(({ target, isIntersecting }) => {
    const g = target.gauge;
    if (!g || g.seen === isIntersecting) return;
    g.seen = isIntersecting;
    g.needle.style.transform = `rotate(${isIntersecting ? g.angle : -HALF}deg)`;
  }), { threshold: 0.35 });
  const gauge = (target, { label, value, text, unit = "", min = 0, max = 100, zones, note = "", ends }) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    const at = (a, r) => { const t = (a * Math.PI) / 180; return `${f(100 + r * Math.sin(t))} ${f(100 - r * Math.cos(t))}`; };
    const zone = zones.find((z) => value <= z.to) || zones[zones.length - 1];
    // Rond een grens lopen twee zones vloeiend in elkaar over
    const color = (v) => {
      for (let i = 0; i < zones.length - 1; i++) {
        const d = (v - zones[i].to) / ((max - min) * 0.09);
        if (Math.abs(d) < 1) { const q = (d + 1) / 2; return `color-mix(in srgb, ${zones[i + 1].color} ${f(100 * q * q * (3 - 2 * q))}%, ${zones[i].color})`; }
      }
      return zones.find((z) => v <= z.to).color;
    };
    const key = JSON.stringify([min, max, zones, ends]);
    if (!el.gauge || el.gauge.key !== key) {
      const n = 92, step = (2 * HALF) / n, id = `needle-${++count}`;
      const arc = (cls, r) => `<g class="${cls}">` + Array.from({ length: n }, (_, i) => {
        const a = -HALF + i * step;
        return `<path d="M${at(a, r)}A${r} ${r} 0 0 1 ${at(Math.min(HALF, a + step + 0.5), r)}" style="stroke: ${color(min + ((i + 0.5) / n) * (max - min))}"/>`;
      }).join("") + "</g>";
      const stops = [[0, 1], [0.24, 1], [0.27, 0.55], [1, 0]].map(([o, a]) => `<stop offset="${o}" style="stop-color: var(--text); stop-opacity: ${a}"/>`).join("");
      el.classList.add("gauge");
      el.innerHTML = `<svg role="img" viewBox="0 0 200 172"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="8" y2="52">${stops}</linearGradient></defs>${arc("glow", 79)}${arc("edge", 88)}<g class="needle"><rect x="97.2" y="8" width="5.6" height="44" rx="2.4" fill="url(#${id})"/></g>${ends ? `<text class="end" x="34" y="158" text-anchor="middle">${esc(ends[0])}</text><text class="end" x="166" y="158" text-anchor="middle">${esc(ends[1])}</text>` : ""}</svg><div class="middle"></div>`;
      const seen = el.gauge ? el.gauge.seen : !swing;
      el.gauge = { key, seen, needle: el.querySelector(".needle") };
      if (swing) { swing.unobserve(el); el.gauge.seen = false; swing.observe(el); }
    }
    const shown = text ?? value;
    el.gauge.angle = -HALF + (2 * HALF * (Math.max(min, Math.min(max, value)) - min)) / (max - min);
    if (el.gauge.seen) el.gauge.needle.style.transform = `rotate(${el.gauge.angle}deg)`;
    el.querySelector("svg").setAttribute("aria-label", `${label}: ${shown} ${unit}, ${zone.name}. ${note}`);
    el.querySelector(".middle").innerHTML = `<span class="number">${esc(shown)}${unit ? ` <small>${esc(unit)}</small>` : ""}</span><span class="label" style="color: ${zone.color}">${esc(zone.name)}</span><span class="muted">${esc(note)}</span>`;
  };

  /* Staven, of zwevende balken als `from` is meegegeven (bijvoorbeeld bed- en opstaantijd; dan flip: true).
     bars("#week", { label, guides: [100, 50, 0], items: [{ name: "ma", to: 72, color: "var(--data-1)", value: "72" }] }) */
  const bars = (target, { label, items, guides, format = String, flip = false, width = 22 }) => {
    const lo = Math.min(...guides), hi = Math.max(...guides), left = 34, slot = (W - left) / items.length, w = Math.min(width, slot * 0.55);
    const y = (v) => { const q = (v - lo) / (hi - lo); return 14 + (flip ? q : 1 - q) * 90; };
    draw(target, 126, label, guides.map((g) => `<path class="grid" d="M${left} ${f(y(g))}H${W}"/><text class="axis" x="0" y="${f(y(g) + 3.5)}">${esc(format(g))}</text>`).join("") +
      items.map((b, i) => {
        const x = left + slot * (i + 0.5), last = i === items.length - 1, a = y(b.from ?? lo), c = y(b.to ?? lo), top = Math.min(a, c), h = Math.abs(a - c);
        return (b.to == null || h === 0 ? "" : `<rect x="${f(x - w / 2)}" y="${f(top)}" width="${f(w)}" height="${f(Math.max(2, h))}" rx="${f(Math.min(4, h / 2))}" style="fill: ${b.color || "var(--data-1)"}"/>${b.value ? `<text class="value" x="${f(x)}" y="${f(top - 5)}" text-anchor="middle">${esc(b.value)}</text>` : ""}`) +
          `<text${last ? ' class="now"' : ""} x="${f(x)}" y="122" text-anchor="middle">${esc(b.name)}</text>`;
      }).join(""));
    (typeof target === "string" ? document.querySelector(target) : target).classList.add("bars");
  };

  /* Workout in blokken: breedte is tijd, hoogte is zwaarte. Een blok met `to` loopt op of af.
     blocks("#workout", { label, max: 130, now: 720, items: [{ seconds: 600, from: 50, to: 70, color: "var(--zone-1)" }, { seconds: 300, from: 95, color: "var(--zone-4)" }] })
     `now` (seconden) maakt alles wat nog komt lichter en zet er een lijn bij. `height` is standaard 64. */
  const blocks = (target, { label, items, max = 130, now, height = 64 }) => {
    const total = items.reduce((t, b) => t + b.seconds, 0) || 1, id = `done-${++count}`, y = (v) => height - (Math.min(v, max) / max) * (height - 4);
    let x = 0;
    const shapes = items.map((b) => {
      const w = (b.seconds / total) * W, gap = Math.min(1.2, w * 0.2), l = x, r = x + w - gap; x += w;
      return `<path d="M${f(l)} ${height}V${f(y(b.from))}L${f(r)} ${f(y(b.to ?? b.from))}V${height}Z" style="fill: ${b.color || "var(--data-1)"}"/>`;
    }).join("");
    const px = f((Math.min(now ?? total, total) / total) * W);
    draw(target, height, label, now == null ? shapes : `<clipPath id="${id}"><rect width="${px}" height="${height}"/></clipPath><g opacity=".35">${shapes}</g><g clip-path="url(#${id})">${shapes}</g><path d="M${px} 0V${height}" stroke="#FFFFFF" stroke-width="2" vector-effect="non-scaling-stroke"/>`);
    // De breedte rekt mee, de hoogte blijft vast
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el.firstChild.setAttribute("preserveAspectRatio", "none"); el.firstChild.style.height = `${height}px`;
  };

  window.Charts = { trend, stages, strain, gauge, bars, blocks };
})();
