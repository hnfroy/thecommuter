/**
 * Jadwal kereta per stasiun + jam live (WIB)
 * Data: KRL_SCHEDULE (krl-schedule-data.js). Satu stasiun bisa dilewati beberapa jalur
 * (mis. Manggarai, Duri, Tanah Abang), jadi pencarian berdasarkan nama stasiun di semua jalur.
 */
(function () {
  const TZ = 'Asia/Jakarta';
  const LINE = {
    bogor: { name: 'Bogor', color: '#ef4444' },
    cikarang: { name: 'Cikarang', color: '#0ea5e9' },
    priok: { name: 'Tanjung Priok', color: '#ec4899' },
    tangerang: { name: 'Tangerang', color: '#d97706' },
    rangkas: { name: 'Rangkasbitung', color: '#84cc16' },
    merak: { name: 'Merak', color: '#15803d' },
  };
  const SHOW = 8;
  const $ = (id) => document.getElementById(id);
  const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
  const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const state = { key: 'manggarai', tab: 'all' };

  // indeks nama stasiun -> daftar (jalur, arah, posisi kolom)
  const index = {};
  Object.entries(KRL_SCHEDULE.lines).forEach(([line, dirs]) => {
    Object.entries(dirs).forEach(([dirId, d]) => {
      d.st.forEach(([, name], idx) => {
        const k = norm(name);
        (index[k] = index[k] || { name, hits: [] }).hits.push({ line, dirId, idx });
      });
    });
  });

  function jakartaNow() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', hour12: false })
      .formatToParts(new Date()).reduce((o, x) => ((o[x.type] = x.value), o), {});
    const h = parseInt(p.hour, 10) % 24, m = parseInt(p.minute, 10), s = parseInt(p.second, 10);
    return { h, m, s, min: h * 60 + m, weekend: p.weekday === 'Sat' || p.weekday === 'Sun' };
  }

  // semua kereta yang berhenti di stasiun tsb, urut jam
  function rowsFor(key, weekend) {
    const entry = index[key];
    if (!entry) return [];
    const out = [];
    entry.hits.forEach(({ line, dirId, idx }) => {
      const dir = KRL_SCHEDULE.lines[line][dirId];
      dir.tr.forEach(([no, weekdayOnly, note, row]) => {
        const t = row[idx];
        if (!t || (weekend && weekdayOnly)) return;
        let first = 0, last = row.length - 1;
        while (!row[first]) first++;
        while (!row[last]) last--;
        out.push({ t, line, dirId, tab: `${line}|${dirId}`, no: no.replace(/F$/, ''), note, from: dir.st[first][1], dest: dir.st[last][1], starts: first === idx, ends: last === idx });
      });
    });
    return out.sort((a, b) => a.t - b.t);
  }

  function tabsFor(key) {
    const entry = index[key];
    const multi = new Set(entry.hits.map((h) => h.line)).size > 1;
    const tabs = [{ id: 'all', label: 'Semua arah' }];
    entry.hits.forEach(({ line, dirId }) => {
      const d = KRL_SCHEDULE.lines[line][dirId];
      tabs.push({ id: `${line}|${dirId}`, label: `${multi ? LINE[line].name + ' ' : ''}arah ${d.label}`.replace(/^\w/, (c) => c.toUpperCase()), line });
    });
    return tabs;
  }

  // hitung mundur live (detik) untuk kereta terdekat
  let nearest = null;
  function countdown(rem, short) {
    if (rem <= 0) return 'sekarang';
    if (rem < 60) return `${rem} dtk${short ? '' : ' lagi'}`;
    if (rem < 3600) return `${Math.ceil(rem / 60)} mnt${short ? '' : ' lagi'}`;
    return `${Math.floor(rem / 3600)} j ${Math.ceil((rem % 3600) / 60) % 60} mnt${short ? '' : ' lagi'}`;
  }
  function updateSummary() {
    if (!nearest) return;
    const n = jakartaNow(), nowSec = (n.min < 180 ? n.min + 1440 : n.min) * 60 + n.s;
    if (nearest.tomorrow) { $('sched-summary').textContent = `Kereta pertama besok ${hhmm(nearest.t)}`; return; }
    const rem = nearest.t * 60 - nowSec;
    $('sched-summary').textContent = `Berikutnya ${hhmm(nearest.t)}, ${countdown(rem)}`;
    const e = document.querySelector('#sched-list .sched-item.is-next .sched-eta');
    if (e) e.textContent = countdown(rem, true);
  }

  function eta(diff) {
    if (diff <= 0) return 'sekarang';
    if (diff < 60) return `${diff} mnt`;
    return `${Math.floor(diff / 60)} j ${diff % 60} mnt`;
  }

  function render() {
    const entry = index[state.key];
    const body = $('sched-list'), tabsEl = $('sched-tabs'), card = $('sched-card');
    const sel = $('sched-station');

    if (!sel.options.length) {
      sel.innerHTML = Object.entries(index).sort((a, b) => a[1].name.localeCompare(b[1].name, 'id'))
        .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');
    }

    if (!entry) { // stasiun di peta yang tidak ada di jadwal
      $('sched-station-name').textContent = state.label || '';
      card.style.setProperty('--c', state.color || '#9ca3af');
      tabsEl.innerHTML = '';
      body.innerHTML = '<li class="sched-empty">Stasiun ini tidak punya jadwal di Gapeka 2026 (tidak dilayani Commuter Line atau belum tercatat). Pilih stasiun lain di bawah atau di peta.</li>';
      nearest = null; $('sched-summary').textContent = 'Tidak ada jadwal';
      return;
    }

    sel.value = state.key;
    $('sched-station-name').textContent = entry.name;
    card.style.setProperty('--c', (state.color) || LINE[entry.hits[0].line].color);

    const tabs = tabsFor(state.key);
    if (!tabs.some((t) => t.id === state.tab)) state.tab = 'all';
    tabsEl.innerHTML = tabs.map((t) => `<button class="sched-tab" role="tab" data-tab="${t.id}" aria-selected="${t.id === state.tab}">${esc(t.label)}</button>`).join('');

    const now = jakartaNow();
    const nowU = now.min < 180 ? now.min + 1440 : now.min; // dinihari masih hari layanan kemarin
    let rows = rowsFor(state.key, now.weekend).filter((r) => state.tab === 'all' || r.tab === state.tab);
    let upcoming = rows.filter((r) => r.t >= nowU), tomorrow = false;
    if (!upcoming.length) { upcoming = rows; tomorrow = true; }
    const shown = upcoming.slice(0, SHOW);

    if (!shown.length) {
      body.innerHTML = '<li class="sched-empty">Tidak ada kereta di arah ini.</li>';
      nearest = null; $('sched-summary').textContent = 'Tidak ada kereta';
      return;
    }
    const n0 = shown[0];
    nearest = { t: n0.t, tomorrow };

    body.innerHTML = (tomorrow ? '<li class="sched-empty">Kereta terakhir hari ini sudah lewat. Ini kereta pertama besok.</li>' : '') +
      shown.map((r, i) => {
        const main = r.ends ? `dari ${r.from}, berakhir di sini` : `ke ${r.dest}`;
        const extra = r.starts ? ', mulai dari sini' : '';
        const note = r.note ? `, ${r.note}` : '';
        return `<li class="sched-item${i === 0 && !tomorrow ? ' is-next' : ''}" style="--rc:${LINE[r.line].color}">
          <span class="sched-time">${hhmm(r.t)}</span>
          <span class="sched-dest">${esc(main)}<span class="sched-sub"><i></i>KA ${esc(r.no)}, ${esc(LINE[r.line].name)}${esc(extra + note)}</span></span>
          <span class="sched-eta">${tomorrow ? 'besok' : eta(r.t - nowU)}</span></li>`;
      }).join('');
    updateSummary();
  }

  let lastMinute = -1;
  function tick() {
    const n = jakartaNow();
    $('lc-time').textContent = `${String(n.h).padStart(2, '0')}:${String(n.m).padStart(2, '0')}:${String(n.s).padStart(2, '0')}`;
    if (n.s === 0 || lastMinute === -1) {
      $('lc-date').textContent = new Intl.DateTimeFormat('id-ID', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
    }
    if (n.min !== lastMinute) { lastMinute = n.min; render(); } else updateSummary();
  }

  function init() {
    const dock = $('left-dock'), card = $('sched-card'), toggle = $('sched-toggle');
    const setOpen = (open) => {
      card.classList.toggle('collapsed', !open);
      dock.classList.toggle('sched-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(card.classList.contains('collapsed')));
    setOpen(false); // default tertutup; header sudah menampilkan kereta terdekat secara live
    $('sched-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.sched-tab'); if (!b) return;
      state.tab = b.dataset.tab; render();
    });
    $('sched-station').addEventListener('change', (e) => { state.key = e.target.value; state.tab = 'all'; state.color = null; render(); });
    tick();
    setInterval(tick, 1000);
  }

  window.KRLSchedule = {
    // dipanggil saat stasiun di peta dipilih
    focusStation(st) {
      state.key = norm(st.name);
      state.tab = 'all';
      state.label = st.name;
      state.color = st.color;
      render();
    },
    _rows: rowsFor, _index: index,
  };

  document.addEventListener('DOMContentLoaded', init);
})();