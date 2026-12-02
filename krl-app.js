/**
 * The Commuter Jabodetabek — Interactive Schematic Map + Freemove + 2D Isometric Side-View Station
 * - 12px gap between station names and blocks (top labels on horizontal lines)
 * - 4px uniform padding on 2-block transit hubs
 * - White halo + soft drop shadow on station labels
 * - Slow miniature drop-shadow trains gliding underneath station blocks
 * - 2D Isometric Side-View Station Diorama with 3 distinct train models (Classic, Streamline, Lokal Hood)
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

/**
 * 2D Isometric Side-View Station Preview Engine
 * Uses clean parallel axonometric/isometric side projection (no 3D perspective distortion):
 * - X runs horizontally (Train moves Right -> Left)
 * - Y runs vertically
 * - Z extrudes cleanly up-right for isometric roof, front nose, and platform depth
 */
class Iso2DStationScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stationName = 'Bogor';
    this.stationCode = 'B 26';
    this.accentHex = '#ef4444';
    this.trainStyle = 'classic'; // 'classic' | 'streamline' | 'diesel'
    this.isHub = false;

    this.trainX = 24;
    this.trainVel = 10;
    this.phase = 'arriving'; // 'arriving' | 'stopped' | 'departing'
    this.stopTimer = 0;
    this.doorOpen = 0;
    this.time = 0;
    this.smokePuffs = [];
    this.smokeTimer = 0;

    this.active = false;
    this.rafId = null;
    this.lastTime = 0;
    this.onPhaseChange = null;

    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  setStation(st) {
    this.stationName = st.name;
    this.stationCode = st.code;
    this.accentHex = st.color;
    this.isHub = st.isHub;
    this.trainStyle = LINE_META[st.line]?.defaultTrain || 'classic';
    this.replayArrival();
  }

  setTrainStyle(style) {
    this.trainStyle = style;
    this.smokePuffs = [];
  }

  replayArrival() {
    this.trainX = 23;
    this.trainVel = 9.5;
    this.phase = 'arriving';
    this.stopTimer = 0;
    this.doorOpen = 0;
    this.smokePuffs = [];
    if (this.onPhaseChange) this.onPhaseChange(this.phase);
  }

  departNow() {
    if (this.phase === 'stopped') {
      this.phase = 'departing';
      this.doorOpen = 0;
      this.trainVel = 0.4;
      if (this.onPhaseChange) this.onPhaseChange(this.phase);
    }
  }

  setActive(active) {
    this.active = active;
    if (active && !this.rafId) {
      this.lastTime = performance.now();
      const tick = (now) => {
        if (!this.active) {
          this.rafId = null;
          return;
        }
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;
        this.update(dt);
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, Math.floor(rect.width));
    this.height = Math.max(220, Math.floor(rect.height));
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  update(dt) {
    this.time += dt;
    const stopTargetX = -5.8;

    if (this.phase === 'arriving') {
      const dist = this.trainX - stopTargetX;
      if (dist <= 0.04) {
        this.trainX = stopTargetX;
        this.trainVel = 0;
        this.phase = 'stopped';
        this.stopTimer = 0;
        if (this.onPhaseChange) this.onPhaseChange(this.phase);
      } else {
        const tv = Math.max(0.8, Math.min(10.0, dist * 0.88));
        this.trainVel += (tv - this.trainVel) * Math.min(1, dt * 5);
        this.trainX -= this.trainVel * dt;
      }
    } else if (this.phase === 'stopped') {
      this.stopTimer += dt;
      if (this.stopTimer > 0.35 && this.stopTimer < 3.6) {
        this.doorOpen = Math.min(1, this.doorOpen + dt * 3.8);
      } else if (this.stopTimer >= 3.6) {
        this.doorOpen = Math.max(0, this.doorOpen - dt * 3.8);
      }
      if (this.stopTimer >= 4.4) {
        this.phase = 'departing';
        this.trainVel = 0.25;
        if (this.onPhaseChange) this.onPhaseChange(this.phase);
      }
    } else if (this.phase === 'departing') {
      this.doorOpen = Math.max(0, this.doorOpen - dt * 5);
      this.trainVel = Math.min(12.5, this.trainVel + dt * 4.0);
      this.trainX -= this.trainVel * dt;
      if (this.trainX < -28) {
        this.replayArrival();
      }
    }

    // Smoke puffs for diesel hood locomotive
    if (this.trainStyle === 'diesel') {
      this.smokeTimer += dt;
      if (this.smokeTimer > (this.phase === 'stopped' ? 0.35 : 0.14)) {
        this.smokeTimer = 0;
        this.smokePuffs.push({
          x: this.trainX - 0.65,
          y: 2.35,
          z: 0.5,
          r: 0.14,
          life: 0,
          maxLife: 1.0,
        });
      }
    }
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const p = this.smokePuffs[i];
      p.life += dt;
      p.x += (this.phase === 'stopped' ? 0.3 : 1.8) * dt;
      p.y += 0.9 * dt;
      p.r += 0.28 * dt;
      if (p.life >= p.maxLife) this.smokePuffs.splice(i, 1);
    }
  }

  // Isometric 2D side projection:
  // x: along track (right +), y: height (up +), z: depth (toward viewer +, into platform -)
  _iso(x, y, z, scale, cx, cy) {
    return {
      x: cx + (x - z * 0.52) * scale,
      y: cy - (y - z * 0.32) * scale,
    };
  }

  _poly(pts, fill, stroke = null, lineWidth = 1.2) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }

  // Draw an axis-aligned 2D Isometric Prism (showing Front +Z side, Left -X end, and Top +Y face)
  _isoBox(x0, x1, y0, y1, z0, z1, colors, proj, stroke = 'rgba(15,23,42,0.16)') {
    // x0 < x1, y0 < y1, z0 (back) < z1 (front)
    // Left face (-X at x0)
    if (colors.left) {
      this._poly([
        proj(x0, y0, z1),
        proj(x0, y0, z0),
        proj(x0, y1, z0),
        proj(x0, y1, z1),
      ], colors.left, stroke, 1);
    }
    // Front side (+Z at z1)
    if (colors.side) {
      this._poly([
        proj(x0, y0, z1),
        proj(x1, y0, z1),
        proj(x1, y1, z1),
        proj(x0, y1, z1),
      ], colors.side, stroke, 1);
    }
    // Top roof (+Y at y1)
    if (colors.top) {
      this._poly([
        proj(x0, y1, z1),
        proj(x1, y1, z1),
        proj(x1, y1, z0),
        proj(x0, y1, z0),
      ], colors.top, stroke, 1);
    }
  }

  _drawWheel(wx, wy, wz, radius, angle, proj, scale, accent) {
    const ctx = this.ctx;
    const c = proj(wx, wy, wz);
    const rPx = radius * scale;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    // Inner hub & rotating spokes
    ctx.rotate(angle);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(-rPx * 0.68, 0);
      ctx.lineTo(rPx * 0.68, 0);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, rPx * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const scale = Math.min(w / 24, h / 9.2);
    const cx = w * 0.5;
    const cy = h * 0.68;
    const proj = (x, y, z) => this._iso(x, y, z, scale, cx, cy);

    // 1. Warm Editorial Sky & Subtle Skyline Silhouette
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f3f0e8');
    bg.addColorStop(1, '#fdfbf7');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Minimal geometric city silhouettes in background
    ctx.fillStyle = '#ebe6dc';
    const buildings = [
      [-11, 4.4, 1.8], [-8.8, 5.6, 1.5], [-6.8, 3.8, 2.0], [-4.2, 6.2, 1.6],
      [-2.1, 4.9, 1.7], [1.2, 5.8, 1.9], [3.6, 4.5, 1.5], [6.0, 6.4, 1.8], [8.5, 4.7, 2.1],
    ];
    buildings.forEach(([bx, bh, bw]) => {
      const pBL = proj(bx, 0.4, -4.5);
      const pTR = proj(bx + bw, bh, -4.5);
      ctx.fillRect(pBL.x, pTR.y, pTR.x - pBL.x, pBL.y - pTR.y);
    });

    // 2. Isometric Station Platform (behind tracks: z from -3.1 to -0.9)
    this._isoBox(-9.5, 9.5, -0.15, 0.55, -3.1, -0.9, {
      left: '#cbd5e1',
      side: '#e2e8f0',
      top: '#f1f5f9',
    }, proj, 'rgba(51,65,85,0.22)');

    // Yellow safety tactile edge strip on platform top
    this._poly([
      proj(-9.3, 0.555, -0.96),
      proj(9.3, 0.555, -0.96),
      proj(9.3, 0.555, -1.1),
      proj(-9.3, 0.555, -1.1),
    ], '#facc15', 'rgba(202,138,4,0.35)', 0.8);

    // Platform bench & digital departure totem
    this._isoBox(-6.2, -4.6, 0.55, 0.85, -2.55, -2.05, {
      left: '#b45309', side: '#d97706', top: '#f59e0b',
    }, proj);
    this._isoBox(5.4, 5.85, 0.55, 2.1, -2.2, -1.9, {
      left: '#1e293b', side: '#334155', top: '#475569',
    }, proj);

    // Waiting minimalist commuters on platform
    [[-3.6, '#ef4444'], [-1.8, '#0ea5e9'], [2.2, '#f59e0b'], [3.9, '#10b981']].forEach(([px, shirt]) => {
      this._isoBox(px - 0.14, px + 0.14, 0.56, 1.15, -1.65, -1.45, {
        left: shirt, side: shirt, top: shirt,
      }, proj, 'rgba(15,23,42,0.2)');
      const hc = proj(px, 1.32, -1.55);
      ctx.beginPath();
      ctx.arc(hc.x, hc.y, 0.13 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#fde68a';
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.2)';
      ctx.stroke();
    });

    // 3. Track Ballast, Sleepers & Dual Rails (z = 0 to 1.0)
    this._isoBox(-18, 18, -0.2, 0.0, -0.5, 1.35, {
      left: '#94a3b8', side: '#cbd5e1', top: '#e2e8f0',
    }, proj, 'rgba(71,85,105,0.15)');

    for (let sx = -15; sx <= 15; sx += 0.72) {
      this._poly([
        proj(sx - 0.1, 0.01, 1.1),
        proj(sx + 0.1, 0.01, 1.1),
        proj(sx + 0.1, 0.01, -0.15),
        proj(sx - 0.1, 0.01, -0.15),
      ], '#94a3b8');
    }

    // Twin Isometric Steel Rails
    [-0.02, 0.95].forEach((rz) => {
      this._isoBox(-18, 18, 0.01, 0.09, rz - 0.04, rz + 0.04, {
        side: '#64748b', top: '#cbd5e1',
      }, proj, 'rgba(15,23,42,0.18)');
    });

    // 4. TRAIN MODEL (Moving Right -> Left, Lead Nose at trainX)
    const tx = this.trainX;
    const wheelAngle = -tx / 0.25;
    const accent = this.accentHex;
    const bounce = this.phase === 'stopped' ? 0 : Math.sin(this.time * 11) * 0.012;
    const baseY = 0.3 + bounce;

    // Soft drop shadow on tracks underneath the 3-car train
    this._poly([
      proj(tx - 2.3, 0.02, 1.12),
      proj(tx + 12.9, 0.02, 1.12),
      proj(tx + 12.9, 0.02, -0.08),
      proj(tx - 2.3, 0.02, -0.08),
    ], 'rgba(15, 23, 42, 0.16)');

    const drawCoach = (cx, isLead, isTail) => {
      const len = 4.95;
      const xL = cx - len * 0.5;
      const xR = cx + len * 0.5;
      const z0 = -0.05;
      const z1 = 1.05;

      // Wheels first (behind skirt slightly)
      for (const wx of [cx - 1.65, cx - 1.0, cx + 1.0, cx + 1.65]) {
        this._drawWheel(wx, 0.27, z1 - 0.04, 0.21, wheelAngle, proj, scale, accent);
      }

      // Underframe Skirt
      this._isoBox(xL + 0.1, xR - 0.1, baseY - 0.08, baseY + 0.16, z0 + 0.05, z1 - 0.05, {
        left: '#1e293b', side: '#334155', top: '#475569',
      }, proj);

      if (isLead && this.trainStyle === 'streamline') {
        // --- SHAPE 2: AERODYNAMIC STREAMLINE COMMUTER ---
        // Tapered sloped nose section (xL - 0.45 to xL + 1.35)
        const noseTip = xL - 0.48;
        const noseJoin = xL + 1.35;
        // Main rear cabin
        this._isoBox(noseJoin, xR, baseY + 0.16, baseY + 1.48, z0, z1, {
          left: '#cbd5e1', side: '#ffffff', top: '#e2e8f0',
        }, proj, 'rgba(15,23,42,0.22)');

        // Sleek curved sloped nose polygon (Front side +Z, Top sloped hood, Left nose face)
        this._poly([
          proj(noseTip, baseY + 0.16, z1),
          proj(noseJoin, baseY + 0.16, z1),
          proj(noseJoin, baseY + 1.48, z1),
          proj(noseTip + 0.65, baseY + 1.42, z1),
          proj(noseTip, baseY + 0.55, z1),
        ], '#ffffff', 'rgba(15,23,42,0.22)', 1);

        // Sleek sloped windshield & nose hood (showing isometric depth)
        this._poly([
          proj(noseTip, baseY + 0.55, z1),
          proj(noseTip + 0.65, baseY + 1.42, z1),
          proj(noseTip + 0.65, baseY + 1.42, z0),
          proj(noseTip, baseY + 0.55, z0),
        ], '#1e293b', 'rgba(15,23,42,0.3)', 1);

        // Nose front bumper face
        this._poly([
          proj(noseTip, baseY + 0.16, z1),
          proj(noseTip, baseY + 0.55, z1),
          proj(noseTip, baseY + 0.55, z0),
          proj(noseTip, baseY + 0.16, z0),
        ], accent, 'rgba(15,23,42,0.25)', 1);

        // Streamlined roof cap
        this._poly([
          proj(noseTip + 0.65, baseY + 1.42, z1),
          proj(noseJoin, baseY + 1.48, z1),
          proj(noseJoin, baseY + 1.48, z0),
          proj(noseTip + 0.65, baseY + 1.42, z0),
        ], '#e2e8f0', 'rgba(15,23,42,0.2)', 1);

        // Swept LED accent stripe on nose
        this._poly([
          proj(noseTip, baseY + 0.34, z1),
          proj(noseJoin, baseY + 0.42, z1),
          proj(noseJoin, baseY + 0.62, z1),
          proj(noseTip, baseY + 0.48, z1),
        ], accent);

        // Side cockpit window
        this._poly([
          proj(noseTip + 0.55, baseY + 0.78, z1),
          proj(noseJoin - 0.15, baseY + 0.78, z1),
          proj(noseJoin - 0.15, baseY + 1.24, z1),
          proj(noseTip + 0.85, baseY + 1.24, z1),
        ], '#334155');
      } else if (isLead && this.trainStyle === 'diesel') {
        // --- SHAPE 3: LOKAL LONG-HOOD DIESEL LOCOMOTIVE ---
        const hoodEnd = xL + 1.45;
        // Lower long nose hood
        this._isoBox(xL - 0.2, hoodEnd, baseY + 0.16, baseY + 1.08, z0 + 0.08, z1 - 0.08, {
          left: accent, side: '#fef3c7', top: '#fde68a',
        }, proj, 'rgba(15,23,42,0.24)');
        // Nose hazard stripe
        this._poly([
          proj(xL - 0.2, baseY + 0.16, z1 - 0.08),
          proj(xL - 0.2, baseY + 0.42, z1 - 0.08),
          proj(xL - 0.2, baseY + 0.42, z0 + 0.08),
          proj(xL - 0.2, baseY + 0.16, z0 + 0.08),
        ], '#facc15', 'rgba(15,23,42,0.3)', 1);
        // Raised Driver Cab & Engine Rear
        this._isoBox(hoodEnd, xR, baseY + 0.16, baseY + 1.62, z0, z1, {
          left: '#1e293b', side: '#f8fafc', top: '#cbd5e1',
        }, proj, 'rgba(15,23,42,0.22)');
        // Twin front cab windows above hood
        this._poly([
          proj(hoodEnd, baseY + 1.16, z1 - 0.12),
          proj(hoodEnd, baseY + 1.48, z1 - 0.12),
          proj(hoodEnd, baseY + 1.48, z0 + 0.12),
          proj(hoodEnd, baseY + 1.16, z0 + 0.12),
        ], '#38bdf8', '#0f172a', 1);
        // Exhaust smokestack
        this._isoBox(xL + 0.85, xL + 1.08, baseY + 1.08, baseY + 1.32, 0.42, 0.58, {
          left: '#1e293b', side: '#334155', top: '#0f172a',
        }, proj);
        // Side stripe
        this._poly([
          proj(hoodEnd, baseY + 0.35, z1),
          proj(xR, baseY + 0.35, z1),
          proj(xR, baseY + 0.62, z1),
          proj(hoodEnd, baseY + 0.62, z1),
        ], accent);
      } else {
        // --- SHAPE 1: CLASSIC BOXY KRL COMMUTER (or Passenger Coach) ---
        this._isoBox(xL, xR, baseY + 0.16, baseY + 1.48, z0, z1, {
          left: isLead ? '#f8fafc' : '#cbd5e1',
          side: '#ffffff',
          top: '#e2e8f0',
        }, proj, 'rgba(15,23,42,0.22)');

        // Bold Line Livery Stripe on side
        this._poly([
          proj(xL, baseY + 0.38, z1),
          proj(xR, baseY + 0.38, z1),
          proj(xR, baseY + 0.6, z1),
          proj(xL, baseY + 0.6, z1),
        ], accent);

        if (isLead) {
          // Iconic Commuter Yellow/Orange Warning Front Mask
          this._poly([
            proj(xL, baseY + 0.16, z1),
            proj(xL, baseY + 0.62, z1),
            proj(xL, baseY + 0.62, z0),
            proj(xL, baseY + 0.16, z0),
          ], '#facc15', 'rgba(15,23,42,0.22)', 1);
          // Red lower front stripe
          this._poly([
            proj(xL, baseY + 0.16, z1),
            proj(xL, baseY + 0.32, z1),
            proj(xL, baseY + 0.32, z0),
            proj(xL, baseY + 0.16, z0),
          ], accent);
          // Twin Cab Front Windshields
          this._poly([
            proj(xL, baseY + 0.78, z1 - 0.12),
            proj(xL, baseY + 1.24, z1 - 0.12),
            proj(xL, baseY + 1.24, 0.56),
            proj(xL, baseY + 0.78, 0.56),
          ], '#1e293b');
          this._poly([
            proj(xL, baseY + 0.78, 0.44),
            proj(xL, baseY + 1.24, 0.44),
            proj(xL, baseY + 1.24, z0 + 0.12),
            proj(xL, baseY + 0.78, z0 + 0.12),
          ], '#1e293b');
          // Destination LED strip
          this._poly([
            proj(xL, baseY + 1.3, 0.75),
            proj(xL, baseY + 1.4, 0.75),
            proj(xL, baseY + 1.4, 0.25),
            proj(xL, baseY + 1.3, 0.25),
          ], '#fb923c');
        }
      }

      // Roof AC Pods (on electric KRL / passenger cars)
      if (!(isLead && this.trainStyle === 'diesel')) {
        for (const ax of [cx - 1.1, cx + 0.9]) {
          this._isoBox(ax - 0.45, ax + 0.45, baseY + 1.48, baseY + 1.62, 0.18, 0.82, {
            left: '#94a3b8', side: '#cbd5e1', top: '#f1f5f9',
          }, proj);
        }
      }

      // Pantograph on middle coach (electric styles)
      if (!isLead && !isTail && this.trainStyle !== 'diesel') {
        const pBase = proj(cx, baseY + 1.48, 0.5);
        const pMidL = proj(cx - 0.32, baseY + 1.78, 0.5);
        const pMidR = proj(cx + 0.32, baseY + 1.78, 0.5);
        const pTop = proj(cx, baseY + 2.02, 0.5);
        const pWireL = proj(cx - 0.35, baseY + 2.02, 0.5);
        const pWireR = proj(cx + 0.35, baseY + 2.02, 0.5);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pBase.x, pBase.y); ctx.lineTo(pMidL.x, pMidL.y); ctx.lineTo(pTop.x, pTop.y);
        ctx.moveTo(pBase.x, pBase.y); ctx.lineTo(pMidR.x, pMidR.y); ctx.lineTo(pTop.x, pTop.y);
        ctx.moveTo(pWireL.x, pWireL.y); ctx.lineTo(pWireR.x, pWireR.y);
        ctx.stroke();
      }

      // Side Windows & Animated Sliding Doors (for all coaches & non-hood sections)
      const isDieselLoco = isLead && this.trainStyle === 'diesel';
      if (!isDieselLoco) {
        const doorXs = isLead ? [cx - 0.45, cx + 1.25] : [cx - 1.5, cx + 0.0, cx + 1.5];
        const shift = this.doorOpen * 0.2;

        for (const dx of doorXs) {
          if (this.doorOpen > 0.04) {
            // Warm lit interior doorway when open
            this._poly([
              proj(dx - 0.28, baseY + 0.24, z1),
              proj(dx + 0.28, baseY + 0.24, z1),
              proj(dx + 0.28, baseY + 1.26, z1),
              proj(dx - 0.28, baseY + 1.26, z1),
            ], '#fef08a');
          }
          // Left & Right sliding door panels
          this._poly([
            proj(dx - 0.28 - shift, baseY + 0.24, z1),
            proj(dx - 0.01 - shift, baseY + 0.24, z1),
            proj(dx - 0.01 - shift, baseY + 1.26, z1),
            proj(dx - 0.28 - shift, baseY + 1.26, z1),
          ], '#e2e8f0', '#64748b', 0.9);
          this._poly([
            proj(dx + 0.01 + shift, baseY + 0.24, z1),
            proj(dx + 0.28 + shift, baseY + 0.24, z1),
            proj(dx + 0.28 + shift, baseY + 1.26, z1),
            proj(dx + 0.01 + shift, baseY + 1.26, z1),
          ], '#e2e8f0', '#64748b', 0.9);
          // Door windows
          this._poly([
            proj(dx - 0.22 - shift, baseY + 0.78, z1),
            proj(dx - 0.06 - shift, baseY + 0.78, z1),
            proj(dx - 0.06 - shift, baseY + 1.15, z1),
            proj(dx - 0.22 - shift, baseY + 1.15, z1),
          ], '#334155');
          this._poly([
            proj(dx + 0.06 + shift, baseY + 0.78, z1),
            proj(dx + 0.22 + shift, baseY + 0.78, z1),
            proj(dx + 0.22 + shift, baseY + 1.15, z1),
            proj(dx + 0.06 + shift, baseY + 1.15, z1),
          ], '#334155');
        }

        const winXs = isLead ? [cx + 0.4, cx + 2.02] : [cx - 2.1, cx - 0.75, cx + 0.75, cx + 2.1];
        for (const wx of winXs) {
          const hw = Math.abs(wx - cx) > 1.8 ? 0.22 : 0.36;
          this._poly([
            proj(wx - hw, baseY + 0.76, z1),
            proj(wx + hw, baseY + 0.76, z1),
            proj(wx + hw, baseY + 1.2, z1),
            proj(wx - hw, baseY + 1.2, z1),
          ], '#334155', '#1e293b', 0.8);
        }
      }
    };

    // Draw 3-car consist (Lead + Mid + Tail)
    drawCoach(tx, true, false);
    this._isoBox(tx + 2.48, tx + 2.72, baseY + 0.22, baseY + 1.38, 0.08, 0.92, {
      side: '#334155', top: '#475569',
    }, proj);
    drawCoach(tx + 5.2, false, false);
    this._isoBox(tx + 7.68, tx + 7.92, baseY + 0.22, baseY + 1.38, 0.08, 0.92, {
      side: '#334155', top: '#475569',
    }, proj);
    drawCoach(tx + 10.4, false, true);

    // Smoke puffs (diesel mode)
    for (const p of this.smokePuffs) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      const sp = proj(p.x, p.y, p.z);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, p.r * scale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(148, 163, 184, ${alpha * 0.5})`;
      ctx.fill();
    }

    // 5. Foreground Isometric Station Canopy Pillars & Floating Roof (behind/above platform)
    for (const px of [-6.0, 0, 6.0]) {
      this._isoBox(px - 0.08, px + 0.08, 0.55, 2.75, -2.18, -2.02, {
        left: '#334155', side: '#475569',
      }, proj, 'rgba(15,23,42,0.2)');
    }
    this._isoBox(-8.2, 8.2, 2.75, 2.9, -3.25, -0.8, {
      left: '#cbd5e1', side: '#ffffff', top: '#f8fafc',
    }, proj, 'rgba(51,65,85,0.22)');

    // Canopy accent trim
    this._poly([
      proj(-8.2, 2.75, -0.8),
      proj(8.2, 2.75, -0.8),
      proj(8.2, 2.83, -0.8),
      proj(-8.2, 2.83, -0.8),
    ], accent);

    // Isometric Hanging Station Nameboard
    this._isoBox(-2.1, 2.1, 2.18, 2.66, -1.12, -1.04, {
      left: '#1e3a8a', side: '#1d4ed8', top: '#2563eb',
    }, proj, 'rgba(15,23,42,0.25)');
    const signCenter = proj(0, 2.42, -1.04);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.max(11, Math.round(scale * 0.34))}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.stationName.toUpperCase(), signCenter.x, signCenter.y);
  }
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

  const stationLayer = document.getElementById('station-layer');
  const scene = new Iso2DStationScene(document.getElementById('station-canvas'));
  const st3dCode = document.getElementById('st3d-code');
  const st3dName = document.getElementById('st3d-name');
  const st3dMeta = document.getElementById('st3d-meta');
  const st3dPhase = document.getElementById('st3d-phase');
  const btnDepart = document.getElementById('btn-depart-3d');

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

  const syncTrainPills = (style) => {
    document.querySelectorAll('[data-train]').forEach((b) => {
      b.classList.toggle('active', b.dataset.train === style);
    });
  };

  const selectStation = (st) => {
    const alreadySelected = selectedId === st.id;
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
    if (alreadySelected) enterStationView(st);
  };

  const clearSelection = () => {
    selectedId = null; cardStation.classList.add('hidden'); cardOverview.classList.remove('hidden');
    resetCamera(); updateStationVisuals();
  };

  const enterStationView = (st) => {
    const meta = LINE_META[st.line];
    st3dCode.textContent = st.code; st3dName.textContent = `Stasiun ${st.name}`;
    st3dMeta.textContent = `${meta.route} · ${st.isHub ? 'Stasiun Transit' : 'Peron 1'}`;
    scene.setStation(st);
    syncTrainPills(scene.trainStyle);
    scene.setActive(true);
    scene.resize();
    mapLayer.classList.add('dissolving'); stationLayer.classList.add('is-visible');
    document.getElementById('app-shell').classList.add('in-station');
  };

  const exitStationView = () => {
    stationLayer.classList.remove('is-visible'); mapLayer.classList.remove('dissolving');
    document.getElementById('app-shell').classList.remove('in-station');
    setTimeout(() => { if (!stationLayer.classList.contains('is-visible')) scene.setActive(false); }, 620);
  };

  scene.onPhaseChange = (phase) => {
    if (phase === 'arriving') { st3dPhase.textContent = 'Kereta Masuk Peron...'; st3dPhase.className = 'phase-pill arriving'; btnDepart.disabled = true; }
    else if (phase === 'stopped') { st3dPhase.textContent = 'Berhenti · Pintu Terbuka'; st3dPhase.className = 'phase-pill stopped'; btnDepart.disabled = false; }
    else { st3dPhase.textContent = 'Berangkat dari Peron'; st3dPhase.className = 'phase-pill departing'; btnDepart.disabled = true; }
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
  document.getElementById('btn-enter-3d').addEventListener('click', () => enterStationView(stations.find((s) => s.id === selectedId) || stations.find((s) => s.id === 'B26')));
  document.getElementById('btn-back-2d').addEventListener('click', exitStationView);
  document.getElementById('btn-replay-3d').addEventListener('click', () => scene.replayArrival());
  btnDepart.addEventListener('click', () => scene.departNow());

  document.querySelectorAll('[data-train]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncTrainPills(btn.dataset.train);
      scene.setTrainStyle(btn.dataset.train);
    });
  });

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