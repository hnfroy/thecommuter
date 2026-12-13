/**
 * The Commuter Jabodetabek — Interactive Schematic Map + Freemove
 * - 12px gap between station names and blocks (top labels on horizontal lines)
 * - 4px uniform padding on 2-block transit hubs
 * - White halo + soft drop shadow on station labels
 * - Slow miniature drop-shadow trains gliding underneath station blocks
 */

const LINE_META = {
  bogor: { name: 'Bogor Line', route: 'Bogor - Jakarta Kota', color: '#ef4444', count: 12, defaultTrain: 'classic' },
  cikarang: { name: 'Cikarang Line', route: 'Cikarang - Kampung Bandan', color: '#0ea5e9', count: 14, defaultTrain: 'streamline' },
  priok: { name: 'Tanjung Priok Line', route: 'Jakarta Kota - Tanjung Priok', color: '#ec4899', count: 4, defaultTrain: 'streamline' },
  tangerang: { name: 'Tangerang Line', route: 'Tangerang - Duri', color: '#d97706', count: 8, defaultTrain: 'classic' },
  rangkas: { name: 'Rangkasbitung Line', route: 'Rangkasbitung - Tanah Abang', color: '#84cc16', count: 10, defaultTrain: 'classic' },
  merak: { name: 'Merak Local Line', route: 'Merak - Rangkasbitung', color: '#15803d', count: 5, defaultTrain: 'diesel' },
};

function buildNetworkData() {
  const stations = [];
  const pushSt = (id, prefix, num, name, x, y, line, opts = {}) => {
    stations.push({
      id,
      prefix,
      num,
      code: `${prefix} ${num}`,
      name,
      x,
      y,
      line,
      color: opts.color || LINE_META[line].color,
      borderColor: opts.borderColor || LINE_META[line].color,
      faded: !!opts.faded,
      solidDefault: !!opts.solidDefault,
      isHub: !!opts.isHub,
      hideLabel: !!opts.hideLabel,
      labelPos: opts.labelPos || 'left',
    });
  };

  const bogorNames = {
    1: 'Jakarta Kota', 2: 'Jayakarta', 3: 'Mangga Besar', 4: 'Sawah Besar', 5: 'Juanda',
    6: 'Gondangdia', 7: 'Cikini', 8: 'Cikini Selatan', 9: 'Manggarai', 10: 'Tebet',
    11: 'Cawang', 12: 'Duren Kalibata', 13: 'Pasar Minggu Baru', 14: 'Pasar Minggu',
    15: 'Tanjung Barat', 16: 'Lenteng Agung', 17: 'Univ. Pancasila', 18: 'Univ. Indonesia',
    19: 'Pondok Cina', 20: 'Depok Baru', 21: 'Depok', 22: 'Citayam',
    23: 'Bojonggede', 24: 'Cilebut', 25: 'Sukaresmi', 26: 'Bogor',
  };
  pushSt('B1', 'B', 1, bogorNames[1], 708, 240, 'bogor', { isHub: true, hideLabel: true });
  pushSt('B2', 'B', 2, bogorNames[2], 820, 240, 'bogor', { labelPos: 'top' });
  for (let n = 3; n <= 26; n++) {
    pushSt(`B${n}`, 'B', n, bogorNames[n], 930, 276 + (n - 3) * 64, 'bogor', {
      borderColor: n === 22 ? '#1e1b4b' : '#ef4444',
      faded: n === 25,
      isHub: n === 9 || n === 22,
    });
  }
  const namboNames = { 23: 'Pondok Rajeg', 24: 'Cibinong', 25: 'Gunung Putri', 26: 'Nambo' };
  for (let n = 23; n <= 26; n++) {
    pushSt(`b${n}`, 'b', n, namboNames[n], 1100, 1540 + (n - 23) * 64, 'bogor', { faded: n === 25 });
  }

  pushSt('TP1', 'TP', 1, 'Jakarta Kota', 682, 240, 'priok', { isHub: true });
  pushSt('TP2', 'TP', 2, 'Kampung Bandan', 682, 160, 'priok', { isHub: true });
  pushSt('TP3', 'TP', 3, 'Ancol', 830, 88, 'priok', { labelPos: 'top' });
  pushSt('TP4', 'TP', 4, 'JIS', 970, 88, 'priok', { faded: true, labelPos: 'top' });
  pushSt('TP5', 'TP', 5, 'Tanjung Priok', 1110, 88, 'priok', { labelPos: 'top' });

  pushSt('C7', 'C', 7, 'Kampung Bandan', 708, 160, 'cikarang', { isHub: true, hideLabel: true });
  pushSt('C6', 'C', 6, 'Rajawali', 1100, 160, 'cikarang', { labelPos: 'top' });
  pushSt('C5', 'C', 5, 'Kemayoran', 1220, 276, 'cikarang');
  pushSt('C4', 'C', 4, 'Pasar Senen', 1220, 340, 'cikarang');
  pushSt('C3', 'C', 3, 'Gang Sentiong', 1220, 404, 'cikarang');
  pushSt('C2', 'C', 2, 'Kramat', 1220, 468, 'cikarang');
  pushSt('C1', 'C', 1, 'Pondok Jati', 1220, 532, 'cikarang');
  pushSt('C15', 'C', 15, 'Jatinegara', 1220, 660, 'cikarang', { borderColor: '#1e1b4b', isHub: true });
  pushSt('C8', 'C', 8, 'Angke', 550, 440, 'cikarang');
  pushSt('C9', 'C', 9, 'Duri', 446, 580, 'cikarang', { isHub: true, hideLabel: true });
  pushSt('C10', 'C', 10, 'Tanah Abang', 446, 660, 'cikarang', { isHub: true, hideLabel: true });
  pushSt('C11a', 'C', 11, 'Karet', 570, 660, 'cikarang', { labelPos: 'top' });
  pushSt('C11b', 'C', 11, 'Sudirman', 690, 660, 'cikarang', { labelPos: 'top' });
  pushSt('C12', 'C', 12, 'BNI City', 810, 660, 'cikarang', { labelPos: 'top' });
  pushSt('C13', 'C', 13, 'Manggarai', 956, 660, 'cikarang', { isHub: true, hideLabel: true });
  pushSt('C14', 'C', 14, 'Matraman', 1090, 660, 'cikarang', { labelPos: 'top' });

  const cikarangEastNames = {
    16: 'Klender', 17: 'Buaran', 18: 'Klender Baru', 19: 'Cakung', 20: 'Kranji',
    21: 'Bekasi', 22: 'Bekasi Timur', 23: 'Tambun', 24: 'Cibitung', 25: 'Telagamurni', 26: 'Cikarang',
  };
  for (let n = 16; n <= 26; n++) {
    const isEnd = n === 26;
    pushSt(`C${n}`, 'C', n, cikarangEastNames[n], 1220, 660 + (n - 15) * 64, 'cikarang', {
      borderColor: isEnd ? '#1e1b4b' : '#0ea5e9',
      solidDefault: isEnd,
    });
  }

  const tangNames = {
    1: 'Duri', 2: 'Grogol', 3: 'Pesing', 4: 'Taman Kota', 5: 'Bojong Indah',
    6: 'Rawa Buaya', 7: 'Kalideres', 8: 'Poris', 9: 'Batu Ceper', 10: 'Tanah Tinggi', 11: 'Tangerang',
  };
  for (let n = 1; n <= 11; n++) pushSt(`T${n}`, 'T', n, tangNames[n], 420, 580 - (n - 1) * 64, 'tangerang', { isHub: n === 1 });

  const rangkasNames = {
    1: 'Tanah Abang', 2: 'Palmerah', 3: 'Kebayoran', 4: 'Pondok Ranji', 5: 'Jurang Mangu',
    6: 'Sudimara', 7: 'Rawa Buntu', 8: 'Serpong', 9: 'Cisauk', 10: 'Cicayur',
    11: 'Parung Panjang', 12: 'Cilejit', 13: 'Daru', 14: 'Tenjo', 15: 'Tigaraksa',
    16: 'Cikoya', 17: 'Maja', 18: 'Citeras', 19: 'Karangantu', 20: 'Tanjung Barat',
  };
  for (let n = 1; n <= 20; n++) pushSt(`R${n}`, 'R', n, rangkasNames[n], 420, 660 + (n - 1) * 64, 'rangkas', { isHub: n === 1 });
  pushSt('R21', 'R', 21, 'Citeras Barat', 314, 1920, 'rangkas', { labelPos: 'top' });
  pushSt('R22', 'R', 22, 'Rangkasbitung', 206, 1920, 'rangkas', { isHub: true, hideLabel: true });

  const merakNames = {
    1: 'Rangkasbitung', 2: 'Jambu Baru', 3: 'Catang', 4: 'Cikeusal', 5: 'Walantaka',
    6: 'Serang', 7: 'Karangantu', 8: 'Tonjong Baru', 9: 'Cilegon', 10: 'Krenceng', 11: 'Merak',
  };
  for (let n = 1; n <= 11; n++) pushSt(`LM${n}`, 'LM', n, merakNames[n], 180, 1920 - (n - 1) * 64, 'merak', { isHub: n === 1 });

  const routes = [
    { id: 'bogor-main', color: '#ef4444', width: 5, d: 'M 708 240 L 820 240 L 930 276 L 930 1748', trains: 4, speed: 20 },
    { id: 'bogor-nambo', color: '#ef4444', width: 5, d: 'M 930 1492 L 1100 1540 L 1100 1732', trains: 1, speed: 15 },
    { id: 'cikarang-loop', color: '#0ea5e9', width: 5, d: 'M 446 660 L 1220 660 L 1220 276 L 1100 160 L 550 160 L 550 540 L 446 580 L 446 660', trains: 4, speed: 22 },
    { id: 'cikarang-east', color: '#0ea5e9', width: 5, d: 'M 1220 660 L 1220 1364', trains: 2, speed: 17 },
    { id: 'priok-line', color: '#ec4899', width: 5, d: 'M 682 240 L 682 160 L 830 88 L 1110 88', trains: 1, speed: 15 },
    { id: 'tangerang-line', color: '#d97706', width: 5, d: 'M 420 580 L 420 -60', trains: 2, speed: 17 },
    { id: 'rangkas-line', color: '#84cc16', width: 5, d: 'M 420 660 L 420 1876 L 314 1920 L 206 1920', trains: 3, speed: 20 },
    { id: 'merak-line', color: '#15803d', width: 5, d: 'M 180 1920 L 180 1280', trains: 2, speed: 15 },
  ];

  const hubs = [
    { x: 667, y: 143, w: 56, h: 34 },
    { x: 667, y: 223, w: 56, h: 34 },
    { x: 405, y: 563, w: 56, h: 34 },
    { x: 405, y: 643, w: 56, h: 34 },
    { x: 915, y: 643, w: 56, h: 34 },
    { x: 165, y: 1903, w: 56, h: 34 },
  ];

  return { stations, routes, hubs };
}

document.addEventListener('DOMContentLoaded', () => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const { stations, routes, hubs } = buildNetworkData();

  const mapLayer = document.getElementById('map-layer');
  const viewport = document.getElementById('map-viewport');
  const mapWorld = document.getElementById('map-world');
  const layerLines = document.getElementById('layer-lines');
  const layerHubs = document.getElementById('layer-hubs');
  const layerStations = document.getElementById('layer-stations');
  const layerTrains = document.getElementById('layer-trains');
  const layerSelection = document.getElementById('layer-selection');

  const bgScene = document.getElementById('bg-scene');
  const cardOverview = document.getElementById('card-overview');
  const cardStation = document.getElementById('card-station');
  const csName = document.getElementById('cs-name');
  const csCode = document.getElementById('cs-code');
  const csRoute = document.getElementById('cs-route');
  const csSwatch = document.getElementById('cs-swatch');
  const csLineName = document.getElementById('cs-line-name');
  const csTrainsCount = document.getElementById('cs-trains-count');


  const cam = { x: 0, y: 0, scale: 1, targetX: 0, targetY: 0, targetScale: 1 };
  let selectedId = null, isPanning = false, panMoved = false, panStart = { x: 0, y: 0 };

  const computeOverviewTransform = () => {
    const vw = viewport.clientWidth || 1000, vh = viewport.clientHeight || 720;
    const s = Math.min((vw * 0.86) / 1220, (vh * 0.92) / 2060);
    return { scale: s, x: vw * 0.54 - 670 * s, y: vh * 0.5 - 940 * s };
  };
  const resetCamera = () => {
    const ov = computeOverviewTransform();
    cam.targetScale = ov.scale; cam.targetX = ov.x; cam.targetY = ov.y;
  };
  const initOv = computeOverviewTransform();
  cam.x = cam.targetX = initOv.x; cam.y = cam.targetY = initOv.y; cam.scale = cam.targetScale = initOv.scale;

  const trainTrackers = [];
  routes.forEach((r) => {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', r.d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', r.color);
    p.setAttribute('stroke-width', r.width); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    layerLines.appendChild(p);
    const totalLen = p.getTotalLength();
    for (let i = 0; i < r.trains; i++) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('filter', 'url(#train-shadow)');
      const body = document.createElementNS(SVG_NS, 'rect');
      body.setAttribute('x', -9); body.setAttribute('y', -5); body.setAttribute('width', 18); body.setAttribute('height', 10);
      body.setAttribute('rx', 3); body.setAttribute('fill', '#ffffff'); body.setAttribute('stroke', r.color); body.setAttribute('stroke-width', 1.8);
      const stripe = document.createElementNS(SVG_NS, 'rect');
      stripe.setAttribute('x', -4.5); stripe.setAttribute('y', -1.8); stripe.setAttribute('width', 9); stripe.setAttribute('height', 3.6);
      stripe.setAttribute('rx', 1); stripe.setAttribute('fill', r.color);
      g.appendChild(body); g.appendChild(stripe); layerTrains.appendChild(g);
      trainTrackers.push({ pathEl: p, len: totalLen, dist: (i / r.trains) * totalLen, dir: i % 2 === 0 ? 1 : -1, speed: r.speed, el: g });
    }
  });

  hubs.forEach((h) => {
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', h.x); rect.setAttribute('y', h.y); rect.setAttribute('width', h.w); rect.setAttribute('height', h.h);
    rect.setAttribute('rx', 8); rect.setAttribute('fill', '#ffffff'); rect.setAttribute('stroke', '#111827'); rect.setAttribute('stroke-width', 2.2);
    layerHubs.appendChild(rect);
  });

  const stationElements = {};
  stations.forEach((st) => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'station-group');
    g.setAttribute('opacity', st.faded ? '0.48' : '1');

    const box = document.createElementNS(SVG_NS, 'rect');
    box.setAttribute('class', 'station-box');
    box.setAttribute('x', st.x - 11); box.setAttribute('y', st.y - 13);
    box.setAttribute('width', 22); box.setAttribute('height', 26); box.setAttribute('rx', 5);
    box.setAttribute('fill', st.solidDefault ? st.borderColor : '#ffffff');
    box.setAttribute('stroke', st.borderColor); box.setAttribute('stroke-width', 2.2);

    const tPrefix = document.createElementNS(SVG_NS, 'text');
    tPrefix.setAttribute('x', st.x); tPrefix.setAttribute('y', st.y - 2); tPrefix.setAttribute('text-anchor', 'middle');
    tPrefix.setAttribute('font-size', '8.5'); tPrefix.setAttribute('font-weight', '700');
    tPrefix.setAttribute('fill', st.solidDefault ? '#ffffff' : '#111827'); tPrefix.textContent = st.prefix;

    const tNum = document.createElementNS(SVG_NS, 'text');
    tNum.setAttribute('x', st.x); tNum.setAttribute('y', st.y + 8); tNum.setAttribute('text-anchor', 'middle');
    tNum.setAttribute('font-size', '9'); tNum.setAttribute('font-weight', '700');
    tNum.setAttribute('fill', st.solidDefault ? '#ffffff' : '#111827'); tNum.textContent = st.num;

    let labelEl = null;
    if (!st.hideLabel) {
      labelEl = document.createElementNS(SVG_NS, 'text');
      labelEl.setAttribute('class', `station-left-name ${st.faded ? 'faded' : ''}`);
      labelEl.setAttribute('filter', 'url(#label-shadow)');
      if (st.labelPos === 'top') {
        labelEl.setAttribute('x', st.x);
        labelEl.setAttribute('y', st.y - 25);
        labelEl.setAttribute('text-anchor', 'middle');
      } else {
        const labelX = st.isHub ? st.x - 27 : st.x - 23;
        labelEl.setAttribute('x', labelX);
        labelEl.setAttribute('y', st.y + 3.5);
        labelEl.setAttribute('text-anchor', 'end');
      }
      labelEl.textContent = st.name;
    }

    g.appendChild(box); g.appendChild(tPrefix); g.appendChild(tNum);
    if (labelEl) g.appendChild(labelEl);
    layerStations.appendChild(g);

    g.addEventListener('click', (e) => { if (!panMoved) { e.stopPropagation(); selectStation(st); } });
    stationElements[st.id] = { st, box, tPrefix, tNum, labelEl };
  });

  const dashedOrbit = document.createElementNS(SVG_NS, 'rect');
  dashedOrbit.setAttribute('class', 'dashed-orbit hidden');
  dashedOrbit.setAttribute('width', 32); dashedOrbit.setAttribute('height', 36); dashedOrbit.setAttribute('rx', 8);
  layerSelection.appendChild(dashedOrbit);

  const updateStationVisuals = () => {
    Object.values(stationElements).forEach(({ st, box, tPrefix, tNum, labelEl }) => {
      const isSelected = st.id === selectedId, isFilled = isSelected || st.solidDefault;
      box.setAttribute('fill', isFilled ? st.color : '#ffffff');
      tPrefix.setAttribute('fill', isFilled ? '#ffffff' : '#111827');
      tNum.setAttribute('fill', isFilled ? '#ffffff' : '#111827');
      if (labelEl) labelEl.classList.toggle('active', isSelected);
    });
    if (selectedId && stationElements[selectedId]) {
      const { st } = stationElements[selectedId];
      dashedOrbit.setAttribute('x', st.x - 16); dashedOrbit.setAttribute('y', st.y - 18);
      dashedOrbit.setAttribute('stroke', st.color); dashedOrbit.classList.remove('hidden');
    } else { dashedOrbit.classList.add('hidden'); }
  };

  const selectStation = (st) => {
    selectedId = st.id;
    const vw = viewport.clientWidth || 1000, vh = viewport.clientHeight || 720;
    const targetZoom = Math.max(1.25, Math.min(1.85, cam.targetScale > 1.2 ? cam.targetScale : 1.4));
    cam.targetScale = targetZoom; cam.targetX = vw * 0.54 - st.x * targetZoom; cam.targetY = vh * 0.5 - st.y * targetZoom;

    const meta = LINE_META[st.line];
    cardOverview.classList.add('hidden'); cardStation.classList.remove('hidden');
    csName.textContent = st.name; csCode.textContent = st.code; csRoute.textContent = meta.route;
    csSwatch.style.background = meta.color; csLineName.textContent = meta.name; csTrainsCount.textContent = meta.count;
    updateStationVisuals();
    if (window.KRLSchedule) window.KRLSchedule.focusStation(st);
  };

  const clearSelection = () => {
    selectedId = null; cardStation.classList.add('hidden'); cardOverview.classList.remove('hidden');
    resetCamera(); updateStationVisuals();
  };

  viewport.addEventListener('pointerdown', (e) => { isPanning = true; panMoved = false; panStart = { x: e.clientX, y: e.clientY }; viewport.classList.add('dragging'); });
  window.addEventListener('pointermove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - panStart.x, dy = e.clientY - panStart.y;
    if (Math.hypot(dx, dy) > 3) panMoved = true;
    cam.targetX += dx; cam.targetY += dy; panStart = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('pointerup', () => { isPanning = false; viewport.classList.remove('dragging'); });

  const zoomAt = (factor, clientX, clientY) => {
    const rect = viewport.getBoundingClientRect(), mx = cx(clientX, rect), my = cy(clientY, rect);
    const nextScale = Math.max(0.25, Math.min(3.2, cam.targetScale * factor)), ratio = nextScale / cam.targetScale;
    cam.targetX = mx - (mx - cam.targetX) * ratio; cam.targetY = my - (my - cam.targetY) * ratio; cam.targetScale = nextScale;
  };
  function cx(v, r) { return v - r.left; }
  function cy(v, r) { return v - r.top; }
  viewport.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.14 : 0.88, e.clientX, e.clientY); }, { passive: false });

  document.getElementById('btn-zoom-in').addEventListener('click', () => { const r = viewport.getBoundingClientRect(); zoomAt(1.25, r.left + r.width * 0.5, r.top + r.height * 0.5); });
  document.getElementById('btn-zoom-out').addEventListener('click', () => { const r = viewport.getBoundingClientRect(); zoomAt(0.8, r.left + r.width * 0.5, r.top + r.height * 0.5); });
  document.getElementById('btn-zoom-reset').addEventListener('click', clearSelection);
  document.getElementById('btn-clear-sel').addEventListener('click', clearSelection);

  window.addEventListener('resize', () => { if (!selectedId) resetCamera(); });

  let lastT = performance.now();
  const animateMap = (now) => {
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    const ease = isPanning ? 0.45 : Math.min(1, dt * 8);
    cam.x += (cam.targetX - cam.x) * ease; cam.y += (cam.targetY - cam.y) * ease; cam.scale += (cam.targetScale - cam.scale) * ease;
    mapWorld.setAttribute('transform', `translate(${cam.x.toFixed(2)}, ${cam.y.toFixed(2)}) scale(${cam.scale.toFixed(4)})`);
    // background parallax: bergerak 35% dari kamera, zoom diredam
    bgScene.style.setProperty('--bx', `${(cam.x * 0.35).toFixed(1)}px`);
    bgScene.style.setProperty('--by', `${(cam.y * 0.35).toFixed(1)}px`);
    bgScene.style.setProperty('--bs', (1 + (cam.scale - 1) * 0.25).toFixed(3));
    for (const tr of trainTrackers) {
      tr.dist += tr.dir * tr.speed * dt;
      if (tr.dist >= tr.len) { tr.dist = tr.len; tr.dir = -1; } else if (tr.dist <= 0) { tr.dist = 0; tr.dir = 1; }
      const p1 = tr.pathEl.getPointAtLength(tr.dist), p2 = tr.pathEl.getPointAtLength(Math.max(0, Math.min(tr.len, tr.dist + tr.dir * 2)));
      const deg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
      tr.el.setAttribute('transform', `translate(${p1.x.toFixed(1)}, ${p1.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
    }
    requestAnimationFrame(animateMap);
  };
  requestAnimationFrame(animateMap);
});