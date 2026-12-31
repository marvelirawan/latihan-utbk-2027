(function () {
  'use strict';
  const G = window, KUNCI = 'utbk2027', HARI = 864e5, JEDA = [1, 3, 7, 14, 30];
  const SEBAB = {
    konsep: ['Belum paham konsep', 'Baca materinya, lalu kerjakan 5 soal serupa tanpa batas waktu.'],
    baca: ['Salah baca soal', 'Tulis dulu apa yang ditanyakan dan kata kuncinya (PASTI, KECUALI, sampai, setelah).'],
    hitung: ['Salah hitung', 'Tulis langkah, periksa satuan, dan cek hasil dengan taksiran.'],
    waktu: ['Kehabisan waktu', 'Latih set berwaktu. Lewati soal yang melebihi dua kali waktu target.'],
    tebak: ['Menebak atau ragu', 'Kerjakan ulang sampai bisa menjelaskan mengapa opsi lain salah.']
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const $ = (s, e) => (e || document).querySelector(s), isi = $('#isi');
  const f = G.fmt, persen = (a, b) => b ? Math.round(100 * a / b) + '%' : '-';
  const jam = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  const tgl = t => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const awalHari = t => { const d = new Date(t || Date.now()); d.setHours(0, 0, 0, 0); return +d; };
  const tambahHari = n => { const d = new Date(awalHari()); d.setDate(d.getDate() + n); return +d; };
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const VIS = G.VIS, S = G.SUBTES, target = s => S[s].menit * 60 / S[s].soal;

  /* ---------- penyimpanan ---------- */
  const kosong = () => ({ v: 1, jwb: [], buku: {}, rencana: {}, sim: [], pel: {}, target: 100, rv: 0, reset: 0, sesi: null, belajar: null, tema: null, tuj: { t: '', f: [], w: 0 } });
  const sah = d => d && typeof d === 'object' && d.v === 1 && Array.isArray(d.jwb) && d.buku && typeof d.buku === 'object' && !Array.isArray(d.buku);
  let D = kosong(), gagalSimpan = false, aktif = null, kunciKini = KUNCI;
  // Data dari berkas cadangan disaring supaya hanya nilai yang dikenal yang masuk ke halaman
  function bersih(d) {
    const x = kosong(), num = v => Number.isFinite(+v) ? +v : 0;
    x.jwb = d.jwb.filter(j => j && G.TOPIK[j.t] && soalAda(j.r)).map(j => ({ r: j.r, t: j.t, s: G.TOPIK[j.t].s, ok: j.ok ? 1 : 0, ms: num(j.ms), w: num(j.w), m: ['latihan', 'ulang', 'simulasi', 'kuis'].includes(j.m) ? j.m : 'latihan' }));
    for (const [r, b] of Object.entries(d.buku)) if (b && G.TOPIK[b.t] && soalAda(r)) x.buku[r] = { t: b.t, s: G.TOPIK[b.t].s, c: SEBAB[b.c] ? b.c : null, box: Math.min(JEDA.length, Math.max(0, Math.round(num(b.box)))), due: num(b.due), n: num(b.n), w: num(b.w), u: num(b.u) || num(b.w), j: b.j === undefined ? null : b.j, cat: String(b.cat || '').slice(0, 2000) };
    if (d.rencana && typeof d.rencana === 'object') for (const k of Object.keys(d.rencana)) if (/^\d+-[a-z0-9]+$/.test(k) && num(d.rencana[k])) x.rencana[k] = num(d.rencana[k]);
    if (d.pel && typeof d.pel === 'object') for (const t in G.TOPIK) if (d.pel[t]) x.pel[t] = { b: Math.min(3, Math.max(0, Math.round(num(d.pel[t].b)))), w: num(d.pel[t].w), k: Math.min(1, Math.max(0, num(d.pel[t].k))) };
    x.target = [50, 100, 200].includes(d.target) ? d.target : 100; x.rv = num(d.rv); x.reset = num(d.reset);
    if (Array.isArray(d.sim)) x.sim = d.sim.filter(z => z && z.h && typeof z.h === 'object').map(z => { const h = {}; for (const k in S) if (Array.isArray(z.h[k])) h[k] = [num(z.h[k][0]), num(z.h[k][1])]; return { w: num(z.w), h }; });
    x.tema = ['gelap', 'terang'].includes(d.tema) ? d.tema : null;
    if (d.tuj && typeof d.tuj === 'object') x.tuj = { t: String(d.tuj.t || '').slice(0, 60), f: Array.isArray(d.tuj.f) ? Object.keys(S).filter(s => d.tuj.f.includes(s)) : [], w: num(d.tuj.w) };
    return x;
  }
  function simpanLokal() { try { localStorage.setItem(kunciKini, JSON.stringify(D)); gagalSimpan = false; } catch (e) { gagalSimpan = true; } }
  function simpan() { simpanLokal(); if (G.AWAN.jadwal) G.AWAN.jadwal(); }
  function muat(kunci) {
    try { const d = JSON.parse(localStorage.getItem(kunci)); if (!sah(d)) return kosong(); const x = bersih(d), z = d.sesi, p = d.belajar, okB = l => Array.isArray(l) && l.every(b => b && soalAda(b.r));
      if (z && okB(z.butir)) x.sesi = z; if (p && G.TOPIK[p.id] && okB(p.cek) && okB(p.kuis)) x.belajar = p; return x; } catch (e) { return kosong(); }
  }
  // Gabungkan dua salinan progres. Tidak ada jawaban yang hilang; catatan terbaru menang.
  function gabungData(a, b) {
    const x = Object.assign({}, a), t = a.rv >= b.rv ? a : b, lama = w => Math.abs(w) <= t.reset; x.rv = t.rv; x.reset = t.reset; x.tuj = a.tuj.w >= b.tuj.w ? a.tuj : b.tuj;
    const satu = (p, q, k) => { const m = new Map(); [...p, ...q].forEach(o => { if (!lama(o.w)) m.set(k(o), o); }); return [...m.values()].sort((o, i) => o.w - i.w); };
    x.jwb = satu(a.jwb, b.jwb, j => j.w + j.r).slice(-6000); x.sim = satu(a.sim, b.sim, z => z.w).slice(-200);
    x.buku = {}; for (const d of [a, b]) for (const k in d.buku) { const n = d.buku[k], o = x.buku[k]; if (!lama(n.u || n.w) && (!o || (n.u || n.w) > (o.u || o.w))) x.buku[k] = n; }
    x.pel = {}; for (const d of [a, b]) for (const k in d.pel) { const n = d.pel[k], o = x.pel[k]; if (!lama(n.w) && (!o || n.b > o.b || (n.b === o.b && n.w > o.w))) x.pel[k] = n; }
    x.rencana = {}; for (const d of [a, b]) for (const k in d.rencana) { const n = d.rencana[k], o = x.rencana[k]; if (!lama(n) && (!o || Math.abs(n) > Math.abs(o))) x.rencana[k] = n; }
    return x;
  }
  function untukAwan() { const d = Object.assign({}, D, { sesi: null, belajar: null }); let t = JSON.stringify(d); while (t.length > 8e5 && d.jwb.length) { d.jwb = d.jwb.slice(Math.ceil(d.jwb.length / 5)); t = JSON.stringify(d); } return t; }

  /* ---------- soal ---------- */
  const TETAP = Object.fromEntries(G.SOAL.map(q => [q.id, q])), GENS = Object.fromEntries(G.GEN.map(g => [g.id, g]));
  const cache = {};
  function soalAda(r) { if (typeof r !== 'string') return false; if (Object.hasOwn(TETAP, r)) return true; const m = r.match(/^g:([a-z0-9]+):(\d{1,9}):([0-3])$/); return !!m && Object.hasOwn(GENS, m[1]); }
  function ambil(r) {
    if (Object.hasOwn(TETAP, r)) { const q = TETAP[r], b = q.p && G.BACAAN[q.p]; return Object.assign({ r, k: 'pg' }, q, b ? { h: b.h, j: b.j, bid: b.bid, grup: q.p } : {}); }
    const [, id, seed, i] = r.split(':'), key = id + ':' + seed, x = cache[key] || (cache[key] = GENS[id].f(G.rng(+seed)));
    return Object.assign({ r, k: 'pg', t: GENS[id].t, s: GENS[id].s, d: GENS[id].d }, x.qs[i] || x.qs[0], x.h ? { h: x.h, j: x.j, grup: key } : {});
  }
  const nilaiOpsi = o => { let t = String(o).replace('−', '-'), m = t.match(/^(-?)\{(\d+)\/(\d+)\}$/); if (m) return (m[1] ? -1 : 1) * m[2] / m[3]; t = t.replace(/^Rp/, '').replace(/°$/, '').replace(/\./g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN; };
  // Urutan opsi: angka diurutkan, u:1 pada soal tetap diurutkan alami, sisanya diacak
  function urut(q) {
    if (q.k === 'pmk') return q.o.map((_, i) => i); if (q.k !== 'pg') return null;
    const ix = q.o.map((_, i) => i), v = q.o.map(nilaiOpsi);
    if (q.urutan) return q.urutan.map(x => q.o.indexOf(x));
    if (v.every(x => !isNaN(x))) return ix.sort((a, b) => v[a] - v[b]);
    if (q.u && TETAP[q.r]) return ix.sort((a, b) => q.o[a].localeCompare(q.o[b], 'id', { numeric: true }));
    return acak(ix);
  }
  const bacaAngka = t => { t = String(t == null ? '' : t).trim().replace(/−/g, '-').replace(/\s/g, ''); if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, ''); t = t.replace(',', '.'); return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN; };
  const terisi = (q, j) => q.k === 'isian' ? !isNaN(bacaAngka(j)) : q.k === 'pmk' ? Array.isArray(j) && q.o.every((_, i) => typeof j[i] === 'boolean') : Number.isInteger(j);
  const betul = (q, j) => terisi(q, j) && (q.k === 'isian' ? Math.abs(bacaAngka(j) - q.o) < 1e-6 : q.k === 'pmk' ? q.o.every((x, i) => j[i] === x[1]) : j === 0);
  const seedBaru = () => 1 + Math.floor(Math.random() * 9e8);
  const serupa = r => { const p = r.split(':'); return p[0] === 'g' ? `g:${p[1]}:${seedBaru()}:${p[3]}` : r; };

  // Pilih n soal untuk daftar topik; bacaan utuh tetap berurutan
  function pilih(topik, n) {
    const lihat = {}; D.jwb.forEach(j => { lihat[j.r] = Math.max(lihat[j.r] || 0, j.w); });
    const grup = {}; G.SOAL.filter(q => topik.includes(q.t)).forEach(q => { (grup[q.p || q.id] = grup[q.p || q.id] || []).push(q.id); });
    let kand = acak(Object.values(grup)).map(g => [g, Math.min(...g.map(r => lihat[r] || 0))]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    const gen = G.GEN.filter(g => topik.includes(g.t)); let out = [];
    const buat = g => { const s = seedBaru(), k = ambil(`g:${g.id}:${s}:0`), m = k.h ? 4 : 1; return Array.from({ length: m }, (_, i) => `g:${g.id}:${s}:${i}`); };
    if (gen.length) {
      // Topik dengan soal tetap dan buatan: sekitar separuh masing-masing, soal tetap yang belum terlihat didahulukan
      const jt = Math.min(kand.length, Math.max(0, Math.round(n * kand.length / (kand.length + gen.length * 2))));
      let set = kand.slice(0, jt), jml = set.flat().length, aduk = [];
      while (jml < n) { if (!aduk.length) aduk = acak(gen); const b = buat(aduk.pop()); set.push(b); jml += b.length; }
      kand = acak(set);
    }
    for (const g of kand) { if (out.length >= n) break; out.push(...g.slice(0, n - out.length)); }
    return out;
  }
  const topikSubtes = s => G.MATERI.filter(m => m.s === s).map(m => m.id);
  function pilihSubtes(s) {
    if (s === 'PU') return [...pilih(['pu-argumen', 'pu-sebab', 'pu-analogi'], 10), ...pilih(['pu-logika', 'pu-analitik'], 10), ...pilih(['pu-kuant'], 10)];
    return pilih(topikSubtes(s), S[s].soal);
  }

  /* ---------- pencatatan ---------- */
  function catat(q, j, ms, mode, asal) {
    const ok = betul(q, j) ? 1 : 0, now = Date.now(), kunci = asal || q.r;
    D.jwb.push({ r: q.r, t: q.t, s: q.s, ok, ms: Math.min(ms, 6e5), w: now, m: mode }); if (D.jwb.length > 6000) D.jwb.splice(0, D.jwb.length - 6000);
    const b = D.buku[kunci];
    if (ok && b && b.due <= now) { b.box = Math.min(JEDA.length, b.box + 1); b.due = b.box >= JEDA.length ? 0 : tambahHari(JEDA[b.box]); b.w = b.u = now; }
    if (!ok) masukBuku(kunci, q, asal && asal !== q.r ? null : j);
    return ok;
  }
  function masukBuku(kunci, q, j, c) {
    const b = D.buku[kunci];
    D.buku[kunci] = { t: q.t, s: q.s, c: c || (b && b.c) || null, box: 0, due: tambahHari(JEDA[0]), n: (b ? b.n : 0) + 1, w: Date.now(), u: Date.now(), j: j == null ? (b ? b.j : null) : j, cat: b ? b.cat : '' };
  }
  const kuasai = b => b.box >= JEDA.length;
  const jatuhTempo = () => Object.entries(D.buku).filter(([, b]) => !kuasai(b) && b.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(x => x[0]);

  /* ---------- analisis ---------- */
  function statTopik() {
    const r = {}; for (const j of D.jwb) (r[j.t] = r[j.t] || []).push(j);
    return G.MATERI.map(m => { const a = (r[m.id] || []).slice(-20), ok = a.filter(x => x.ok).length, ms = a.reduce((x, y) => x + y.ms, 0) / (a.length || 1) / 1000;
      return { m, n: a.length, total: (r[m.id] || []).length, ok, ak: a.length ? ok / a.length : null, dtk: ms, skor: (1 - (ok + 1) / (a.length + 2)) * ({ A: 1.3, B: 1, C: .7 }[m.pr] || 1) }; });
  }
  const prioritas = () => statTopik().filter(x => x.n >= 3 && x.ak < .85).sort((a, b) => b.skor - a.skor).slice(0, 3);

  /* ---------- XP, runtutan, lencana ---------- */
  const kunciHari = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function capaian() {
    const h = {}, tambah = (w, x) => { const k = kunciHari(w); h[k] = (h[k] || 0) + x; }; D.jwb.forEach(j => tambah(j.w, j.ok ? (j.m === 'ulang' ? 15 : 10) : 2)); Object.values(D.pel).forEach(p => { if (p.b) tambah(p.w, 50); });
    const xp = Object.values(h).reduce((a, b) => a + b, 0), ada = i => !!h[kunciHari(tambahHari(i))]; let r = 0, i = ada(0) ? 0 : -1; while (ada(i)) { r++; i--; }
    return { xp, hariIni: h[kunciHari(Date.now())] || 0, runtutan: r, level: Math.floor(xp / 500) + 1, sisa: 500 - xp % 500, minggu: [-6, -5, -4, -3, -2, -1, 0].map(n => ({ d: new Date(tambahHari(n)).toLocaleDateString('id-ID', { weekday: 'short' }), xp: h[kunciHari(tambahHari(n))] || 0 })) };
  }
  const lulus = id => !!(D.pel[id] && D.pel[id].b), selesaiSubtes = s => topikSubtes(s).filter(lulus).length;
  function lencana() {
    const c = capaian(), n = Object.keys(D.pel).filter(lulus).length;
    return [['Berangkat', 'Lulus 1 pelajaran', n, 1], ['Sepuluh stasiun', 'Lulus 10 pelajaran', n, 10], ['Semua stasiun', 'Lulus 36 pelajaran', n, 36], ['Satu jalur tuntas', 'Tuntaskan satu subtes', Math.max(...Object.keys(S).map(s => selesaiSubtes(s) / topikSubtes(s).length)), 1], ['Rutin seminggu', 'Belajar 7 hari berturut-turut', c.runtutan, 7], ['Seratus jawaban', 'Jawab 100 soal', D.jwb.length, 100], ['Kesalahan ditaklukkan', '10 soal salah menjadi dikuasai', Object.values(D.buku).filter(kuasai).length, 10], ['Tahan 195 menit', 'Selesaikan simulasi penuh', D.sim.filter(x => Object.keys(x.h).length === 7).length, 1]];
  }
  const urutan = () => [...new Set([...G.RENCANA.flatMap(r => r.t), ...G.MATERI.map(m => m.id)])], berikut = kecuali => { const l = urutan().filter(t => !lulus(t) && t !== kecuali); return l.find(t => D.tuj.f.includes(G.TOPIK[t].s)) || l[0]; };
  const bintang = n => `<span class="bintang" role="img" aria-label="${n} dari 3 bintang">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;

  /* ---------- pelajaran ---------- */
  function pecah(html) {
    const d = document.createElement('div'), out = []; d.innerHTML = html; let k = null; const tutup = () => { if (k && k.h.trim()) out.push(k); k = null; };
    for (const n of [...d.childNodes]) {
      const c = n.nodeType === 1 ? n.classList : null;
      if (c && c.contains('contoh')) { tutup(); const [a, b] = n.innerHTML.replace(/^<b>Contoh\.<\/b>\s*/, '').split(/<br>\s*<b>Jawab\.<\/b>/); out.push({ k: 'contoh', t: 'Contoh', h: a, jw: b ? langkahJawab(b.trim()) : null }); }
      else if (c && c.contains('jebakan')) { tutup(); out.push({ k: 'jebakan', t: 'Awas jebakan', h: n.innerHTML.replace(/^<b>Jebakan\.<\/b>\s*/, '') }); }
      else { if (n.nodeName === 'H4') { tutup(); k = { k: 'kartu', t: n.innerHTML, h: '' }; continue; } if (!k) k = { k: 'kartu', t: 'Inti', h: '' }; k.h += n.nodeType === 1 ? n.outerHTML : n.textContent; }
    }
    tutup(); return out;
  }
  // Pecah jawaban contoh menjadi langkah; batal jika memotong tag
  function langkahJawab(h) { const a = h.split(/(?<=\.)\s+(?=[A-Z<"])/), seimbang = x => (x.match(/<b>/g) || []).length === (x.match(/<\/b>/g) || []).length; return a.every(seimbang) ? a : [h]; }
  const butirBaru = r => ({ r, a: null, u: urut(ambil(r)), j: null, ms: 0, nilai: null });
  function mulaiPelajaran(id) { const q = pilih([id], 7).map(butirBaru), k = Math.min(5, q.length - 1); D.belajar = { id, i: 0, buka: 0, cek: q.slice(0, q.length - k), kuis: q.slice(-k), selesai: false }; simpanLokal(); }
  function langkah(P) {
    const c = pecah(G.TOPIK[P.id].html), out = [c[0]]; if (G.ALAT[P.id]) out.push({ k: 'alat', t: G.ALAT[P.id].n }); out.push(...c.slice(1));
    P.cek.forEach((b, i) => { const n = Math.round(out.length * (i + 1) / P.cek.length); out.splice(Math.max(1, n), 0, { k: 'soal', t: 'Cek paham', b }); });
    P.kuis.forEach((b, i) => out.push({ k: 'soal', t: `Kuis ${i + 1} dari ${P.kuis.length}`, b, kuis: true })); return out;
  }
  function pelajaran(id) {
    if (!G.TOPIK[id]) { location.hash = '#belajar'; return; } if (!D.belajar || D.belajar.id !== id) mulaiPelajaran(id);
    const P = D.belajar, L = langkah(P), m = G.TOPIK[id]; if (P.i >= L.length) return akhirPelajaran(P, m); const x = L[P.i], q = x.b && ambil(x.b.r), sudah = x.b && x.b.nilai !== null; masuk = Date.now();
    const kunciContoh = x.k === 'contoh' && x.jw && P.buka < x.jw.length;
    isi.innerHTML = `<div class="sempit" data-s="${m.s}"><div class="baris kepala"><a class="tbl" href="#belajar" aria-label="Tutup pelajaran">Tutup</a><div class="rel relk" role="progressbar" aria-label="Kemajuan pelajaran" aria-valuemin="0" aria-valuemax="${L.length}" aria-valuenow="${P.i}"><i style="width:${100 * P.i / L.length}%"></i><b style="left:${100 * P.i / L.length}%">${VIS.maskot('senang')}</b></div><span class="kecil redup">${P.i + 1}/${L.length}</span></div>
      <article class="lembar langkah ${x.k}"><div class="pita">${VIS.ikon(m.s)}<span>${esc(m.n)}</span></div><h1 tabindex="-1" id="judulL">${f(x.t)}</h1>
      ${x.k === 'soal' ? `${htmlBacaan(q)}<div class="soal gulir" ${q.bid ? `lang="${q.bid}"` : ''}>${f(q.q)}</div>${htmlJawab(q, x.b, sudah)}${sudah ? htmlBahas(q, x.b) : ''}` : x.k === 'alat' ? '<div id="alat" class="alat"></div>' : `<div class="gulir isiL">${f(x.h)}</div>`}
      ${x.k === 'contoh' && x.jw ? `<div class="jawabL">${P.buka ? `<ol>${x.jw.slice(0, P.buka).map(h => `<li>${f(h)}</li>`).join('')}</ol>` : '<p class="redup">Coba kerjakan dulu, lalu buka langkahnya.</p>'}</div>` : ''}
      <div class="baris ujung" style="margin-top:20px"><button type="button" data-pel="mundur" ${P.i ? '' : 'disabled'}>Kembali</button>${x.b && !sudah ? `<span class="baris"><button type="button" id="takTahu">Belum tahu</button><button type="button" class="utama" id="periksa" ${terisi(q, x.b.j) ? '' : 'disabled'}>Periksa jawaban</button></span>` : kunciContoh ? `<button type="button" class="utama" data-pel="buka">${P.buka ? 'Langkah berikutnya' : 'Buka langkah pertama'}</button>` : `<button type="button" class="utama" id="maju" data-pel="maju">${P.i === L.length - 1 ? 'Lihat hasil' : 'Lanjut'}</button>`}</div></article></div>`;
    if (x.k === 'alat') G.ALAT[id].f($('#alat'));
  }
  function akhirPelajaran(P, m) {
    const ok = P.kuis.filter(b => b.nilai).length, n = P.kuis.length, k = ok / n, b = k === 1 ? 3 : k >= .8 ? 2 : k >= .6 ? 1 : 0;
    if (!P.selesai) { P.selesai = true; const l = D.pel[m.id]; if (!l || b > l.b) D.pel[m.id] = { b, k, w: l && l.b ? l.w : Date.now() }; simpan(); lencanaBaru(); if (b) VIS.konfeti(); }
    const lanjut = berikut(m.id), salah = P.kuis.filter(x => !x.nilai);
    isi.innerHTML = `<div class="sempit" data-s="${m.s}"><div class="lembar akhir">${VIS.maskot(b ? 'semangat' : 'sedih', 'loncat')}<p class="besar">${bintang(b)}</p><h1>${b ? 'Pelajaran lulus' : 'Belum lulus, ulangi sekali lagi'}</h1><p>${esc(m.n)}: ${ok} dari ${n} soal kuis benar.${b ? '' : ' Butuh minimal 60% untuk lulus.'}</p><div class="baris tengah">${b && lanjut ? `<a class="tbl utama" href="#pelajaran/${lanjut}">Lanjut: ${esc(G.TOPIK[lanjut].n)}</a>` : ''}<button type="button" ${b ? '' : 'class="utama"'} data-pel="ulang">Ulangi pelajaran</button><a class="tbl" href="#belajar">Peta jalur</a></div></div>
      ${salah.length ? `<h2>Bedah ${salah.length} jawaban salah</h2><div class="lembar">${salah.map(x => rincian(x.r, x, x.r)).join('')}</div>` : ''}<p class="kecil"><a href="#materi/${m.id}">Baca ringkasan lengkap</a>. ${videoLink(m)}</p></div>`;
  }
  const videoLink = m => `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent('UTBK ' + S[m.s].n + ' ' + m.n)}" target="_blank" rel="noopener noreferrer">Cari video penjelasan di YouTube</a>`;
  let punya = null; const lencanaBaru = () => { const k = lencana().filter(x => x[2] >= x[3]).map(x => x[0]); if (punya) { const b = k.filter(x => !punya.includes(x)); if (b.length) roti('Lencana baru: ' + b.join(', ')); } punya = k; };
  function roti(t) { const e = $('#roti'); e.textContent = t; e.hidden = false; clearTimeout(roti.t); roti.t = setTimeout(() => { e.hidden = true; }, 4000); }
  // Soal yang sedang tampil, baik di sesi latihan maupun di pelajaran
  function kini() { if (hal === 'pelajaran') { const P = D.belajar, x = P && langkah(P)[P.i]; return x && x.b ? { b: x.b, mode: x.kuis ? 'kuis' : 'latihan', ulang: () => pelajaran(P.id) } : null; } const z = D.sesi; return z && !z.selesai ? { b: z.butir[z.i], mode: z.mode, ulang: layarSesi } : null; }

  /* ---------- sesi ---------- */
  function mulai(refs, o) {
    if (!refs.length) return;
    if (D.sesi && !D.sesi.selesai && D.sesi.mode === 'simulasi' && !confirm('Simulasi yang belum selesai akan dihapus. Lanjutkan?')) return;
    D.sesi = Object.assign({ mode: 'latihan', judul: 'Latihan', butir: refs.map(x => { const r = x.r || x, q = ambil(r); return { r, a: x.a || null, u: urut(q), j: null, ms: 0, ragu: false, nilai: null }; }), i: 0, mulai: Date.now(), selesai: false }, o);
    simpan(); if (location.hash === '#sesi') gambar(); else location.hash = '#sesi';
  }
  function mulaiSimulasi(daftar, judul) {
    const refs = [], bagian = []; for (const s of daftar) { const a = refs.length, p = pilihSubtes(s); refs.push(...p); bagian.push({ s, a, b: refs.length, ms: S[s].menit * 6e4 }); }
    mulai(refs, { mode: 'simulasi', judul, bagian, ib: 0, batas: Date.now() + bagian[0].ms });
  }
  let masuk = 0, detak = null;
  function tutupWaktu() { if (hal === 'pelajaran') { const k = kini(); if (k && k.b.nilai === null && masuk) k.b.ms += Date.now() - masuk; masuk = Date.now(); return; } const z = D.sesi; if (z && !z.selesai && masuk && z.butir[z.i] && z.butir[z.i].nilai === null) z.butir[z.i].ms += Date.now() - masuk; masuk = Date.now(); }
  function pindah(i) { tutupWaktu(); D.sesi.i = i; simpan(); layarSesi(); scrollTo(0, 0); }

  function htmlBacaan(q) { return q.h ? `<div class="bacaan" ${q.bid ? `lang="${q.bid}"` : ''}><h3>${f(q.j || '')}</h3><div class="gulir">${f(q.h)}</div></div>` : ''; }
  function htmlJawab(q, b, kunci) {
    const lang = q.bid ? ` lang="${q.bid}"` : '';
    if (q.k === 'isian') return kunci ? `<p>Jawabanmu: <b>${terisi(q, b.j) ? esc(b.j) : 'kosong'}</b>. Kunci: <b>${G.angka(q.o)}</b>.</p>` : `<p><label class="bid">Jawaban (angka; gunakan koma untuk desimal)<input id="isian" inputmode="decimal" autocomplete="off" value="${esc(b.j)}" style="width:180px"></label></p>`;
    if (q.k === 'pmk') return `<div class="gulir"><table><tr><th>Pernyataan</th><th>Benar</th><th>Salah</th>${kunci ? '<th>Kunci</th>' : ''}</tr>${q.o.map((x, i) => `<tr><td>${f(x[0])}</td>${[true, false].map(v => `<td><input type="radio" name="pm${i}" data-pm="${i}" value="${v}" aria-label="${v ? 'Benar' : 'Salah'}" ${b.j && b.j[i] === v ? 'checked' : ''} ${kunci ? 'disabled' : ''}></td>`).join('')}${kunci ? `<td>${x[1] ? 'Benar' : 'Salah'} ${b.j && b.j[i] === x[1] ? '✓' : '✗'}</td>` : ''}</tr>`).join('')}</table></div>`;
    return `<div class="opsi" role="radiogroup" aria-label="Pilihan jawaban"${lang}>${b.u.map((o, n) => `<button type="button" role="radio" data-o="${o}" aria-checked="${b.j === o}" ${kunci ? 'disabled' : ''} class="${kunci ? o === 0 ? 'ok' : b.j === o ? 'no' : '' : ''}"><span class="h">${'ABCDE'[n]}</span><span>${f(q.o[o])}</span>${kunci && o === 0 ? '<span class="tanda">✓ Kunci</span>' : kunci && b.j === o ? '<span class="tanda">✗ Jawabanmu</span>' : ''}</button>`).join('')}</div>`;
  }
  const htmlSebab = (r, c) => `<div class="sebab" data-sebab="${r}">${Object.entries(SEBAB).map(([k, v]) => `<button type="button" data-c="${k}" aria-pressed="${c === k}">${v[0]}</button>`).join('')}</div>`;
  const kunciBuku = b => b.a || b.r;
  function htmlBahas(q, b) {
    const k = kunciBuku(b), ada = D.buku[k];
    return `<div class="bahas" id="bahas" tabindex="-1">${VIS.maskot(b.nilai ? 'semangat' : 'sedih', 'reaksi')}<p class="nilai ${b.nilai ? 'b' : 's'}">${b.nilai ? '✓ Benar' : '✗ Salah'}</p><p>${f(q.e)}</p>
      ${b.nilai ? `<p><button type="button" id="tebakan" ${b.tebak ? 'disabled' : ''}>${b.tebak ? 'Masuk buku kesalahan' : 'Benar, tetapi menebak'}</button></p>` : `<h3>Mengapa salah?</h3>${htmlSebab(k, ada && ada.c)}<p class="kecil redup" id="saran">${ada && ada.c ? SEBAB[ada.c][1] : 'Pilih satu penyebab utama. Pilihan ini membentuk analisismu.'}</p>`}
      <p class="kecil">Topik: <a href="#materi/${q.t}">${esc(G.TOPIK[q.t].n)}</a>. Waktu ${Math.round(b.ms / 1000)} detik, target ${Math.round(target(q.s))} detik.</p></div>`;
  }

  function layarSesi() {
    clearInterval(detak); const z = D.sesi; if (!z) { location.hash = '#latihan'; return; } if (z.selesai) return layarHasil();
    const sim = z.mode === 'simulasi', bg = sim ? z.bagian[z.ib] : { a: 0, b: z.butir.length };
    if (sim && Date.now() >= z.batas) return lanjutBagian(true);
    const b = z.butir[z.i], q = ambil(b.r), sudah = b.nilai !== null; masuk = Date.now();
    isi.innerHTML = `<div class="sempit"><div class="baris ujung" style="margin-bottom:12px"><div><b>${esc(sim ? S[bg.s].n : z.judul)}</b><br><span class="kecil redup">Soal ${z.i - bg.a + 1} dari ${bg.b - bg.a}${sim && z.bagian.length > 1 ? `, subtes ${z.ib + 1} dari ${z.bagian.length}` : ''}</span></div>
      <div class="baris">${sim ? '<span class="waktu" id="waktu" aria-label="Sisa waktu"></span>' : ''}<button type="button" id="henti">${sim ? 'Akhiri simulasi' : 'Selesai'}</button></div></div>
      <article class="lembar">${htmlBacaan(q)}<div class="soal gulir" ${q.bid ? `lang="${q.bid}"` : ''}>${f(q.q)}</div>${htmlJawab(q, b, sudah)}
      ${sudah ? htmlBahas(q, b) : ''}
      <div class="baris ujung">${sim ? `<button type="button" id="mundur" ${z.i === bg.a ? 'disabled' : ''}>Sebelumnya</button><label class="baris"><input type="checkbox" id="ragu" ${b.ragu ? 'checked' : ''}> Ragu-ragu</label>${z.i < bg.b - 1 ? '<button type="button" class="utama" id="maju">Berikutnya</button>' : `<button type="button" class="utama" id="tutup">${z.ib < z.bagian.length - 1 ? 'Subtes berikutnya' : 'Kumpulkan'}</button>`}`
        : sudah ? `<span></span><button type="button" class="utama" id="maju">${z.i < z.butir.length - 1 ? 'Soal berikutnya' : 'Lihat hasil'}</button>` : `<button type="button" id="takTahu">Belum tahu</button><button type="button" class="utama" id="periksa" ${terisi(q, b.j) ? '' : 'disabled'}>Periksa jawaban</button>`}</div></article>
      ${sim ? `<div class="lembar"><div class="peta">${z.butir.slice(bg.a, bg.b).map((x, n) => `<button type="button" data-ke="${bg.a + n}" class="${terisi(ambil(x.r), x.j) ? 'isi' : ''} ${x.ragu ? 'ragu' : ''}" ${bg.a + n === z.i ? 'aria-current="true"' : ''} aria-label="Soal ${n + 1}${x.j == null ? ', kosong' : ', terisi'}${x.ragu ? ', ragu' : ''}">${n + 1}</button>`).join('')}</div><p class="kecil redup" style="margin:10px 0 0">Biru: terisi. Garis putus merah: ragu-ragu.</p></div>` : ''}
      <p class="kecil redup pintas">Pintasan: A-E memilih, Enter melanjutkan.</p></div>`;
    if (sim) { const w = () => { const s = z.batas - Date.now(), e = $('#waktu'); if (!e) return clearInterval(detak); e.textContent = jam(s); e.classList.toggle('habis', s < 6e4); if (s <= 0) { clearInterval(detak); lanjutBagian(true); } }; w(); detak = setInterval(w, 500); }
  }
  function setJawab(j) {
    const k = kini(); if (!k) return; const b = k.b, q = ambil(b.r); if (b.nilai !== null) return; b.j = j; simpanLokal();
    isi.querySelectorAll('[data-o]').forEach(e => e.setAttribute('aria-checked', +e.dataset.o === j));
    const p = $('#periksa'); if (p) p.disabled = !terisi(q, j);
    const m = $('.peta [aria-current]'); if (m) m.classList.toggle('isi', terisi(q, j));
  }
  function periksa(kosongkan) {
    const k = kini(); if (!k) return; const b = k.b, q = ambil(b.r); if (b.nilai !== null) return; if (kosongkan) b.j = null; else if (!terisi(q, b.j)) return;
    tutupWaktu(); b.nilai = catat(q, b.j, b.ms, k.mode, b.a);
    if (kosongkan) D.buku[kunciBuku(b)].c = 'konsep';
    simpan(); lencanaBaru(); k.ulang(); $('#bahas').focus({ preventScroll: true }); $('#bahas').scrollIntoView({ block: 'nearest' });
  }
  function lanjutBagian(otomatis) {
    const z = D.sesi, bg = z.bagian[z.ib];
    if (!otomatis) { const k = z.butir.slice(bg.a, bg.b).filter(b => !terisi(ambil(b.r), b.j)).length; if (!confirm((k ? k + ' soal masih kosong. ' : '') + 'Kamu tidak bisa kembali ke subtes ini. Lanjut?')) return; }
    tutupWaktu();
    if (z.ib < z.bagian.length - 1) { z.ib++; z.i = z.bagian[z.ib].a; z.batas = Date.now() + z.bagian[z.ib].ms; simpan(); layarSesi(); scrollTo(0, 0); } else selesai();
  }
  function selesai() {
    clearInterval(detak); const z = D.sesi; tutupWaktu();
    if (z.mode === 'simulasi') {
      const h = {}; z.bagian.forEach((bg, n) => { if (n > z.ib) return; h[bg.s] = [0, bg.b - bg.a]; for (let i = bg.a; i < bg.b; i++) { const b = z.butir[i], q = ambil(b.r); b.nilai = catat(q, b.j, b.ms, 'simulasi', null); h[bg.s][0] += b.nilai; if (b.nilai && b.ragu) { masukBuku(b.r, q, b.j, 'tebak'); b.tebak = true; } } });
      z.h = h; D.sim.push({ w: Date.now(), h });
    }
    z.selesai = true; simpan(); layarHasil(); scrollTo(0, 0);
  }
  function layarHasil() {
    const z = D.sesi, d = z.butir.filter(b => b.nilai !== null), ok = d.filter(b => b.nilai).length, salah = d.filter(b => !b.nilai);
    if (!d.length) { D.sesi = null; simpan(); location.hash = '#latihan'; return; }
    isi.innerHTML = `<div class="sempit"><div class="kepalahal"><div><h1>Hasil: ${esc(z.judul)}</h1><p>${salah.length ? `${salah.length} soal menunggu dibedah.` : 'Semua benar!'}</p></div>${VIS.maskot(ok / d.length >= .6 ? 'semangat' : 'senang')}</div><div class="lembar"><div class="angka"><div><b>${ok}/${d.length}</b><span>benar</span></div><div><b>${persen(ok, d.length)}</b><span>akurasi</span></div><div><b>${Math.round(d.reduce((a, b) => a + b.ms, 0) / d.length / 1000)} dtk</b><span>rata-rata per soal</span></div></div>
      ${z.h ? `<div class="gulir"><table><tr><th>Subtes</th><th class="n">Benar</th><th class="n">Akurasi</th></tr>${Object.entries(z.h).map(([s, v]) => `<tr><td>${S[s].n}</td><td class="n">${v[0]}/${v[1]}</td><td class="n">${persen(v[0], v[1])}</td></tr>`).join('')}</table></div>` : ''}
      <p class="kecil redup" style="margin:12px 0 0">Ini akurasi latihan, bukan skor UTBK. Skor asli memperhitungkan tingkat kesulitan soal.</p></div>
      ${salah.length ? `<h2>Bedah ${salah.length} jawaban salah</h2><p>Buka setiap soal dan pilih penyebabnya. Soal-soal ini diuji lagi mulai besok.</p><div class="lembar">${salah.map(b => rincian(b.r, b, kunciBuku(b))).join('')}</div>` : '<p>Tidak ada jawaban salah.</p>'}
      <div class="baris"><a class="tbl utama" href="#latihan">Latihan lagi</a><a class="tbl" href="#analisis">Lihat analisis</a></div></div>`;
  }
  const potong = h => { const e = document.createElement('div'); e.innerHTML = f(h).replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/<br>/g, ' ').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '$1/$2').replace(/<sup>(.*?)<\/sup>/g, (_, x) => x === '2' ? '²' : x === '3' ? '³' : '^' + x); const t = e.textContent.trim(); return esc(t.length > 130 ? t.slice(0, 130) + '...' : t); };
  function rincian(r, b, kunci) {
    const q = ambil(r), bk = D.buku[kunci];
    return `<details data-r="${kunci}"><summary>${potong(q.q)}<span class="kecil">${S[q.s].n}: ${esc(G.TOPIK[q.t].n)}${bk ? `. ${bk.c ? SEBAB[bk.c][0] : 'Penyebab belum dipilih'}${bk.n > 1 ? `. Salah ${bk.n} kali` : ''}. ${kuasai(bk) ? 'Dikuasai' : bk.due <= Date.now() ? 'Uji ulang sekarang' : 'Uji ulang ' + tgl(bk.due)}` : ''}</span></summary>
      <div>${htmlBacaan(q)}<div class="soal">${f(q.q)}</div>${htmlJawab(q, b, true)}<p>${f(q.e)}</p>${bk ? `<h3>Mengapa salah?</h3>${htmlSebab(kunci, bk.c)}<label class="bid">Catatan pencegahan<textarea rows="2" maxlength="2000" data-cat="${kunci}" placeholder="Contoh: cek dulu yang ditanya, x atau 2x">${esc(bk.cat)}</textarea></label>` : ''}
      <div class="baris" style="margin-top:12px"><a class="tbl" href="#materi/${q.t}">Pelajari materi</a><button type="button" data-serupa="${r}">Latih 5 soal ${r[0] === 'g' && r[1] === ':' ? 'serupa' : 'topik ini'}</button></div></div></details>`;
  }

  /* ---------- halaman ---------- */
  const minggu = () => { const t = awalHari(); let i = -1; G.RENCANA.forEach((r, n) => { if (+new Date(r.mulai + 'T00:00') <= t) i = n; }); return i; };
  function beranda() {
    const due = jatuhTempo(), n = D.jwb.length, h = Math.ceil((+new Date('2027-04-20T00:00') - awalHari()) / HARI), mi = minggu(), rm = G.RENCANA[Math.max(0, mi)], c = capaian(), P = D.belajar, jalanP = P && !P.selesai && P.i > 0, nx = jalanP ? P.id : berikut(), u = G.AWAN.user, pr = prioritas();
    const aktifS = D.sesi && !D.sesi.selesai, p = Math.min(1, c.hariIni / D.target), K = 2 * Math.PI * 42;
    isi.innerHTML = `<section class="panggung rumah">${VIS.adegan('kanan')}<div class="wadah"><h1>${u ? 'Halo, ' + esc(u.nama || u.email.split('@')[0]) : 'Ayo belajar'}</h1><p class="hitung">${h > 0 ? `<b>${h} hari</b> lagi menuju UTBK${D.tuj.t ? ` dan <b>${esc(D.tuj.t)}</b>` : ''}` : 'UTBK 2027: 20-29 April'}</p>
      <div class="tiket" ${nx ? `data-s="${G.TOPIK[nx].s}"` : ''}>${nx ? `<div class="sobek">${VIS.ikon(G.TOPIK[nx].s)}</div><div><p class="kecil">${jalanP ? 'Lanjutkan pelajaran' : 'Pemberhentian berikutnya'}, ${S[G.TOPIK[nx].s].n}</p><h2 class="judulbesar">${esc(G.TOPIK[nx].n)}</h2><p>${G.ALAT[nx] ? `Ada alat interaktif: ${esc(G.ALAT[nx].n.toLowerCase())}. ` : ''}Diakhiri kuis singkat.</p><a class="tbl utama" href="#pelajaran/${nx}">${jalanP ? 'Lanjutkan' : 'Mulai pelajaran'}</a></div>` : `<div class="sobek">${VIS.ikon('target')}</div><div><h2 class="judulbesar">Semua pelajaran lulus</h2><p>Pertahankan dengan simulasi dan uji ulang.</p><a class="tbl utama" href="#latihan">Ke simulasi</a></div>`}</div></div></section><div class="wadah isirumah">
      ${gagalSimpan ? '<div class="jebakan">Browser menolak penyimpanan. Progres akan hilang saat halaman ditutup.</div>' : ''}
      <section class="papan"><div class="target baris"><svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="Target harian ${c.hariIni} dari ${D.target} XP"><circle cx="50" cy="50" r="42" class="c0"/>${p ? `<circle cx="50" cy="50" r="42" class="c1" stroke-dasharray="${K * p} ${K}" transform="rotate(-90 50 50)"/>` : ''}<text x="50" y="52" text-anchor="middle" class="t1">${c.hariIni}</text><text x="50" y="67" text-anchor="middle" class="t2">/${D.target} XP</text></svg><div><b>${p >= 1 ? 'Target hari ini tercapai' : 'Target hari ini'}</b><p class="kecil">Level ${c.level}, ${c.sisa} XP lagi ke level ${c.level + 1}</p></div></div>
      <div class="runtut"><span class="nyala ${c.runtutan ? 'ada' : ''}">${VIS.ikon('api')}</span><div><b>${c.runtutan ? `Runtutan ${c.runtutan} hari` : 'Mulai runtutanmu hari ini'}</b><div class="hari">${c.minggu.map(x => `<span class="${x.xp ? 'ada' : ''}" title="${x.xp} XP"><i></i>${x.d}</span>`).join('')}</div></div></div></section>
      <section class="lembar"><h2>Tugas hari ini</h2><ul class="tugas">
      ${aktifS ? `<li>${VIS.ikon('latihan')}<span><b>${esc(D.sesi.judul)}</b> belum selesai${D.sesi.mode === 'simulasi' ? ', waktunya terus berjalan' : ''}</span><a class="tbl" href="#sesi">Lanjutkan</a></li>` : ''}
      ${due.length ? `<li>${VIS.ikon('buku')}<span><b>${due.length} soal yang pernah salah</b> perlu diuji lagi</span><button type="button" data-aksi="ulang">Uji ulang</button></li>` : ''}
      ${!n ? '<li>' + VIS.ikon('kompas') + '<span><b>Diagnosis awal</b>: 21 soal, tiga dari setiap subtes, untuk menemukan titik lemahmu</span><button type="button" data-aksi="diagnosis">Mulai diagnosis</button></li>' : ''}
      ${pr.length ? `<li>${VIS.ikon('target')}<span><b>Topik terlemah:</b> ${esc(pr[0].m.n)}, ${persen(pr[0].ok, pr[0].n)} benar</span><button type="button" data-latih="${pr[0].m.id}">Latih topik ini</button></li>` : ''}
      <li>${VIS.ikon('latihan')}<span><b>Latihan campuran</b>: 14 soal dari semua subtes</span><button type="button" data-aksi="campur">Mulai</button></li></ul></section>
      <div class="dua"><section class="lembar"><h2>Kemajuan jalur</h2>${Object.keys(S).map(s => { const t = topikSubtes(s).length, d = selesaiSubtes(s); return `<a class="jalurmini" href="#belajar/${s}" data-s="${s}"><span class="bulat">${VIS.ikon(s)}</span><span class="nm">${S[s].n}${D.tuj.f.includes(s) ? ' <em>fokus</em>' : ''}</span><span class="deret">${topikSubtes(s).map(id => `<i class="${lulus(id) ? 'ada' : ''}"></i>`).join('')}</span><span class="kecil">${d}/${t}</span></a>`; }).join('')}</section>
      <section class="lembar"><h2>${mi < 0 ? 'Rencana minggu pertama' : 'Rencana minggu ' + (mi + 1)}, ${rm.tgl}</h2><p><b>TPS:</b> ${rm.tps}<br><b>Literasi dan PM:</b> ${rm.lit}<br><b>Evaluasi:</b> ${rm.ev}</p><a href="#rencana">Buka rencana 15 minggu</a></section></div></div>`;
  }
  function belajar(ke) {
    const nx = berikut();
    const X = [0, 1, 2, 1], px = i => 34 + X[i % 4] * 34, py = i => 46 + i * 92, lintas = (a, b) => { let d = `M${px(a)} ${py(a)}`; for (let i = a + 1; i <= b; i++) d += `C${px(i - 1)} ${py(i) - 40} ${px(i)} ${py(i) - 52} ${px(i)} ${py(i)}`; return d; };
    isi.innerHTML = `<div class="kepalahal"><div><h1>Peta jalur belajar</h1><p>Tujuh jalur, 36 stasiun. Tiap stasiun berisi kartu materi, contoh bertahap, dan kuis. Semua terbuka; tanda "Berikutnya" ${D.tuj.f.length ? 'mendahulukan jalur fokusmu' : 'mengikuti rencana 15 minggu'}.</p></div>${VIS.maskot('senang')}</div><div class="pilihjalur" role="navigation" aria-label="Lompat ke jalur">${Object.keys(S).map(s => `<a href="#belajar/${s}" data-s="${s}">${VIS.ikon(s)}${s}</a>`).join('')}</div><div class="petajalur">${Object.keys(S).map(s => { const T = G.MATERI.filter(m => m.s === s), n = T.length; return `<section class="lembar jalur" id="j-${s}" data-s="${s}"><div class="papannama">${VIS.ikon(s)}<div><h2>${S[s].n}</h2><span>${selesaiSubtes(s)} dari ${n} stasiun lulus${D.tuj.f.includes(s) ? ', jalur fokusmu' : ''}</span></div></div><div class="lintasan" style="height:${n * 92}px"><svg width="136" height="${n * 92}" aria-hidden="true"><path d="${lintas(0, n - 1)}" class="bantal"/>${T.map((m, i) => i < n - 1 && lulus(m.id) ? `<path d="${lintas(i, i + 1)}" class="lewat"/>` : '').join('')}<path d="${lintas(0, n - 1)}" class="kayu"/></svg><ol>${T.map((m, i) => { const p = D.pel[m.id], ok = lulus(m.id); return `<li class="${ok ? 'lulus' : ''} ${m.id === nx ? 'kiniS' : ''}" style="padding-left:${px(i) - 28}px"><a href="#pelajaran/${m.id}"><span class="titikS">${m.id === nx ? VIS.maskot('senang') : ok ? '✓' : i + 1}</span><span><b>${esc(m.n)}</b><small>${ok ? bintang(p.b) : p ? 'Belum lulus kuis' : m.id === nx ? 'Berikutnya' : m.pr === 'A' ? 'Prioritas utama' : m.pr === 'B' ? 'Penting' : 'Pelengkap'}${G.ALAT[m.id] ? ', alat interaktif' : ''}</small></span></a></li>`; }).join('')}</ol></div></section>`; }).join('')}</div>`;
    if (S[ke]) setTimeout(() => { const e = $('#j-' + ke); if (e) e.scrollIntoView(); }, 0);
  }
  const htmlFokus = l => `<div class="fokusp">${Object.keys(S).map(s => `<button type="button" data-fokus="${s}" data-s="${s}" aria-pressed="${l.includes(s)}"><span class="bulat">${VIS.ikon(s)}</span>${S[s].n}</button>`).join('')}</div>`;
  function profil() {
    const W = G.AWAN, u = W.user, c = capaian();
    isi.innerHTML = `<div class="sempit"><h1>Profil</h1>
      <section class="lembar">${!W.ada ? '<h2>Akun</h2><p>Login belum diaktifkan pada salinan website ini. Progres tersimpan di browser ini.</p>' : u ? `<h2>${esc(u.nama || u.email)}</h2><p>${esc(u.email)}<br><span class="kecil redup" id="statusAwan" role="status">${esc(W.status)}</span></p><div class="baris"><button type="button" data-aksi="sinkron">Sinkronkan sekarang</button><button type="button" data-aksi="keluar">Keluar</button><button type="button" class="polos" data-aksi="hapusAkun">Hapus akun</button></div>`
        : `<h2>Menghubungkan akun</h2><p id="statusAwan" class="kecil redup" role="status">${esc(W.status)}</p>`}<p id="pesanAkun" role="alert" class="tsalah"></p></section>
      <section class="lembar"><h2>Level ${c.level}</h2><div class="angka"><div><b>${G.angka(c.xp)}</b><span>XP</span></div><div><b>${c.runtutan}</b><span>hari beruntun</span></div><div><b>${Object.keys(D.pel).filter(lulus).length}/36</b><span>pelajaran lulus</span></div><div><b>${D.jwb.length}</b><span>soal dijawab</span></div></div><p class="kecil redup" style="margin:14px 0 0">Benar 10 XP, benar saat uji ulang 15 XP, salah 2 XP, lulus pelajaran 50 XP.</p></section>
      <section class="lembar"><h2>Lencana</h2><div class="lencana">${lencana().map(x => { const ok = x[2] >= x[3]; return `<div class="${ok ? 'ada' : ''}"><span aria-hidden="true">${ok ? '★' : '☆'}</span><b>${x[0]}</b><small>${ok ? 'Diraih' : x[1] + (x[3] > 1 ? ` (${Math.floor(x[2])}/${x[3]})` : '')}</small></div>`; }).join('')}</div></section>
      <section class="lembar"><h2>Tujuan dan fokus</h2><label class="bid">Kampus atau jurusan impian<input id="tujuan" maxlength="60" value="${esc(D.tuj.t)}" placeholder="Contoh: Teknik Informatika ITB"></label><p class="kecil redup" style="margin:14px 0 6px">Jalur fokus didahulukan di beranda dan peta.</p>${htmlFokus(D.tuj.f)}</section>
      <section class="lembar"><h2>Target harian</h2><div class="sebab" style="margin-bottom:0">${[[50, 'Santai'], [100, 'Rutin'], [200, 'Intensif']].map(([x, t]) => `<button type="button" data-target="${x}" aria-pressed="${D.target === x}">${t}: ${x} XP</button>`).join('')}</div></section>
      <section class="lembar"><h2>Cadangan</h2><p>Memulihkan cadangan akan menggabungkannya dengan progres sekarang.</p><div class="baris"><button type="button" data-aksi="ekspor">Unduh cadangan</button><button type="button" data-aksi="impor">Pulihkan cadangan</button><button type="button" class="polos" data-aksi="hapus">Hapus semua progres</button><input type="file" id="berkas" accept=".json,application/json" hidden></div><p id="pesan" role="status" class="kecil"></p></section></div>`;
  }
  function latihan() {
    isi.innerHTML = `<div class="kepalahal"><div><h1>Latihan</h1><p>Pilih satu topik untuk mengasah, atau simulasi dengan waktu ujian.</p></div>${VIS.maskot('semangat')}</div><div class="dua"><section class="lembar"><h2>Per topik</h2><p>Pembahasan muncul setelah setiap jawaban. Cocok saat mempelajari materi.</p><div style="display:grid;gap:12px"><label class="bid">Subtes<select id="ls"><option value="">Semua subtes</option>${Object.entries(S).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join('')}</select></label><label class="bid">Topik<select id="lt"></select></label><label class="bid">Jumlah soal<select id="ln"><option>5</option><option selected>10</option><option>20</option></select></label><div><button type="button" class="utama" id="lm">Mulai latihan</button></div></div></section>
      <div><section class="lembar"><h2>Simulasi satu subtes</h2><p>Jumlah soal dan waktu mengikuti format ujian. Pembahasan muncul di akhir.</p><div class="gulir"><table>${Object.entries(S).map(([k, v]) => `<tr><td data-s="${k}"><span class="bulat">${VIS.ikon(k)}</span></td><td>${v.n}<br><span class="kecil redup">${v.soal} soal, ${G.angka(v.menit)} menit</span></td><td class="n"><button type="button" data-sim="${k}" aria-label="Mulai simulasi ${v.n}">Mulai</button></td></tr>`).join('')}</table></div></section>
      <section class="lembar"><h2>Simulasi penuh</h2><p>160 soal, 195 menit, tujuh subtes berurutan. Siapkan waktu tanpa gangguan.</p><button type="button" class="utama" data-sim="semua">Mulai simulasi penuh</button><p class="kecil redup" style="margin:12px 0 0">Waktu per subtes memakai data 2026 karena rincian 2027 belum diumumkan. Bank soal bacaan terbatas, jadi sebagian soal verbal berulang mulai simulasi kedua.</p></section></div></div>`;
    const isiT = () => { const s = $('#ls').value; $('#lt').innerHTML = '<option value="">Semua topik</option>' + G.MATERI.filter(m => !s || m.s === s).map(m => `<option value="${m.id}">${s ? '' : m.s + ': '}${esc(m.n)}</option>`).join(''); };
    $('#ls').onchange = isiT; isiT();
    $('#lm').onclick = () => { const s = $('#ls').value, t = $('#lt').value, n = +$('#ln').value; if (t) latihTopik(t, n); else if (s) mulai(pilih(topikSubtes(s), n), { judul: 'Latihan ' + S[s].n }); else campur(n); };
  }
  const latihTopik = (t, n) => mulai(pilih([t], n), { judul: G.TOPIK[t].n });
  function campur(n, judul) { const k = Object.keys(S), out = []; k.forEach((s, i) => out.push(...pilih(topikSubtes(s), Math.floor(n / 7) + (i < n % 7 ? 1 : 0)))); mulai(out, { judul: judul || 'Latihan campuran' }); }
  function ulang(refs) { mulai(refs.slice(0, 20).map(a => ({ r: serupa(a), a })), { mode: 'ulang', judul: 'Uji ulang kesalahan' }); }

  let saring = { s: '', c: '', st: 'aktif' };
  function buku() {
    const semua = Object.entries(D.buku), due = jatuhTempo();
    const L = semua.filter(([, b]) => (!saring.s || b.s === saring.s) && (!saring.c || (saring.c === 'belum' ? !b.c : b.c === saring.c)) && (saring.st === 'semua' || (saring.st === 'kuasai') === kuasai(b))).sort((a, b) => (kuasai(a[1]) - kuasai(b[1])) || a[1].due - b[1].due || b[1].w - a[1].w);
    const op = (o, v) => o.map(([k, n]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${n}</option>`).join('');
    isi.innerHTML = `<div class="kepalahal"><div><h1>Buku kesalahan</h1><p>Soal yang pernah salah datang lagi setelah 1, 3, 7, 14, dan 30 hari sampai kamu menguasainya.</p></div>${VIS.maskot('senang')}</div>${!semua.length ? '<div class="lembar"><p>Belum ada soal salah. Setiap jawaban salah atau tebakan masuk ke sini dan diuji lagi setelah 1, 3, 7, 14, dan 30 hari.</p><a class="tbl utama" href="#latihan">Mulai latihan</a></div>' : `
      <div class="lembar baris ujung"><div><b>${due.length ? due.length + ' soal jatuh tempo hari ini' : 'Tidak ada uji ulang hari ini'}</b><br><span class="kecil redup">Lima uji ulang benar berturut-turut membuat soal berstatus dikuasai. Satu kesalahan mengulang dari awal.</span></div>${due.length ? '<button type="button" class="utama" data-aksi="ulang">Mulai uji ulang</button>' : ''}</div>
      <div class="baris" style="margin-bottom:14px"><label class="bid">Subtes<select data-saring="s">${op([['', 'Semua'], ...Object.entries(S).map(([k, v]) => [k, v.n])], saring.s)}</select></label><label class="bid">Penyebab<select data-saring="c">${op([['', 'Semua'], ...Object.entries(SEBAB).map(([k, v]) => [k, v[0]]), ['belum', 'Belum dipilih']], saring.c)}</select></label><label class="bid">Status<select data-saring="st">${op([['aktif', 'Masih dipelajari'], ['kuasai', 'Dikuasai'], ['semua', 'Semua']], saring.st)}</select></label></div>
      <div class="lembar">${L.length ? L.slice(0, 100).map(([r, b]) => rincian(r, { u: urut(ambil(r)), j: b.j }, r)).join('') + (L.length > 100 ? `<p class="kecil redup">Menampilkan 100 dari ${L.length}. Gunakan saringan.</p>` : '') : '<p>Tidak ada soal yang cocok dengan saringan ini.</p>'}</div>`}`;
  }

  const batang = (rows, max) => `<div class="btg">${rows.map(r => `<div class="l">${r.l}</div><div class="t" tabindex="0" data-tip="${esc(r.tip)}"><i style="width:${100 * r.v / max}%"></i></div><div class="v">${r.t}</div>`).join('')}</div>`;
  function analisis() {
    if (D.jwb.length < 1) { isi.innerHTML = '<h1>Analisis</h1><div class="lembar"><p>Analisis muncul setelah kamu menjawab soal. Diagnosis 21 soal memberi gambaran awal semua subtes.</p><button type="button" class="utama" data-aksi="diagnosis">Mulai diagnosis</button></div>'; return; }
    const st = statTopik(), pr = prioritas(), aktif = Object.values(D.buku), c = {}; aktif.forEach(b => { if (b.c) c[b.c] = (c[b.c] || 0) + 1; }); const jc = Object.values(c).reduce((a, b) => a + b, 0), belum = aktif.length - jc, cs = Object.entries(c).sort((a, b) => b[1] - a[1]);
    const sub = Object.keys(S).map(s => { const a = D.jwb.filter(j => j.s === s).slice(-60); return { s, n: a.length, ok: a.filter(j => j.ok).length, dtk: a.reduce((x, j) => x + j.ms, 0) / (a.length || 1) / 1000 }; });
    const mg = []; for (let i = 7; i >= 0; i--) { const b = tambahHari(1 - 7 * i), a = tambahHari(-6 - 7 * i), x = D.jwb.filter(j => j.w >= a && j.w < b); if (x.length) mg.push({ l: tgl(a).replace(/ \d{4}$/, '') + ' - ' + tgl(b - HARI / 2).replace(/ \d{4}$/, ''), n: x.length, ok: x.filter(j => j.ok).length }); }
    isi.innerHTML = `<div class="kepalahal"><div><h1>Analisis</h1><p>Lihat topik mana yang paling banyak memakan poinmu.</p></div>${VIS.maskot('senang')}</div><section class="lembar"><h2>Perbaiki lebih dulu</h2>${pr.length ? `<div class="gulir"><table><tr><th>Topik</th><th class="n">Akurasi</th><th class="n">Data</th><th></th></tr>${pr.map(x => `<tr><td>${esc(x.m.n)}<br><span class="kecil redup">${S[x.m.s].n}</span></td><td class="n">${persen(x.ok, x.n)}</td><td class="n">${x.n} soal</td><td class="n"><a href="#materi/${x.m.id}">Materi</a> <button type="button" data-latih="${x.m.id}">Latih</button></td></tr>`).join('')}</table></div><p class="kecil redup" style="margin:0">Urutan memakai 20 jawaban terakhir per topik dan prioritas materi. Topik dengan kurang dari 3 jawaban belum dinilai.</p>` : '<p>Belum ada topik dengan minimal 3 jawaban dan akurasi di bawah 85%.</p>'}</section>
      <div class="dua"><section class="lembar"><h2>Akurasi per subtes</h2>${batang(sub.map(x => ({ l: S[x.s].n, v: x.n ? x.ok / x.n * 100 : 0, t: x.n ? persen(x.ok, x.n) : 'belum ada', tip: `${S[x.s].n}: ${x.ok} benar dari ${x.n} jawaban terakhir` })), 100)}</section>
      <section class="lembar"><h2>Penyebab kesalahan</h2>${jc ? batang(cs.map(([k, n]) => ({ l: SEBAB[k][0], v: n, t: `${n} soal`, tip: `${SEBAB[k][0]}: ${n} dari ${jc} soal (${persen(n, jc)})` })), cs[0][1]) + `<p style="margin:14px 0 0"><b>Langkah berikutnya:</b> ${SEBAB[cs[0][0]][1]}</p>` : '<p>Pilih penyebab pada setiap jawaban salah agar polanya terlihat.</p>'}${belum ? `<p class="kecil" style="margin:10px 0 0">${belum} soal belum diberi penyebab. <a href="#buku" data-belum="1">Lengkapi di buku kesalahan</a>.</p>` : ''}</section></div>
      <div class="dua"><section class="lembar"><h2>Waktu per soal</h2><div class="gulir"><table><tr><th>Subtes</th><th class="n">Rata-rata</th><th class="n">Target</th></tr>${sub.filter(x => x.n).map(x => `<tr><td>${S[x.s].n}</td><td class="n">${Math.round(x.dtk)} dtk</td><td class="n">${Math.round(target(x.s))} dtk</td></tr>`).join('')}</table></div><p class="kecil redup" style="margin:0">Waktu termasuk membaca teks. Akurasi lebih penting daripada kecepatan sampai Maret.</p></section>
      <section class="lembar"><h2>Akurasi mingguan</h2>${batang(mg.map(x => ({ l: x.l, v: x.ok / x.n * 100, t: `${persen(x.ok, x.n)} (${x.n})`, tip: `${x.l}: ${x.ok} benar dari ${x.n} soal` })), 100)}<p class="kecil redup" style="margin:10px 0 0">Angka dalam kurung adalah jumlah soal.</p></section></div>
      ${D.sim.length ? `<section class="lembar"><h2>Riwayat simulasi</h2><div class="gulir"><table><tr><th>Tanggal</th>${Object.keys(S).map(s => `<th class="n">${s}</th>`).join('')}<th class="n">Total</th></tr>${D.sim.slice(-12).reverse().map(x => { const v = Object.values(x.h); return `<tr><td>${tgl(x.w)}</td>${Object.keys(S).map(s => `<td class="n">${x.h[s] ? persen(...x.h[s]) : '-'}</td>`).join('')}<td class="n">${persen(v.reduce((a, y) => a + y[0], 0), v.reduce((a, y) => a + y[1], 0))}</td></tr>`; }).join('')}</table></div></section>` : ''}
      <section class="lembar"><h2>Semua topik</h2><div class="gulir"><table><tr><th>Subtes</th><th>Topik</th><th class="n">Dijawab</th><th class="n">Akurasi 20 terakhir</th><th class="n">Rata-rata waktu</th></tr>${st.map(x => `<tr><td>${x.m.s}</td><td><a href="#materi/${x.m.id}">${esc(x.m.n)}</a></td><td class="n">${x.total}</td><td class="n">${x.n ? persen(x.ok, x.n) : '-'}</td><td class="n">${x.n ? Math.round(x.dtk) + ' dtk' : '-'}</td></tr>`).join('')}</table></div></section>`;
  }
  function materi(id) {
    const i = Math.max(0, G.MATERI.findIndex(m => m.id === id)), m = G.MATERI[i], x = statTopik()[i], opsi = {}; G.MATERI.forEach(t => (opsi[t.s] = opsi[t.s] || []).push(t));
    const prior = { A: 'Prioritas A: kuasai lebih dulu', B: 'Prioritas B: penting', C: 'Prioritas C: pelengkap' };
    isi.innerHTML = `<div class="susun"><aside class="daftar" aria-label="Daftar topik">${Object.entries(opsi).map(([s, l]) => `<h3>${S[s].n}</h3>${l.map(t => `<a href="#materi/${t.id}" ${t === m ? 'aria-current="page"' : ''}>${esc(t.n)}</a>`).join('')}`).join('')}</aside>
      <div><label class="bid pilihtopik">Topik<select id="pt">${Object.entries(opsi).map(([s, l]) => `<optgroup label="${S[s].n}">${l.map(t => `<option value="${t.id}" ${t === m ? 'selected' : ''}>${esc(t.n)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <article class="lembar"><p class="kecil redup" style="margin-bottom:4px">${S[m.s].n}. ${prior[m.pr]}${x.n ? `. Akurasimu ${persen(x.ok, x.n)}` : ''}</p><h1>${esc(m.n)}</h1><div class="gulir">${f(m.html)}</div><div class="baris" style="margin-top:20px"><a class="tbl utama" href="#pelajaran/${m.id}">Buka pelajaran interaktif</a><button type="button" data-latih="${m.id}">Latih topik ini</button>${G.MATERI[i + 1] ? `<a class="tbl" href="#materi/${G.MATERI[i + 1].id}">Topik berikutnya</a>` : ''}</div><p class="kecil" style="margin:14px 0 0">${videoLink(m)}</p></article></div></div>`;
    $('#pt').onchange = e => { location.hash = '#materi/' + e.target.value; }; const k = $('.daftar [aria-current]'), dd = $('.daftar'); if (k) dd.scrollTop = k.offsetTop - dd.offsetTop - 120;
  }
  function rencana() {
    const mi = minggu(), cek = (i, k, t) => `<label><input type="checkbox" data-ren="${i}-${k}" ${D.rencana[i + '-' + k] > 0 ? 'checked' : ''}> ${t}</label>`;
    isi.innerHTML = `<div class="kepalahal"><div><h1>Rencana 15 minggu</h1><p>4 Januari sampai 18 April 2027. Beban acuan 2 jam pada hari kerja, 4 jam pada Sabtu, dan evaluasi setengah hari pada Minggu.</p></div>${VIS.maskot('senang')}</div>${G.FASE.map((n, fz) => `<section class="lembar"><h2>Fase ${fz + 1}: ${n}</h2><div class="gulir"><table><tr><th>Minggu</th><th>TPS</th><th>Literasi dan PM</th><th>Evaluasi</th></tr>${G.RENCANA.map((r, i) => r.fase !== fz ? '' : `<tr class="${i === mi ? 'kini' : ''}"><td><b>${i + 1}</b><br><span class="kecil">${r.tgl}</span></td><td>${cek(i, 'tps', r.tps)}</td><td>${cek(i, 'lit', r.lit)}</td><td>${cek(i, 'ev', r.ev)}</td></tr>${r.t.length ? `<tr class="${i === mi ? 'kini' : ''}"><td></td><td colspan="3" class="kecil">Materi: ${r.t.map(t => `<a href="#materi/${t}">${esc(G.TOPIK[t].n)}</a>`).join('; ')}</td></tr>` : ''}`).join('')}</table></div></section>`).join('')}
      <section class="lembar"><h2>Target akurasi</h2><div class="gulir"><table><tr><th>Waktu</th><th class="n">Topik prioritas A</th><th class="n">Campuran berwaktu</th></tr><tr><td>Akhir fase 1</td><td class="n">70%</td><td class="n">50-55%</td></tr><tr><td>Akhir fase 2</td><td class="n">80%</td><td class="n">60-65%</td></tr><tr><td>Akhir fase 3</td><td class="n">85%</td><td class="n">70-75%</td></tr></table></div><p class="kecil redup" style="margin:0">Target ini patokan belajar, bukan ramalan kelulusan.</p></section>
      <section class="lembar"><h2>Tanggal resmi</h2><ul><li>Registrasi akun SNPMB: 13 Januari-5 April 2027</li><li>Pendaftaran UTBK-SNBT: 29 Maret-5 April 2027</li><li>Batas pembayaran: 6 April 2027</li><li>Unduh kartu: 11-14 April 2027</li><li>Pelaksanaan: 20-29 April 2027</li><li>Pengumuman: 1 Juni 2027</li></ul><p class="kecil redup" style="margin:0">Periksa lagi di <a href="https://snpmb.id/jadwal-penting" rel="noopener">snpmb.id</a> sebelum setiap tenggat.</p></section>`;
  }

  /* ---------- halaman depan (belum masuk) ---------- */
  const awal = { i: 0, n: '', t: '', f: [], target: 100, pakai: false };
  const kepalaDepan = tbl => `<header class="kepaladepan"><a class="merek" href="#" aria-label="Jalur UTBK, halaman awal">${VIS.logo}</a>${tbl}</header>`;
  const sisaHari = () => Math.ceil((+new Date('2027-04-20T00:00') - awalHari()) / HARI);
  const titipan = () => D.jwb.length ? `<p class="titipan">Ada ${D.jwb.length} jawaban tersimpan di perangkat ini. Setelah masuk, kamu bisa memindahkannya ke akunmu.</p>` : '';
  function depan() {
    const h = sisaHari();
    isi.innerHTML = `<section class="panggung utamaP">${VIS.adegan()}${kepalaDepan('<a class="tbl" href="#masuk">Masuk</a>')}
      <div class="wadah"><h1>Satu jalur menuju kampus impianmu</h1><p class="ajak">Belajar UTBK 2027 lewat pelajaran yang bisa digeser, diketuk, dan dicoba. Soal yang salah akan datang lagi sampai kamu bisa.</p><div class="baris"><a class="tbl utama besarT" href="#mulai">Mulai perjalanan</a><a class="tbl besarT" href="#masuk">Saya sudah punya akun</a></div>${h > 0 ? `<p class="hitung"><b>${h} hari</b> lagi menuju UTBK</p>` : ''}${titipan()}</div></section>
      <section class="pitaD putih"><div class="wadah belah"><div><h2>Geser dulu, rumusnya menyusul</h2><p>Coba ubah nilai a, b, dan c. Lihat parabolanya bergerak. Ada ${Object.keys(G.ALAT).length} alat seperti ini di dalam pelajaran.</p>${VIS.maskot('semangat')}</div><div class="lembar" data-s="PK"><div class="pita">${VIS.ikon('PK')}<span>${esc(G.ALAT['pk-fungsi'].n)}</span></div><div id="alatDepan" class="alat"></div></div></div></section>
      <section class="pitaD"><div class="wadah"><h2>Tujuh jalur, 36 stasiun</h2><p>Setiap subtes UTBK punya jalur sendiri. Setiap stasiun ditutup kuis singkat.</p><div class="tujuh">${Object.keys(S).map(s => `<div data-s="${s}"><span class="bulat">${VIS.ikon(s)}</span><b>${S[s].n}</b><span class="deret">${topikSubtes(s).map(() => '<i class="ada"></i>').join('')}</span><small>${topikSubtes(s).length} stasiun</small></div>`).join('')}${VIS.maskot('senang')}</div></div></section>
      <section class="pitaD kuning"><div class="wadah"><h2>Salah hari ini, bisa bulan depan</h2><p>Jawaban salah masuk buku kesalahan, kamu pilih penyebabnya, lalu soalnya diuji lagi dengan jarak yang makin panjang.</p><ol class="ulangan">${['Besok', '3 hari', '7 hari', '14 hari', '30 hari'].map(x => `<li><i></i>${x}</li>`).join('')}<li class="tuntas">${VIS.maskot('semangat')}Dikuasai</li></ol></div></section>
      <section class="pitaD tutupD"><div class="wadah"><h2>Kereta berangkat hari ini</h2><p>Gratis. Progresmu tersimpan dan bisa dilanjutkan di HP maupun laptop.</p><a class="tbl utama besarT" href="#mulai">Buat akun</a></div></section>
      <footer class="kakiD"><div class="wadah">Semua soal dibuat baru untuk latihan. Situs ini bukan terbitan resmi SNPMB. Jadwal resmi ada di <a href="https://snpmb.id" rel="noopener">snpmb.id</a>.</div></footer>`;
    G.ALAT['pk-fungsi'].f($('#alatDepan'));
  }
  const kakiAkun = `<p id="statusAwan" class="kecil redup" role="status"></p><p id="pesanAkun" role="alert" class="tsalah"></p>`;
  const tombolGoogle = () => G.MASUK_GOOGLE ? '<button type="button" class="penuh" data-aksi="google">Lanjut dengan Google</button><p class="atau">atau pakai email</p>' : '';
  function layarMasuk() {
    isi.innerHTML = `<section class="panggung pintu">${VIS.adegan()}${kepalaDepan('<a class="tbl" href="#mulai">Buat akun</a>')}<div class="kartuP">${VIS.maskot('senang', 'intip')}<h1>Selamat datang lagi</h1>${titipan()}${tombolGoogle()}<form id="formAkun"><label class="bid">Email<input name="email" type="email" autocomplete="username" required></label><label class="bid">Kata sandi<input name="sandi" type="password" autocomplete="current-password" required></label><button type="submit" class="utama besarT" value="masuk">Masuk</button><button type="button" class="polos" data-aksi="lupa">Lupa kata sandi</button></form>${kakiAkun}</div></section>`;
    $('#statusAwan').textContent = G.AWAN.status;
  }
  const NAIK = [
    () => `<h1 tabindex="-1">Kenalan dulu, yuk</h1><label class="bid">Nama panggilan<input id="awalNama" autocomplete="nickname" maxlength="40" value="${esc(awal.n)}"></label><label class="bid">Kampus atau jurusan impian (boleh dikosongkan)<input id="awalTuju" maxlength="60" value="${esc(awal.t)}" placeholder="Contoh: Teknik Informatika ITB"></label>`,
    () => `<h1 tabindex="-1">Jalur mana yang paling menantang?</h1><p>Pilih satu atau lebih. Jalur ini akan didahulukan.</p>${htmlFokus(awal.f)}`,
    () => `<h1 tabindex="-1">Seberapa jauh setiap hari?</h1><p>Satu jawaban benar bernilai 10 XP. Target bisa diubah kapan saja.</p><div class="laju">${[[50, 'Santai', 'sekitar 5 soal benar'], [100, 'Rutin', 'sekitar 10 soal benar'], [200, 'Intensif', 'sekitar 20 soal benar']].map(([x, n, k], i) => `<button type="button" data-tgt="${x}" aria-pressed="${awal.target === x}"><span class="nyala ada">${VIS.ikon('api').repeat(i + 1)}</span><b>${n}</b><span>${x} XP</span><small>${k}</small></button>`).join('')}</div>`,
    () => `<h1 tabindex="-1">Simpan tempat dudukmu${awal.n.trim() ? ', ' + esc(awal.n.trim()) : ''}</h1><p>Akun menyimpan progresmu di semua perangkat.</p>${titipan()}${tombolGoogle()}<form id="formAkun"><label class="bid">Email<input name="email" type="email" autocomplete="username" required></label><label class="bid">Kata sandi (minimal 8 karakter)<input name="sandi" type="password" autocomplete="new-password" minlength="8" required></label><button type="submit" class="utama besarT" value="daftar">Buat akun dan berangkat</button></form>${kakiAkun}<p class="kecil redup">Yang disimpan: nama, email, tujuan, jawaban, dan catatan belajarmu. Datamu tidak ditampilkan kepada pengguna lain. Akun dapat dihapus kapan saja.</p>`
  ];
  function naik(diam) {
    const i = awal.i, n = NAIK.length;
    isi.innerHTML = `<section class="panggung pintu">${VIS.adegan(diam ? 'diam' : '')}${kepalaDepan('<a class="tbl" href="#masuk">Masuk</a>')}<div class="kartuP lebarP"><div class="rel relk" role="progressbar" aria-label="Langkah pendaftaran" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${i + 1}"><i style="width:${100 * i / (n - 1)}%"></i><b style="left:${100 * i / (n - 1)}%">${VIS.maskot(i === n - 1 ? 'semangat' : 'senang')}</b></div>${NAIK[i]()}<div class="baris ujung kakiN">${i ? '<button type="button" data-naik="mundur">Kembali</button>' : '<a class="tbl" href="#">Kembali</a>'}${i < n - 1 ? '<button type="button" class="utama" data-naik="maju">Lanjut</button>' : ''}</div></div></section>`;
    const s = $('#statusAwan'); if (s) s.textContent = G.AWAN.status;
  }
  function langkahNaik(k) { awal.i = Math.max(0, Math.min(NAIK.length - 1, awal.i + (k === 'maju' ? 1 : -1))); naik(true); scrollTo(0, 0); $('.kartuP h1').focus({ preventScroll: true }); }

  /* ---------- navigasi dan kejadian ---------- */
  const MENU = [['beranda', 'Beranda', beranda], ['belajar', 'Belajar', belajar], ['latihan', 'Latihan', latihan], ['buku', 'Kesalahan', buku], ['analisis', 'Analisis', analisis], ['rencana', 'Rencana', rencana]], LAIN = { materi: [materi, 'Ringkasan', 'belajar'], pelajaran: [pelajaran, 'Pelajaran', 'belajar'], profil: [profil, 'Profil', ''], sesi: [layarSesi, 'Sesi', 'latihan'] };
  let hal = '';
  function gambar() {
    const [h, a] = location.hash.slice(1).split('/'); if ((hal === 'sesi' && h !== 'sesi') || hal === 'pelajaran') { tutupWaktu(); simpanLokal(); } hal = h; clearInterval(detak); $('#tip').hidden = true;
    const tutupPintu = G.AWAN.ada && !aktif; document.body.classList.toggle('luar', tutupPintu); if (tutupPintu) { document.body.classList.remove('fokus', 'rumahku'); (h === 'mulai' ? () => naik() : h === 'masuk' ? layarMasuk : depan)(); scrollTo(0, 0); document.title = 'Jalur UTBK 2027'; return; }
    const L = Object.hasOwn(LAIN, h) ? LAIN[h] : null, m = MENU.find(x => x[0] === h) || MENU[0], pilihan = L ? L[2] : m[0]; $('#nav').innerHTML = MENU.map(x => `<a href="#${x[0]}" ${x[0] === pilihan ? 'aria-current="page"' : ''}>${VIS.ikon(x[0])}<span>${x[1]}</span></a>`).join('');
    kepalaAkun(); document.body.classList.toggle('rumahku', !L && m[0] === 'beranda'); document.body.classList.toggle('fokus', h === 'pelajaran' || (h === 'sesi' && !!D.sesi && !D.sesi.selesai)); (L ? L[0] : m[2])(a); scrollTo(0, 0); document.title = (L ? L[1] : m[1]) + ' - Jalur UTBK 2027';
  }
  function kepalaAkun() { const u = G.AWAN.user, e = $('#akun'); e.textContent = u ? (u.nama || u.email.split('@')[0]) : 'Profil'; }
  const pesan = t => { const e = $('#pesan'); if (e) e.textContent = t; };
  const pesanAkun = t => { const e = $('#pesanAkun'); if (e) e.textContent = t; };
  const sibuk = async (t, kerja) => { t.disabled = true; pesanAkun(''); const g = await kerja(); if (t.isConnected) t.disabled = false; if (g) pesanAkun(g); };
  const AKSI = {
    google: t => sibuk(t, async () => { awal.pakai = hal === 'mulai'; const g = await G.AWAN.google(); awal.pakai = false; return g; }), sinkron: t => sibuk(t, async () => { await G.AWAN.sinkron(); return ''; }),
    lupa(t) { const e = $('#formAkun').email.value.trim(); if (!e) return pesanAkun('Isi email dulu, lalu klik Lupa kata sandi.'); sibuk(t, async () => { const g = await G.AWAN.lupa(e); return g || 'Jika email itu terdaftar, tautan untuk mengganti kata sandi sudah dikirim. Periksa juga folder spam.'; }); },
    keluar: t => sibuk(t, async () => { await G.AWAN.keluar(); return ''; }),
    hapusAkun(t) { if (confirm('Hapus akun beserta seluruh progres daring? Tindakan ini tidak dapat dibatalkan.')) sibuk(t, () => G.AWAN.hapusAkun()); },
    ulang: () => ulang(jatuhTempo()), diagnosis: () => campur(21, 'Diagnosis awal'), campur: () => campur(14),
    ekspor() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({}, D, { sesi: null, belajar: null }))], { type: 'application/json' })); a.download = 'progres-utbk-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); pesan('Cadangan diunduh.'); },
    impor: () => $('#berkas').click(),
    hapus() { if (confirm('Hapus semua jawaban, buku kesalahan, pelajaran, dan centang rencana' + (G.AWAN.user ? ' di akun ini, termasuk salinan daring' : ' di browser ini') + '? Tindakan ini tidak dapat dibatalkan.')) { const t = D.tema; const j = D.tuj, tg = D.target; D = kosong(); D.tema = t; D.tuj = j; D.target = tg; D.rv = D.reset = Date.now(); punya = []; simpan(); gambar(); pesan('Semua progres dihapus.'); } }
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset, z = D.sesi;
    if (d.aksi) return AKSI[d.aksi](t); if (d.latih) return latihTopik(d.latih, 10);
    if (d.sim) { return d.sim === 'semua' ? mulaiSimulasi(Object.keys(S), 'Simulasi penuh') : mulaiSimulasi([d.sim], 'Simulasi ' + S[d.sim].n); }
    if (d.serupa) { const r = d.serupa, q = ambil(r); return r.startsWith('g:') ? mulai(Array.from({ length: q.h ? 2 : 5 }, () => serupa(r)).flatMap(x => q.h ? [0, 1, 2, 3].map(i => x.replace(/\d$/, i)) : [x]).slice(0, 5), { judul: 'Soal serupa: ' + G.TOPIK[q.t].n }) : latihTopik(q.t, 5); }
    if (d.naik) return langkahNaik(d.naik);
    if (d.fokus) { const l = aktif || !G.AWAN.ada ? D.tuj.f : awal.f, i = l.indexOf(d.fokus); if (i < 0) l.push(d.fokus); else l.splice(i, 1); t.setAttribute('aria-pressed', i < 0); if (l === D.tuj.f) { D.tuj.w = Date.now(); simpan(); } return; }
    if (d.tgt) { awal.target = +d.tgt; t.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === t)); return; }
    if (d.target) { D.target = +d.target; simpan(); return profil(); }
    if (d.pel) { const P = D.belajar; tutupWaktu(); if (d.pel === 'ulang') mulaiPelajaran(P.id); else if (d.pel === 'buka') P.buka++; else { P.i += d.pel === 'maju' ? 1 : -1; P.buka = 0; } simpanLokal(); pelajaran(D.belajar.id); if (d.pel === 'buka') { const b = $('[data-pel=buka]') || $('#maju'); b.focus(); } else { scrollTo(0, 0); const j = $('#judulL'); if (j) j.focus(); } return; }
    if (d.belum) saring = { s: '', c: 'belum', st: 'semua' };
    if (d.c) { const w = t.parentNode, b = D.buku[w.dataset.sebab]; if (b) { b.c = d.c; b.u = Date.now(); simpan(); w.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === t)); const s = $('#saran'); if (s) s.textContent = SEBAB[d.c][1]; } return; }
    if (t.id === 'tema') { D.tema = document.documentElement.dataset.tema === 'gelap' ? 'terang' : 'gelap'; simpan(); return tema(); }
    const k = kini(); if (d.o !== undefined && k) return setJawab(+d.o); if (t.id === 'periksa') return periksa(false); if (t.id === 'takTahu') return periksa(true);
    if (t.id === 'tebakan' && k) { const b = k.b; masukBuku(kunciBuku(b), ambil(b.r), b.a ? null : b.j, 'tebak'); b.tebak = true; simpan(); t.disabled = true; t.textContent = 'Masuk buku kesalahan'; return; }
    if (hal !== 'sesi' || !z) return;
    if (d.ke !== undefined) return pindah(+d.ke);
    if (t.id === 'mundur') pindah(z.i - 1); else if (t.id === 'tutup') lanjutBagian(false);
    else if (t.id === 'maju') { if (z.i < z.butir.length - 1) pindah(z.i + 1); else selesai(); }
    else if (t.id === 'henti') { if (z.mode !== 'simulasi' || confirm('Akhiri simulasi sekarang? Soal kosong pada subtes yang sudah dibuka dihitung salah.')) selesai(); }
  });
  document.addEventListener('input', e => {
    const t = e.target, z = D.sesi;
    if (t.id === 'isian') setJawab(t.value); else if (t.id === 'awalNama') awal.n = t.value; else if (t.id === 'awalTuju') awal.t = t.value;
    else if (t.id === 'tujuan') { D.tuj.t = t.value.trim(); D.tuj.w = Date.now(); simpan(); }
    else if (t.dataset.pm !== undefined) { const b = kini().b, a = Array.isArray(b.j) ? b.j.slice() : []; a[+t.dataset.pm] = t.value === 'true'; setJawab(a); }
    else if (t.id === 'ragu') { z.butir[z.i].ragu = t.checked; simpan(); $(`.peta [data-ke="${z.i}"]`).classList.toggle('ragu', t.checked); }
    else if (t.dataset.cat) { const bk = D.buku[t.dataset.cat]; bk.cat = t.value; bk.u = Date.now(); simpan(); }
    else if (t.dataset.ren) { D.rencana[t.dataset.ren] = t.checked ? Date.now() : -Date.now(); simpan(); }
    else if (t.dataset.saring) { saring[t.dataset.saring] = t.value; buku(); $(`[data-saring="${t.dataset.saring}"]`).focus(); }
  });
  document.addEventListener('change', async e => {
    if (e.target.id !== 'berkas' || !e.target.files[0]) return; const b = e.target.files[0]; e.target.value = '';
    try { const d = JSON.parse(await b.text()); if (!sah(d)) throw 0; const x = bersih(d); x.rv = D.rv = Date.now(); x.reset = D.reset = 0; D = gabungData(D, x); if (!D.tema) D.tema = x.tema; simpan(); tema(); gambar(); pesan(`Cadangan digabungkan. Sekarang ada ${D.jwb.length} jawaban.`); } catch (_) { pesan('Berkas ini bukan cadangan yang valid. Progresmu tidak berubah.'); }
  });
  document.addEventListener('keydown', e => {
    if ((hal !== 'pelajaran' && (hal !== 'sesi' || !D.sesi || D.sesi.selesai)) || e.ctrlKey || e.altKey || e.metaKey) return; const t = e.target, tulis = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT'; if (tulis && t.id !== 'isian') return; if (t.closest('.alat')) return;
    if (e.key === 'Enter') { if (t.closest('button,a,summary') && !t.dataset.o) return; e.preventDefault(); const b = $('#periksa') || $('[data-pel=buka]') || $('#maju'); if (b && !b.disabled) b.click(); return; }
    if (tulis) return; const n = 'abcde'.indexOf(e.key.toLowerCase()), o = isi.querySelectorAll('[data-o]')[n]; if (n >= 0 && o && !o.disabled) { o.click(); o.focus(); }
  });
  const tip = $('#tip'), tampil = e => { const t = e.target.closest && e.target.closest('[data-tip]'); if (!t) { tip.hidden = true; return; } tip.textContent = t.dataset.tip; tip.hidden = false; const r = t.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, r.left)) + 'px'; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 6) + 'px'; };
  document.addEventListener('mouseover', tampil); document.addEventListener('focusin', tampil); addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });
  function tema() { const g = D.tema ? D.tema === 'gelap' : matchMedia('(prefers-color-scheme:dark)').matches; document.documentElement.dataset.tema = g ? 'gelap' : 'terang'; const b = $('#tema'); b.innerHTML = VIS.ikon('tema'); b.title = g ? 'Tema terang' : 'Tema gelap'; b.setAttribute('aria-label', b.title); }

  document.addEventListener('submit', e => {
    if (e.target.id !== 'formAkun') return; e.preventDefault(); const x = e.target, t = e.submitter || x.querySelector('[value=masuk]'), em = x.email.value.trim();
    if (t.value !== 'daftar') return sibuk(t, () => G.AWAN.masuk(em, x.sandi.value));
    awal.pakai = true; sibuk(t, async () => { const g = await G.AWAN.daftar(em, x.sandi.value, awal.n.trim()); awal.pakai = false; if (!g && hal === 'beranda') gambar(); return g; });
  });

  /* ---------- akun ---------- */
  const AKTIF = KUNCI + ':aktif', kunciAkun = uid => KUNCI + ':' + uid;
  const catatAktif = uid => { aktif = uid; kunciKini = uid ? kunciAkun(uid) : KUNCI; try { if (uid) localStorage.setItem(AKTIF, uid); else localStorage.removeItem(AKTIF); } catch (e) { gagalSimpan = true; } };
  const kait = {
    ganti(u) {
      if ((u ? u.uid : null) !== aktif) {
        const tamu = aktif ? null : D; catatAktif(u ? u.uid : null); D = muat(kunciKini);
        if (u && tamu && (tamu.jwb.length || Object.keys(tamu.pel).length) && confirm(`Masukkan progres di perangkat ini (${tamu.jwb.length} jawaban) ke akun ${u.email}?`)) { tamu.rv = tamu.reset = 0; const s = tamu.sesi, b = tamu.belajar; D = gabungData(D, tamu); D.sesi = D.sesi || s; D.belajar = D.belajar || b; localStorage.removeItem(KUNCI); }
        if (u && awal.pakai) { D.tuj = { t: awal.t.trim(), f: awal.f.slice(), w: Date.now() }; D.target = awal.target; }
        punya = null; lencanaBaru(); simpanLokal(); tema();
      }
      if (u && ['profil', 'masuk', 'mulai'].includes(hal)) location.hash = '#beranda'; else gambar();
    },
    gabung(teks, uid) { if (uid !== aktif) return null; if (teks) try { const d = JSON.parse(teks); if (sah(d)) { const x = bersih(d), l = Object.assign({}, D); D = gabungData(D, x); if (x.target !== D.target && l.jwb.length === 0) D.target = x.target; } } catch (e) { /* salinan rusak diganti data lokal */ } return untukAwan(); },
    terima(teks, uid) { if (uid !== aktif) return; simpanLokal(); if (!['sesi', 'pelajaran'].includes(hal) && teks !== kait.akhir && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { const y = scrollY; if (hal !== 'buku') gambar(); scrollTo(0, y); } kait.akhir = teks; },
    keluar(uid, bersihkan) { if (bersihkan) localStorage.removeItem(kunciAkun(uid)); }
  };
  G.AWAN.saat(() => { const e = $('#statusAwan'); if (e) e.textContent = G.AWAN.status; kepalaAkun(); });
  addEventListener('storage', e => { if (e.key !== kunciKini || !e.newValue) return; try { const d = JSON.parse(e.newValue); if (sah(d)) { D = gabungData(D, bersih(d)); } } catch (_) { /* abaikan */ } });

  try { catatAktif(G.AWAN.ada ? localStorage.getItem(AKTIF) : null); } catch (e) { /* penyimpanan diblokir */ }
  D = muat(kunciKini); lencanaBaru();
  addEventListener('hashchange', gambar); addEventListener('pagehide', () => { if (hal === 'sesi' || hal === 'pelajaran') { tutupWaktu(); simpanLokal(); } });
  document.addEventListener('visibilitychange', () => { if (hal !== 'sesi' && hal !== 'pelajaran') return; const sim = hal === 'sesi' && D.sesi && D.sesi.mode === 'simulasi'; if (sim) return; if (document.hidden) { tutupWaktu(); simpanLokal(); } else masuk = Date.now(); });
  $('.merek').innerHTML = VIS.logo; tema(); gambar(); if (G.AWAN.mulai) G.AWAN.mulai(kait);
})();
