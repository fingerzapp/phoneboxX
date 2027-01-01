import { D, PREVIEW, api, gpusOf, tp } from '../main.js';
import { W } from '../registry.js';

// Car-dashboard Hero cluster: CPU on the left, GPU mirrored on the right. Geometry follows the approved
// 1920×1200 mockup; values come from the existing CPU / GPU metrics plus picked LibreHardwareMonitor sensors.

const NS = 'http://www.w3.org/2000/svg';
const HEAT_BASE = { cpu: '#16dcff', gpu: '#ff43d4' };
const HEAT_RAMPS = {
  load: [[0, 0], [50, 0], [57, 'transition1'], [64, 'transition2'], [70, '#ffbd32'], [77, '#ff8426'], [85, '#ff3348'], [100, '#ff3348']],
  temp: [[0, 0], [55, 0], [60, 'transition1'], [65, 'transition2'], [70, '#ffbd32'], [75, '#ff8426'], [80, '#ff3348'], [100, '#ff3348']],
};
const HEAT_TRANSITIONS = {
  cpu: { transition1: '#65dcf3', transition2: '#f4daa4' },
  gpu: { transition1: '#ff649b', transition2: '#ff9865' },
};
const LOAD_PATHS = [
  'M 410.00 958.20 L 506.89 958.20 L 510.24 934.28 L 410.00 934.28 Z',
  'M 410.00 927.28 L 511.23 927.28 L 514.61 903.35 L 410.00 903.35 Z',
  'M 410.00 896.35 L 515.60 896.35 L 518.99 872.43 L 410.00 872.43 Z',
  'M 410.00 865.43 L 519.97 865.43 L 523.36 841.50 L 410.00 841.50 Z',
  'M 410.00 834.50 L 524.35 834.50 L 527.73 810.58 L 410.00 810.58 Z',
  'M 410.00 803.58 L 528.72 803.58 L 532.10 779.65 L 410.00 779.65 Z',
  'M 410.00 772.65 L 533.09 772.65 L 536.47 748.73 L 410.00 748.73 Z',
  'M 410.00 741.73 L 537.46 741.73 L 540.84 717.80 L 410.00 717.80 Z',
  'M 410.00 710.80 L 541.83 710.80 L 545.21 686.88 L 410.00 686.88 Z',
  'M 410.00 679.88 L 546.20 679.88 L 549.58 655.95 L 410.00 655.95 Z',
  'M 410.00 648.95 L 550.57 648.95 L 553.95 625.03 L 410.00 625.03 Z',
  'M 410.00 618.03 L 554.94 618.03 L 555.14 616.63 L 580.94 594.10 L 410.00 594.10 Z',
  'M 410.00 587.10 L 588.95 587.10 L 616.35 563.18 L 410.00 563.18 Z',
  'M 410.00 556.17 L 624.36 556.17 L 651.76 532.25 L 410.00 532.25 Z',
  'M 410.00 525.25 L 659.77 525.25 L 687.17 501.32 L 410.00 501.32 Z',
  'M 410.00 494.33 L 695.18 494.33 L 722.58 470.40 L 410.00 470.40 Z',
  'M 410.00 463.40 L 730.59 463.40 L 750.53 445.99 L 752.08 439.48 L 410.00 439.48 Z',
  'M 410.00 432.48 L 753.74 432.48 L 759.43 408.55 L 410.00 408.55 Z',
  'M 410.00 401.55 L 761.10 401.55 L 766.78 377.63 L 410.00 377.63 Z',
  'M 410.00 370.62 L 768.45 370.62 L 774.14 346.70 L 410.00 346.70 Z',
];
const BLADE = 'M -16,-61 C -39,-86 -25,-119 9,-124 C 55,-130 91,-108 103,-76 C 106,-67 99,-61 90,-63 C 62,-68 43,-59 30,-45 Z';
const CLUSTER = 'translate(-452.89 -179.19) scale(1.1952361415885953 1.181440086273546)';
const CX = 813.71, CY = 776.88, FAN_X = 982.42, FAN_Y = 351.19;

let heroSeq = 0;

function svg(tag, attrs) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, String(v));
  return e;
}

function heatColor(value, side, kind) {
  const stops = HEAT_RAMPS[kind];
  const v = Math.max(0, Math.min(100, value));
  const rgb = (s) => {
    const hex = s === 0 ? HEAT_BASE[side] : (HEAT_TRANSITIONS[side][s] || s);
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  let i = 0;
  while (i < stops.length - 2 && v > stops[i + 1][0]) i++;
  const [a, ca] = stops[i], [b, cb] = stops[i + 1];
  const t = Math.max(0, Math.min(1, (v - a) / (b - a || 1)));
  const x = rgb(ca), y = rgb(cb);
  return '#' + x.map((c, k) => Math.round(c + (y[k] - c) * t).toString(16).padStart(2, '0')).join('');
}

function polar(cx, cy, r, deg) {
  const a = deg * Math.PI / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, r, a0, a1) {
  const p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${large} 1 ${p1[0]} ${p1[1]}`;
}

function dash(v) { return v == null || !Number.isFinite(v) ? '—' : String(Math.round(v)); }

function clampPct(v) { return v == null || !Number.isFinite(v) ? null : Math.max(0, Math.min(100, v)); }

function readingOf(id, state, preview) {
  if (!id) return null;
  const list = Array.isArray(state?.pc?.sensors) ? state.pc.sensors : [];
  const fromState = list.find((r) => r && r.id === id);
  if (fromState && fromState.value != null) return fromState;
  const fromPreview = preview?.[id];
  if (fromPreview && fromPreview.value != null) return fromPreview;
  return fromState || fromPreview || null;
}

function speedPct(reading, mode, maxRpm) {
  if (!reading || reading.value == null || !Number.isFinite(reading.value)) return null;
  if (mode === 'rpm') {
    const max = Number(maxRpm);
    if (!(max > 0)) return null;
    return clampPct(100 * reading.value / max);
  }
  return clampPct(reading.value);
}

function gpuOf(state, adapter) {
  const list = gpusOf(state);
  const i = Math.max(0, Math.min(list.length - 1, Number(adapter) || 0));
  return list[i] || null;
}

function buildCluster(uid, side) {
  const base = HEAT_BASE[side];
  const g = svg('g', { class: 'hero-cluster', 'data-side': side });
  g.setAttribute('transform', side === 'gpu' ? `translate(1920 0) scale(-1 1) ${CLUSTER}` : CLUSTER);

  const defs = svg('defs');
  const face = svg('radialGradient', { id: `${uid}-${side}-face` });
  face.append(svg('stop', { offset: '0', 'stop-color': '#101a27' }), svg('stop', { offset: '.72', 'stop-color': '#0b111b' }), svg('stop', { offset: '1', 'stop-color': '#070b12' }));
  const fan = svg('radialGradient', { id: `${uid}-${side}-fan` });
  fan.append(svg('stop', { offset: '0', 'stop-color': '#101926' }), svg('stop', { offset: '1', 'stop-color': '#080d15' }));
  const blade = svg('linearGradient', { id: `${uid}-${side}-blade`, x1: '0', y1: '1', x2: '1', y2: '0' });
  blade.append(svg('stop', { offset: '0', 'stop-color': base, 'stop-opacity': '.10' }), svg('stop', { offset: '1', 'stop-color': base, 'stop-opacity': '.34' }));
  defs.append(face, fan, blade);
  g.append(defs);

  g.append(svg('line', { x1: 408, y1: 339.7, x2: 408, y2: 958.2, stroke: base, 'stroke-opacity': '.5', 'stroke-width': 1.5 }));
  g.append(svg('path', { d: 'M 516.89 958.00 L 565.14 616.63 L 760.53 445.99 L 785.80 339.70', fill: 'none', stroke: base, 'stroke-opacity': '.23', 'stroke-width': 1.2 }));

  const bars = [];
  LOAD_PATHS.forEach((d, i) => {
    const track = svg('path', { d, fill: base, 'fill-opacity': '.09', stroke: base, 'stroke-opacity': '.28', 'stroke-width': 1 });
    const fill = svg('path', { d, fill: base, filter: `url(#${uid}-glow)` });
    const clip = svg('clipPath', { id: `${uid}-${side}-clip-${i}` });
    const rect = svg('rect', { x: 400, y: 958, width: 400, height: 0 });
    clip.append(rect);
    fill.setAttribute('clip-path', `url(#${uid}-${side}-clip-${i})`);
    defs.append(clip);
    g.append(track, fill);
    bars.push({ fill, rect, i });
  });

  [[831, 536.84], [707.30, 554.32], [583.60, 604.96], [459.90, 746.60]].forEach(([y, x2]) => {
    g.append(svg('line', { x1: 407, y1: y, x2, y2: y, stroke: '#07101a', 'stroke-width': 8 }));
    g.append(svg('line', { x1: 407, y1: y, x2, y2: y, stroke: base, 'stroke-opacity': '.45', 'stroke-width': 3.6, 'stroke-linecap': 'round' }));
  });

  g.append(svg('circle', { cx: CX, cy: CY, r: 245, fill: 'none', stroke: base, 'stroke-opacity': '.10', 'stroke-width': 1 }));
  g.append(svg('circle', { cx: CX, cy: CY, r: 232, fill: `url(#${uid}-${side}-face)`, stroke: base, 'stroke-opacity': '.48', 'stroke-width': 1.6 }));
  g.append(svg('circle', { cx: CX, cy: CY, r: 151, fill: 'none', stroke: '#ffffff', 'stroke-opacity': '.06', 'stroke-width': 1 }));
  g.append(svg('path', { d: arcPath(CX, CY, 174, 125, 395), fill: 'none', stroke: base, 'stroke-opacity': '.14', 'stroke-width': 26, 'stroke-linecap': 'round' }));

  const heat = svg('g', { filter: `url(#${uid}-glow)` });
  g.append(heat);

  const ticks = [];
  for (let i = 0; i <= 50; i++) {
    const level = i * 2;
    const ang = 125 + 270 * level / 100;
    const major = i % 10 === 0, mid = i % 5 === 0;
    const inner = major ? 196 : mid ? 204 : 208;
    const outer = 224;
    const a = polar(CX, CY, outer, ang), b = polar(CX, CY, inner, ang);
    const tick = svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#64748b', 'stroke-opacity': '.55', 'stroke-width': major ? 3.2 : mid ? 2 : 1.2, 'stroke-linecap': 'round' });
    g.append(tick);
    ticks.push({ tick, level });
  }

  const pointer = svg('path', { fill: '#f3fbff', stroke: '#07101a', 'stroke-width': 2, 'stroke-linejoin': 'round', filter: `url(#${uid}-soft)` });
  g.append(pointer);
  g.append(svg('path', { d: `M ${polar(CX, CY, 215, 140).join(' ')} A 215 215 0 0 1 ${polar(CX, CY, 215, 40).join(' ')}`, fill: 'none', stroke: base, 'stroke-opacity': '.25', 'stroke-width': 2, 'stroke-linecap': 'round' }));

  g.append(svg('circle', { cx: FAN_X, cy: FAN_Y, r: 140, fill: `url(#${uid}-${side}-fan)`, stroke: base, 'stroke-opacity': '.35', 'stroke-width': 1.6 }));
  g.append(svg('circle', { cx: FAN_X, cy: FAN_Y, r: 140, fill: 'none', stroke: base, 'stroke-opacity': '.16', 'stroke-width': 5 }));
  const fanArc = svg('path', { fill: 'none', stroke: base, 'stroke-width': 5, 'stroke-linecap': 'round', filter: `url(#${uid}-glow)` });
  g.append(fanArc);
  const blades = svg('g', { transform: `translate(${FAN_X},${FAN_Y})`, fill: `url(#${uid}-${side}-blade)`, stroke: base, 'stroke-opacity': '.85', 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
  [-15, 105, 225].forEach((rot) => blades.append(svg('path', { d: BLADE, transform: `rotate(${rot})` })));
  g.append(blades);
  g.append(svg('circle', { cx: FAN_X, cy: FAN_Y, r: 62, fill: '#080e17', stroke: base, 'stroke-opacity': '.45', 'stroke-width': 1.4 }));

  const pump = [];
  if (side === 'cpu') {
    for (let i = 0; i < 10; i++) {
      const x = 443.06 + i * 70.55;
      g.append(svg('rect', { x, y: 1059.4, width: 62.55, height: 72.83, rx: 4, fill: base, 'fill-opacity': '.09', stroke: base, 'stroke-opacity': '.24', 'stroke-width': 1 }));
      const fill = svg('rect', { x, y: 1059.4, width: 0, height: 72.83, rx: 3, fill: base, 'fill-opacity': '.95', filter: `url(#${uid}-glow)` });
      g.append(fill);
      pump.push(fill);
    }
  }
  return { g, bars, heat, ticks, pointer, fanArc, pump, base };
}

function paintTemp(cluster, uid, side, temp) {
  cluster.heat.replaceChildren();
  if (temp == null) {
    cluster.pointer.setAttribute('d', '');
    cluster.ticks.forEach(({ tick }) => { tick.setAttribute('stroke', '#64748b'); tick.setAttribute('stroke-opacity', '.55'); });
    return;
  }
  const v = Math.max(0, Math.min(100, temp));
  if (v > 0) {
    const count = Math.max(1, Math.ceil(v * 2));
    for (let i = 0; i < count; i++) {
      const a = v * i / count, b = v * (i + 1) / count;
      const color = heatColor((a + b) / 2, side, 'temp');
      cluster.heat.append(svg('path', {
        d: arcPath(CX, CY, 174, 125 + 270 * a / 100, 125 + 270 * Math.min(v, b + 0.08) / 100),
        fill: 'none', stroke: color, 'stroke-width': 26, 'stroke-linecap': 'butt',
      }));
    }
    for (const p of [0, v]) {
      const [x, y] = polar(CX, CY, 174, 125 + 270 * p / 100);
      cluster.heat.append(svg('circle', { cx: x, cy: y, r: 13, fill: heatColor(p, side, 'temp') }));
    }
  }
  const angle = 125 + 270 * v / 100;
  const pts = [polar(CX, CY, 160, angle - 3.2), polar(CX, CY, 229, angle), polar(CX, CY, 160, angle + 3.2), polar(CX, CY, 156, angle)];
  cluster.pointer.setAttribute('d', 'M ' + pts.map((p) => p.join(' ')).join(' L ') + ' Z');
  cluster.ticks.forEach(({ tick, level }) => {
    const active = level <= v;
    tick.setAttribute('stroke', active ? heatColor(level, side, 'temp') : '#64748b');
    tick.setAttribute('stroke-opacity', active ? '.95' : '.55');
  });
}

function paintLoad(cluster, side, load) {
  cluster.bars.forEach(({ fill, rect, i }) => {
    const color = heatColor(i * 5 + 2.5, side, 'load');
    fill.setAttribute('fill', color);
    const frac = load == null ? 0 : Math.max(0, Math.min(1, load / 5 - i));
    const yb = 958.2 - i * (958.2 - 339.7) / 20;
    const yt = yb - (958.2 - 339.7) / 20 + 7;
    const clipped = yb - (yb - yt) * frac;
    rect.setAttribute('y', String(clipped));
    rect.setAttribute('height', String(Math.max(0, yb - clipped + 1)));
    fill.style.display = frac > 0 ? '' : 'none';
  });
}

function paintFan(cluster, pct) {
  if (pct == null || pct <= 0) { cluster.fanArc.setAttribute('d', ''); return; }
  const sweep = Math.max(0.8, 360 * Math.min(100, pct) / 100);
  cluster.fanArc.setAttribute('d', arcPath(FAN_X, FAN_Y, 140, -90, -90 + sweep));
}

function paintPump(cluster, pct) {
  cluster.pump.forEach((rect, i) => {
    const frac = pct == null ? 0 : Math.max(0, Math.min(1, pct / 10 - i));
    rect.setAttribute('width', String(62.55 * frac));
  });
}

function label(svgEl, attrs, text) {
  const t = svg('text', attrs);
  t.textContent = text;
  svgEl.append(t);
  return t;
}

function valueText(svgEl, attrs, value, unit, unitSize) {
  const t = svg('text', attrs);
  t.append(document.createTextNode(value));
  if (unit && value !== '—') {
    const u = svg('tspan', { class: 'hero-unit', dx: 5, 'font-size': unitSize });
    u.textContent = unit;
    t.append(u);
  }
  svgEl.append(t);
  return t;
}

W.hero = {
  bare: true,
  needs: ['state'],
  create(box, { o }) {
    const uid = 'hero' + (++heroSeq);
    box.classList.add('hero');
    const root = svg('svg', { viewBox: '0 0 1920 1200', width: '100%', height: '100%', 'aria-hidden': 'true' });
    const defs = svg('defs');
    defs.append(
      svg('radialGradient', { id: `${uid}-amb-cpu`, cx: '22%', cy: '48%', r: '60%' }),
      svg('radialGradient', { id: `${uid}-amb-gpu`, cx: '78%', cy: '48%', r: '60%' }),
    );
    defs.firstChild.append(svg('stop', { 'stop-color': '#063044', 'stop-opacity': '.48' }), svg('stop', { offset: '1', 'stop-color': '#05080e', 'stop-opacity': '0' }));
    defs.lastChild.append(svg('stop', { 'stop-color': '#3c0b39', 'stop-opacity': '.40' }), svg('stop', { offset: '1', 'stop-color': '#05080e', 'stop-opacity': '0' }));
    const glow = svg('filter', { id: `${uid}-glow`, x: '-30%', y: '-30%', width: '160%', height: '160%' });
    glow.append(svg('feGaussianBlur', { stdDeviation: 5, result: 'b' }));
    glow.append(svg('feColorMatrix', { in: 'b', type: 'matrix', values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .65 0', result: 'c' }));
    const glowMerge = svg('feMerge');
    glowMerge.append(svg('feMergeNode', { in: 'c' }), svg('feMergeNode', { in: 'SourceGraphic' }));
    glow.append(glowMerge);
    const soft = svg('filter', { id: `${uid}-soft`, x: '-50%', y: '-50%', width: '200%', height: '200%' });
    soft.append(svg('feGaussianBlur', { stdDeviation: 3, result: 'b' }));
    const softMerge = svg('feMerge');
    softMerge.append(svg('feMergeNode', { in: 'b' }), svg('feMergeNode', { in: 'SourceGraphic' }));
    soft.append(softMerge);
    const grid = svg('pattern', { id: `${uid}-grid`, width: 60, height: 60, patternUnits: 'userSpaceOnUse' });
    grid.append(svg('path', { d: 'M60 0H0V60', fill: 'none', stroke: '#a3c5e8', 'stroke-opacity': '.045', 'stroke-width': 1 }));
    defs.append(glow, soft, grid);
    root.append(defs);
    root.append(svg('rect', { width: 1920, height: 1200, fill: '#05080e' }));
    root.append(svg('rect', { width: 1920, height: 1200, fill: `url(#${uid}-amb-cpu)` }));
    root.append(svg('rect', { width: 1920, height: 1200, fill: `url(#${uid}-amb-gpu)` }));
    root.append(svg('rect', { width: 1920, height: 1200, fill: `url(#${uid}-grid)` }));
    root.append(svg('rect', { x: 12, y: 12, width: 1896, height: 1176, rx: 22, fill: 'none', stroke: '#64748b', 'stroke-opacity': '.35', 'stroke-width': 1.5 }));

    const cpu = buildCluster(uid, 'cpu');
    const gpu = buildCluster(uid, 'gpu');
    root.append(cpu.g, gpu.g);
    root.append(svg('line', { x1: 960, y1: 35, x2: 960, y2: 1165, stroke: '#64748b', 'stroke-opacity': '.35', 'stroke-width': 1.5 }));

    const labels = svg('g', { class: 'hero-labels' });
    label(labels, { x: 445.93, y: 117.35, 'font-size': 36, class: 'hero-header', 'text-anchor': 'middle', fill: '#16dcff' }, 'CPU');
    label(labels, { x: 53.89, y: 81.91, 'font-size': 25, class: 'hero-label', 'text-anchor': 'start' }, tp('CPU LOAD'));
    const cpuLoadVal = valueText(labels, { x: 49.11, y: 178.79, 'font-size': 104, class: 'hero-number hero-heat', 'text-anchor': 'start' }, '—', '%', 48);
    label(labels, { x: 195.93, y: 809.68, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'start', fill: '#73f2ff', 'fill-opacity': '.45' }, '20');
    label(labels, { x: 216.83, y: 663.53, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'start', fill: '#73f2ff', 'fill-opacity': '.45' }, '40');
    label(labels, { x: 289.31, y: 517.39, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'start', fill: '#73f2ff', 'fill-opacity': '.45' }, '60');
    label(labels, { x: 451.43, y: 371.24, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'start', fill: '#73f2ff', 'fill-opacity': '.45' }, '80');
    [['429.19', '874.66', '0'], ['361.94', '749.64', '20'], ['424.74', '622.37', '40'], ['565.81', '597.78', '60'], ['668.86', '696.15', '80'], ['648.93', '836.37', '100']].forEach(([x, y, n]) => {
      label(labels, { x, y, 'font-size': 24, class: 'hero-scale', 'text-anchor': 'middle', fill: '#a9b8cc' }, n);
    });
    label(labels, { x: 519.69, y: 661.85, 'font-size': 25, class: 'hero-label', 'text-anchor': 'middle' }, tp('CPU TEMP'));
    const cpuTempVal = valueText(labels, { x: 519.69, y: 789.45, 'font-size': 126, class: 'hero-number hero-heat', 'text-anchor': 'middle' }, '—', '°C', 43);
    const cpuFanVal = valueText(labels, { x: 721.34, y: 253.44, 'font-size': 53, class: 'hero-number', 'text-anchor': 'middle' }, '—', '%', 25);
    label(labels, { x: 721.34, y: 438.70, 'font-size': 25, class: 'hero-label', 'text-anchor': 'middle' }, tp('CPU FAN'));
    label(labels, { x: 76.60, y: 1051.87, 'font-size': 25, class: 'hero-label', 'text-anchor': 'start' }, tp('AIO PUMP'));
    const pumpVal = valueText(labels, { x: 910.34, y: 1055.42, 'font-size': 43, class: 'hero-pump', 'text-anchor': 'end' }, '—', '%', 25);

    label(labels, { x: 1474.07, y: 117.35, 'font-size': 36, class: 'hero-header', 'text-anchor': 'middle', fill: '#ff43d4' }, 'GPU');
    label(labels, { x: 1866.11, y: 81.91, 'font-size': 25, class: 'hero-label', 'text-anchor': 'end' }, tp('GPU LOAD'));
    const gpuLoadVal = valueText(labels, { x: 1870.89, y: 178.79, 'font-size': 104, class: 'hero-number hero-heat', 'text-anchor': 'end' }, '—', '%', 48);
    label(labels, { x: 1724.07, y: 809.68, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'end', fill: '#ff91e8', 'fill-opacity': '.45' }, '20');
    label(labels, { x: 1703.17, y: 663.53, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'end', fill: '#ff91e8', 'fill-opacity': '.45' }, '40');
    label(labels, { x: 1630.69, y: 517.39, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'end', fill: '#ff91e8', 'fill-opacity': '.45' }, '60');
    label(labels, { x: 1468.57, y: 371.24, 'font-size': 23, class: 'hero-loadscale', 'text-anchor': 'end', fill: '#ff91e8', 'fill-opacity': '.45' }, '80');
    [['1490.81', '874.66', '0'], ['1558.06', '749.64', '20'], ['1495.26', '622.37', '40'], ['1354.19', '597.78', '60'], ['1251.14', '696.15', '80'], ['1271.07', '836.37', '100']].forEach(([x, y, n]) => {
      label(labels, { x, y, 'font-size': 24, class: 'hero-scale', 'text-anchor': 'middle', fill: '#a9b8cc' }, n);
    });
    label(labels, { x: 1400.31, y: 661.85, 'font-size': 25, class: 'hero-label', 'text-anchor': 'middle' }, tp('GPU TEMP'));
    const gpuTempVal = valueText(labels, { x: 1400.31, y: 789.45, 'font-size': 126, class: 'hero-number hero-heat', 'text-anchor': 'middle' }, '—', '°C', 43);
    const gpuFanVal = valueText(labels, { x: 1198.66, y: 253.44, 'font-size': 53, class: 'hero-number', 'text-anchor': 'middle' }, '—', '%', 25);
    label(labels, { x: 1198.66, y: 438.70, 'font-size': 25, class: 'hero-label', 'text-anchor': 'middle' }, tp('GPU FAN'));
    root.append(labels);
    box.append(root);

    const shown = { cpuLoad: null, cpuTemp: null, cpuFan: null, pump: null, gpuLoad: null, gpuTemp: null, gpuFan: null };
    let preview = null, previewAt = 0, raf = 0, alive = true;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const setNum = (el, value, unit, unitSize, color) => {
      el.replaceChildren(document.createTextNode(dash(value)));
      if (value != null && Number.isFinite(value)) {
        const u = svg('tspan', { class: 'hero-unit', dx: 5, 'font-size': unitSize });
        u.textContent = unit;
        el.append(u);
      }
      if (color) {
        el.style.setProperty('--heat', color);
        el.style.setProperty('--heat-glow', color + '66');
      }
    };

    const targets = () => {
      const s = D.state;
      const g = gpuOf(s, o.gpuAdapter);
      const cpuFan = speedPct(readingOf(o.cpuFanSensor, s, preview), o.cpuFanMode === 'rpm' ? 'rpm' : 'control', o.cpuFanMaxRpm);
      const pump = speedPct(readingOf(o.pumpSensor, s, preview), o.pumpMode === 'rpm' ? 'rpm' : 'control', o.pumpMaxRpm);
      let gpuFan = null;
      if (o.gpuFanMode === 'rpm' || o.gpuFanMode === 'control')
        gpuFan = speedPct(readingOf(o.gpuFanSensor, s, preview), o.gpuFanMode, o.gpuFanMaxRpm);
      else gpuFan = g?.fan != null ? clampPct(g.fan) : (g?.fanRpm != null && Number(o.gpuFanMaxRpm) > 0 ? clampPct(100 * g.fanRpm / Number(o.gpuFanMaxRpm)) : null);
      return {
        cpuLoad: s?.pc?.cpu != null ? clampPct(s.pc.cpu) : null,
        cpuTemp: s?.pc?.cpuTemp != null ? s.pc.cpuTemp : null,
        cpuFan, pump,
        gpuLoad: g?.util != null ? clampPct(g.util) : null,
        gpuTemp: g?.temp != null ? g.temp : null,
        gpuFan,
      };
    };

    const step = (key, target) => {
      if (target == null) { shown[key] = null; return; }
      if (shown[key] == null || reduce) { shown[key] = target; return; }
      shown[key] += (target - shown[key]) * 0.18;
      if (Math.abs(target - shown[key]) < 0.05) shown[key] = target;
    };

    const draw = () => {
      const t = targets();
      Object.keys(shown).forEach((k) => step(k, t[k]));
      paintLoad(cpu, 'cpu', shown.cpuLoad);
      paintLoad(gpu, 'gpu', shown.gpuLoad);
      paintTemp(cpu, uid, 'cpu', shown.cpuTemp);
      paintTemp(gpu, uid, 'gpu', shown.gpuTemp);
      paintFan(cpu, shown.cpuFan);
      paintFan(gpu, shown.gpuFan);
      paintPump(cpu, shown.pump);
      setNum(cpuLoadVal, shown.cpuLoad, '%', 48, shown.cpuLoad == null ? HEAT_BASE.cpu : heatColor(shown.cpuLoad, 'cpu', 'load'));
      setNum(cpuTempVal, shown.cpuTemp, '°C', 43, shown.cpuTemp == null ? HEAT_BASE.cpu : heatColor(Math.min(100, shown.cpuTemp), 'cpu', 'temp'));
      setNum(cpuFanVal, shown.cpuFan, '%', 25, HEAT_BASE.cpu);
      setNum(pumpVal, shown.pump, '%', 25, HEAT_BASE.cpu);
      setNum(gpuLoadVal, shown.gpuLoad, '%', 48, shown.gpuLoad == null ? HEAT_BASE.gpu : heatColor(shown.gpuLoad, 'gpu', 'load'));
      setNum(gpuTempVal, shown.gpuTemp, '°C', 43, shown.gpuTemp == null ? HEAT_BASE.gpu : heatColor(Math.min(100, shown.gpuTemp), 'gpu', 'temp'));
      setNum(gpuFanVal, shown.gpuFan, '%', 25, HEAT_BASE.gpu);
      cpuFanVal.setAttribute('fill', HEAT_BASE.cpu);
      pumpVal.setAttribute('fill', HEAT_BASE.cpu);
      gpuFanVal.setAttribute('fill', HEAT_BASE.gpu);
    };

    const tick = () => {
      if (!alive) return;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const loadPreview = async () => {
      if (!PREVIEW || Date.now() - previewAt < 1500) return;
      previewAt = Date.now();
      try {
        const data = await api('/sensors', 'GET', 4000);
        const map = {};
        for (const s of data?.sensors || []) if (s && typeof s.id === 'string') map[s.id] = { value: s.value, unit: s.unit };
        preview = map;
      } catch (_) { /* the saved state still draws; a missing catalog leaves a dash */ }
    };

    raf = requestAnimationFrame(tick);
    return {
      update() { loadPreview(); },
      destroy() { alive = false; cancelAnimationFrame(raf); },
    };
  },
};
