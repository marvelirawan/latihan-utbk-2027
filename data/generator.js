// Pembuat soal kuantitatif. Benih (seed) yang sama selalu menghasilkan soal yang sama.
// Tiap generator mengembalikan { h?: bacaan, j?: judul, qs: [soal] }. Opsi pertama = jawaban benar.
(function (G) {
  const GEN = G.GEN = [];
  const g = (id, t, d, f) => GEN.push({ id, t, s: G.TOPIK[t].s, d, f });
  G.rng = function (seed) {
    let a = (seed * 2654435761) >>> 0;
    const R = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    R(); R();
    return { f: R, i: (x, y) => x + Math.floor(R() * (y - x + 1)), p: arr => arr[Math.floor(R() * arr.length)],
      s: arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; } };
  };
  const fn = G.angka = n => { const x = Math.round(n * 1e6) / 1e6; const [a, b] = Math.abs(x).toString().split('.'); return (x < 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : ''); };
  const rp = n => 'Rp' + fn(n);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fr = (a, b) => { const k = gcd(a, b); a /= k; b /= k; if (b < 0) { a = -a; b = -b; } return b === 1 ? fn(a) : (a < 0 ? '−' : '') + '{' + Math.abs(a) + '/' + b + '}'; };
  const C = (n, r) => { if (r < 0 || r > n) return 0; let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
  const F = n => n < 2 ? 1 : n * F(n - 1);
  // Lima opsi numerik unik: benar, lalu pengecoh dari kesalahan umum
  function ops(r, ok, cand, o) {
    o = Object.assign({ f: fn, step: Math.max(1, Math.round(Math.abs(ok) * 0.1)), pos: ok > 0 }, o);
    const seen = new Set([o.f(ok)]), out = [o.f(ok)];
    const add = v => { if (!isFinite(v) || (o.pos && v <= 0)) return; const s = o.f(v); if (!seen.has(s) && out.length < 5) { seen.add(s); out.push(s); } };
    cand.forEach(add);
    for (let i = 1; out.length < 5 && i < 60; i++) { add(ok + i * o.step); add(ok - i * o.step); }
    return out;
  }
  const pg = (q, o, e) => ({ q, o, e, u: 1 }), isi = (q, a, e) => ({ k: 'isian', q, o: a, e });

  /* ================= PU kuantitatif ================= */
  g('polahari', 'pu-kuant', 2, r => {
    const a = r.i(20, 60), b = r.i(3, 9), c = r.i(1, 4), v = [a]; for (let i = 0; i < 6; i++) v.push(v[i] + b + c * i);
    const jenis = r.p(['pengunjung taman baca', 'loyang roti terjual', 'botol air terjual']);
    const t = v.slice(2);
    return { qs: [pg(`Data jumlah ${jenis} dari hari ketiga sampai hari ketujuh adalah ${t.map(fn).join(', ')}. Jika pola yang sama berlaku sejak hari pertama, data hari pertama adalah ...`,
      ops(r, v[0], [v[1], v[2] - (v[3] - v[2]), v[2] - 2 * (v[3] - v[2]), v[0] - b, v[0] + c]),
      `Selisihnya ${[2, 3, 4, 5].map(i => v[i + 1] - v[i]).join(', ')}, jadi selisih bertambah ${c}. Mundur: selisih hari ke-2 ke ke-3 adalah ${v[2] - v[1]}, sehingga hari ke-2 = ${v[1]}. Selisih sebelumnya ${v[1] - v[0]}, sehingga hari pertama = ${fn(v[0])}.`)] };
  });
  g('rasio3', 'pu-kuant', 1, r => {
    const [x, y, z] = r.p([[2, 3, 5], [3, 4, 5], [1, 3, 4], [2, 5, 7], [4, 5, 7], [3, 5, 8]]), k = r.i(6, 25), n = r.p([['tepung', 'gula', 'mentega'], ['pasir', 'semen', 'kerikil'], ['jeruk', 'apel', 'mangga']]);
    return { qs: [pg(`Perbandingan berat ${n[0]}, ${n[1]}, dan ${n[2]} dalam sebuah campuran adalah ${x} : ${y} : ${z}. Jika berat ${n[2]} lebih banyak ${fn((z - x) * k)} gram daripada ${n[0]}, berat seluruh campuran adalah ... gram.`,
      ops(r, (x + y + z) * k, [z * k, (z - x) * k * (x + y + z), (x + y) * k, (x + z) * k, (y + z) * k]),
      `Selisih ${z} − ${x} = ${z - x} bagian = ${fn((z - x) * k)} gram, jadi 1 bagian = ${k} gram. Total ${x + y + z} bagian = ${fn((x + y + z) * k)} gram.`)] };
  });
  g('xy', 'pu-kuant', 2, r => {
    const m = r.i(2, 6), x = r.i(2, 9), k = r.i(2, 5), t = r.i(1, 3);
    if (t === 1) return { qs: [isi(`Diketahui x^2 = {${m * x}/y} dan xy = ${m}. Nilai ${k}x adalah ...`, k * x, `Kalikan kedua ruas dengan y: x^2y = ${m * x}. Tulis x · (xy) = ${m * x}, sehingga ${m}x = ${m * x} dan x = ${x}. Yang diminta ${k}x = ${k * x}.`)] };
    if (t === 2) return { qs: [isi(`Diketahui x^3 = {${m * m * x}/y^2} dan xy = ${m}. Nilai ${k}x adalah ...`, k * x, `Kalikan dengan y^2: x^3y^2 = ${m * m * x}. Karena x^3y^2 = x(xy)^2, maka ${m * m}x = ${m * m * x} dan x = ${x}. Jadi ${k}x = ${k * x}.`)] };
    return { qs: [isi(`Diketahui x^2y − ${k}xy = ${m * x} dan xy = ${m}. Nilai x adalah ...`, x + k, `Faktorkan: xy(x − ${k}) = ${m * x}. Karena xy = ${m}, maka x − ${k} = ${x} dan x = ${x + k}.`)] };
  });
  g('persenbalik', 'pu-kuant', 2, r => {
    const p = r.p([10, 20, 25, 30, 40]), h = r.i(4, 30) * 20000, naik = r.f() < .4, ak = h * (naik ? 100 + p : 100 - p) / 100;
    return { qs: [pg(`Harga sebuah tas di Toko B adalah ${rp(ak)}. Harga itu ${p}% lebih ${naik ? 'tinggi' : 'rendah'} daripada harga tas yang sama di Toko A. Harga tas di Toko A adalah ...`,
      ops(r, h, [ak * (naik ? 100 - p : 100 + p) / 100, ak * p / 100 + ak, ak - ak * p / 100, ak + p * 1000], { f: rp, step: 10000 }),
      `Harga B = ${naik ? 100 + p : 100 - p}% dari harga A. Harga A = ${fn(ak)} : ${fn((naik ? 100 + p : 100 - p) / 100)} = ${rp(h)}. Persentasenya dihitung dari harga A, bukan dari harga B.`)] };
  });
  const DS = ['Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.', 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.', 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.', 'Pernyataan (1) dan (2) tidak cukup.'];
  g('cukup', 'pu-kuant', 2, r => {
    const n = r.i(12, 40) * 10, a = r.i(5, 20), b = r.i(21, 40);
    const T = [
      [0, `Apakah lebih dari separuh anggota koperasi adalah petani?<br>(1) Dari ${n} anggota, ${n * .6} orang adalah petani.<br>(2) Koperasi itu berdiri ${a} tahun lalu.`, `(1) memberi ${n * .6} dari ${n}, yaitu 60%, sehingga pertanyaan terjawab. (2) tidak berkaitan.`],
      [1, `Berapa umur Rani sekarang?<br>(1) Rani lebih tua daripada adiknya.<br>(2) ${a} tahun lagi umur Rani ${a + b} tahun.`, `(1) tidak memuat angka umur. (2) memberi umur sekarang ${a + b} − ${a} = ${b}.`],
      [2, `Berapa nilai x?<br>(1) x + y = ${a + b}<br>(2) x − y = ${b - a}`, `Masing-masing punya banyak penyelesaian. Jika dijumlahkan, 2x = ${2 * b}, jadi x = ${b}.`],
      [3, `Berapa keliling sebuah persegi?<br>(1) Luas persegi itu ${a * a} cm².<br>(2) Panjang sisinya ${a} cm.`, `(1) memberi sisi √${a * a} = ${a}. (2) memberi sisi secara langsung. Keduanya cukup sendiri-sendiri.`],
      [4, `Apakah bilangan bulat x lebih besar daripada y?<br>(1) x + y = ${a + b}<br>(2) x dan y bilangan bulat positif.`, `Contoh x = 1, y = ${a + b - 1} memenuhi keduanya, begitu juga x = ${a + b - 1}, y = 1. Jawabannya tidak tunggal.`],
      [1, `Berapa nilai x?<br>(1) x^2 = ${a * a}<br>(2) x^3 = ${a * a * a}`, `(1) memberi x = ${a} atau x = −${a}. (2) memberi tepat satu nilai, yaitu ${a}.`]];
    const [i, q, e] = r.p(T);
    return { qs: [Object.assign(pg('Tentukan apakah informasi berikut cukup untuk menjawab pertanyaan.<br><br>' + q, [DS[i]].concat(DS.filter((_, j) => j !== i)), e), { urutan: DS })] };
  });
  g('selangseling', 'pu-kuant', 2, r => {
    const a = r.i(3, 15), b = r.i(2, 6), c = r.i(20, 40), d = r.i(2, 5), v = []; for (let i = 0; i < 4; i++) { v.push(a + b * i); v.push(c - d * i); }
    const s = v.slice(0, 7), ans = v[7];
    return { qs: [pg(`Bilangan berikutnya dari barisan ${s.join(', ')}, ... adalah ...`, ops(r, ans, [s[6] + b, s[5] + d, s[5], ans + b, s[6] - d], { step: 1 }),
      `Ada dua barisan berselang-seling. Suku ganjil: ${[0, 2, 4, 6].map(i => v[i]).join(', ')} (naik ${b}). Suku genap: ${[1, 3, 5].map(i => v[i]).join(', ')} (turun ${d}). Suku ke-8 = ${s[5]} − ${d} = ${ans}.`)] };
  });
  g('tabeluntung', 'pu-kuant', 2, r => {
    const nm = ['Alpa', 'Bima', 'Citra', 'Delta', 'Eka'], fs = r.s([[1, 4], [1, 5], [3, 10], [2, 5], [1, 10]]);
    let om; do { om = nm.map(() => r.i(4, 20) * 10); } while (new Set(om.map((o, i) => o * fs[i][0] / fs[i][1])).size < 5);
    const u = om.map((o, i) => o * fs[i][0] / fs[i][1]), mx = u.indexOf(Math.max(...u));
    return { qs: [pg(`Tabel berikut memuat omzet lima toko dan bagian omzet yang menjadi keuntungan.<table><tr><th>Toko</th><th>Omzet (juta)</th><th>Keuntungan</th></tr>${nm.map((n, i) => `<tr><td>${n}</td><td>${om[i]}</td><td>{${fs[i][0]}/${fs[i][1]}} omzet</td></tr>`).join('')}</table>Toko dengan keuntungan terbesar adalah ...`,
      [nm[mx]].concat(nm.filter((_, i) => i !== mx)), 'Keuntungan (juta): ' + nm.map((n, i) => `${n} ${fn(u[i])}`).join(', ') + `. Terbesar: ${nm[mx]}.`)] };
  });
  g('tahunpersen', 'pu-kuant', 2, r => {
    let v, p, k = 0; do { v = [r.i(8, 20) * 10]; for (let i = 0; i < 5; i++) v.push(v[i] + r.i(1, 9) * 10); p = [1, 2, 3, 4, 5].map(i => (v[i] - v[i - 1]) / v[i - 1]); k++; } while (k < 200 && (p.slice().sort((a, b) => b - a)[0] - p.slice().sort((a, b) => b - a)[1] < .04));
    const mx = p.indexOf(Math.max(...p)), y = [2020, 2021, 2022, 2023, 2024, 2025];
    return { qs: [pg(`Produksi sebuah koperasi (ton) dari 2020 sampai 2025 berturut-turut ${v.join(', ')}. Persentase kenaikan terbesar dibandingkan tahun sebelumnya terjadi pada tahun ...`,
      [String(y[mx + 1])].concat(y.slice(1).filter(t => t !== y[mx + 1]).map(String)), 'Bagi kenaikan dengan nilai tahun sebelumnya: ' + p.map((q, i) => `${y[i + 1]}: ${v[i + 1] - v[i]}/${v[i]} ≈ ${fn(Math.round(q * 1000) / 10)}%`).join('; ') + '.')] };
  });
  g('dekat', 'pu-kuant', 1, r => {
    const a = r.i(3, 9), b = r.i(2, 9) * 10, x = a * 100 - r.i(1, 4), y = b + r.p([-.4, -.3, .2, .3, .4]), v = a * b;
    return { qs: [pg(`Bilangan yang PALING MENDEKATI ${fn(y)}% dari ${x} adalah ...`, ops(r, v, [v / 10, v * 10, v + b, a * 100 - v, v + a * 10], { step: 25 }),
      `Bulatkan: ${b}% dari ${a * 100} = ${v}. Pembulatannya kecil, sehingga ${v} paling dekat.`)] };
  });
  g('lingkarpersen', 'pu-kuant', 1, r => {
    const t = r.i(8, 40) * 100, p = r.s([10, 15, 20, 25, 30]), n = ['pangan', 'transportasi', 'pendidikan', 'tabungan', 'lainnya'], i = r.i(0, 1), j = r.i(2, 3);
    return { qs: [pg(`Pengeluaran bulanan sebuah keluarga sebesar ${rp(t * 1000)} terbagi atas ${n.map((x, k) => `${x} ${p[k]}%`).join(', ')}. Selisih pengeluaran untuk ${n[i]} dan ${n[j]} adalah ...`,
      ops(r, Math.abs(p[i] - p[j]) * t * 10, [p[i] * t * 10, p[j] * t * 10, (p[i] + p[j]) * t * 10], { f: rp, step: t * 5 }),
      `Selisih persentasenya ${Math.abs(p[i] - p[j])}%. Jadi ${Math.abs(p[i] - p[j])}% × ${rp(t * 1000)} = ${rp(Math.abs(p[i] - p[j]) * t * 10)}.`)] };
  });

  /* ================= PK ================= */
  g('faktor', 'pk-bilangan', 1, r => {
    const [p, q] = r.p([[2, 3], [2, 5], [3, 5], [2, 7]]), a = r.i(2, 4), b = r.i(1, 3), N = p ** a * q ** b;
    return { qs: [isi(`Banyak faktor positif dari ${fn(N)} adalah ...`, (a + 1) * (b + 1), `${fn(N)} = ${p}^${a} · ${q}^${b}. Banyak faktor = (${a} + 1)(${b} + 1) = ${(a + 1) * (b + 1)}.`)] };
  });
  g('selisihkuadrat', 'pk-bilangan', 1, r => {
    const m = r.p([50, 60, 100, 200, 150]), d = r.i(1, 9), v = 4 * m * d;
    return { qs: [pg(`Nilai ${m + d}^{2} − ${m - d}^{2} adalah ...`, ops(r, v, [v / 2, 4 * d * d, 2 * m * d + d, v * 2, 2 * (m + d) * d]), `a^2 − b^2 = (a − b)(a + b) = ${2 * d} × ${2 * m} = ${fn(v)}.`)] };
  });
  g('kpklampu', 'pk-bilangan', 1, r => {
    const [a, b] = r.p([[12, 18], [15, 20], [12, 20], [18, 24], [10, 14], [16, 24]]), k = a * b / gcd(a, b);
    return { qs: [pg(`Dua lampu berkedip setiap ${a} detik dan ${b} detik. Keduanya berkedip bersama pada pukul 19.00. Banyaknya kedipan bersama setelah pukul 19.00 sampai tepat 30 menit kemudian adalah ...`,
      ops(r, Math.floor(1800 / k), [Math.floor(1800 / k) + 1, Math.floor(1800 / (a * b)), Math.floor(1800 / gcd(a, b)), Math.floor(1800 / (a + b)), Math.floor(1800 / b)]), `KPK(${a}, ${b}) = ${k} detik. 30 menit = 1.800 detik, dan 1.800 : ${k} ${1800 % k ? '≈ ' + fn(Math.round(180000 / k) / 100) : '= ' + 1800 / k}. Jadi ada ${Math.floor(1800 / k)} kali.`)] };
  });
  g('spljumlah', 'pk-aljabar', 1, r => {
    let a, b; do { a = r.i(2, 7); b = r.i(1, 6); } while (a === b); const x = r.i(2, 12), y = r.i(2, 12), s = x + y;
    return { qs: [isi(`Diketahui ${a}x + ${b}y = ${a * x + b * y} dan ${b}x + ${a}y = ${b * x + a * y}. Nilai x + y adalah ...`.replace(/\b1([xy])/g, '$1'), s, `Jumlahkan kedua persamaan: ${a + b}x + ${a + b}y = ${(a + b) * s}. Jadi x + y = ${s}. Tidak perlu mencari x dan y satu per satu.`)] };
  });
  g('bertingkat', 'pk-aljabar', 2, r => {
    const y = r.i(2, 5), k = r.i(2, 5), z = k * y, h = r.i(2, 7), c = r.p([1, 1, 2]);
    return { qs: [isi(`Diketahui {${h * (k + c)}/(${c} + z/y)} = ${h} dan yz = ${y * z}, dengan y dan z positif. Nilai 2z adalah ...`, 2 * z, `Penyebutnya ${h * (k + c)} : ${h} = ${k + c}, sehingga z/y = ${k} dan z = ${k}y. Substitusi: ${k}y^2 = ${y * z}, y = ${y}, z = ${z}. Yang diminta 2z = ${2 * z}.`)] };
  });
  g('kuadratjumlah', 'pk-aljabar', 1, r => {
    const a = r.i(5, 14), b = r.i(1, 6);
    return { qs: [pg(`Jika a + b = ${a} dan ab = ${b}, nilai a^2 + b^2 adalah ...`, ops(r, a * a - 2 * b, [a * a, a * a + 2 * b, a * a - b, 2 * a - 2 * b]), `a^2 + b^2 = (a + b)^2 − 2ab = ${a * a} − ${2 * b} = ${a * a - 2 * b}.`)] };
  });
  g('akarkuadrat', 'pk-aljabar', 2, r => {
    const p = r.i(1, 7), q = r.i(p + 1, 10), b = p + q, c = p * q;
    return { qs: [pg(`Akar-akar persamaan x^2 − ${b}x + ${c} = 0 adalah p dan q. Nilai {1/p} + {1/q} adalah ...`, [...new Set([fr(b, c), fr(c, b), fr(1, c), fr(-b, c), fr(1, b), fr(b, c + 1), fr(b + 1, c)])].slice(0, 5), `{1/p} + {1/q} = {(p + q)/pq}. Jumlah akar ${b}, hasil kali akar ${c}. Nilainya ${fr(b, c)}.`)] };
  });
  g('inverskomp', 'pk-fungsi', 2, r => {
    const a = r.i(2, 5), b = r.i(1, 9), c = r.i(2, 5), x = r.i(1, 8), m = a * x - b, k = c * m;
    return { qs: [isi(`Diketahui f(x) = ${a}x − ${b} dan g(x) = ${c}x. Nilai (f^{−1} ∘ g^{−1})(${k < 0 ? '−' + -k : k}) adalah ...`, x, `g^{−1}(${fn(k)}) = ${fn(k)} : ${c} = ${fn(m)}. Lalu cari x yang memenuhi ${a}x − ${b} = ${fn(m)}, yaitu x = ${x}.`)] };
  });
  g('sifatfungsi', 'pk-fungsi', 3, r => {
    const p = r.i(2, 9), n = r.i(2, 9), m = r.i(2, 9);
    return { qs: [pg(`Diketahui f(x) = x^2 + px. Jika f(${m} + n) = f(${m}) + f(n) + ${2 * m * n}, nilai n adalah ...`.replace(`n) = f(${m}) + f(n) + ${2 * m * n}`, `a) = f(${m}) + f(a) + ${2 * m * n}`).replace('nilai n', 'nilai a'), ops(r, n, [2 * n, m, n * m, n + p, n - 1], { step: 1 }), `Untuk f(x) = x^2 + px berlaku f(u + v) − f(u) − f(v) = 2uv, karena suku px saling menghapus. Jadi 2 · ${m} · a = ${2 * m * n} dan a = ${n}.`)] };
  });
  g('tegaklurus', 'pk-fungsi', 2, r => {
    const m = r.i(2, 5), x = r.i(1, 4) * m, y = r.i(-4, 8), c = y + x / m;
    return { qs: [pg(`Garis k tegak lurus dengan garis y = ${m}x + ${r.i(1, 9)} dan melalui titik (${x}, ${fn(y)}). Ordinat titik potong garis k dengan sumbu Y adalah ...`, ops(r, c, [y - m * x, y - x / m, y + m * x, -c, c + 1], { step: 1, pos: false }), `Gradien k = −{1/${m}}. Persamaannya y ${y < 0 ? '+ ' + -y : '− ' + y} = −{1/${m}}(x − ${x}). Untuk x = 0: y = ${fn(y)} + ${x / m} = ${fn(c)}.`)] };
  });
  g('puncak', 'pk-fungsi', 2, r => {
    const h = r.i(1, 6), k = r.i(-9, 9), c = h * h + k;
    return { qs: [pg(`Nilai minimum fungsi f(x) = x^2 − ${2 * h}x ${c < 0 ? '− ' + -c : '+ ' + c} adalah ...`, ops(r, k, [c, h, -k, k - h, c - 2 * h], { step: 1, pos: false }), `Sumbu simetri x = ${h}. f(${h}) = ${h * h} − ${2 * h * h} ${c < 0 ? '− ' + -c : '+ ' + c} = ${fn(k)}.`)] };
  });
  g('juring', 'pk-geometri', 2, r => {
    const [s, n] = r.p([[30, 12], [45, 8], [60, 6], [90, 4], [120, 3]]); let R; do { R = r.i(2, 12); } while (R * R % n);
    return { qs: [pg(`Keliling lingkaran berpusat di O adalah ${2 * R}π. Titik A dan B pada lingkaran membentuk juring AOB dengan luas ${R * R / n === 1 ? '' : R * R / n}π. Besar sudut AOB adalah ...`, ops(r, s, [30, 45, 60, 90, 120, 180, 36, 72], { f: x => x + '°' }), `Jari-jari = ${R}, luas lingkaran = ${R * R}π. Juring adalah {1/${n}} lingkaran, jadi sudutnya 360° : ${n} = ${s}°.`)] };
  });
  g('trapesium', 'pk-geometri', 2, r => {
    const [p, t, m] = r.p([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), a = r.i(4, 14), b = a + 2 * p;
    return { qs: [pg(`Trapesium sama kaki memiliki sisi sejajar ${a} cm dan ${b} cm. Panjang kakinya ${m} cm. Luas trapesium itu adalah ... cm².`, ops(r, (a + b) * t / 2, [(a + b) * m / 2, (a + b) * t, a * t, b * t, a * b]), `Proyeksi kaki = (${b} − ${a}) : 2 = ${p}. Tinggi = √(${m}^{2} − ${p}^{2}) = ${t}. Luas = {1/2}(${a} + ${b}) × ${t} = ${fn((a + b) * t / 2)} cm².`)] };
  });
  g('limas', 'pk-geometri', 2, r => {
    const a = r.i(2, 6) * 2, b = r.i(3, 9), h = r.i(2, 8) * 3, V = a * b / 2 * h / 3;
    return { qs: [pg(`Limas memiliki volume ${fn(V)} cm³. Alasnya segitiga siku-siku dengan sisi siku-siku ${a} cm dan ${b} cm. Tinggi limas adalah ... cm.`, ops(r, h, [h / 3, h / 2, h * 2, V / (a * b), h + 3], { step: 1 }), `Luas alas = {1/2} × ${a} × ${b} = ${a * b / 2}. Tinggi = {3V/L_a} = ${fn(3 * V)} : ${a * b / 2} = ${h} cm.`)] };
  });
  g('skalaruang', 'pk-geometri', 1, r => {
    const k = r.p([2, 3, 4]), v = r.i(3, 15) * 2;
    return { qs: [isi(`Volume sebuah kubus kecil ${v} cm³. Kubus lain memiliki rusuk ${k} kali rusuk kubus kecil. Volume kubus lain itu adalah ... cm³.`, v * k ** 3, `Volume berubah sebesar ${k}^3 = ${k ** 3} kali. Jadi ${v} × ${k ** 3} = ${fn(v * k ** 3)} cm³.`)] };
  });
  g('ratabaru', 'pk-data', 1, r => {
    const n = r.i(4, 14), m = r.i(65, 80), d = r.i(1, 2), v = (n + 1) * (m + d) - n * m;
    return { qs: [isi(`Rata-rata nilai ${n} siswa adalah ${m}. Setelah nilai satu siswa ditambahkan, rata-ratanya menjadi ${m + d}. Nilai siswa tersebut adalah ...`, v, `Jumlah baru ${n + 1} × ${m + d} = ${fn((n + 1) * (m + d))}. Jumlah lama ${n} × ${m} = ${fn(n * m)}. Selisihnya ${v}.`)] };
  });
  g('hitungbenar', 'pk-data', 3, r => {
    let a, x, m; do { a = [0, 0, 0, 0, 0, 0].map(() => r.i(3, 14)); m = r.i(6, 11); x = 7 * m - a.reduce((p, q) => p + q); } while (x < 3 || x > 18);
    const s = a.concat(x).sort((p, q) => p - q), med = s[3], jk = s[6] - s[0];
    const P = [r.f() < .5 ? [`Nilai x adalah ${x}.`, true] : [`Nilai x adalah ${x + 1}.`, false], r.f() < .5 ? [`Median data tersebut adalah ${med}.`, true] : [`Median data tersebut adalah ${med + 1}.`, false], r.f() < .5 ? [`Jangkauan data tersebut adalah ${jk}.`, true] : [`Jangkauan data tersebut adalah ${jk + 2}.`, false], ['Jika setiap data ditambah 3, jangkauannya bertambah 3.', false]];
    const n = P.filter(p => p[1]).length;
    return { qs: [pg(`Data ${a.join(', ')}, x memiliki rata-rata ${m}. Perhatikan pernyataan berikut.<br>${P.map((p, i) => `(${i + 1}) ${p[0]}`).join('<br>')}<br>Banyaknya pernyataan yang benar adalah ...`, [String(n)].concat(['0', '1', '2', '3', '4'].filter(z => z !== String(n))),
      `Jumlah data 7 × ${m} = ${7 * m}, jadi x = ${x}. Data terurut: ${s.join(', ')}. Median ${med}, jangkauan ${jk}. Penambahan tetap tidak mengubah jangkauan. Pernyataan: ${P.map((p, i) => `(${i + 1}) ${p[1] ? 'benar' : 'salah'}`).join(', ')}.`)] };
  });
  g('sekat', 'pk-peluang', 3, r => {
    const a = r.i(3, 5), b = r.i(2, 3), t = F(a) * F(a + 1) / F(a + 1 - b);
    return { qs: [pg(`Sebanyak ${a} buku novel berbeda dan ${b} kamus berbeda disusun berjajar. Tidak ada dua kamus yang berdampingan. Banyak susunannya adalah ...`, ops(r, t, [F(a + b) - F(a + 1) * F(b), F(a + b), F(a) * F(b), F(a) * C(a + 1, b), F(a + 1) * F(b)]), `Susun novel: ${a}! = ${F(a)}. Ada ${a + 1} celah untuk ${b} kamus: P(${a + 1}, ${b}) = ${F(a + 1) / F(a + 1 - b)}. Hasilnya ${fn(t)}.`)] };
  });
  g('blok', 'pk-peluang', 2, r => {
    const n = r.i(5, 7), k = r.i(2, 3), t = F(n - k + 1) * F(k);
    return { qs: [pg(`Sebanyak ${n} orang berfoto berjajar. ${k === 2 ? 'Dua' : 'Tiga'} orang di antaranya bersaudara dan harus selalu berdampingan. Banyak susunannya adalah ...`, ops(r, t, [F(n - k + 1), F(n), F(n - k) * F(k), F(n) - t, F(n - 1)]), `Anggap ${k} bersaudara sebagai satu blok: ${n - k + 1}! = ${F(n - k + 1)}. Susunan di dalam blok ${k}! = ${F(k)}. Hasilnya ${fn(t)}.`)] };
  });
  g('bilbersyarat', 'pk-peluang', 2, r => {
    const d = r.i(3, 8), [nm, ak] = r.p([['ganjil', [1, 3, 5, 7, 9]], ['genap', [0, 2, 4, 6, 8]], ['kelipatan 5', [0, 5]]]), p = ak.filter(x => x !== d).length;
    return { qs: [isi(`Banyak bilangan ${nm} empat angka antara ${d}.000 dan ${d + 1}.000 yang semua angkanya berbeda adalah ...`, p * 56, `Angka pertama pasti ${d}. Angka satuan yang mungkin: ${ak.filter(x => x !== d).join(', ')}, jadi ada ${p} pilihan. Dua tempat tengah diisi dari 8 angka tersisa: 8 × 7. Hasilnya ${p} × 56 = ${p * 56}.`)] };
  });
  g('bola', 'pk-peluang', 2, r => {
    const a = r.i(3, 6), b = r.i(2, 5), n = a + b, x = 2 * a * b, y = n * (n - 1);
    const o = [...new Set([fr(x, y), fr(a * b, y), fr(x, n * n), fr(a * (a - 1), y), fr(b * (b - 1), y), fr(a, n), fr(1, 2), fr(b, n), fr(y - x, y)])].slice(0, 5);
    return { qs: [pg(`Kotak berisi ${a} bola merah dan ${b} bola putih. Dua bola diambil sekaligus secara acak. Peluang terambil bola dengan warna berbeda adalah ...`, o, `Banyak cara: C(${n}, 2) = ${C(n, 2)}. Warna berbeda: ${a} × ${b} = ${a * b}. Peluang = {${a * b}/${C(n, 2)}}${fr(x, y) === `{${a * b}/${C(n, 2)}}` ? '' : ' = ' + fr(x, y)}.`)] };
  });
  g('suku', 'pk-barisan', 1, r => {
    const a = r.i(2, 15), b = r.i(2, 9), p = r.i(3, 5), q = p + r.i(3, 6), n = q + r.i(2, 9), U = k => a + (k - 1) * b;
    return { qs: [isi(`Barisan aritmetika memiliki U_{${p}} = ${U(p)} dan U_{${q}} = ${U(q)}. Nilai U_{${n}} adalah ...`, U(n), `Beda = (${U(q)} − ${U(p)}) : ${q - p} = ${b}. U_{${n}} = ${U(q)} + ${n - q} × ${b} = ${U(n)}.`)] };
  });
  g('geosuku', 'pk-barisan', 2, r => {
    const a = r.i(2, 7), k = r.p([2, 3]), n = r.i(5, 6), S = a * (k ** n - 1) / (k - 1);
    return { qs: [pg(`Barisan geometri dengan suku positif memiliki U_2 = ${a * k} dan U_4 = ${a * k ** 3}. Jumlah ${n} suku pertamanya adalah ...`, ops(r, S, [a * k ** (n - 1), a * k ** n, a * (k ** (n - 1) - 1) / (k - 1), S + a, S * k]), `r^2 = ${a * k ** 3} : ${a * k} = ${k * k}, jadi r = ${k} dan U_1 = ${a}. S_${n} = {${a}(${k}^${n} − 1)/(${k} − 1)} = ${fn(S)}.`)] };
  });
  const PQ = ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan.'];
  g('pq', 'pk-format', 2, r => {
    const a = r.i(3, 9), b = r.i(2, 6), p = r.p([10, 20, 30]);
    const T = [[4, `x^2 = ${a * a}<br>P = x<br>Q = ${a - 1}`, `x = ${a} memberi P > Q, sedangkan x = −${a} memberi P < Q. Hubungannya tidak tunggal.`],
      [1, `Harga naik ${p}%, lalu turun ${p}%.<br>P = harga akhir<br>Q = harga awal`, `Harga akhir = ${fn((100 + p) / 100)} × ${fn((100 - p) / 100)} = ${fn((100 + p) * (100 - p) / 10000)} dari harga awal, jadi P < Q.`],
      [2, `P = ${a}% dari ${b * 50}<br>Q = ${b * 50}% dari ${a}`, `${a}% dari ${b * 50} dan ${b * 50}% dari ${a} sama-sama {${a} × ${b * 50}/100} = ${fn(a * b / 2)}.`],
      [0, `P = 2^{${3 * b}}<br>Q = 7^{${b}}`, `2^{${3 * b}} = (2^3)^{${b}} = 8^{${b}}, lebih besar daripada 7^{${b}}.`],
      [4, `x < y, dengan x dan y bilangan bulat tak nol.<br>P = {1/x}<br>Q = {1/y}`, 'x = 1, y = 2 memberi P > Q. x = −1, y = 2 memberi P < Q.'],
      [3, `Rusuk kubus = ${a}<br>P = luas dua sisi kubus<br>Q = luas satu sisi kubus`, `P = 2 × ${a * a} dan Q = ${a * a}, sehingga P = 2Q. Pilih hubungan yang paling lengkap: P > Q juga benar, tetapi P = 2Q lebih tepat.`]];
    const [i, q, e] = r.p(T.slice(0, 5));
    return { qs: [Object.assign(pg('Manakah hubungan yang benar antara kuantitas P dan Q?<br><br>' + q, [PQ[i]].concat(PQ.filter((_, j) => j !== i)), e), { urutan: PQ })] };
  });

  /* ================= PM: satu cerita, empat soal ================= */
  g('cat', 'pm-spl', 2, r => {
    const k = r.i(8, 16) * 5, t = r.i(5, 14) * 5 + 2.5 * 0, a = r.i(2, 3), b = r.i(3, 5), c = r.i(1, 2), d = r.i(1, 2) + (c === 2 ? 2 : 1);
    if (a * d === b * c) return G.GEN.find(z => z.id === 'cat').f(r);
    const T1 = a * k + b * t, T2 = c * k + d * t, m = r.i(2, 5), n = r.i(1, 4), uang = (m * k + n * t) * 1000;
    return { j: 'Belanja cat', h: `Sebuah tim relawan mengecat dua balai warga. Untuk balai pertama, mereka membeli ${a} kaleng cat kayu dan ${b} kaleng cat tembok seharga ${rp(T1 * 1000)}. Untuk balai kedua, mereka membeli ${c} kaleng cat kayu dan ${d} kaleng cat tembok seharga ${rp(T2 * 1000)}. Harga setiap jenis cat sama pada kedua pembelian. Satu kaleng cat tembok cukup untuk 12 m² dinding.`,
      qs: [pg('Harga satu kaleng cat kayu adalah ...', ops(r, k * 1000, [t * 1000, (k + t) * 1000, (k + 5) * 1000, (k - 5) * 1000], { f: rp, step: 5000 }), `${a}k + ${b}t = ${T1} dan ${c === 1 ? '' : c}k + ${d}t = ${T2} (ribuan rupiah). Eliminasi t: (${a * d} − ${b * c})k = ${T1 * d} − ${T2 * b}, sehingga k = ${k}. Harganya ${rp(k * 1000)}.`),
        isi(`Harga ${m} kaleng cat kayu dan ${n} kaleng cat tembok adalah ... ribu rupiah.`, m * k + n * t, `k = ${k} dan t = ${t}. ${m} × ${k} + ${n} × ${t} = ${m * k + n * t} ribu rupiah.`),
        pg(`Dinding balai ketiga seluas ${12 * b + 5} m² akan dicat satu lapis. Biaya cat tembok yang harus dikeluarkan adalah ...`, ops(r, (b + 1) * t * 1000, [b * t * 1000, (b + 2) * t * 1000, (b + 1) * k * 1000, (12 * b + 5) * 1000], { f: rp, step: 5000 }), `${12 * b + 5} : 12 lebih dari ${b}, jadi perlu ${b + 1} kaleng utuh. Biaya ${b + 1} × ${rp(t * 1000)} = ${rp((b + 1) * t * 1000)}.`),
        pg(`Toko memberi diskon 10% untuk cat kayu saja. Dengan diskon itu, harga pembelian balai pertama menjadi ...`, ops(r, (T1 - a * k * .1) * 1000, [T1 * 900, (T1 - k * .1) * 1000, (T1 - b * t * .1) * 1000, (T1 - a * k * .2) * 1000], { f: rp, step: 5000 }), `Potongan hanya untuk cat kayu: 10% × ${a} × ${rp(k * 1000)} = ${rp(a * k * 100)}. Harga akhir ${rp(T1 * 1000)} − ${rp(a * k * 100)} = ${rp((T1 - a * k * .1) * 1000)}.`)] };
  });
  g('pelari', 'pm-barisan', 2, r => {
    const a = r.i(3, 6), b = r.p([.5, .4, .25]), n = b === .5 ? r.p([7, 9, 11]) : b === .4 ? r.p([6, 11]) : r.p([5, 9]), T = a + (n - 1) * b, W = n + r.i(4, 8), Sn = n / 2 * (a + T), tot = Sn + (W - n) * T, x = r.i(2, n - 1), ux = a + (x - 1) * b;
    const rd = v => Math.round(v * 100) / 100;
    return { j: 'Latihan lari', h: `Dimas berlatih lari selama ${W} pekan. Pada pekan pertama ia berlari ${a} km. Setiap pekan ia menambah jarak ${fn(b * 1000)} meter <b>sampai</b> jaraknya mencapai ${fn(rd(T))} km. Setelah itu, jaraknya tetap ${fn(rd(T))} km setiap pekan.`,
      qs: [isi(`Dimas pertama kali berlari ${fn(rd(T))} km pada pekan ke-...`, n, `${a} + ${fn(b)}(n − 1) = ${fn(rd(T))}, jadi n − 1 = ${n - 1} dan n = ${n}. Ubah ${fn(b * 1000)} m menjadi ${fn(b)} km.`),
        pg(`Jarak yang ditempuh pada pekan ke-${x} adalah ... km.`, ops(r, rd(ux), [ux + b, ux - b, a + x, a * x].map(rd), { step: b }), `${a} + (${x} − 1) × ${fn(b)} = ${fn(rd(ux))} km.`),
        pg(`Total jarak selama ${W} pekan adalah ... km.`, ops(r, rd(tot), [W / 2 * (2 * a + (W - 1) * b), Sn, W * T, tot + T, tot - T].map(rd), { step: 2 }), `Pekan 1-${n}: {${n}/2}(${a} + ${fn(rd(T))}) = ${fn(rd(Sn))}. Pekan ${n + 1}-${W}: ${W - n} × ${fn(rd(T))} = ${fn(rd((W - n) * T))}. Total ${fn(rd(tot))} km.`),
        pg(`Jika Dimas tidak berlari pada pekan ke-${x} dan pekan ke-${W}, sedangkan rencana pekan lain tidak berubah, total jaraknya menjadi ... km.`, ops(r, rd(tot - ux - T), [tot - 2 * T, tot - ux, tot - T, tot - 2 * ux].map(rd), { step: 2 }), `Kurangi jarak dua pekan itu: ${fn(rd(tot))} − ${fn(rd(ux))} − ${fn(rd(T))} = ${fn(rd(tot - ux - T))} km.`)] };
  });
  g('cicilan', 'pm-sosial', 2, r => {
    const H = r.i(6, 16) * 500000, d = r.p([10, 20]), dp = r.p([20, 25]), i = r.p([1, 2]), n = r.p([10, 12]), A = H * (100 - d) / 100, D = A * dp / 100, P = A - D, B = P * i / 100 * n, c = (P + B) / n;
    return { j: 'Membeli laptop', h: `Harga resmi sebuah laptop adalah ${rp(H)}. Toko memberi diskon ${d}%. Pembeli yang mencicil wajib membayar uang muka ${dp}% dari harga <b>setelah diskon</b>. Sisa harga menjadi pokok utang yang dicicil ${n} kali per bulan dengan bunga tunggal ${i}% per bulan dari pokok utang.`,
      qs: [pg('Besar uang muka adalah ...', ops(r, D, [H * dp / 100, A, H * (d + dp) / 100, P], { f: rp, step: 50000 }), `Harga setelah diskon ${rp(A)}. Uang muka ${dp}% × ${rp(A)} = ${rp(D)}.`),
        pg('Total bunga yang dibayar adalah ...', ops(r, B, [P * i / 100, A * i * n / 100, H * i * n / 100, B * 2], { f: rp, step: 50000 }), `Pokok utang ${rp(A)} − ${rp(D)} = ${rp(P)}. Bunga ${i}% × ${n} × ${rp(P)} = ${rp(B)}.`),
        pg('Cicilan per bulan adalah ...', ops(r, Math.round(c), [P / n, (A + B) / n, (P + P * i / 100) / n, A / n].map(Math.round), { f: rp, step: 20000 }), `(${rp(P)} + ${rp(B)}) : ${n} = ${rp(Math.round(c))}${Number.isInteger(c) ? '' : ' (dibulatkan)'}.`),
        pg('Dibandingkan dengan pembelian tunai setelah diskon, pembeli yang mencicil membayar lebih mahal sebesar ...', ops(r, B, [B + D, H - A, D, B + H - A], { f: rp, step: 50000 }), `Pembeli tunai membayar ${rp(A)}. Pembeli cicilan membayar ${rp(D)} + ${rp(P)} + ${rp(B)}. Selisihnya sama dengan total bunga, yaitu ${rp(B)}.`)] };
  });
  g('panitia', 'pm-peluang', 2, r => {
    const a = r.i(5, 8), b = r.i(4, 6), n = a + b, T = C(n, 3), camp = T - C(a, 3) - C(b, 3);
    const o = (x, y, w) => [...new Set([fr(x, y)].concat(w.map(z => fr(z[0], z[1]))).concat([fr(1, 2), fr(2, 3), fr(3, 5), fr(1, 7)]))].slice(0, 5);
    return { j: 'Panitia dari dua RT', h: `Sebuah kegiatan dihadiri ${a} orang dari RT 01 dan ${b} orang dari RT 02. Dari seluruh hadirin akan dibentuk panitia.`,
      qs: [isi('Banyak cara memilih ketua, sekretaris, dan bendahara jika bendahara harus berasal dari RT 02 adalah ...', b * (n - 1) * (n - 2), `Isi posisi bersyarat dulu: bendahara ${b} pilihan. Ketua dan sekretaris dari ${n - 1} orang tersisa: ${n - 1} × ${n - 2}. Hasilnya ${fn(b * (n - 1) * (n - 2))}.`),
        pg('Banyak cara memilih tim beranggotakan 3 orang dengan tepat 2 orang dari RT 01 adalah ...', ops(r, C(a, 2) * b, [a * (a - 1) * b, C(a, 2) + b, C(n, 3), a * C(b, 2), a * b]), `C(${a}, 2) × ${b} = ${C(a, 2)} × ${b} = ${C(a, 2) * b}. Tim tidak memiliki jabatan, jadi dipakai kombinasi.`),
        pg('Jika 3 orang dipilih acak, peluang kedua RT terwakili adalah ...', o(camp, T, [[T - camp, T], [C(a, 2) * b, T], [a * C(b, 2), T], [T - C(a, 3), T], [T - C(b, 3), T]]), `Total ${T}. Hanya RT 01: ${C(a, 3)}. Hanya RT 02: ${C(b, 3)}. Peluang = {${camp}/${T}}${fr(camp, T) === `{${camp}/${T}}` ? '' : ' = ' + fr(camp, T)}.`),
        pg('Jika 2 orang dipilih acak untuk membuka acara, peluang keduanya dari RT 01 adalah ...', o(a * (a - 1), n * (n - 1), [[a * a, n * n], [a, n], [a - 1, n - 1], [2 * a * b, n * (n - 1)], [b * (b - 1), n * (n - 1)]]), `{${a}/${n}} × {${a - 1}/${n - 1}} = ${fr(a * (a - 1), n * (n - 1))}.`)] };
  });
  g('panel', 'pm-geometri', 2, r => {
    const s = r.p([40, 50, 60, 80]), w = r.p([4, 5, 6, 10]), k = r.i(3, 6), b = r.i(2, 4), L = k * s + (k + 1) * w, T = b * s + (b + 1) * w, M = r.i(7, 10), Lm = M * s + (M + 1) * w;
    return { j: 'Jendela berbingkai', h: `Sebuah jendela besar tersusun dari panel kaca persegi berukuran ${s} cm × ${s} cm dalam ${k} kolom dan ${b} baris. Setiap panel dipisahkan rangka selebar ${w} cm. Rangka dengan lebar yang sama juga mengelilingi tepi luar jendela.`,
      qs: [isi('Lebar jendela seluruhnya adalah ... cm.', L, `Ada ${k} panel dan ${k + 1} batang rangka tegak: ${k} × ${s} + ${k + 1} × ${w} = ${L} cm.`),
        pg('Tinggi jendela seluruhnya adalah ... cm.', ops(r, T, [b * s + b * w, b * s + (b - 1) * w, b * s, L], { step: w }), `${b} × ${s} + ${b + 1} × ${w} = ${T} cm. Jumlah batang selalu satu lebih banyak daripada jumlah panel.`),
        pg('Luas permukaan rangka yang terlihat dari depan adalah ... cm².', ops(r, L * T - k * b * s * s, [k * b * s * s, L * T, (k + 1) * w * T + (b + 1) * w * L, (k + b) * w * s]), `Luas jendela ${L} × ${T} = ${fn(L * T)}. Luas kaca ${k * b} × ${s * s} = ${fn(k * b * s * s)}. Selisihnya ${fn(L * T - k * b * s * s)} cm².`),
        pg(`Jika lebar jendela lain dengan panel dan rangka yang sama adalah ${fn(Lm)} cm, jumlah kolom panelnya adalah ...`, ops(r, M, [M + 1, M - 1, Math.round(Lm / s) + 2, M + 3], { step: 1 }), `n × ${s} + (n + 1) × ${w} = ${fn(Lm)}, sehingga ${s + w}n = ${fn(Lm - w)} dan n = ${M}.`)] };
  });
  g('lampu', 'pm-geometri', 2, r => {
    const [H, o] = r.p([[6, 1.5], [4.8, 1.6], [6, 2], [8, 1.6], [7.5, 1.5]]), q = H / o, b = r.i(1, 4), j = Math.round(b * (q - 1) * 1e6) / 1e6, m = Math.round((q - 1) * 1e6) / 1e6, ot = 1.2, tot = Math.round((j + m) * 100) / 100, b2 = Math.round(tot / (q - 1) * 1e6) / 1e6;
    return { j: 'Bayangan lampu jalan', h: `Sebuah lampu terpasang di puncak tiang setinggi ${fn(H)} m. Seseorang dengan tinggi ${fn(o)} m berdiri sejauh ${fn(j)} m dari kaki tiang. Cahaya lampu membentuk bayangan orang itu di tanah yang datar.`,
      qs: [isi('Panjang bayangan orang tersebut adalah ... m.', b, `Misalkan bayangan b. {${fn(o)}/${fn(H)}} = {b/(${fn(j)} + b)}, sehingga ${fn(j)} + b = ${fn(Math.round(q * 1e6) / 1e6)}b dan b = ${b}.`),
        pg('Jarak ujung bayangan dari kaki tiang adalah ... m.', ops(r, Math.round((j + b) * 100) / 100, [j, b, j - b, j + 2 * b, j * 2], { step: 1 }), `${fn(j)} + ${b} = ${fn(Math.round((j + b) * 100) / 100)} m.`),
        pg(`Orang itu berjalan menjauhi tiang sejauh ${fn(m)} m. Panjang bayangannya sekarang ...`, ['bertambah 1 m', 'tetap', 'berkurang 1 m', `bertambah ${fn(m)} m`, 'menjadi dua kali jarak ke tiang'], `Jarak sekarang ${fn(tot)} m. Bayangan = jarak : ${fn(m)} = ${fn(b2)} m, jadi bertambah 1 m.`),
        pg('Pernyataan yang benar tentang panjang bayangan adalah ...', [`Panjang bayangan sebanding dengan jarak orang ke tiang.`, 'Panjang bayangan selalu sama dengan tinggi orang.', 'Panjang bayangan berkurang jika orang menjauhi tiang.', 'Panjang bayangan tidak bergantung pada tinggi lampu.', 'Panjang bayangan bertambah jika lampu dinaikkan.'], `Dari kesebangunan, b = {jarak × tinggi orang/(tinggi lampu − tinggi orang)}. Untuk tinggi tetap, b sebanding dengan jarak. Jika lampu dinaikkan, penyebut membesar dan bayangan memendek.`)] };
  });
  g('stok', 'pm-data', 2, r => {
    const hr = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']; let a, m, k, s, sl, t = 0;
    do { a = r.i(8, 20) * 10; m = hr.map(() => r.i(3, 12) * 10); k = hr.map(() => r.i(3, 12) * 10); s = []; let z = a; for (let i = 0; i < 5; i++) { z += m[i] - k[i]; s.push(z); } sl = k.map((v, i) => v - m[i]); t++; }
    while (Math.min(...s) < 20 || new Set(s).size < 5 || sl.filter(v => v === Math.max(...sl)).length > 1 || Math.max(...sl) <= 0);
    const im = s.indexOf(Math.min(...s)), ix = sl.indexOf(Math.max(...sl)), rt = k.reduce((x, y) => x + y) / 5, up = 20;
    return { j: 'Stok beras koperasi', h: `Pada Minggu malam, koperasi memiliki ${a} kg beras. Tabel berikut memuat beras yang masuk dan terjual selama lima hari.<table><tr><th>Hari</th>${hr.map(h => `<th>${h}</th>`).join('')}</tr><tr><td>Masuk (kg)</td>${m.map(v => `<td>${v}</td>`).join('')}</tr><tr><td>Terjual (kg)</td>${k.map(v => `<td>${v}</td>`).join('')}</tr></table>`,
      qs: [isi('Stok beras pada Rabu malam adalah ... kg.', s[2], `Stok berjalan: Senin ${s[0]}, Selasa ${s[1]}, Rabu ${s[2]} kg.`),
        pg('Stok pada malam hari paling sedikit terjadi pada hari ...', [hr[im]].concat(hr.filter(h => h !== hr[im])), 'Stok akhir: ' + hr.map((h, i) => `${h} ${s[i]}`).join(', ') + '. Hari penjualan tertinggi belum tentu hari stok terendah.'),
        pg('Rata-rata beras terjual per hari adalah ... kg.', ops(r, rt, [m.reduce((x, y) => x + y) / 5, k.slice().sort((x, y) => x - y)[2], rt + 10, rt - 4], { step: 2 }), `(${k.join(' + ')}) : 5 = ${fn(rt)} kg.`),
        pg(`Jika beras yang masuk pada Selasa ternyata ${up} kg lebih sedikit daripada yang tercatat, stok yang sebenarnya pada Jumat malam adalah ... kg.`, ops(r, s[4] - up, [s[4], s[4] + up, s[1] - up, s[4] - 2 * up], { step: 10 }), `Kesalahan pada Selasa terbawa sampai Jumat: ${s[4]} − ${up} = ${s[4] - up} kg.`)] };
  });
  g('sampah', 'pm-data', 2, r => {
    const T = r.i(6, 20) * 20, [o, p, k, l] = r.p([[45, 25, 20, 10], [40, 30, 20, 10], [50, 20, 15, 15], [55, 20, 15, 10]]), q = r.p([40, 60, 80]), z = r.p([25, 50]), O = T * o / 100, K = O * q / 100, L = T * p / 100, D = L * z / 100;
    return { j: 'Pengelolaan sampah', h: `Sebuah kota menghasilkan ${T} ton sampah per hari, terdiri atas ${o}% sampah organik, ${p}% plastik, ${k}% kertas, dan ${l}% sampah lain. Sebanyak ${q}% sampah organik dikomposkan dan ${z}% plastik didaur ulang. Sampah lainnya dikirim ke tempat pembuangan akhir (TPA).`,
      qs: [isi('Sampah organik yang dikomposkan setiap hari adalah ... ton.', K, `${T} × ${fn(o / 100)} × ${fn(q / 100)} = ${fn(K)} ton.`),
        pg('Sampah yang dikirim ke TPA setiap hari adalah ... ton.', ops(r, T - K - D, [T - K, T - D, K + D, T * (k + l) / 100, T - O - L]), `Tidak masuk TPA: kompos ${fn(K)} dan plastik daur ulang ${fn(D)}. Sisanya ${T} − ${fn(K + D)} = ${fn(T - K - D)} ton.`),
        pg('Sudut juring plastik pada diagram lingkaran komposisi sampah adalah ...', ops(r, p * 3.6, [p, p * 1.8, o * 3.6, k * 3.6, p * 4], { f: x => fn(x) + '°', step: 9 }), `${p}% × 360° = ${fn(p * 3.6)}°.`),
        pg('Jika seluruh plastik dapat didaur ulang, sampah yang dikirim ke TPA berkurang sebanyak ... ton per hari.', ops(r, L - D, [L, D + K, L + D, (T - K) * p / 100], { step: 2 }), `Plastik yang masih ke TPA ${100 - z}% × ${fn(L)} = ${fn(L - D)} ton. Jumlah itulah yang berkurang.`)] };
  });

  G.buatSoal = function (id, seed) { const x = GEN.find(z => z.id === id); return x.f(G.rng(seed)); };
})(typeof window !== 'undefined' ? window : globalThis);
