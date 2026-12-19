import React, { useEffect, useRef } from 'react';

/* ═══════════════════════════════════════════════════════════
   Cinematic globe

   Three things carry the story, and each is a separate layer:

   · REACH   — every landmass is dotted, but only countries in the
               network are lit. The rest sit near the background so
               the network reads as a shape, not as a world map.
   · HEAT    — involvement per country as a continuous field, not a
               per-country switch. Each lit dot takes the summed,
               distance-weighted heat of nearby markets, so Luanda
               burns and a quiet market glows faintly, with no visible
               border between them.
   · CAMERA  — a tour of regional clusters. It pushes in on a region,
               holds while the routes draw, then pulls back and swings
               to the next. Zoom is per-region: a tight cluster earns
               a closer look than a transatlantic one.
   ═══════════════════════════════════════════════════════════ */

const RAD = Math.PI / 180;

/* Illustrative involvement, 0–1. Not from the dashboard. */
const HEAT = {
  AO: 1, GH: .74, NG: .62, PT: .58, BR: .5, CD: .44, MZ: .42, ZA: .4,
  CG: .3, ZM: .3, NA: .28, CV: .3, GW: .24, ST: .2,
  FR: .34, GB: .33, ES: .3, DE: .27, US: .3, CA: .2, AE: .22, CN: .18
};

/* Regional clusters. `zoom` is per-tour because a tight cluster can
   take a closer push-in than a transatlantic one without the limb
   swallowing half the labels. */
const TOURS = [
  { hub: 'AO', ids: ['AO', 'CD', 'ZM', 'NA', 'MZ', 'ZA'], zoom: 1.62 },
  { hub: 'GH', ids: ['GH', 'NG', 'GW', 'CV', 'ST', 'CG'], zoom: 1.74 },
  { hub: 'PT', ids: ['PT', 'ES', 'FR', 'GB', 'DE'], zoom: 1.8 },
  { hub: 'BR', ids: ['BR', 'US', 'CA'], zoom: 1.34 },
  { hub: 'AO', ids: ['AO', 'PT', 'BR', 'AE'], zoom: 1.08 }
];

/* ── flag badges ──────────────────────────────────────────────
   Drawn, not emoji: Windows ships no flag emoji at all, and canvas
   needs a bitmap anyway. Each is rasterised once at device scale and
   cached, so the per-frame cost is one drawImage.
   Ops: h/v = equal bands · bg · r = rect · c = circle · s = star · p = path. */
const FLAGS = {
  AO: [['h','#CE1126','#000'], ['s',12,12,4,'#FFCB00']],
  GH: [['h','#CE1126','#FCD116','#006B3F'], ['s',12,12,4,'#000']],
  PT: [['v','#006600','#006600','#FF0000','#FF0000','#FF0000'], ['c',9.6,12,3.2,'#FFE900'], ['c',9.6,12,1.7,'#C60B1E']],
  BR: [['bg','#009739'], ['p','M12 3.2 20.8 12 12 20.8 3.2 12Z','#FEDD00'], ['c',12,12,3.5,'#012169']],
  MZ: [['h','#007168','#000','#FCE100'], ['p','M0 0 11 12 0 24Z','#D21034'], ['s',4.4,12,2.6,'#FCE100']],
  CV: [['bg','#003893'], ['r',0,11,24,5,'#FFF'], ['r',0,13,24,1.6,'#CF2027'], ['s',8,13.8,2.4,'#F7D116']],
  ST: [['h','#12AD2B','#FFCE00','#12AD2B'], ['p','M0 0 9 12 0 24Z','#D21034'], ['s',11,12,1.9,'#000'], ['s',17,12,1.9,'#000']],
  GW: [['v','#CE1126','#CE1126','#FCD116','#FCD116','#FCD116'], ['r',9.6,12,14.4,12,'#009E49'], ['s',4.8,12,3,'#000']],
  CD: [['bg','#007FFF'], ['p','M0 21 21 0 24 0 24 3 3 24 0 24Z','#F7D618'], ['p','M0 18.5 18.5 0 21.5 0 21.5 0 0 21.5Z','#CE1021'], ['s',4.5,4.5,3,'#F7D618']],
  CG: [['bg','#FBDE4A'], ['p','M0 0 0 24 12 0Z','#009543'], ['p','M24 24 24 0 12 24Z','#DC241F']],
  NA: [['bg','#003580'], ['p','M24 0 24 7 7 24 0 24Z','#FFF'], ['p','M24 1.6 24 6 6 24 1.6 24Z','#D21034'], ['p','M24 9 24 24 9 24Z','#009543'], ['s',6.5,6.5,3.6,'#FFCE00']],
  /* the eagle is unreadable this small, so Zambia keeps the three stripes */
  ZM: [['bg','#198A00'], ['r',13.2,11,3.4,13,'#EF7D00'], ['r',16.6,11,3.4,13,'#000'], ['r',20,11,3.4,13,'#DE2010']],
  ZA: [['h','#DE3831','#FFF','#002395'], ['p','M0 0 11 12 0 24Z','#007A4D'], ['p','M0 3 9.5 12 0 21Z','#FFB612'], ['p','M0 6 7.5 12 0 18Z','#000'], ['r',0,10.6,13,2.8,'#007A4D']],
  NG: [['v','#008751','#FFF','#008751']],
  AE: [['h','#00732F','#FFF','#000'], ['r',0,0,8,24,'#FF0000']],
  CN: [['bg','#DE2910'], ['s',6,7,3.4,'#FFDE00'], ['s',11.6,3.6,1.3,'#FFDE00'], ['s',13.6,6.4,1.3,'#FFDE00'], ['s',13.6,9.8,1.3,'#FFDE00'], ['s',11.4,12.4,1.3,'#FFDE00']],
  FR: [['v','#002654','#FFF','#CE1126']],
  ES: [['h','#AA151B','#F1BF00','#F1BF00','#AA151B']],
  GB: [['bg','#012169'], ['p','M0 0 24 24M24 0 0 24','#FFF',5.5], ['p','M0 0 24 24M24 0 0 24','#C8102E',2.6], ['p','M12 0 12 24M0 12 24 12','#FFF',8], ['p','M12 0 12 24M0 12 24 12','#C8102E',4.6]],
  DE: [['h','#000','#DD0000','#FFCE00']],
  US: [['bg','#FFF'], ['stripes','#B22234'], ['r',0,0,11,10,'#3C3B6E'], ['dots','#FFF']],
  /* 1:2:1, not equal thirds — at thirds the leaf spills into the red
     bands and the three masses merge into one blob */
  CA: [['bg','#FFF'], ['r',0,0,6,24,'#D80027'], ['r',18,0,6,24,'#D80027'],
    ['p','M12.0 5.6 12.9 8.4 15.4 7.4 14.6 10.3 17.2 9.8 16.3 11.4 17.7 12.5 14.8 13.9 15.4 15.4 12.8 15.0 12.7 18.1 11.3 18.1 11.2 15.0 8.6 15.4 9.2 13.9 6.3 12.5 7.7 11.4 6.8 9.8 9.4 10.3 8.6 7.4 11.1 8.4Z','#D80027']]
};
function starPath(ctx, cx, cy, r, rot) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * .382 : r;
    const a = ((rot || -90) + i * 36) * RAD;
    const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath(); ctx.fill();
}

const flagCache = new Map();
function flagBadge(iso, size, dpr) {
  const key = iso + '@' + size + '@' + dpr;
  if (flagCache.has(key)) return flagCache.get(key);
  const px = Math.round(size * dpr);
  const cv = document.createElement('canvas');
  cv.width = px; cv.height = px;
  const c = cv.getContext('2d');
  c.scale(px / 24, px / 24);
  c.beginPath(); c.arc(12, 12, 12, 0, Math.PI * 2); c.clip();
  const spec = FLAGS[iso] || [['bg', '#8a8a8a']];
  for (const op of spec) {
    const kind = op[0];
    if (kind === 'bg') { c.fillStyle = op[1]; c.fillRect(0, 0, 24, 24); }
    else if (kind === 'h' || kind === 'v') {
      const cols = op.slice(1), band = 24 / cols.length;
      cols.forEach((col, i) => {
        c.fillStyle = col;
        kind === 'h' ? c.fillRect(0, i * band, 24, band + .02) : c.fillRect(i * band, 0, band + .02, 24);
      });
    }
    else if (kind === 'r') { c.fillStyle = op[5]; c.fillRect(op[1], op[2], op[3], op[4]); }
    else if (kind === 'c') { c.fillStyle = op[4]; c.beginPath(); c.arc(op[1], op[2], op[3], 0, Math.PI * 2); c.fill(); }
    else if (kind === 's') { c.fillStyle = op[4]; starPath(c, op[1], op[2], op[3]); }
    else if (kind === 'p') {
      const path = new Path2D(op[1]);
      if (op[3]) { c.strokeStyle = op[2]; c.lineWidth = op[3]; c.stroke(path); }
      else { c.fillStyle = op[2]; c.fill(path, 'evenodd'); }
    }
    else if (kind === 'stripes') { c.fillStyle = op[1]; for (let i = 0; i < 7; i++) c.fillRect(0, i * 24 / 13 * 2, 24, 24 / 13); }
    else if (kind === 'dots') {
      c.fillStyle = op[1];
      for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(1.6 + (i % 3) * 3.6, 2 + Math.floor(i / 3) * 3.2, .85, 0, Math.PI * 2); c.fill(); }
    }
  }
  flagCache.set(key, cv);
  return cv;
}

const smooth = x => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const angleMix = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
const unit = (lat, lon) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];

function makeRoute(a, b) {
  const dot = Math.max(-1, Math.min(1, a.reduce((s, v, i) => s + v * b[i], 0)));
  const distance = Math.acos(dot);
  return Array.from({ length: 73 }, (_, i) => {
    const t = i / 72;
    const u = distance < .001 ? 1 - t : Math.sin((1 - t) * distance) / Math.sin(distance);
    const v = distance < .001 ? t : Math.sin(t * distance) / Math.sin(distance);
    const lift = 1 + Math.sin(Math.PI * t) * Math.min(.2, distance * .24);
    return a.map((n, k) => (n * u + b[k] * v) * lift);
  });
}

/* How long a tour holds, and how much of its span is spent flying to
   the next one. */
/* A span is four beats, not three: push in, hold, pull back, and then
   a wide beat that is held while the camera swings to the next region.
   Without that fourth beat the globe reaches its widest for a single
   frame and the limb — the whole point of the edge treatment — never
   has time to read. */
const SPAN = 14.5, PUSH = 2.4, HOLD_TO = 8.6, WIDE_AT = 10.6;
const TRAVEL_ZOOM = .9;

export default function CinematicGlobe({ countries, landAt, lang }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lookup = new Map(countries.map(c => [c[0], c]));

    /* ── markets ── */
    const market = id => {
      const c = lookup.get(id);
      if (!c) return null;
      const lat = c[5] * RAD, lon = c[6] * RAD;
      return {
        iso: id, name: c[lang === 'pt' ? 2 : 3], lat, lon, v: unit(lat, lon),
        heat: HEAT[id] ?? .2
      };
    };
    const markets = countries.map(c => market(c[0])).filter(Boolean);

    const tours = TOURS.map(t => {
      const places = t.ids.map(market).filter(Boolean);
      const hub = places.find(p => p.iso === t.hub) || places[0];
      const lat = places.reduce((s, p) => s + p.lat, 0) / places.length;
      const lon = Math.atan2(places.reduce((s, p) => s + Math.sin(p.lon), 0),
        places.reduce((s, p) => s + Math.cos(p.lon), 0));
      return {
        places, zoom: t.zoom, lat: lat - 4 * RAD, lon,
        routes: places.filter(p => p !== hub).map(p => ({ pts: makeRoute(hub.v, p.v), heat: p.heat }))
      };
    });

    /* ── land, carrying its own heat ──
       One pass at startup: every dot takes the distance-weighted sum of
       nearby markets, so the field is continuous and no country has a
       visible edge. Packed flat because this is read every frame. */
    const SIGMA = Math.cos(8.5 * RAD);                /* ~8.5° falloff */
    const FALL = 1 / (1 - SIGMA);
    const raw = [];
    const count = 34000, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const lat = Math.asin(1 - 2 * i / (count - 1));
      const lon = (i * golden) % (2 * Math.PI) - Math.PI;
      if (lat <= -58 * RAD || lat >= 80 * RAD || !landAt(lat / RAD, lon / RAD)) continue;
      const v = unit(lat, lon);
      let heat = 0;
      for (const m of markets) {
        const d = v[0] * m.v[0] + v[1] * m.v[1] + v[2] * m.v[2];
        if (d <= SIGMA) continue;
        const k = (d - SIGMA) * FALL;               /* 0 at the edge, 1 at the centre */
        heat += m.heat * k * k;
      }
      raw.push(v[0], v[1], v[2], Math.min(1, heat));
    }
    const land = new Float32Array(raw);
    const LAND_N = land.length / 4;

    /* Heat buckets, each with its own colour and dot size. Index 0 is
       everywhere Uzeka does not operate — kept just above the
       background so the network reads as a shape on a world, not as a
       world map with highlights. */
    const TIERS = [
      { at: 0,   rgb: '92,124,150', size: .5,  lift: 0 },
      { at: .06, rgb: '52,146,212', size: .68, lift: .1 },
      { at: .3,  rgb: '86,194,248', size: .84, lift: .22 },
      { at: .62, rgb: '178,236,255', size: 1,  lift: .36 }
    ];
    const tierOf = h => h < .06 ? 0 : h < .3 ? 1 : h < .62 ? 2 : 3;

    let w = 0, h = 0, elapsed = 0, last = 0, raf = 0, visible = true, dpr = 1;
    const resize = () => {
      const rect = box.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      /* ── camera ──
         Each tour pushes in over its first beats, holds while the
         routes draw, then pulls back as it swings to the next. Zoom
         falls to TRAVEL_ZOOM in transit so the flight reads as a move
         across a globe rather than a pan across a texture. */
      const loop = SPAN * tours.length;
      const cycle = ((elapsed % loop) + loop) % loop;
      const index = Math.floor(cycle / SPAN);
      const time = cycle % SPAN;
      const current = tours[index], next = tours[(index + 1) % tours.length];
      const arrive = smooth(time / PUSH);
      const pull = smooth((time - HOLD_TO) / (WIDE_AT - HOLD_TO));
      /* the swing starts once we are most of the way out, so the
         rotation happens on the wide shot rather than mid-push */
      const away = smooth((time - (WIDE_AT - .6)) / (SPAN - WIDE_AT + .6));
      const lat = mix(current.lat, next.lat, away);
      const lon = angleMix(current.lon, next.lon, away);
      const zoom = mix(mix(TRAVEL_ZOOM, current.zoom, arrive), TRAVEL_ZOOM, pull)
        * (1 + .012 * Math.sin(elapsed * .5));

      /* Framing. Wide, the globe sits low and left with its limb arcing
         through the upper frame — the crop in the reference, and the
         only one where the edge treatment is visible at all. Pushing in
         walks the centre toward the middle of the panel, because the
         focused point always projects to the circle's centre: leave it
         low and a close-up frames the bottom edge instead of the region. */
      const close = smooth((zoom - TRAVEL_ZOOM) / .8);
      const r = Math.max(w * .62, h * .74) * zoom;
      const cx = w * mix(.34, .5, close);
      const cy = h * mix(.95, .52, close);
      const sl = Math.sin(lon), cl = Math.cos(lon), sp = Math.sin(lat), cp = Math.cos(lat);
      const project = (x0, y0, z0) => {
        const x = x0 * cl - z0 * sl;
        const d = x0 * sl + z0 * cl;
        return { x: cx + x * r, y: cy - (y0 * cp - d * sp) * r, z: y0 * sp + d * cp };
      };
      const projectV = v => project(v[0], v[1], v[2]);

      /* ── space ──
         The limb treatment is a dark edge against a darker field, so it
         needs that field: on the panel's blue it reads as nothing. The
         globe lays its own night over the lower art area and fades out
         at the top, where the panel's blue meets the stat band. */
      const space = ctx.createLinearGradient(0, 0, 0, h);
      space.addColorStop(0, 'rgba(7,15,25,0)');
      space.addColorStop(.18, 'rgba(6,13,22,.55)');
      space.addColorStop(.42, 'rgba(4,10,17,.86)');
      space.addColorStop(1, 'rgba(2,6,11,.96)');
      ctx.fillStyle = space; ctx.fillRect(0, 0, w, h);

      /* ── body ── */
      const body = ctx.createRadialGradient(cx - r * .22, cy - r * .4, r * .02, cx, cy, r);
      body.addColorStop(0, 'rgba(20,68,102,.17)');
      body.addColorStop(.55, 'rgba(9,38,60,.13)');
      body.addColorStop(1, 'rgba(3,12,20,.04)');
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = body; ctx.fill();

      /* ── heat bloom ──
         Soft additive pools over the busiest markets. Scaled by how
         square-on the market is facing, so a pool does not smear into
         an ellipse as it rounds the limb. */
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.globalCompositeOperation = 'lighter';
      for (const m of markets) {
        if (m.heat < .18) continue;
        const p = projectV(m.v);
        if (p.z < .04) continue;
        const face = smooth((p.z - .12) / .46);
        if (face < .04) continue;
        const rad = r * (.045 + m.heat * .085) * (.6 + face * .4);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        const a = m.heat * face * .5;
        g.addColorStop(0, 'rgba(140,215,255,' + a.toFixed(3) + ')');
        g.addColorStop(.3, 'rgba(60,165,235,' + (a * .42).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(18,76,124,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      /* ── land ──
         Two keys per dot: heat tier (which market it belongs to) and
         depth (how square-on it faces). Batched into one path per
         pair so the whole world is a handful of fills. */
      const paths = [], alphas = [];
      for (let t = 0; t < TIERS.length; t++)
        for (let d = 0; d < 4; d++) { paths.push(new Path2D()); alphas.push(0); }
      for (let i = 0; i < LAND_N; i++) {
        const o = i * 4;
        const p = project(land[o], land[o + 1], land[o + 2]);
        if (p.z < .05 || p.x < -4 || p.x > w + 4 || p.y < -4 || p.y > h + 4) continue;
        const t = tierOf(land[o + 3]);
        const d = Math.min(3, (p.z * 4) | 0);
        const rad = TIERS[t].size * (.62 + p.z * .62);
        const path = paths[t * 4 + d];
        path.moveTo(p.x + rad, p.y);
        path.arc(p.x, p.y, rad, 0, Math.PI * 2);
      }
      for (let t = 0; t < TIERS.length; t++) {
        const tier = TIERS[t];
        for (let d = 0; d < 4; d++) {
          const a = (t === 0 ? .035 + d * .022 : tier.lift + .14 + d * .2);
          ctx.fillStyle = 'rgba(' + tier.rgb + ',' + a.toFixed(3) + ')';
          ctx.fill(paths[t * 4 + d]);
        }
      }

      /* ── limb ──
         The edge does the work in the reference: the sphere darkens
         into its own rim so it reads as a body with a far side, then
         one lit arc says where the light is. Three passes, inside to
         out: an inner shade that kills the dots at the edge, a bright
         crescent on the lit limb, and a cool halo just outside that
         seats the globe in the panel instead of cutting it out. */
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      const shade = ctx.createRadialGradient(cx, cy, r * .52, cx, cy, r);
      shade.addColorStop(0, 'rgba(3,10,18,0)');
      shade.addColorStop(.72, 'rgba(3,10,18,.30)');
      shade.addColorStop(.92, 'rgba(2,7,13,.74)');
      shade.addColorStop(1, 'rgba(1,4,8,.96)');
      ctx.fillStyle = shade;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const lit = ctx.createLinearGradient(cx - r, cy - r, cx + r * .7, cy + r * .9);
      lit.addColorStop(0, 'rgba(150,222,255,.85)');
      lit.addColorStop(.3, 'rgba(84,180,246,.46)');
      lit.addColorStop(.62, 'rgba(40,110,170,.12)');
      lit.addColorStop(1, 'rgba(20,60,100,0)');
      ctx.save();
      ctx.strokeStyle = lit; ctx.lineWidth = 1.4;
      ctx.shadowColor = 'rgba(110,200,255,.5)'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(cx, cy, r - .7, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      const halo = ctx.createRadialGradient(cx, cy, r, cx, cy, r * 1.16);
      halo.addColorStop(0, 'rgba(56,150,220,.17)');
      halo.addColorStop(.45, 'rgba(34,104,165,.06)');
      halo.addColorStop(1, 'rgba(10,40,70,0)');
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.16, 0, Math.PI * 2);
      ctx.arc(cx, cy, r, 0, Math.PI * 2, true);
      ctx.fillStyle = halo; ctx.fill('evenodd');
      ctx.restore();

      /* ── routes and labels ── */
      const drawTour = (tour, opacity, phase) => {
        if (opacity < .015) return;
        ctx.save(); ctx.globalAlpha = opacity;

        tour.routes.forEach((route, ri) => {
          const pts = route.pts;
          const a = projectV(pts[0]), b = projectV(pts[pts.length - 1]);
          const arch = Math.min(40, Math.hypot(b.x - a.x, b.y - a.y) * .17);
          const screen = pts.map((v, i) => {
            const p = projectV(v);
            p.y -= Math.sin(Math.PI * i / (pts.length - 1)) * arch;
            return p;
          });
          /* the line draws itself in as the tour settles */
          const grown = Math.max(0, Math.min(1, phase * 1.5 - ri * .07));
          const upTo = Math.floor(grown * (screen.length - 1));
          const trace = (from, to, width, stroke) => {
            ctx.beginPath();
            let started = false;
            for (let i = from; i <= to; i++) {
              const p = screen[i];
              if (!p || p.z < .1) { started = false; continue; }
              started ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
              started = true;
            }
            ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
          };
          trace(0, upTo, 4.4, 'rgba(40,150,225,.16)');
          trace(0, upTo, 1.2, 'rgba(120,210,255,' + (.42 + route.heat * .4).toFixed(2) + ')');

          /* a pulse running hub → market, the connection being made */
          if (grown > .98) {
            const span = 13;
            const head = Math.floor((((elapsed * .42 + ri * .17) % 1)) * (screen.length - 1 + span));
            ctx.save();
            ctx.shadowColor = 'rgba(140,220,255,.9)'; ctx.shadowBlur = 9;
            trace(Math.max(0, head - span), Math.min(screen.length - 1, head), 1.9, 'rgba(198,240,255,.95)');
            ctx.restore();
          }
        });

        /* labels, biggest market first so a quiet one yields the spot */
        const placed = [];
        const ordered = tour.places.slice().sort((p, q) => q.heat - p.heat);
        for (const place of ordered) {
          const p = projectV(place.v);
          ctx.font = '400 12px Rubik, sans-serif';
          const nw = ctx.measureText(place.name).width;
          const badge = 15, bh = 27, pad = 7, gap = 8;
          const bw = pad + badge + gap + nw + 12;

          const edge = Math.min(p.x - bw / 2, w - p.x - bw / 2, p.y, h - p.y);
          const show = smooth((edge - 4) / 20) * smooth((p.z - .2) / .22);
          if (show < .02) continue;
          ctx.save(); ctx.globalAlpha = opacity * show;

          const marker = 2.6 + place.heat * 2.2;
          ctx.shadowColor = 'rgba(96,200,255,.95)'; ctx.shadowBlur = 10 + place.heat * 10;
          ctx.fillStyle = '#8fdcff';
          ctx.beginPath(); ctx.arc(p.x, p.y, marker, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;

          const left = p.x - bw / 2;
          const slots = [p.y + 13, p.y - bh - 13, p.y + 42, p.y - bh - 42];
          const top = slots.find(y => y >= 8 && y + bh <= h - 8 &&
            !placed.some(q => left < q.x + q.w + 6 && left + bw + 6 > q.x && y < q.y + bh + 5 && y + bh + 5 > q.y));
          if (top !== undefined) {
            placed.push({ x: left, y: top, w: bw });
            /* a hairline from the marker to the pill, so a label that
               sits two slots out still reads as belonging to its dot */
            ctx.strokeStyle = 'rgba(120,205,255,.3)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x, top > p.y ? top : top + bh); ctx.stroke();

            ctx.beginPath(); ctx.roundRect(left, top, bw, bh, bh / 2);
            ctx.fillStyle = 'rgba(7,24,38,.9)'; ctx.fill();
            ctx.strokeStyle = 'rgba(104,196,255,' + (.26 + place.heat * .3).toFixed(2) + ')';
            ctx.lineWidth = 1; ctx.stroke();

            const badgeImg = flagBadge(place.iso, badge, dpr);
            ctx.drawImage(badgeImg, left + pad, top + (bh - badge) / 2, badge, badge);
            ctx.textBaseline = 'middle';
            ctx.font = '400 12px Rubik, sans-serif';
            ctx.fillStyle = 'rgba(214,241,255,.95)';
            ctx.fillText(place.name, left + pad + badge + gap, top + bh / 2 + .5);
          }
          ctx.restore();
        }
        ctx.restore();
      };

      /* the current region's labels clear out as we pull back, and the
         next region's fade up only once the swing is nearly done */
      const hold = smooth((time - .4) / 2.2);
      const leaving = smooth((time - HOLD_TO) / 1.8);
      if (leaving < 1) drawTour(current, 1 - leaving, hold);
      const landing = smooth((time - (SPAN - 1.9)) / 1.9);
      if (landing > .01) drawTour(next, landing, landing);
    };

    const tick = now => {
      raf = 0;
      if (!visible || reduced.matches) return;
      if (last) elapsed += Math.min(.05, (now - last) / 1000);
      last = now; draw(); raf = requestAnimationFrame(tick);
    };
    const start = () => { if (visible && !reduced.matches && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(box);
    /* reduced motion still gets a composed frame, parked mid-hold on
       the first tour rather than mid-flight */
    const preference = () => { stop(); if (reduced.matches) { elapsed = 4; draw(); } else start(); };
    reduced.addEventListener('change', preference);
    resize();
    if (reduced.matches) { elapsed = 4; draw(); } else start();
    return () => { stop(); ro.disconnect(); io.disconnect(); reduced.removeEventListener('change', preference); };
  }, [countries, landAt, lang]);

  return <div className="cinematic-globe"><canvas ref={canvasRef} aria-hidden="true" /></div>;
}
