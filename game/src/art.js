"use strict";
/* Procedural painting: haunted paper-tower backdrop, spirit portraits, hero.
   Everything is drawn in code — zero image assets. */

function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ART = (() => {
  /* Cosmetic randomness stays native: gameplay reseeds Math.random for
     daily/seeded runs, and ember drift must not eat the gameplay stream. */
  const artRandom = Math.random.bind(Math);
  /* Lantern skin palette: one flame colour for the whole tower —
     hanging lantern strings, the hero's pole lantern, drifting
     embers and lit pagoda windows all read from here, so a skin
     can never half-apply. Ember is the original paint, exactly. */
  let skin = {
    core: "#ffe9b0", mid: "#f59a3c", edge: "#c2540e",
    glowRGB: "255,180,90", glowEdgeRGB: "255,140,50",
    tassel: "#c62f45", ember: "#ffb35c", window: "rgba(255,183,92,.8)",
  };
  function setSkin(palette) {
    if (palette) skin = { ...skin, ...palette };
    return skin;
  }
  let embers = [];
  function initEmbers() {
    embers = Array.from({ length: 70 }, () => ({
      x: artRandom() * 1280, y: artRandom() * 800,
      r: 0.8 + artRandom() * 2.4, s: 0.15 + artRandom() * 0.5,
      ph: artRandom() * Math.PI * 2,
    }));
  }
  initEmbers();

  // Full-screen backdrop: moon, layered pagoda silhouettes, hanging lanterns, mist.
  function backdrop(ctx, time, mood) {
    const W = 1280, H = 800;
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    if (mood === "boss") { sky.addColorStop(0, "#2a0616"); sky.addColorStop(0.55, "#1c0a24"); sky.addColorStop(1, "#07040f"); }
    else if (mood === "map") { sky.addColorStop(0, "#101a33"); sky.addColorStop(0.6, "#160b26"); sky.addColorStop(1, "#07040f"); }
    else { sky.addColorStop(0, "#241239"); sky.addColorStop(0.55, "#160b26"); sky.addColorStop(1, "#07040f"); }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

    // blood / paper moon with halo
    const mx = 1030, my = 128;
    const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 210);
    halo.addColorStop(0, mood === "boss" ? "rgba(255,90,80,.5)" : "rgba(255,214,150,.45)");
    halo.addColorStop(1, "rgba(255,214,150,0)");
    ctx.fillStyle = halo; ctx.fillRect(mx - 220, my - 220, 440, 440);
    ctx.beginPath(); ctx.arc(mx, my, 58, 0, Math.PI * 2);
    ctx.fillStyle = mood === "boss" ? "#e85d4f" : "#f7e3b0"; ctx.fill();
    ctx.beginPath(); ctx.arc(mx - 22, my - 10, 50, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(36,18,57,.16)"; ctx.fill();

    // stars
    const rnd = mulberry(777);
    ctx.fillStyle = "rgba(255,240,210,.75)";
    for (let i = 0; i < 130; i++) {
      const x = rnd() * W, y = rnd() * 430, r = rnd() * 1.5 + 0.3;
      ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(time * 0.001 + i));
      ctx.fillRect(x, y, r, r);
    }
    ctx.globalAlpha = 1;

    pagodaLayer(ctx, 560, "#1a0e2e", 11, 0.9);
    pagodaLayer(ctx, 640, "#120826", 23, 1.25);
    pagodaLayer(ctx, 725, "#0a0518", 37, 1.7);

    // hanging lanterns on strings
    for (let s = 0; s < 3; s++) {
      const y0 = 66 + s * 44, sag = 46 + s * 12;
      ctx.strokeStyle = "rgba(200,160,255,.28)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-20, y0);
      ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W + 20, y0 - 8); ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const t = (i + 0.5) / 9;
        const x = -20 + (W + 40) * t;
        const y = y0 + sag * 2 * 2 * t * (1 - t) - 8 * t;
        lantern(ctx, x, y + 16 + Math.sin(time * 0.0016 + i * 1.7 + s) * 3, 13 - s * 2.4, time, i + s * 9);
      }
    }

    // ground mist bands
    for (let i = 0; i < 4; i++) {
      const y = 600 + i * 48, off = Math.sin(time * 0.00022 + i * 2.1) * 60;
      const g = ctx.createRadialGradient(W / 2 + off, y, 40, W / 2 + off, y, 640);
      g.addColorStop(0, "rgba(190,170,230,.13)"); g.addColorStop(1, "rgba(190,170,230,0)");
      ctx.fillStyle = g; ctx.fillRect(0, y - 60, W, 120);
    }

    // drifting embers, tinted by the lantern skin
    ctx.fillStyle = skin.ember;
    for (const e of embers) {
      e.y -= e.s; e.x += Math.sin(time * 0.001 + e.ph) * 0.35;
      if (e.y < -6) { e.y = H + 6; e.x = artRandom() * W; }
      ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(time * 0.002 + e.ph));
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // vignette
    const v = ctx.createRadialGradient(W / 2, H / 2, 320, W / 2, H / 2, 880);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  function pagodaLayer(ctx, baseY, color, seed, scale) {
    const rnd = mulberry(seed * 131);
    ctx.fillStyle = color;
    let x = -60;
    while (x < 1340) {
      const w = (90 + rnd() * 130) * scale, tiers = 2 + Math.floor(rnd() * 3);
      const th = (34 + rnd() * 22) * scale;
      let tw = w, ty = baseY;
      for (let i = 0; i < tiers; i++) {
        ctx.fillRect(x + (w - tw) / 2, ty - th, tw, th);
        // swept roof
        ctx.beginPath();
        const rx = x + (w - tw) / 2 - 16 * scale, rw = tw + 32 * scale, ry = ty - th;
        ctx.moveTo(rx, ry); ctx.quadraticCurveTo(x + w / 2, ry - 26 * scale, rx + rw, ry);
        ctx.quadraticCurveTo(x + w / 2, ry - 6 * scale, rx, ry); ctx.fill();
        ty -= th + 8 * scale; tw *= 0.78;
      }
      // lit windows
      ctx.fillStyle = skin.window;
      for (let i = 0; i < 5; i++) {
        if (rnd() < 0.55) ctx.fillRect(x + 12 + rnd() * (w - 24), baseY - 14 - rnd() * tiers * th * 0.8, 5, 7);
      }
      ctx.fillStyle = color;
      x += w + 26 * scale + rnd() * 60;
    }
    ctx.fillRect(0, baseY, 1280, 800 - baseY);
  }

  function lantern(ctx, x, y, r, time, phase) {
    const flick = 0.85 + 0.15 * Math.sin(time * 0.011 + phase * 2.3);
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 3.4);
    g.addColorStop(0, `rgba(${skin.glowRGB},${0.5 * flick})`);
    g.addColorStop(1, `rgba(${skin.glowEdgeRGB},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
    ctx.strokeStyle = "rgba(60,30,10,.9)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x, y - r * 1.5); ctx.lineTo(x, y - r * 0.85); ctx.stroke();
    const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r);
    body.addColorStop(0, skin.core); body.addColorStop(0.6, skin.mid); body.addColorStop(1, skin.edge);
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(122,66,6,.55)";
    for (const k of [-0.5, 0, 0.5]) {
      ctx.beginPath(); ctx.ellipse(x, y, Math.abs(r * 0.82 * k) + 1, r, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#5c2408";
    ctx.fillRect(x - r * 0.42, y - r - 3, r * 0.84, 5);
    ctx.fillRect(x - r * 0.42, y + r - 2, r * 0.84, 5);
    ctx.strokeStyle = skin.tassel; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y + r + 3); ctx.lineTo(x + Math.sin(time * 0.004 + phase) * 3, y + r + 15); ctx.stroke();
  }

  // ---- spirit portraits, painted per kind on a 210x240 canvas ----
  function spirit(ctx, kind, time, flash) {
    const bob = Math.sin(time * 0.0022) * 5;
    ctx.save(); ctx.translate(105, 118 + bob);
    ctx.fillStyle = "rgba(0,0,0,.4)";
    ctx.beginPath(); ctx.ellipse(0, 112 - bob, 62, 13, 0, 0, Math.PI * 2); ctx.fill();
    const painters = { doll, bride, monk, spider, opera, guardian, masks, keeper, warden, twin, moth, collector, mimic, fallen };
    (painters[kind] || doll)(ctx, time);
    if (flash > 0) {
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = `rgba(255,240,220,${flash})`; ctx.fillRect(-105, -140, 210, 280);
      ctx.globalCompositeOperation = "source-over";
    }
    ctx.restore();
  }

  function robe(ctx, w, h, top, bottom, trim) {
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    g.addColorStop(0, top); g.addColorStop(1, bottom);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, -h / 2);
    ctx.quadraticCurveTo(-w / 2, h * 0.1, -w / 2, h / 2);
    for (let i = 0; i <= 6; i++) ctx.lineTo(-w / 2 + (w / 6) * i, h / 2 - (i % 2) * 13);
    ctx.quadraticCurveTo(w / 2, h * 0.1, w * 0.34, -h / 2);
    ctx.quadraticCurveTo(0, -h / 2 - 14, -w * 0.34, -h / 2);
    ctx.fill();
    ctx.strokeStyle = trim; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-w * 0.2, -h / 2 + 4); ctx.lineTo(0, -h / 2 + 44); ctx.lineTo(w * 0.2, -h / 2 + 4); ctx.stroke();
  }
  function face(ctx, x, y, r, skin) {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 4, x, y, r);
    g.addColorStop(0, skin[0]); g.addColorStop(1, skin[1]);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2); ctx.fill();
  }
  function eyes(ctx, x, y, gap, glow) {
    for (const s of [-1, 1]) {
      const g = ctx.createRadialGradient(x + s * gap, y, 1, x + s * gap, y, 13);
      g.addColorStop(0, glow); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(x + s * gap - 14, y - 14, 28, 28);
      ctx.fillStyle = "#14060a";
      ctx.beginPath(); ctx.ellipse(x + s * gap, y, 4.6, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x + s * gap, y, 2.1, 0, Math.PI * 2); ctx.fill();
    }
  }
  function hairCurtain(ctx, x, y, w, len, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y + len);
    ctx.quadraticCurveTo(x - w / 2 - 8, y - 30, x, y - 44);
    ctx.quadraticCurveTo(x + w / 2 + 8, y - 30, x + w / 2, y + len);
    for (let i = 6; i >= 0; i--) ctx.lineTo(x - w / 2 + (w / 6) * i, y + len - (i % 2) * 22);
    ctx.fill();
  }
  function talisman(ctx, x, y, tilt) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0.08);
    ctx.fillStyle = "#f2c94c"; ctx.fillRect(-11, -30, 22, 62);
    ctx.strokeStyle = "#b8860b"; ctx.strokeRect(-11, -30, 22, 62);
    ctx.strokeStyle = "#c62f45"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-6, -20); ctx.lineTo(6, -20); ctx.moveTo(0, -24); ctx.lineTo(0, -6);
    ctx.moveTo(-6, 2); ctx.quadraticCurveTo(0, 12, 6, 2);
    ctx.moveTo(-5, 16); ctx.lineTo(5, 26); ctx.moveTo(5, 16); ctx.lineTo(-5, 26);
    ctx.stroke(); ctx.restore();
  }
  function arms(ctx, y, reach, color, claw) {
    ctx.strokeStyle = color; ctx.lineCap = "round";
    for (const s of [-1, 1]) {
      ctx.lineWidth = 17;
      ctx.beginPath(); ctx.moveTo(s * 34, y);
      ctx.quadraticCurveTo(s * (52 + reach * 0.3), y + 34, s * (58 + reach * 0.45), y + 66); ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeStyle = claw;
      for (let f = -1; f <= 1; f++) {
        ctx.beginPath();
        ctx.moveTo(s * (58 + reach * 0.45) + f * 6, y + 68);
        ctx.lineTo(s * (58 + reach * 0.45) + f * 10, y + 86);
        ctx.stroke();
      }
      ctx.strokeStyle = color;
    }
  }

  function doll(ctx, t) {
    robe(ctx, 118, 168, "#e8dcc0", "#9a8a68", "#c62f45");
    arms(ctx, -34, 22, "#d8c8a4", "#5c4a2a");
    face(ctx, 0, -84, 37, ["#fdf6e3", "#d9c9a0"]);
    ctx.fillStyle = "#241733";
    ctx.beginPath(); ctx.ellipse(0, -112, 38, 20, 0, Math.PI, Math.PI * 2); ctx.fill();
    for (const s of [-1, 1]) { // hair buns with red cord
      ctx.beginPath(); ctx.arc(s * 34, -106, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c62f45"; ctx.fillRect(s * 34 - 3, -92, 6, 20); ctx.fillStyle = "#241733";
    }
    eyes(ctx, 0, -86, 14, "#ff5a4f");
    ctx.fillStyle = "rgba(230,90,110,.55)";
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 22, -70, 7, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = "#8a2a3a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -64, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    talisman(ctx, 0, -118, Math.sin(t * 0.003) * 0.12);
  }
  function bride(ctx, t) {
    robe(ctx, 126, 180, "#a31f33", "#4d0a18", "#f2c94c");
    arms(ctx, -36, 30, "#8c1a2c", "#e8dcc0");
    hairCurtain(ctx, 0, -78, 86, 118, "#12060f");
    face(ctx, 0, -84, 34, ["#f4ead8", "#cbb894"]);
    eyes(ctx, 0, -88, 13, "#ffd98a");
    ctx.strokeStyle = "#c62f45"; ctx.lineWidth = 2.6; // bloody tears
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 13, -80); ctx.lineTo(s * 14, -58); ctx.stroke(); }
    ctx.fillStyle = "#7a1020";
    ctx.beginPath(); ctx.ellipse(0, -62, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#f2c94c"; ctx.lineWidth = 3; // phoenix coronet hints
    for (const s of [-1, 0, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 16, -116);
      ctx.quadraticCurveTo(s * 26, -140, s * 34, -128 + Math.sin(t * 0.004 + s) * 3); ctx.stroke();
      ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.arc(s * 34, -128, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  function monk(ctx) {
    robe(ctx, 140, 176, "#7a4a1e", "#3a2210", "#f2c94c");
    ctx.fillStyle = "#5c2408"; ctx.fillRect(-52, -6, 104, 13); // sash
    arms(ctx, -30, 8, "#6b3f18", "#d8b98a");
    // no head — prayer beads float where it should be, talisman collar
    ctx.strokeStyle = "#2c1a08"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(0, -84, 30, 20, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#8a5a1e";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 30, -84 + Math.sin(a) * 20, 5, 0, Math.PI * 2); ctx.fill();
    }
    talisman(ctx, -20, -58, -0.14); talisman(ctx, 20, -58, 0.14);
    const g = ctx.createRadialGradient(0, -92, 2, 0, -92, 34);
    g.addColorStop(0, "rgba(140,220,255,.55)"); g.addColorStop(1, "rgba(140,220,255,0)");
    ctx.fillStyle = g; ctx.fillRect(-36, -128, 72, 72);
    eyes(ctx, 0, -94, 11, "#9fe0ff");
  }
  function spider(ctx, t) {
    ctx.strokeStyle = "#241733"; ctx.lineCap = "round";
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      const lift = Math.sin(t * 0.006 + i * 1.4 + (s > 0 ? 2 : 0)) * 7;
      ctx.lineWidth = 8 - i * 0.8;
      ctx.beginPath(); ctx.moveTo(s * 30, 16 + i * 12);
      ctx.quadraticCurveTo(s * 86, -26 + i * 22 + lift, s * 96, 44 + i * 14 + lift);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(-16, 6, 8, 0, 34, 78);
    g.addColorStop(0, "#5e4a7d"); g.addColorStop(1, "#1c1030");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 38, 58, 52, 0, 0, Math.PI * 2); ctx.fill(); // coffin abdomen
    ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 2.4;
    ctx.strokeRect(-26, 8, 52, 62);
    ctx.beginPath(); ctx.moveTo(-26, 8); ctx.lineTo(26, 70); ctx.moveTo(26, 8); ctx.lineTo(-26, 70); ctx.stroke();
    face(ctx, 0, -34, 31, ["#f4ead8", "#cbb894"]);
    hairCurtain(ctx, 0, -40, 70, 52, "#12060f");
    face(ctx, 0, -34, 28, ["#f4ead8", "#cbb894"]);
    eyes(ctx, 0, -38, 11, "#7dff9a"); eyes(ctx, 0, -52, 17, "#7dff9a");
    ctx.strokeStyle = "#3a2210"; ctx.lineWidth = 3.4; // fangs
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 9, -16); ctx.lineTo(s * 13, -2); ctx.stroke(); }
  }
  function opera(ctx, t) {
    robe(ctx, 124, 182, "#1e4d5c", "#0a2430", "#f2c94c");
    arms(ctx, -34, 44, "#17404e", "#e8dcc0");
    face(ctx, 0, -86, 36, ["#ffffff", "#d8d2c4"]);
    // painted opera mask: red/black swirls
    ctx.strokeStyle = "#c62f45"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-14, -92, 13, 0.4, 2.6); ctx.stroke();
    ctx.strokeStyle = "#14060a";
    ctx.beginPath(); ctx.arc(14, -92, 13, 0.5, 2.8); ctx.stroke();
    eyes(ctx, 0, -92, 14, "#ffb35c");
    ctx.fillStyle = "#c62f45";
    ctx.beginPath(); ctx.ellipse(0, -64, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#f2c94c"; ctx.lineWidth = 3.4; // headdress wings
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 20, -116);
      ctx.quadraticCurveTo(s * 72, -148 + Math.sin(t * 0.003) * 4, s * 82, -104); ctx.stroke();
      ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.arc(s * 82, -104, 5, 0, Math.PI * 2); ctx.fill();
    }
    talisman(ctx, 0, -40, 0);
  }
  function guardian(ctx) {
    ctx.save(); ctx.translate(0, 26);
    robe(ctx, 150, 168, "#4a5568", "#1c2430", "#c9973f");
    ctx.restore();
    arms(ctx, -20, 36, "#3a4454", "#9fb2c8");
    face(ctx, 0, -88, 40, ["#a8bccd", "#5a6e84"]);
    ctx.fillStyle = "#2c3644"; // stone crown
    ctx.fillRect(-40, -132, 80, 20);
    for (let i = -2; i <= 2; i++) ctx.fillRect(i * 17 - 6, -150, 12, 20);
    eyes(ctx, 0, -92, 16, "#ffb35c");
    ctx.strokeStyle = "#14060a"; ctx.lineWidth = 4; // grim mouth + fangs
    ctx.beginPath(); ctx.moveTo(-16, -62); ctx.lineTo(16, -62); ctx.stroke();
    ctx.fillStyle = "#f4ead8";
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 12 - 4, -62); ctx.lineTo(s * 12 + 4, -62); ctx.lineTo(s * 12, -46); ctx.fill();
    }
    ctx.strokeStyle = "rgba(20,26,36,.7)"; ctx.lineWidth = 2; // cracks
    ctx.beginPath(); ctx.moveTo(-30, -118); ctx.lineTo(-18, -96); ctx.lineTo(-26, -78); ctx.stroke();
    talisman(ctx, 0, -128, 0.05);
  }
  function masks(ctx, t) {
    robe(ctx, 132, 184, "#3a2a5e", "#170d2c", "#e8dcc0");
    arms(ctx, -32, 40, "#2c1e4a", "#e8dcc0");
    for (const s of [-1, 1]) {
      const bob = Math.sin(t * 0.003 + s * 2) * 5;
      face(ctx, s * 30, -88 + bob, 33, s < 0 ? ["#ffffff", "#d8d2c4"] : ["#3a2a4a", "#170d24"]);
      eyes(ctx, s * 30, -94 + bob, 12, s < 0 ? "#ff5a4f" : "#9fe0ff");
      ctx.strokeStyle = s < 0 ? "#c62f45" : "#9fe0ff"; ctx.lineWidth = 3.4;
      ctx.beginPath();
      if (s < 0) ctx.arc(s * 30, -72 + bob, 11, 0.15 * Math.PI, 0.85 * Math.PI); // comedy grin
      else ctx.arc(s * 30, -58 + bob, 11, 1.15 * Math.PI, 1.85 * Math.PI);       // tragedy frown
      ctx.stroke();
    }
  }
  function twin(ctx, t) {
    // Two paper sisters folded from one sheet, still joined at the seam:
    // a pale half and a vermilion half, mirror-posed, one torn talisman.
    for (const s of [-1, 1]) {
      const sway = Math.sin(t * 0.003 + s * 1.7) * 3;
      ctx.save(); ctx.translate(s * 36, sway);
      robe(ctx, 92, 172, s < 0 ? "#e8dcc0" : "#a31f33", s < 0 ? "#9a8a68" : "#4d0a18",
        s < 0 ? "#c62f45" : "#f2c94c");
      ctx.strokeStyle = s < 0 ? "#d8c8a4" : "#8c1a2c"; ctx.lineCap = "round"; ctx.lineWidth = 15;
      ctx.beginPath(); ctx.moveTo(s * 26, -36);
      ctx.quadraticCurveTo(s * 52, -2, s * 58, 34); ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeStyle = "#5c4a2a";
      for (let f = -1; f <= 1; f++) {
        ctx.beginPath(); ctx.moveTo(s * 58 + f * 6, 36);
        ctx.lineTo(s * 58 + f * 10, 54); ctx.stroke();
      }
      hairCurtain(ctx, 0, -76, 62, 96, "#12060f");
      face(ctx, 0, -82, 31, s < 0 ? ["#fdf6e3", "#d9c9a0"] : ["#f4ead8", "#cbb894"]);
      eyes(ctx, 0, -86, 12, s < 0 ? "#ff5a4f" : "#ffd98a");
      ctx.strokeStyle = "#8a2a3a"; ctx.lineWidth = 2.4;
      ctx.beginPath();
      if (s < 0) ctx.arc(0, -64, 8, 0.15 * Math.PI, 0.85 * Math.PI);
      else ctx.arc(0, -52, 8, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }
    // the seam: a dashed fold line down the middle, red thread stitching it
    ctx.strokeStyle = "rgba(20,10,16,.65)"; ctx.lineWidth = 2.4; ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.moveTo(0, -128); ctx.lineTo(0, 92); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#c62f45"; ctx.lineWidth = 2.6;
    for (let i = 0; i < 6; i++) {
      const y = -96 + i * 32;
      ctx.beginPath(); ctx.moveTo(-9, y); ctx.lineTo(9, y + 14);
      ctx.moveTo(9, y); ctx.lineTo(-9, y + 14); ctx.stroke();
    }
    talisman(ctx, 0, -122, Math.sin(t * 0.003) * 0.1);
  }
  function moth(ctx, t) {
    // A pale lantern-moth grown huge on stolen light: powder-dusted
    // wings with ember eye-spots, a fuzzy paper body, feathery
    // antennae, and a curled proboscis reaching for a flame it carries.
    const flap = Math.sin(t * 0.009) * 0.16;
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 14, -34); ctx.rotate(s * (0.5 + flap));
      const wg = ctx.createRadialGradient(0, 0, 8, s * 58, -34, 96);
      wg.addColorStop(0, "#f4ead8"); wg.addColorStop(0.55, "#cbb8d9");
      wg.addColorStop(1, "#5e4a7a");
      ctx.fillStyle = wg;
      ctx.beginPath(); // upper wing
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 74, -86, s * 98, -52);
      ctx.quadraticCurveTo(s * 104, -8, s * 48, 18);
      ctx.quadraticCurveTo(s * 18, 24, 0, 8);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); // lower wing, scalloped
      ctx.moveTo(0, 10);
      ctx.quadraticCurveTo(s * 66, 6, s * 78, 52);
      for (let i = 0; i < 4; i++)
        ctx.quadraticCurveTo(s * (66 - i * 16), 74 - (i % 2) * 10, s * (52 - i * 16), 60);
      ctx.quadraticCurveTo(s * 10, 44, 0, 24);
      ctx.closePath(); ctx.fill();
      // ember eye-spot: the light it has already drunk, watching
      const eg = ctx.createRadialGradient(s * 62, -42, 2, s * 62, -42, 22);
      eg.addColorStop(0, "#ffe9a8"); eg.addColorStop(0.45, "#ff9a3c");
      eg.addColorStop(1, "rgba(120,40,60,0)");
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.ellipse(s * 62, -42, 21, 16, s * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2a1030";
      ctx.beginPath(); ctx.ellipse(s * 62, -42, 7.5, 10, s * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(70,45,95,.55)"; ctx.lineWidth = 2; // wing veins
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(s * (40 + i * 18), -34 - i * 12, s * (82 - i * 6), -50 + i * 22);
        ctx.stroke();
      }
      ctx.restore();
    }
    // fuzzy segmented body
    const bg = ctx.createLinearGradient(0, -96, 0, 92);
    bg.addColorStop(0, "#e8dcc0"); bg.addColorStop(0.5, "#a68fc0"); bg.addColorStop(1, "#4a3566");
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(0, 6, 27, 88, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(42,20,64,.5)"; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -34 + i * 26, 24 - i * 2, 12, 0, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
    // spindly legs gripping nothing
    ctx.strokeStyle = "#3a2650"; ctx.lineCap = "round"; ctx.lineWidth = 5;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(s * 20, -18 + i * 30);
      ctx.quadraticCurveTo(s * 52, -6 + i * 30, s * 58, 26 + i * 30);
      ctx.stroke();
    }
    face(ctx, 0, -84, 31, ["#fdf6e3", "#d9c9a0"]);
    eyes(ctx, 0, -88, 12, "#ffb35c");
    // feathery antennae, comb teeth and all
    ctx.strokeStyle = "#4a3566"; ctx.lineWidth = 3.4;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * 10, -108);
      ctx.quadraticCurveTo(s * 34, -146, s * 58, -150);
      ctx.stroke();
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const ax = s * (18 + i * 7), ay = -120 - i * 5;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + s * 9, ay - 9); ctx.stroke();
      }
      ctx.lineWidth = 3.4;
    }
    // the stolen flame, carried in a curl of proboscis
    const flick = 1 + Math.sin(t * 0.013) * 0.14;
    const fg = ctx.createRadialGradient(0, 66, 2, 0, 66, 34 * flick);
    fg.addColorStop(0, "#fff3c4"); fg.addColorStop(0.4, "#ffb35c");
    fg.addColorStop(1, "rgba(255,90,60,0)");
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(0, 64, 17 * flick, 27 * flick, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#2a1030"; ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(0, -62);
    ctx.quadraticCurveTo(26, -30, 18, 18);
    ctx.quadraticCurveTo(14, 48, 0, 56);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 62, 9, Math.PI * 0.2, Math.PI * 1.7); ctx.stroke();
  }
  function collector(ctx, t) {
    // The ledger made flesh: ink-green robe, a tall clerk's hat, an
    // abacus in one claw and your unpaid bill unrolled in the other.
    robe(ctx, 122, 182, "#1d3a2e", "#0a1a12", "#f2c94c");
    arms(ctx, -32, 34, "#173026", "#d8c8a4");
    face(ctx, 0, -86, 35, ["#eef2df", "#b9c4a2"]);
    ctx.fillStyle = "#0d2018"; // tall clerk's hat with a gold band
    ctx.beginPath();
    ctx.moveTo(-30, -108); ctx.lineTo(-22, -168); ctx.lineTo(22, -168); ctx.lineTo(30, -108);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2c94c"; ctx.fillRect(-31, -116, 62, 7);
    ctx.fillStyle = "#c62f45"; ctx.beginPath(); ctx.arc(0, -140, 7, 0, Math.PI * 2); ctx.fill();
    eyes(ctx, 0, -90, 13, "#ffd23c");
    ctx.strokeStyle = "#3a2a12"; ctx.lineWidth = 2.6; // flat, unimpressed mouth
    ctx.beginPath(); ctx.moveTo(-10, -62); ctx.lineTo(10, -62); ctx.stroke();
    // the bill: a long paper scroll down the chest, red figures owed
    const sway = Math.sin(t * 0.003) * 3;
    ctx.save(); ctx.translate(sway, 0);
    ctx.fillStyle = "#f4ead8"; ctx.fillRect(-24, -44, 48, 118);
    ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 2; ctx.strokeRect(-24, -44, 48, 118);
    ctx.fillStyle = "#c62f45";
    for (let i = 0; i < 5; i++) ctx.fillRect(-16, -30 + i * 20, 20 + (i % 3) * 6, 4);
    ctx.beginPath(); ctx.arc(12, 56, 9, 0, Math.PI * 2); ctx.fill(); // red seal
    ctx.restore();
    // abacus frame slung at the hip, beads mid-count
    ctx.save(); ctx.translate(58, 30); ctx.rotate(0.18);
    ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 4; ctx.strokeRect(-26, -18, 52, 36);
    for (let r = 0; r < 3; r++) {
      ctx.strokeStyle = "#5c4a2a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-26, -8 + r * 10); ctx.lineTo(26, -8 + r * 10); ctx.stroke();
      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = b % 2 ? "#f2c94c" : "#c62f45";
        ctx.beginPath();
        ctx.arc(-18 + b * 11 + ((r + b) % 2) * 4, -8 + r * 10, 4.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function mimic(ctx, t) {
    // A lacquered treasure box that learned to bite: hinged lid thrown
    // back, needle teeth along both rims, a tongue of red paper and
    // gold coins spilling like drool. It chomps on its own rhythm.
    const chomp = Math.max(0, Math.sin(t * 0.006)) * 0.16;
    // stubby clawed feet
    ctx.strokeStyle = "#3a1c08"; ctx.lineCap = "round"; ctx.lineWidth = 11;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(s * 44, 78);
      ctx.quadraticCurveTo(s * 66, 96, s * 72, 110); ctx.stroke();
      ctx.lineWidth = 3.4; ctx.strokeStyle = "#e8dcc0";
      for (let f = -1; f <= 1; f++) {
        ctx.beginPath(); ctx.moveTo(s * 72 + f * 6, 110);
        ctx.lineTo(s * 72 + f * 11, 122); ctx.stroke();
      }
      ctx.lineWidth = 11; ctx.strokeStyle = "#3a1c08";
    }
    // box body: dark lacquer, gold bands, a seal that is also a nose
    const body = ctx.createLinearGradient(0, -6, 0, 92);
    body.addColorStop(0, "#7a2a16"); body.addColorStop(1, "#3d1206");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-78, 2); ctx.lineTo(78, 2); ctx.lineTo(70, 88);
    ctx.quadraticCurveTo(0, 100, -70, 88); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#c9973f";
    ctx.fillRect(-76, 34, 152, 7); ctx.fillRect(-9, 2, 18, 90);
    // mouth cavity and tongue
    ctx.fillStyle = "#1c0408";
    ctx.beginPath(); ctx.ellipse(0, 0, 72, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c62f45";
    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.quadraticCurveTo(-8, 30 + Math.sin(t * 0.005) * 5, 16, 34);
    ctx.quadraticCurveTo(30, 20, 24, 0);
    ctx.closePath(); ctx.fill();
    // lower teeth along the rim
    ctx.fillStyle = "#f4ead8";
    for (let i = 0; i < 9; i++) {
      const x = -64 + i * 16;
      ctx.beginPath();
      ctx.moveTo(x, 6); ctx.lineTo(x + 7, -14 - (i % 2) * 5); ctx.lineTo(x + 14, 6);
      ctx.closePath(); ctx.fill();
    }
    // lid thrown back on its hinge, teeth on its underside, eyes above
    ctx.save(); ctx.translate(0, -8); ctx.rotate(-0.62 - chomp);
    const lid = ctx.createLinearGradient(0, -64, 0, 0);
    lid.addColorStop(0, "#8c3418"); lid.addColorStop(1, "#4d1808");
    ctx.fillStyle = lid;
    ctx.beginPath();
    ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-78, -58, 0, -64);
    ctx.quadraticCurveTo(78, -58, 80, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#c9973f"; ctx.fillRect(-9, -62, 18, 62);
    ctx.fillStyle = "#f4ead8";
    for (let i = 0; i < 9; i++) {
      const x = -64 + i * 16;
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 7, 18 + (i % 2) * 6); ctx.lineTo(x + 14, 0);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // stalk eyes that watch the purse, not the sword
    for (const s of [-1, 1]) {
      ctx.strokeStyle = "#3a1c08"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(s * 40, -34);
      ctx.quadraticCurveTo(s * 56, -72, s * 50, -96); ctx.stroke();
      ctx.fillStyle = "#f4ead8";
      ctx.beginPath(); ctx.arc(s * 50, -102, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#14060a";
      ctx.beginPath(); ctx.arc(s * 50 + Math.sin(t * 0.003) * 4, -100, 6.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd23c";
      ctx.beginPath(); ctx.arc(s * 50 + Math.sin(t * 0.003) * 4, -100, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    // spilled coins at its feet
    for (let i = 0; i < 7; i++) {
      const x = -62 + i * 20 + ((i * 37) % 9), y = 104 + (i % 3) * 7;
      ctx.fillStyle = i % 2 ? "#f2c94c" : "#c9973f";
      ctx.beginPath(); ctx.ellipse(x, y, 9, 4.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 1.4; ctx.stroke();
    }
    talisman(ctx, 0, 52, Math.sin(t * 0.003) * 0.07);
  }
  function fallen(ctx, t) {
    // The climber the tower kept: a translucent hero-shaped echo,
    // paper-white robe gone grey, a cracked lantern still burning
    // blue in one hand and a red thread running from its chest
    // off-frame — tied to whoever is looking at it.
    const g = ctx.createRadialGradient(0, -30, 8, 0, -10, 170);
    g.addColorStop(0, "rgba(140,190,255,.34)");
    g.addColorStop(0.55, "rgba(120,90,200,.16)");
    g.addColorStop(1, "rgba(80,60,160,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -10, 170, 0, Math.PI * 2); ctx.fill();
    // halo of torn paper scraps orbiting the head
    for (let i = 0; i < 9; i++) {
      const a = t * 0.0007 + (i / 9) * Math.PI * 2;
      const x = Math.cos(a) * 58, y = -104 + Math.sin(a) * 17;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + 0.6);
      ctx.fillStyle = i % 3 ? "rgba(232,220,192,.75)" : "rgba(242,201,76,.8)";
      ctx.fillRect(-6, -9, 12, 18);
      ctx.strokeStyle = "rgba(198,47,69,.7)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(3, -5);
      ctx.moveTo(0, -7); ctx.lineTo(0, 3); ctx.stroke();
      ctx.restore();
    }
    robe(ctx, 126, 184, "#8d93a8", "#2c3044", "#9fe0ff");
    arms(ctx, -34, 40, "#6d748c", "#dfe8ff");
    hairCurtain(ctx, 0, -80, 82, 112, "#141824");
    face(ctx, 0, -86, 35, ["#eef2ff", "#aab4cc"]);
    eyes(ctx, 0, -90, 13, "#9fe0ff");
    // a mouth sewn shut with red thread — it speaks in your voice anyway
    ctx.strokeStyle = "#c62f45"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-11, -62); ctx.lineTo(11, -62); ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * 5, -67); ctx.lineTo(i * 5 + 3, -57); ctx.stroke();
    }
    // cracked blue lantern in the left hand
    const lx = -72, ly = 34 + Math.sin(t * 0.003) * 4;
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 54);
    lg.addColorStop(0, "rgba(150,210,255,.75)");
    lg.addColorStop(1, "rgba(90,140,255,0)");
    ctx.fillStyle = lg; ctx.fillRect(lx - 54, ly - 54, 108, 108);
    ctx.fillStyle = "#cfe6ff";
    ctx.beginPath(); ctx.ellipse(lx, ly, 17, 23, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(40,70,120,.8)"; ctx.lineWidth = 1.8;
    for (const k of [-0.5, 0, 0.5]) {
      ctx.beginPath();
      ctx.ellipse(lx, ly, Math.abs(17 * k) + 1, 23, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = "#1c2c44"; ctx.lineWidth = 2.2; // the crack
    ctx.beginPath();
    ctx.moveTo(lx - 4, ly - 20); ctx.lineTo(lx + 3, ly - 6);
    ctx.lineTo(lx - 5, ly + 6); ctx.lineTo(lx + 4, ly + 20); ctx.stroke();
    ctx.fillStyle = "#24344c";
    ctx.fillRect(lx - 9, ly - 27, 18, 5); ctx.fillRect(lx - 9, ly + 22, 18, 5);
    // red thread from its chest, running off toward the viewer
    ctx.strokeStyle = "#e0445e"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.quadraticCurveTo(-46, 6 + Math.sin(t * 0.004) * 6, -104, 62);
    ctx.stroke();
    ctx.fillStyle = "#e0445e";
    ctx.beginPath(); ctx.arc(0, -34, 4.6, 0, Math.PI * 2); ctx.fill();
    talisman(ctx, 30, -18, -0.1);
  }
  function keeper(ctx, t) {
    const g = ctx.createRadialGradient(0, -20, 10, 0, 0, 190);
    g.addColorStop(0, "rgba(255,140,50,.4)"); g.addColorStop(1, "rgba(255,80,40,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 190, 0, Math.PI * 2); ctx.fill();
    robe(ctx, 168, 200, "#5c1a10", "#20060a", "#f2c94c");
    arms(ctx, -38, 58, "#471208", "#ffd98a");
    hairCurtain(ctx, 0, -92, 104, 140, "#0a0408");
    face(ctx, 0, -96, 40, ["#f7e8d0", "#c8a878"]);
    eyes(ctx, 0, -100, 15, "#ffcf5c");
    ctx.strokeStyle = "#7a1020"; ctx.lineWidth = 3;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 15, -92); ctx.lineTo(s * 16, -66); ctx.stroke(); }
    ctx.fillStyle = "#3a0a10";
    ctx.beginPath(); ctx.ellipse(0, -70, 10, 13, 0, 0, Math.PI * 2); ctx.fill(); // open wail
    // giant lantern held before him
    lantern(ctx, 0, 34 + Math.sin(t * 0.0024) * 4, 40, t, 3);
    ctx.strokeStyle = "#f2c94c"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-58, 22); ctx.quadraticCurveTo(0, -16, 58, 22); ctx.stroke();
  }

  function warden(ctx, t) {
    // Twin gate doors for a body, a bronze bell for a head, chains for arms.
    const sway = Math.sin(t * 0.0026) * 3;
    for (const s of [-1, 1]) {
      const g = ctx.createLinearGradient(s * 58, -70, s * 8, 108);
      g.addColorStop(0, "#5e1f16"); g.addColorStop(1, "#2a0d08");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(s * 6, -64); ctx.lineTo(s * 62, -52 + sway * s);
      ctx.lineTo(s * 58, 104); ctx.lineTo(s * 4, 108); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.lineWidth = 2;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(s * (6 + i * 14), -60 + i * 3);
        ctx.lineTo(s * (4 + i * 14), 106); ctx.stroke();
      }
      // iron ring handle
      ctx.strokeStyle = "#d8b25c"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(s * 22, 6, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#8a6a24"; ctx.beginPath(); ctx.arc(s * 22, -8, 5, 0, Math.PI * 2); ctx.fill();
      // chain arm trailing off the door edge
      ctx.strokeStyle = "#9fb2c8"; ctx.lineWidth = 3;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(s * (64 + i * 7), -30 + i * 17 + Math.sin(t * 0.004 + i) * 3, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // bell head
    const bellY = -96 + Math.sin(t * 0.0032) * 3;
    const bg = ctx.createLinearGradient(-34, bellY - 40, 34, bellY + 30);
    bg.addColorStop(0, "#e8c877"); bg.addColorStop(0.55, "#a87c2e"); bg.addColorStop(1, "#6e4f16");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-16, bellY - 42); ctx.quadraticCurveTo(-38, bellY - 6, -42, bellY + 24);
    ctx.lineTo(42, bellY + 24); ctx.quadraticCurveTo(38, bellY - 6, 16, bellY - 42);
    ctx.quadraticCurveTo(0, bellY - 52, -16, bellY - 42); ctx.fill();
    ctx.strokeStyle = "#4a3408"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillRect(-46, bellY + 22, 92, 8);
    eyes(ctx, 0, bellY - 8, 15, "#ff5c3c");
    ctx.strokeStyle = "#2a0d08"; ctx.lineWidth = 4; // crack across the bell
    ctx.beginPath(); ctx.moveTo(8, bellY - 44); ctx.lineTo(2, bellY - 18);
    ctx.lineTo(12, bellY + 2); ctx.lineTo(4, bellY + 24); ctx.stroke();
    talisman(ctx, 0, -34, 0.04);
  }

  function hero(ctx, time, block, heroId) {
    const robeColors = {
      bearer: ["#2c5d8a", "#122c44", "#ffd98a"],
      widow: ["#5a2440", "#24101e", "#ff9ab8"],
      monk: ["#3d6b4f", "#16281e", "#c8ffd8"],
      gravedigger: ["#5a4a2c", "#241c10", "#ffe9a8"],
      qinist: ["#4a2c6b", "#1c1030", "#e4ccff"],
      effigy: ["#8a2c4a", "#33101e", "#ffd9e8"],
    }[heroId] || ["#2c5d8a", "#122c44", "#ffd98a"];
    ctx.save(); ctx.translate(95, 108 + Math.sin(time * 0.002) * 3);
    ctx.fillStyle = "rgba(0,0,0,.45)";
    ctx.beginPath(); ctx.ellipse(0, 104, 56, 12, 0, 0, Math.PI * 2); ctx.fill();
    robe(ctx, 104, 158, robeColors[0], robeColors[1], robeColors[2]);
    face(ctx, 0, -76, 30, ["#f2d8b0", "#c8a068"]);
    eyes(ctx, 0, -78, 11, robeColors[2]);
    if (heroId === "widow") {
      // mourning veil: dark translucent drape over the face, spider pin
      ctx.fillStyle = "rgba(20,8,24,.55)";
      ctx.beginPath(); ctx.ellipse(0, -72, 34, 44, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ff9ab8"; ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(26, -104);
        ctx.quadraticCurveTo(26 + i * 9, -96, 26 + i * 13, -86 + Math.abs(i) * 3); ctx.stroke();
      }
      ctx.fillStyle = "#ff5c7a";
      ctx.beginPath(); ctx.arc(26, -104, 5, 0, Math.PI * 2); ctx.fill();
    }
    if (heroId === "monk") {
      // paper crane perched on the shoulder, wings breathing
      const flap = Math.sin(time * 0.006) * 6;
      ctx.fillStyle = "#f4ead2";
      ctx.beginPath();
      ctx.moveTo(-52, -52); ctx.lineTo(-30, -66 - flap); ctx.lineTo(-38, -48);
      ctx.lineTo(-18, -58); ctx.lineTo(-34, -40); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#c8a068"; ctx.lineWidth = 1.5; ctx.stroke();
    }
    if (heroId === "gravedigger") {
      // iron shovel planted at his side, grave-earth still on the blade
      ctx.strokeStyle = "#6b4a26"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-58, -64); ctx.lineTo(-46, 66); ctx.stroke();
      ctx.fillStyle = "#8a8f96";
      ctx.beginPath();
      ctx.moveTo(-62, 62); ctx.lineTo(-30, 62); ctx.lineTo(-36, 98);
      ctx.quadraticCurveTo(-46, 106, -56, 98); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#4a3820";
      ctx.beginPath(); ctx.ellipse(-46, 84, 11, 7, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#6b4a26"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-66, -64); ctx.lineTo(-50, -64); ctx.stroke();
    }
    if (heroId === "qinist") {
      // blindfold band across the eyes, and the qin held low: a long
      // lacquered board with seven pale strings she reads by touch
      ctx.fillStyle = "#e8dcc0";
      ctx.save(); ctx.translate(0, -78); ctx.rotate(-0.05);
      ctx.fillRect(-31, -7, 62, 13);
      ctx.fillStyle = "#8a2c3a"; ctx.fillRect(24, -7, 7, 13);
      ctx.restore();
      ctx.save(); ctx.translate(-6, 34); ctx.rotate(-0.32);
      ctx.fillStyle = "#2c1a10";
      ctx.beginPath();
      ctx.moveTo(-72, -10); ctx.quadraticCurveTo(0, -20, 72, -8);
      ctx.lineTo(72, 8); ctx.quadraticCurveTo(0, 18, -72, 10);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(255,233,168,.85)"; ctx.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        ctx.beginPath(); ctx.moveTo(-66, -7 + i * 2.4); ctx.lineTo(66, -5 + i * 2.4); ctx.stroke();
      }
      ctx.fillStyle = "#ffe9a8";
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-44 + i * 22, 12, 2.4, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    if (heroId === "effigy") {
      // a folded paper doll carried at her side: white face, painted
      // red cheeks and lips, bamboo frame legs, gold-foil collar
      ctx.save(); ctx.translate(-56, 6); ctx.rotate(0.08);
      ctx.strokeStyle = "#c8a068"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-8, 34); ctx.lineTo(-14, 78);
      ctx.moveTo(8, 34); ctx.lineTo(16, 78); ctx.stroke();
      ctx.fillStyle = "#f4ead2";
      ctx.beginPath();
      ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.lineTo(18, 38);
      ctx.lineTo(-18, 38); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#b03a5a"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#c9973f"; ctx.fillRect(-24, -18, 48, 8);
      ctx.fillStyle = "#fff6e8";
      ctx.beginPath(); ctx.ellipse(0, -38, 20, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#8a6a24"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#2a1a10";
      ctx.beginPath(); ctx.arc(-7, -42, 2.6, 0, Math.PI * 2);
      ctx.arc(7, -42, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(232,58,90,.75)";
      ctx.beginPath(); ctx.arc(-12, -32, 5, 0, Math.PI * 2);
      ctx.arc(12, -32, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c81e3a";
      ctx.beginPath(); ctx.ellipse(0, -28, 5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1c1030";
      ctx.beginPath(); ctx.ellipse(0, -58, 16, 8, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = heroId === "widow" ? "#3a2030" : heroId === "monk" ? "#7a9a6a" : heroId === "gravedigger" ? "#4a3a20" : heroId === "qinist" ? "#3a2456" : heroId === "effigy" ? "#6b2438" : "#c8a24a";
    ctx.beginPath(); ctx.ellipse(0, -96, 52, 13, -0.06, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -102, 27, 15, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a6a24"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -96, 52, 13, -0.06, 0, Math.PI * 2); ctx.stroke();
    // lantern pole in hand
    ctx.strokeStyle = "#5c3a16"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(38, -34); ctx.lineTo(66, -96); ctx.stroke();
    lantern(ctx, 72, -72 + Math.sin(time * 0.003) * 3, 19, time, 7);
    if (block > 0) {
      ctx.strokeStyle = "rgba(140,190,255,.75)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, -6, 76, 104, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(140,190,255,.3)";
      ctx.beginPath(); ctx.ellipse(0, -6, 84, 112, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  return { backdrop, spirit, hero, lantern, setSkin };
})();

/* Procedural talisman card art: every talisman gets its own painted
   paper charm — school palette, type motif, rarity frame and seeded
   calligraphy strokes — instead of a bare emoji on a gradient.
   Deterministic per card id, so a card always wears the same face. */
let talismanArtSeq = 0;
function talismanArtSVG(def, schoolKey, shapeCode) {
  const palettes = {
    ember:  { sky: "#5a1408", mid: "#a83c10", glow: "#ffb35c", ink: "#ffe3a3" },
    venom:  { sky: "#0d2b16", mid: "#1f6b3a", glow: "#9fe870", ink: "#e4ffd2" },
    spirit: { sky: "#1c1440", mid: "#4a3a8a", glow: "#b49ad9", ink: "#efe6ff" },
    ward:   { sky: "#0e2a3d", mid: "#2a6b8a", glow: "#8fd0ff", ink: "#e2f4ff" },
    none:   { sky: "#3d2a10", mid: "#8a5a1e", glow: "#ffd98a", ink: "#fff3d0" },
    curse:  { sky: "#160a24", mid: "#3a2456", glow: "#8a6bc9", ink: "#d9c8f2" },
  };
  const p = palettes[def.type === "curse" ? "curse" : (schoolKey || "none")] || palettes.none;
  let h = 2166136261;
  for (const ch of def.name) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  const rnd = mulberry(h >>> 0);
  const uid = "ta" + (++talismanArtSeq) + "_" + (h >>> 0).toString(36);
  const W = 132, H = 74, cx = W / 2, cy = H / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">` +
    `<defs><radialGradient id="${uid}" cx="50%" cy="42%" r="75%">` +
    `<stop offset="0%" stop-color="${p.glow}"/><stop offset="55%" stop-color="${p.mid}"/>` +
    `<stop offset="100%" stop-color="${p.sky}"/></radialGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#${uid})"/>`;
  // distant pagoda roofs, seeded per card
  for (let i = 0; i < 3; i++) {
    const bx = 8 + rnd() * (W - 40), bw = 26 + rnd() * 30, by = H - 6 - rnd() * 10;
    s += `<path d="M${bx} ${by} L${bx + bw / 2} ${by - 12 - rnd() * 8} L${bx + bw} ${by} Z" fill="${p.sky}" opacity=".55"/>`;
  }
  // drifting embers / motes
  for (let i = 0; i < 14; i++) {
    s += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(0.7 + rnd() * 1.4).toFixed(1)}" fill="${p.ink}" opacity="${(0.25 + rnd() * 0.55).toFixed(2)}"/>`;
  }
  // Shape coding woven into the paper: each school carries a fixed
  // glyph and texture, readable with no colour at all — ▲ Ember in
  // diagonal stripes, ● Venom in dots, ◆ Spirit in diamonds,
  // ■ Ward in a woven grid. The glyph is stamped top-left.
  if (shapeCode !== false && def.type !== "curse") {
    const glyphs = { ember: "▲", venom: "●", spirit: "◆", ward: "■" };
    if (schoolKey === "ember") {
      for (let x = -H; x < W; x += 11)
        s += `<line x1="${x}" y1="${H}" x2="${x + H}" y2="0" stroke="${p.ink}" stroke-width="2.6" opacity=".13"/>`;
    } else if (schoolKey === "venom") {
      for (let gx = 7; gx < W; gx += 13)
        for (let gy = 7; gy < H; gy += 13)
          s += `<circle cx="${gx + ((gy / 13) % 2) * 6}" cy="${gy}" r="2.1" fill="${p.ink}" opacity=".20"/>`;
    } else if (schoolKey === "spirit") {
      for (let gx = 10; gx < W; gx += 17)
        for (let gy = 10; gy < H; gy += 17)
          s += `<path d="M${gx} ${gy - 5} L${gx + 5} ${gy} L${gx} ${gy + 5} L${gx - 5} ${gy} Z" fill="none" stroke="${p.ink}" stroke-width="1.5" opacity=".30"/>`;
    } else if (schoolKey === "ward") {
      for (let x = 6; x < W; x += 12)
        s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${p.ink}" stroke-width="2.2" opacity=".13"/>`;
      for (let y = 6; y < H; y += 12)
        s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${p.ink}" stroke-width="2.2" opacity=".13"/>`;
    }
    if (glyphs[schoolKey])
      s += `<text x="7" y="19" font-size="15" fill="${p.ink}" opacity=".92">${glyphs[schoolKey]}</text>`;
  }
  // type motif behind the icon
  if (def.type === "attack") {
    const a = -0.5 + rnd() * 0.35;
    for (let i = -1; i <= 1; i++) {
      const off = i * 13, x1 = cx - 44, y1 = cy + 26 + off, x2 = cx + 44, y2 = cy - 26 + off + a * 30;
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${p.ink}" stroke-width="${i === 0 ? 3.4 : 1.6}" stroke-linecap="round" opacity="${i === 0 ? 0.9 : 0.45}"/>`;
    }
  } else if (def.type === "skill") {
    for (let r = 30; r >= 12; r -= 9)
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.ink}" stroke-width="1.6" opacity="${0.28 + (30 - r) * 0.02}" stroke-dasharray="${r === 21 ? "5 4" : "none"}"/>`;
    for (let i = 0; i < 8; i++) {
      const t = i / 8 * Math.PI * 2 + rnd() * 0.2;
      s += `<circle cx="${(cx + Math.cos(t) * 30).toFixed(1)}" cy="${(cy + Math.sin(t) * 30).toFixed(1)}" r="2" fill="${p.glow}"/>`;
    }
  } else if (def.type === "power") {
    for (let i = 0; i < 9; i++) {
      const t = i / 9 * Math.PI * 2;
      s += `<line x1="${(cx + Math.cos(t) * 17).toFixed(1)}" y1="${(cy + Math.sin(t) * 17).toFixed(1)}" x2="${(cx + Math.cos(t) * (27 + rnd() * 9)).toFixed(1)}" y2="${(cy + Math.sin(t) * (27 + rnd() * 9)).toFixed(1)}" stroke="${p.glow}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    }
    s += `<ellipse cx="${cx}" cy="${cy}" rx="15" ry="19" fill="none" stroke="${p.ink}" stroke-width="2" opacity=".85"/>`;
  } else {
    for (let i = 0; i < 3; i++)
      s += `<path d="M${cx - 34 + i * 8} ${cy + 24} q 20 -34 40 -8 q 16 20 30 -4" fill="none" stroke="${p.glow}" stroke-width="2" opacity="${0.35 + i * 0.2}"/>`;
  }
  // seeded calligraphy strokes down both edges, like ink on the charm
  for (const ex of [7, W - 13]) {
    let y = 8;
    while (y < H - 12) {
      const len = 5 + rnd() * 9;
      s += `<line x1="${ex + rnd() * 3}" y1="${y}" x2="${ex + 2 + rnd() * 4}" y2="${y + len}" stroke="${p.ink}" stroke-width="1.7" stroke-linecap="round" opacity=".65"/>`;
      if (rnd() < 0.6) s += `<line x1="${ex - 1}" y1="${y + len / 2}" x2="${ex + 6}" y2="${y + len / 2 + rnd() * 3 - 1.5}" stroke="${p.ink}" stroke-width="1.3" opacity=".5"/>`;
      y += len + 5 + rnd() * 5;
    }
  }
  // rarity frame: rare gets sun rays + gold corners, uncommon silver corners
  if (def.rarity === "rare") {
    for (let i = 0; i < 12; i++) {
      const t = i / 12 * Math.PI * 2;
      s += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(t) * 78).toFixed(1)}" y2="${(cy + Math.sin(t) * 48).toFixed(1)}" stroke="#ffd23c" stroke-width="5" opacity=".14"/>`;
    }
  }
  if (def.rarity === "rare" || def.rarity === "uncommon") {
    const col = def.rarity === "rare" ? "#ffd23c" : "#c8d8ea";
    for (const [px, py, dx, dy] of [[3, 3, 1, 1], [W - 3, 3, -1, 1], [3, H - 3, 1, -1], [W - 3, H - 3, -1, -1]])
      s += `<path d="M${px + dx * 13} ${py} L${px} ${py} L${px} ${py + dy * 13}" fill="none" stroke="${col}" stroke-width="2.6"/>`;
  }
  // red seal stamp, bottom-right, strokes seeded
  const sx = W - 27, sy = H - 24;
  s += `<rect x="${sx}" y="${sy}" width="19" height="19" rx="3" fill="#b3271e" opacity=".92" transform="rotate(${(rnd() * 8 - 4).toFixed(1)} ${sx + 9} ${sy + 9})"/>`;
  for (let i = 0; i < 4; i++)
    s += `<line x1="${sx + 3 + rnd() * 4}" y1="${sy + 3 + i * 4}" x2="${sx + 12 + rnd() * 4}" y2="${sy + 3 + i * 4 + rnd() * 2 - 1}" stroke="#ffe9d2" stroke-width="1.6" stroke-linecap="round"/>`;
  s += `<text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="34">${def.icon}</text></svg>`;
  return s;
}
