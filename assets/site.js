// SYNTH: grain, mosaic, stacked-type jitter, dust, viewer.
(function () {
  "use strict";

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ---------- Grain: only on the opening and dividers ----------
     A few noise tiles, cycled ~10 times a second on the canvases in view. */
  document.querySelectorAll(".rift, .rot").forEach((r) => { const g = el("canvas", "grain"); g.setAttribute("aria-hidden", "true"); r.append(g); });
  const grains = [...document.querySelectorAll("canvas.grain")];
  const tiles = [...Array(5)].map(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"), d = x.createImageData(128, 128);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
    return c;
  });
  const inView = new Set();
  let gi = 0;
  function sizeGrain(g) { const r = g.parentElement.getBoundingClientRect(); g.width = Math.ceil(r.width / 2); g.height = Math.ceil(r.height / 2); drawGrain(g); }
  function drawGrain(g) {
    const c = g.getContext("2d");
    c.fillStyle = c.createPattern(tiles[gi], "repeat");
    c.save(); c.translate(rand(0, 128) | 0, rand(0, 128) | 0);
    c.fillRect(-128, -128, g.width + 256, g.height + 256);
    c.restore();
  }
  grains.forEach(sizeGrain);
  addEventListener("resize", () => grains.forEach(sizeGrain));
  const gio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target))));
  grains.forEach((g) => gio.observe(g));
  if (!still) setInterval(() => { if (document.hidden) return; gi = (gi + 1) % tiles.length; inView.forEach(drawGrain); }, 95);

  /* ---------- Mosaic: pixel blocks that flicker in steps ---------- */
  const mosaics = [];
  function makeMosaic(m) {
    const c = Number(getComputedStyle(m).getPropertyValue("--c")) || 6;
    const cells = [...Array(c * Math.round(c * 4 / 3))].map(() => { const s = el("span"); s.style.setProperty("--g", gray()); m.append(s); return s; });
    mosaics.push(cells);
  }
  function gray() { const v = Math.random() < 0.3 ? rand(0, 40) : rand(60, 230); return `rgb(${v | 0},${v | 0},${v | 0})`; }

  /* ---------- Rifts: repeated ghost words across a diagonal cut ---------- */
  document.querySelectorAll(".rift").forEach((r) => {
    const word = `.//${r.dataset.word} `.repeat(12);
    for (let i = 0; i < 3; i++) r.append(el("span", "rift__row", word));
    r.append(el("div", "mosaic"));
  });
  document.querySelectorAll(".mosaic").forEach(makeMosaic);

  // Snappy jitter: stacked rows jump sideways now and then, mosaics reshuffle.
  const jitterRows = [...document.querySelectorAll(".hero__stack span, .rift__row")];
  if (!still) {
    setInterval(() => {
      if (document.hidden) return;
      jitterRows.forEach((row) => {
        if (Math.random() < 0.35) row.style.setProperty("--x", `${rand(-6, 2).toFixed(1)}%`);
      });
    }, 1100);
    setInterval(() => {
      if (document.hidden) return;
      mosaics.forEach((cells) => cells.forEach((s) => { if (Math.random() < 0.18) s.style.setProperty("--g", gray()); }));
    }, 320);
  }

  /* ---------- Hero: loose dust that condenses into a drawing of each tool, then dissolves again ----------
     The pointer scatters it. Paused when the opening is off screen. */
  (function dust() {
    const hero = document.querySelector(".hero");
    const cut = document.querySelector(".hero__cut");
    const cv = document.querySelector(".hero__dust");
    const lineEl = document.querySelector(".hero__now-line");
    const workEl = document.querySelector(".hero__now-work");
    if (!cv) return;
    // Each drawing gets the canvas and a scale. Its middle is 0, 0. Brighter lines gather more dust.
    const line = (c, a, ...pts) => { c.globalAlpha = a; c.beginPath(); pts.forEach((p, n) => (n ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
    const face = (c, a, ...pts) => { c.globalAlpha = a; c.beginPath(); pts.forEach((p) => c.lineTo(...p)); c.fill(); };
    const iso = (x, y, z) => [(x - z) * 0.8, (x + z) * 0.42 - y];
    const box = (c, x, y, w, h, a = 1) => { c.globalAlpha = a; c.strokeRect(x - w / 2, y - h / 2, w, h); };
    const SCENES = [
      { title: "Dead Angle", says: "stop drawing what nobody can see.", draw(c) { // a room cut open, with a wall that hides something
        face(c, 0.45, iso(-1, 0, -1), iso(1, 0, -1), iso(1, 0, 1), iso(-1, 0, 1));
        face(c, 0.62, iso(-1, 0, -1), iso(1, 0, -1), iso(1, 0.7, -1), iso(-1, 0.7, -1));
        face(c, 0.5, iso(-1, 0, -1), iso(-1, 0, 1), iso(-1, 0.7, 1), iso(-1, 0.7, -1));
        face(c, 1, iso(0.25, 0, -1), iso(0.25, 0, 0.1), iso(0.25, 0.55, 0.1), iso(0.25, 0.55, -1));
        face(c, 0.95, iso(-0.7, 0.18, 0.1), iso(-0.2, 0.18, 0.1), iso(-0.2, 0.18, 0.7), iso(-0.7, 0.18, 0.7)); } },
      { title: "Blackpoint", says: "light probes where avatars stand.", draw(c) { // a grid of probes over a floor
        face(c, 0.4, iso(-1, -0.25, -1), iso(1, -0.25, -1), iso(1, -0.25, 1), iso(-1, -0.25, 1));
        for (let x = -1; x <= 1; x += 0.5) for (let z = -1; z <= 1; z += 0.5) for (const y of [0, 0.45]) { const [u, v] = iso(x, y, z); c.globalAlpha = 1; c.beginPath(); c.arc(u, v, 0.045, 0, 7); c.fill(); } } },
      { title: "Sector", says: "a Hierarchy you can read.", draw(c) { // rows with bars and parent lines
        [[0, 1], [1, 0], [2, 0], [2, 0], [1, 0], [0, 1], [1, 0], [1, 0]].forEach(([deep, bar], n) => {
          const x = -0.95 + deep * 0.22, y = -0.84 + n * 0.24;
          face(c, bar ? 1 : 0.62, [x, y - 0.07], [bar ? 0.95 : x + 0.75 + (n % 3) * 0.12, y - 0.07], [bar ? 0.95 : x + 0.75 + (n % 3) * 0.12, y + 0.07], [x, y + 0.07]);
          if (deep) line(c, 0.9, [x - 0.14, y - 0.24], [x - 0.14, y], [x - 0.03, y]); }); } },
      { title: "Phase", says: "state machines, blend trees and curves.", draw(c) { // a state machine that leads into a blend tree
        box(c, -0.85, -0.3, 0.5, 0.2); box(c, -0.85, 0.3, 0.5, 0.2); box(c, -0.05, 0, 0.55, 0.62);
        line(c, 0.9, [-0.6, -0.3], [-0.33, -0.1]); line(c, 0.9, [-0.6, 0.3], [-0.33, 0.1]);
        line(c, 0.9, [-0.05, -0.26], [-0.05, 0.26]); line(c, 0.9, [-0.28, 0], [0.18, 0]);
        [[-0.05, -0.2], [-0.05, 0.2], [-0.22, 0], [0.12, 0], [-0.05, 0]].forEach(([u, v]) => { c.globalAlpha = 1; c.beginPath(); c.arc(u, v, 0.04, 0, 7); c.fill(); });
        [-0.72, -0.36, 0, 0.36, 0.72].forEach((y) => { box(c, 0.85, y, 0.46, 0.2); c.globalAlpha = 0.9; c.beginPath(); c.moveTo(0.23, y * 0.35); c.bezierCurveTo(0.42, y * 0.35, 0.42, y, 0.62, y); c.stroke(); }); } },
    ];
    const DRIFT_MS = 1800, SEEN_MS = 5000;
    const ctx = cv.getContext("2d");
    let W, H, N = 0, x, y, vx, vy, dx0, dy0, da, hx, hy, al, img, buf, cur = -1, mode = "drift";
    let running = false, visible = true, timer = 0;
    const P = { x: -1e4, y: -1e4, on: false };
    const R = 70;

    const anchor = () => (W < 700 ? [0.62, 0.34] : [0.74, 0.46]); // centre of the visible diagonal cut

    function target(sc) {
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d");
      const a = anchor(), s = Math.min(W * (W < 700 ? 0.34 : 0.2), H * (W < 700 ? 0.2 : 0.36));
      o.translate(W * a[0], H * a[1]); o.scale(s, s);
      o.strokeStyle = o.fillStyle = "#f5f5f5"; o.lineWidth = 0.022;
      sc.draw(o);
      const px = o.getImageData(0, 0, W, H).data;
      const hits = [];
      for (let k = 0, p = 0; k < px.length; k += 4, p++) {
        const lum = px[k + 3] / 255;
        if (Math.random() < Math.pow(lum, 2.2)) hits.push(p); // highlights dense, midtones sparse
      }
      if (!hits.length) return;
      sc.tx = new Float32Array(N); sc.ty = new Float32Array(N); sc.ta = new Uint8Array(N);
      for (let n = 0; n < N; n++) {
        const p = hits[(Math.random() * hits.length) | 0], k = p * 4;
        sc.tx[n] = p % W; sc.ty[n] = (p / W) | 0;
        sc.ta[n] = 110 + (px[k + 3] / 255) * 145;
      }
    }

    function build() {
      const r = cut.getBoundingClientRect();
      W = cv.width = Math.max(1, Math.round(r.width));
      H = cv.height = Math.max(1, Math.round(r.height));
      N = Math.min(60000, Math.round(W * H * 0.1));
      x = new Float32Array(N); y = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N);
      // The formless state: a loose cloud of matter around the centre of the cut.
      dx0 = new Float32Array(N); dy0 = new Float32Array(N); da = new Uint8Array(N);
      const a = anchor(), rad = Math.min(W, H) * 0.42;
      for (let n = 0; n < N; n++) {
        const t = Math.random() * Math.PI * 2, d = Math.pow(Math.random(), 0.7) * rad;
        dx0[n] = W * a[0] + Math.cos(t) * d * 1.2; dy0[n] = H * a[1] + Math.sin(t) * d;
        da[n] = 40 + Math.random() * 150;
        x[n] = dx0[n]; y[n] = dy0[n];
      }
      SCENES.forEach((sc) => { sc.tx = null; target(sc); });
      img = ctx.createImageData(W, H);
      buf = new Uint32Array(img.data.buffer);
      cut.classList.add("is-dust");
      if (still) { seen(0); draw(); return; }
      drift();
      loop();
    }

    function drift() {
      mode = "drift"; hx = dx0; hy = dy0; al = da;
      lineEl.textContent = "";
      workEl.textContent = "";
      for (let n = 0; n < N; n++) { vx[n] += rand(-6, 6); vy[n] += rand(-6, 6); }
      clearTimeout(timer); timer = setTimeout(next, DRIFT_MS);
    }
    function seen(i) {
      const sc = SCENES[i];
      if (!sc.tx) return false;
      mode = "seen"; cur = i; hx = sc.tx; hy = sc.ty; al = sc.ta;
      lineEl.textContent = sc.says;
      workEl.textContent = `.//${sc.title.toUpperCase()}`;
      clearTimeout(timer); timer = setTimeout(drift, SEEN_MS);
      return true;
    }
    function next() {
      for (let k = 1; k <= SCENES.length; k++) if (seen((cur + k) % SCENES.length)) return;
      drift();
    }

    function frame(now) {
      if (!visible || document.hidden) { running = false; return; }
      const t = now / 1000, R2 = R * R, drifting = mode === "drift";
      const k = drifting ? 0.006 : 0.035;
      for (let n = 0; n < N; n++) {
        let ax = (hx[n] - x[n]) * k, ay = (hy[n] - y[n]) * k;
        if (drifting) { ax += Math.sin(y[n] * 0.011 + t * 0.9) * 0.35; ay += Math.cos(x[n] * 0.013 + t * 0.7) * 0.35; }
        else { ax += rand(-0.25, 0.25); ay += rand(-0.25, 0.25); } // never quite resolves
        if (P.on) {
          const ex = x[n] - P.x, ey = y[n] - P.y, d2 = ex * ex + ey * ey;
          if (d2 < R2 && d2 > 0.01) { const f = (1 - d2 / R2) * 5 / Math.sqrt(d2); ax += ex * f; ay += ey * f; }
        }
        vx[n] = (vx[n] + ax) * 0.86; vy[n] = (vy[n] + ay) * 0.86;
        x[n] += vx[n]; y[n] += vy[n];
      }
      draw();
      requestAnimationFrame(frame);
    }

    function draw() {
      buf.fill(0);
      for (let n = 0; n < N; n++) {
        const i = x[n] | 0, j = y[n] | 0;
        if (i >= 0 && i < W && j >= 0 && j < H) buf[j * W + i] = (al[n] << 24) | 0xf5f5f5; // brand off-white
      }
      ctx.putImageData(img, 0, 0);
    }

    function loop() { if (!still && !running && N) { running = true; requestAnimationFrame(frame); } }

    if (!still) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; loop(); }).observe(hero);
      document.addEventListener("visibilitychange", loop);
      if (matchMedia("(hover: hover)").matches) {
        cut.addEventListener("pointermove", (e) => {
          const r = cut.getBoundingClientRect();
          P.x = (e.clientX - r.left) * (W / r.width); P.y = (e.clientY - r.top) * (H / r.height); P.on = true;
        });
        cut.addEventListener("pointerleave", () => { P.on = false; });
      }
    }
    build();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 250); });
  })();

  /* ---------- Viewer ---------- */
  const viewer = document.querySelector(".viewer");
  const vImg = viewer.querySelector(".viewer__img");
  const vTitle = viewer.querySelector(".viewer__title");
  const vPos = viewer.querySelector(".viewer__pos");
  const order = [...document.querySelectorAll("button[data-large]")];
  let at = 0, opener = null;
  function show(i) {
    at = (i + order.length) % order.length;
    const img = order[at].querySelector("img");
    vImg.style.animation = "none"; void vImg.offsetWidth; vImg.style.animation = "";
    Object.assign(vImg, { src: img.src, alt: img.alt });
    vTitle.textContent = order[at].dataset.large;
    vPos.textContent = `${at + 1} / ${order.length}`;
  }
  order.forEach((b, i) => b.addEventListener("click", () => { opener = b; show(i); viewer.showModal(); }));
  viewer.addEventListener("click", (e) => {
    const s = e.target.closest("[data-step]");
    if (s) show(at + Number(s.dataset.step));
    else if (e.target.closest("[data-close]")) viewer.close();
  });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(at + 1);
    if (e.key === "ArrowLeft") show(at - 1);
  });
  viewer.addEventListener("close", () => opener && opener.focus());

  /* ---------- Current section in the nav ---------- */
  const links = new Map([...document.querySelectorAll('.bar nav a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a, id) => (id === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  /* ---------- Copy the address of the listing ---------- */
  const copy = document.getElementById("copy"), url = document.getElementById("url");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url.textContent); copy.textContent = "Copied"; }
    catch { getSelection().selectAllChildren(url); copy.textContent = "Press Ctrl+C"; }
    setTimeout(() => (copy.textContent = "Copy"), 2000);
  });
})();
