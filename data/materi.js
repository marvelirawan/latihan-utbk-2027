// Materi UTBK 2027. Sumber tunggal untuk website dan PDF.
// Notasi: {a/b} pecahan, x^2 atau x^{10} pangkat, U_n atau U_{12} indeks.
(function (G) {
  G.SUBTES = {
    PU:  { n: 'Penalaran Umum', soal: 30, menit: 30, k: 'TPS' },
    PPU: { n: 'Pengetahuan dan Pemahaman Umum', soal: 20, menit: 15, k: 'TPS' },
    PBM: { n: 'Pemahaman Bacaan dan Menulis', soal: 20, menit: 25, k: 'TPS' },
    PK:  { n: 'Pengetahuan Kuantitatif', soal: 20, menit: 20, k: 'TPS' },
    LIP: { n: 'Literasi Ilmu Pengetahuan', soal: 30, menit: 42.5, k: 'Literasi' },
    LBE: { n: 'Literasi Bahasa Inggris', soal: 20, menit: 20, k: 'Literasi' },
    PM:  { n: 'Penalaran Matematika', soal: 20, menit: 42.5, k: 'Literasi' }
  };

  const M = [];
  const m = (id, s, pr, n, html) => M.push({ id, s, pr, n, html });

  /* ================= PENALARAN UMUM ================= */
  m('pu-logika', 'PU', 'A', 'Logika jika-maka, kuantor, dan "atau"', `
<p><b>Inti:</b> simpulan harus mengikuti premis, bukan pengetahuan umum. Kalau premis menyebut semua ikan bisa terbang, terima saja.</p>
<table><tr><th>Diketahui</th><th>Boleh disimpulkan</th><th>Tidak boleh</th></tr>
<tr><td>Jika P maka Q; P terjadi</td><td>Q terjadi</td><td></td></tr>
<tr><td>Jika P maka Q; Q tidak terjadi</td><td>P tidak terjadi</td><td></td></tr>
<tr><td>Jika P maka Q; Q terjadi</td><td>Tidak ada simpulan tentang P</td><td>P pasti terjadi</td></tr>
<tr><td>Jika P maka Q; P tidak terjadi</td><td>Tidak ada simpulan tentang Q</td><td>Q pasti tidak terjadi</td></tr>
<tr><td>Jika P maka Q; jika Q maka R</td><td>Jika P maka R</td><td>Jika R maka P</td></tr>
<tr><td>P atau Q; bukan P</td><td>Q</td><td></td></tr></table>
<h4>Ingkaran dan kesetaraan</h4>
<ul><li>"Jika P maka Q" setara dengan "jika bukan Q maka bukan P" dan "bukan P atau Q".</li>
<li>Ingkaran "jika P maka Q" adalah "P dan bukan Q".</li>
<li>Ingkaran "semua A adalah B" adalah "ada A yang bukan B".</li>
<li>Ingkaran "P dan Q" adalah "bukan P atau bukan Q".</li>
<li>"Hanya jika Q, P terjadi" berarti "jika P maka Q".</li></ul>
<h4>Semua dan sebagian</h4>
<ul><li>Semua A adalah B dan semua B adalah C, maka semua A adalah C.</li>
<li>Semua A adalah B dan sebagian A adalah C, maka sebagian B adalah C.</li>
<li>Semua A adalah B dan sebagian B adalah C, maka <b>tidak ada</b> simpulan pasti tentang A dan C.</li>
<li>Semua A adalah B dan tidak ada B yang C, maka tidak ada A yang C.</li></ul>
<div class="contoh"><b>Contoh.</b> Apabila seorang pegawai tidak mengikuti pelatihan, ia tidak menerima sertifikat. Sari menerima sertifikat. Apa simpulannya?
<br><b>Jawab.</b> P = tidak ikut pelatihan, Q = tidak menerima sertifikat. Sari "bukan Q", sehingga "bukan P": Sari mengikuti pelatihan. Jangan simpulkan bahwa semua peserta pelatihan pasti menerima sertifikat.</div>
<div class="jebakan"><b>Jebakan.</b> Opsi yang terdengar masuk akal tetapi membalik arah panah. Tulis dulu bentuk P → Q dan kontraposisinya sebelum membaca opsi.</div>`);

  m('pu-analitik', 'PU', 'B', 'Penalaran analitik: urutan, posisi, dan jadwal', `
<p><b>Inti:</b> ubah semua syarat menjadi gambar, lalu uji opsi. Jangan menyimpannya di kepala.</p>
<ol><li>Buat slot (kursi, hari, atau peringkat).</li>
<li>Isi syarat pasti: "Dewi di kursi 3".</li>
<li>Gabungkan syarat yang menempel: "A tepat sebelum B" menjadi blok AB.</li>
<li>Tulis syarat larangan di bawah slot.</li>
<li>Jika masih bercabang, buat paling banyak dua atau tiga kemungkinan.</li></ol>
<h4>Kata kunci</h4>
<ul><li><b>Pasti</b> benar: benar di semua kemungkinan.</li><li><b>Mungkin</b> benar: cukup benar di satu kemungkinan.</li><li><b>Tepat sebelum</b> berarti menempel. <b>Sebelum</b> saja boleh berjarak.</li></ul>
<div class="contoh"><b>Contoh.</b> Lima lomba A, B, C, D, E digelar Senin-Jumat, satu per hari. C pada Rabu. A tepat sebelum B. E bukan hari Jumat dan bukan sesudah C. Lomba apa pada Jumat?
<br><b>Jawab.</b> Blok AB hanya muat di Senin-Selasa atau Kamis-Jumat. E harus sebelum Rabu, jadi E menempati Senin atau Selasa. Akibatnya AB di Kamis-Jumat, sehingga Jumat adalah B.</div>
<div class="jebakan"><b>Jebakan.</b> Memilih opsi yang cocok dengan satu gambar, padahal soal meminta yang pasti. Cari satu susunan sah yang menggugurkan opsi itu.</div>`);

  m('pu-argumen', 'PU', 'A', 'Memperkuat, memperlemah, dan asumsi', `
<p><b>Inti:</b> temukan jembatan antara <b>bukti</b> dan <b>klaim</b>. Penguat menutup celah jembatan itu, pelemah membukanya.</p>
<table><tr><th>Diminta</th><th>Cari opsi yang</th></tr>
<tr><td>Memperkuat</td><td>memberi mekanisme, menyingkirkan penyebab lain, atau menambah kasus pembanding yang cocok</td></tr>
<tr><td>Memperlemah</td><td>menunjukkan penyebab lain, efek tanpa sebab, sebab tanpa efek, atau sampel yang tidak mewakili</td></tr>
<tr><td>Asumsi</td><td>harus benar supaya argumen jalan. Jika dinegasikan, argumennya runtuh</td></tr></table>
<h4>Uji cepat</h4>
<ol><li>Tulis klaim dalam satu kalimat, lengkap dengan objek dan ukurannya.</li>
<li>Tanya: apakah opsi ini mengubah keyakinan saya terhadap klaim itu?</li>
<li>Buang opsi yang topiknya sama tetapi tidak menyentuh hubungan sebab-akibatnya.</li></ol>
<div class="contoh"><b>Contoh.</b> "Sejak taman kota diterangi lampu, jumlah pencurian turun 40%. Jadi, lampu mengurangi pencurian." Mana yang paling memperlemah?
<br><b>Jawab.</b> "Pada bulan yang sama, patroli malam di taman ditambah tiga kali lipat." Fakta ini memberi penyebab lain. Opsi "sebagian warga tidak menyukai warna lampu" tidak menyentuh klaim.</div>
<div class="jebakan"><b>Jebakan.</b> Opsi yang memperlemah tidak harus membuktikan klaim salah. Cukup membuatnya kurang meyakinkan. Perhatikan juga soal dua ahli: fakta bisa memperkuat ahli pertama tanpa memengaruhi ahli kedua.</div>`);

  m('pu-sebab', 'PU', 'A', 'Sebab-akibat dan simpulan paling mungkin', `
<p><b>Inti:</b> bedakan kadar kepastian yang diminta soal.</p>
<table><tr><th>Kata soal</th><th>Standar jawaban</th></tr>
<tr><td>Pasti benar</td><td>dijamin oleh teks</td></tr>
<tr><td>Paling mungkin benar</td><td>didukung kuat, walau tidak dijamin</td></tr>
<tr><td>Pasti salah</td><td>bertentangan dengan teks, bukan sekadar tidak disebut</td></tr>
<tr><td>Tidak dapat disimpulkan</td><td>teks tidak memberi cukup informasi</td></tr></table>
<h4>Hubungan sebab-akibat</h4>
<ul><li>Rantai: X menaikkan Y, dan Y menurunkan Z, maka X cenderung menurunkan Z.</li>
<li>Akibat bersama: dua hal naik bersamaan karena satu penyebab ketiga. Keduanya tidak saling menyebabkan.</li>
<li>Menjelaskan perbedaan dua keadaan: pilih hal yang <b>berubah</b> di antara keduanya, bukan hal yang sama pada keduanya.</li></ul>
<div class="contoh"><b>Contoh.</b> Warung ramai pada Juni dan sepi pada Agustus. Harga dan menunya tetap. Apa penjelasan paling mungkin?
<br><b>Jawab.</b> "Pada Juli kampus di seberang warung pindah lokasi." Ini perubahan yang terjadi di antara Juni dan Agustus. "Masakannya enak" berlaku pada kedua bulan, sehingga tidak menjelaskan apa pun.</div>
<div class="jebakan"><b>Jebakan.</b> Kata mutlak seperti selalu, semua, hanya, dan satu-satunya sering membuat opsi melampaui teks.</div>`);

  m('pu-kuant', 'PU', 'A', 'Penalaran kuantitatif: pola, data, dan kecukupan', `
<p><b>Inti:</b> hitungannya sederhana. Yang diuji adalah memilih hitungan yang benar dalam 60 detik.</p>
<h4>Pola bilangan: periksa berurutan</h4>
<ol><li>Selisih tetap. </li><li>Selisih dari selisih.</li><li>Rasio tetap.</li><li>Dua barisan berselang-seling.</li><li>Operasi bergantian, misalnya +2 lalu ×2.</li></ol>
<h4>Bentuk xy</h4>
<p>Jika nilai xy diketahui, bentuk persamaan lain supaya memuat xy. Jangan mencari y lebih dulu.</p>
<div class="contoh"><b>Contoh.</b> Diketahui x^2 = {24/y} dan xy = 6. Nilai 3x adalah ...
<br><b>Jawab.</b> Kalikan y: x^2y = 24. Tulis x(xy) = 24, jadi 6x = 24 dan x = 4. Yang ditanya 3x, yaitu <b>12</b>.</div>
<h4>Persen</h4>
<ul><li>Naik p% berarti dikali (1 + {p/100}). Turun p% berarti dikali (1 − {p/100}).</li>
<li>Harga setelah turun 20% adalah 80% harga awal. Harga awal = harga akhir : 0,8.</li>
<li>"A lebih mahal 25% dari B" berarti A = 1,25B, tetapi B lebih murah 20% dari A.</li></ul>
<h4>Kecukupan data</h4>
<p>Uji pernyataan (1) sendirian, lalu (2) sendirian. Gabungkan hanya jika keduanya tidak cukup. Kamu tidak perlu menghitung jawaban akhir, cukup memastikan jawabannya tunggal.</p>
<div class="jebakan"><b>Jebakan.</b> Data dimulai dari hari ketiga, tetapi yang ditanya hari pertama. Bergeraklah mundur dan balik operasinya.</div>`);

  m('pu-analogi', 'PU', 'C', 'Analogi, dua ahli, dan pengambilan keputusan', `
<p><b>Inti:</b> cocokkan <b>peran</b>, bukan kemiripan benda.</p>
<ul><li><b>Analogi:</b> rumuskan hubungan dalam satu kalimat, misalnya "X menyaring yang masuk ke Y", lalu pakai kalimat itu untuk semua opsi.</li>
<li><b>Dua ahli:</b> tulis klaim masing-masing. Uji fakta terhadap klaim pertama, kemudian kedua. Hasilnya bisa memperkuat satu, melemahkan satu, atau tidak relevan bagi salah satunya.</li>
<li><b>Keputusan:</b> urutkan kriteria yang disebut teks. Opsi terbaik memenuhi kriteria utama, bukan yang paling banyak kelebihannya.</li></ul>
<div class="contoh"><b>Contoh.</b> Jika sebuah perpustakaan disamakan dengan otak, katalog paling tepat disamakan dengan ...
<br><b>Jawab.</b> Katalog menunjukkan letak informasi agar bisa diambil kembali. Padanannya adalah kemampuan memanggil ingatan, bukan ingatan itu sendiri (yang sepadan dengan koleksi buku).</div>`);

  /* ================= PPU ================= */
  m('ppu-makna', 'PPU', 'A', 'Makna kata, sinonim, dan makna dalam konteks', `
<p><b>Inti:</b> ganti kata dengan setiap opsi di kalimat asli. Makna kamus yang benar bisa salah di konteks itu.</p>
<ul><li><b>Denotasi</b> adalah makna sebenarnya; <b>konotasi</b> membawa nilai rasa.</li>
<li><b>Hipernim</b> bermakna lebih luas (kendaraan), <b>hiponim</b> lebih sempit (truk).</li>
<li><b>Polisemi:</b> satu kata, beberapa makna yang masih berkaitan (kepala surat, kepala sekolah).</li>
<li><b>Homonim:</b> bentuk sama, makna tidak berkaitan (bisa = dapat; bisa = racun).</li>
<li><b>Meluas:</b> "saudara" dulu untuk kerabat, kini juga sapaan. <b>Menyempit:</b> "sarjana" dulu cendekiawan, kini lulusan perguruan tinggi.</li></ul>
<h4>Kata yang sering diuji</h4>
<table><tr><th>Kata</th><th>Makna</th><th>Kata</th><th>Makna</th></tr>
<tr><td>mitigasi</td><td>tindakan mengurangi dampak</td><td>signifikan</td><td>berarti, penting</td></tr>
<tr><td>resiliensi</td><td>daya lenting, ketangguhan</td><td>implisit</td><td>tersirat</td></tr>
<tr><td>komprehensif</td><td>menyeluruh</td><td>eksplisit</td><td>tersurat, gamblang</td></tr>
<tr><td>disparitas</td><td>kesenjangan</td><td>konkret</td><td>nyata</td></tr>
<tr><td>stagnan</td><td>terhenti, tidak bergerak</td><td>fluktuatif</td><td>naik turun</td></tr>
<tr><td>ambigu</td><td>bermakna ganda</td><td>koheren</td><td>bertalian secara logis</td></tr>
<tr><td>prevalensi</td><td>jumlah kasus pada populasi</td><td>substansial</td><td>bersifat inti, cukup besar</td></tr>
<tr><td>eskalasi</td><td>peningkatan intensitas</td><td>restriksi</td><td>pembatasan</td></tr>
<tr><td>inheren</td><td>melekat</td><td>preventif</td><td>mencegah</td></tr></table>
<div class="jebakan"><b>Jebakan.</b> "Acuh" berarti peduli. "Acuh tak acuh" berarti tidak peduli. "Bergeming" berarti diam, tidak bergerak.</div>`);

  m('ppu-relasi', 'PPU', 'B', 'Hubungan kata dan pola kelompok kata', `
<p><b>Inti:</b> buat kalimat penghubung yang spesifik, lalu terapkan pada opsi dengan urutan yang sama.</p>
<table><tr><th>Hubungan</th><th>Contoh</th></tr>
<tr><td>Pelaku - alat</td><td>penjahit : jarum</td></tr><tr><td>Bagian - keseluruhan</td><td>roda : sepeda</td></tr>
<tr><td>Jenis - kelompok</td><td>melati : bunga</td></tr><tr><td>Sebab - akibat</td><td>hujan : banjir</td></tr>
<tr><td>Alat - fungsi</td><td>termometer : suhu</td></tr><tr><td>Intensitas</td><td>hangat : panas</td></tr></table>
<h4>Pola makna kelompok kata</h4>
<ul><li>"bengkel mobil": tempat untuk memperbaiki mobil. Sepola dengan "klinik gigi" (tempat untuk merawat gigi).</li>
<li>"meja kayu": terbuat dari. Sepola dengan "cincin emas".</li>
<li>"kopi Gayo": berasal dari. Sepola dengan "batik Pekalongan".</li>
<li>"baju tidur": untuk kegiatan. Sepola dengan "sepatu lari".</li></ul>
<h4>Pasangan tetap</h4>
<p>terdiri <b>atas</b>, bergantung <b>pada</b>, sesuai <b>dengan</b>, disebabkan <b>oleh</b>, berbeda <b>dengan/dari</b>, terbuat <b>dari</b>, bertemu <b>dengan</b>, baik ... <b>maupun</b>, bukan ... <b>melainkan</b>, tidak ... <b>tetapi</b>, antara ... <b>dan</b>.</p>
<div class="jebakan"><b>Jebakan.</b> Urutan terbalik. "Dokter : stetoskop" (pelaku : alat) tidak sepadan dengan "palu : tukang" (alat : pelaku).</div>`);

  m('ppu-bentuk', 'PPU', 'B', 'Imbuhan dan makna bentukan kata', `
<p><b>Inti:</b> satu imbuhan bisa punya beberapa makna. Tentukan dari kalimatnya.</p>
<table><tr><th>Imbuhan</th><th>Makna yang mungkin</th><th>Contoh</th></tr>
<tr><td>pe-an</td><td>proses</td><td>penanaman pohon</td></tr>
<tr><td>per-an</td><td>hal, tempat, atau hasil</td><td>pergerakan, perkebunan</td></tr>
<tr><td>ke-an</td><td>keadaan; terkena; tempat</td><td>kesehatan; kehujanan; kecamatan</td></tr>
<tr><td>ter-</td><td>paling; tidak sengaja; dapat di-; keadaan selesai</td><td>terbaik; tertidur; terjangkau; tertulis</td></tr>
<tr><td>ber-</td><td>memiliki; memakai; melakukan</td><td>berilmu; bersepeda; berkebun</td></tr>
<tr><td>-an</td><td>hasil; alat; setiap</td><td>tulisan; timbangan; harian</td></tr>
<tr><td>me-i</td><td>berulang; memberi; tempat</td><td>memukuli; menggarami; menduduki</td></tr>
<tr><td>me-kan</td><td>membuat jadi; untuk orang lain</td><td>membesarkan; membelikan</td></tr></table>
<h4>Peluluhan k, p, s, t</h4>
<ul><li>Huruf awal k, p, s, t luluh: memengaruhi, menyukseskan, menaati, mengikis.</li>
<li>Gugus konsonan tidak luluh: memproduksi, mengkritik, mentransfer, menstimulasi.</li>
<li>Kekecualian: mempunyai, mengkaji.</li></ul>
<div class="contoh"><b>Contoh.</b> Makna ter- pada "Harga rumah itu tidak terjangkau" sama dengan pada ...
<br><b>Jawab.</b> "Suaranya tidak terdengar dari sini", karena keduanya bermakna "dapat di-". Pada "Ia tertidur", ter- bermakna tidak sengaja.</div>`);

  m('ppu-wacana', 'PPU', 'A', 'Ide pokok, konjungsi, dan hubungan antarparagraf', `
<p><b>Inti:</b> ide pokok mencakup seluruh paragraf, tidak lebih luas dan tidak lebih sempit.</p>
<ol><li>Tanya: "paragraf ini membahas apa tentang siapa?"</li><li>Uji: apakah setiap kalimat mendukung jawabanmu?</li><li>Buang opsi yang hanya mengulang satu contoh atau angka.</li></ol>
<table><tr><th>Hubungan</th><th>Konjungsi</th></tr>
<tr><td>Pertentangan</td><td>namun, akan tetapi, sebaliknya, sedangkan, tetapi</td></tr>
<tr><td>Akibat</td><td>oleh karena itu, akibatnya, sehingga, maka</td></tr>
<tr><td>Sebab</td><td>karena, sebab</td></tr>
<tr><td>Penambahan</td><td>selain itu, bahkan, di samping itu</td></tr>
<tr><td>Penyerahan</td><td>meskipun, walaupun, kendatipun</td></tr>
<tr><td>Isi/penjelas</td><td>bahwa, yaitu, yakni</td></tr>
<tr><td>Tujuan</td><td>agar, supaya, untuk</td></tr>
<tr><td>Syarat</td><td>jika, apabila, asalkan</td></tr></table>
<h4>Hubungan antarparagraf</h4>
<p>Umum ke rincian, masalah ke solusi, sebab ke akibat, klaim ke contoh, atau pendapat ke bantahan. Baca kalimat pertama paragraf kedua, karena penghubungnya biasanya ada di sana.</p>
<div class="jebakan"><b>Jebakan.</b> "Sedangkan" dan "sehingga" menghubungkan bagian dalam satu kalimat. Keduanya tidak dipakai untuk memulai kalimat baru.</div>`);

  m('ppu-bahasa', 'PPU', 'C', 'Bahasa buatan', `
<p><b>Inti:</b> kerjakan seperti teka-teki. Bandingkan dua kalimat yang hanya berbeda satu unsur.</p>
<ol><li>Cari kata yang sama pada dua terjemahan, lalu cari kata asing yang sama.</li>
<li>Catat urutannya: subjek-predikat-objek, atau berbeda.</li>
<li>Cari penanda tanya, ingkar, atau jamak.</li>
<li>Susun kalimat baru dan cocokkan urutannya.</li></ol>
<div class="contoh"><b>Contoh.</b> "Mira lo tefa" = Saya makan nasi. "Suna lo tefa" = Dia makan nasi. "Mira ga tefa" = Saya masak nasi. Bagaimana mengatakan "Dia masak nasi"?
<br><b>Jawab.</b> Mira = saya, suna = dia, lo = makan, ga = masak, tefa = nasi. Jadi <b>Suna ga tefa</b>.</div>`);

  /* ================= PBM ================= */
  m('pbm-ejaan', 'PBM', 'A', 'Ejaan: huruf kapital, koma, dan penulisan kata', `
<p>Acuan yang berlaku adalah EYD Edisi V (2022).</p>
<h4>Huruf kapital</h4>
<ul><li>Nama geografi: <b>Danau Toba</b>, <b>Sungai Musi</b>, tetapi "mandi di <b>sungai</b>".</li>
<li>Nama jenis tidak kapital: gula <b>jawa</b>, jeruk <b>bali</b>, petai <b>cina</b>.</li>
<li>Jabatan diikuti nama atau instansi: <b>Gubernur Papua</b>. Tanpa itu: "Ia terpilih sebagai <b>gubernur</b>".</li>
<li>Bangsa, suku, bahasa: bangsa <b>Indonesia</b>, suku <b>Bugis</b>, bahasa <b>Jawa</b>. Kata "bangsa/suku/bahasa" kecil.</li></ul>
<h4>Tanda koma</h4>
<table><tr><th>Pakai koma</th><th>Tanpa koma</th></tr>
<tr><td>Anak kalimat di depan: <i>Karena hujan, acara ditunda.</i></td><td>Induk kalimat di depan: <i>Acara ditunda karena hujan.</i></td></tr>
<tr><td>Sebelum tetapi, melainkan, sedangkan: <i>Ia rajin, tetapi ceroboh.</i></td><td>Sebelum <i>bahwa</i>: <i>Ia berkata bahwa ia lelah.</i></td></tr>
<tr><td>Setelah penghubung antarkalimat: <i>Oleh karena itu, ...</i></td><td>Antara subjek dan predikat</td></tr>
<tr><td>Rincian lebih dari dua: <i>padi, jagung, dan kedelai</i></td><td>Rincian dua: <i>padi dan jagung</i></td></tr></table>
<h4>Penulisan kata</h4>
<ul><li><b>di/ke</b> kata depan dipisah (di rumah, ke atas); awalan disambung (ditulis).</li>
<li><b>pun</b> dipisah (apa pun, siapa pun), kecuali kata seperti walaupun, meskipun, maupun, ataupun, adapun, bagaimanapun.</li>
<li>Bentuk terikat disambung: antarkota, pascapanen, nonaktif, subtropis, prasejarah.</li>
<li><b>per</b> yang berarti "setiap" dipisah: per orang.</li>
<li>Gabungan berawalan dan berakhiran disambung: pertanggungjawaban, menandatangani. Hanya awalan: bertanggung jawab.</li></ul>
<h4>Kata baku yang sering dijebak</h4>
<p>analisis, apotek, risiko, praktik, izin, nasihat, jadwal, karier, aktivitas, hierarki, antre, miliar, napas, andal, objek, sekadar, silakan, efektivitas, kreativitas, standardisasi, konkret, kuitansi, teoretis, sekretaris, November.</p>`);

  m('pbm-kalimat', 'PBM', 'A', 'Kalimat efektif', `
<p><b>Inti:</b> periksa empat hal berurutan: subjek-predikat, pemborosan, kesejajaran, dan logika.</p>
<ol><li><b>Subjek jelas.</b> Kata depan di awal membuat subjek hilang.<br><s>Dalam penelitian itu membahas polusi.</s><br>Penelitian itu membahas polusi.</li>
<li><b>Predikat ada.</b> Kata "yang" sering menelan predikat.<br><s>Siswa yang mengikuti lomba itu.</s><br>Siswa itu mengikuti lomba.</li>
<li><b>Hemat.</b> Buang yang bermakna ganda: <s>agar supaya</s>, <s>adalah merupakan</s>, <s>para siswa-siswa</s>, <s>sangat ... sekali</s>, <s>disebabkan karena</s>, <s>mulai sejak</s>, <s>naik ke atas</s>.</li>
<li><b>Sejajar.</b> Rincian memakai bentuk yang sama.<br><s>Tugasnya mencatat, pengolahan, dan melaporkan data.</s><br>Tugasnya mencatat, mengolah, dan melaporkan data.</li>
<li><b>Satu penghubung.</b><br><s>Meskipun hujan, tetapi ia berangkat.</s><br>Meskipun hujan, ia berangkat.</li>
<li><b>Logis.</b><br><s>Waktu dan tempat kami persilakan.</s><br>Bapak Lurah kami persilakan.</li></ol>
<div class="contoh"><b>Contoh.</b> Perbaiki: "Bagi peserta yang terlambat tidak diperbolehkan masuk."
<br><b>Jawab.</b> "Bagi" menghilangkan subjek. Hapus: "Peserta yang terlambat tidak diperbolehkan masuk."</div>
<div class="jebakan"><b>Jebakan.</b> Setelah memilih versi yang hemat, pastikan maknanya tidak berubah.</div>`);

  m('pbm-diksi', 'PBM', 'A', 'Pilihan kata yang tepat', `
<p><b>Inti:</b> soal ini biasanya menandai lima kata tebal, dan satu kata tidak cocok dengan konteks.</p>
<table><tr><th>Pasangan</th><th>Bedanya</th></tr>
<tr><td>masing-masing / tiap-tiap</td><td>"tiap-tiap" diikuti kata benda; "masing-masing" tidak: <i>Mereka pulang ke rumah masing-masing.</i></td></tr>
<tr><td>dari / daripada</td><td>"daripada" untuk perbandingan</td></tr>
<tr><td>jam / pukul</td><td>"jam" lama waktu, "pukul" saat</td></tr>
<tr><td>mengubah / merubah</td><td>bentuk baku: mengubah</td></tr>
<tr><td>suatu / sesuatu</td><td>"suatu" diikuti kata benda</td></tr>
<tr><td>di mana / tempat</td><td>"di mana" untuk bertanya; untuk penghubung pakai "tempat" atau "yang"</td></tr>
<tr><td>meningkat / meningkatkan</td><td>"meningkatkan" perlu objek</td></tr>
<tr><td>menekan / menekankan</td><td>"menekan emisi" (mengurangi); "menekankan pentingnya" (menegaskan)</td></tr>
<tr><td>mengacuhkan / mengabaikan</td><td>"mengacuhkan" = memedulikan</td></tr></table>
<h4>Cara mengerjakan</h4>
<ol><li>Periksa apakah kata itu transitif dan apakah objeknya ada.</li><li>Periksa pasangan tetapnya: berdampak <b>pada</b>, berkontribusi <b>terhadap/pada</b>.</li><li>Periksa arah makna: menurunkan risiko (baik), menurunkan kualitas (buruk).</li></ol>`);

  m('pbm-padu', 'PBM', 'A', 'Kepaduan paragraf: menyisipkan, menghapus, mengurutkan', `
<p><b>Inti:</b> ikuti jejak kata. Kalimat baru biasanya mengambil sesuatu dari kalimat sebelumnya.</p>
<ul><li><b>Kata tunjuk</b> (ini, itu, tersebut) menuntut acuan tepat sebelumnya.</li>
<li><b>Konjungsi antarkalimat</b> menunjukkan arah: namun (balik), oleh karena itu (akibat), selain itu (tambah), misalnya (contoh).</li>
<li><b>Urutan umum:</b> pengenalan, penjelasan, data atau contoh, akibat, simpulan.</li></ul>
<h4>Menyisipkan kalimat</h4>
<ol><li>Cari kata kunci di awal kalimat sisipan.</li><li>Tempatkan setelah kalimat yang memperkenalkan kata itu.</li><li>Baca tiga kalimat berurutan untuk menguji.</li></ol>
<h4>Kalimat yang harus dihapus</h4>
<p>Pilih kalimat yang topiknya mirip tetapi tidak mendukung ide pokok. Sering berupa detail menarik.</p>
<div class="contoh"><b>Contoh.</b> (1) Terumbu karang melindungi pantai dari abrasi. (2) Strukturnya memecah energi ombak. (3) Banyak wisatawan membeli suvenir kerang. (4) Akibatnya, garis pantai lebih stabil. Kalimat mana yang tidak padu?
<br><b>Jawab.</b> Kalimat (3), karena paragraf membahas perlindungan pantai. "Akibatnya" pada (4) juga hanya cocok menempel pada (2).</div>`);

  /* ================= PK ================= */
  m('pk-bilangan', 'PK', 'A', 'Bilangan, pangkat, akar, FPB, dan KPK', `
<table><tr><th>Sifat</th><th>Rumus</th></tr>
<tr><td>Pangkat</td><td>a^m · a^n = a^{m+n}; a^m : a^n = a^{m−n}; (a^m)^n = a^{mn}; a^{−n} = {1/a^n}</td></tr>
<tr><td>Akar</td><td>√(ab) = √a · √b; {1/√a} = {√a/a}</td></tr>
<tr><td>Selisih kuadrat</td><td>a^2 − b^2 = (a − b)(a + b)</td></tr>
<tr><td>FPB × KPK</td><td>FPB(a, b) × KPK(a, b) = a × b</td></tr>
<tr><td>Banyak faktor</td><td>N = p^a · q^b mempunyai (a + 1)(b + 1) faktor positif</td></tr></table>
<h4>Ciri habis dibagi</h4>
<ul><li>3 atau 9: jumlah angkanya habis dibagi 3 atau 9.</li><li>4: dua angka terakhir. 8: tiga angka terakhir.</li><li>6: habis dibagi 2 dan 3.</li></ul>
<div class="contoh"><b>Contoh.</b> Berapa banyak faktor positif 72?
<br><b>Jawab.</b> 72 = 2^3 · 3^2, jadi (3 + 1)(2 + 1) = <b>12</b>.</div>
<div class="contoh"><b>Contoh.</b> 51^2 − 49^2 = (51 − 49)(51 + 49) = 2 × 100 = <b>200</b>.</div>
<div class="jebakan"><b>Jebakan.</b> √(x^2) = |x|, bukan selalu x. Bilangan 1 bukan prima. Nol adalah bilangan genap.</div>`);

  m('pk-aljabar', 'PK', 'A', 'Aljabar, persamaan, dan pertidaksamaan', `
<ul><li>(a + b)^2 = a^2 + 2ab + b^2, sehingga a^2 + b^2 = (a + b)^2 − 2ab.</li>
<li>Persamaan ax^2 + bx + c = 0: jumlah akar −{b/a}, hasil kali akar {c/a}, diskriminan D = b^2 − 4ac.</li>
<li>D > 0: dua akar real. D = 0: satu akar kembar. D < 0: tidak punya akar real.</li></ul>
<h4>Sistem persamaan linear</h4>
<p>Cek dulu apakah yang ditanya bisa didapat dengan menjumlah atau mengurangkan persamaan.</p>
<div class="contoh"><b>Contoh.</b> 3x + 2y = 19 dan 2x + 3y = 21. Nilai x + y = ...
<br><b>Jawab.</b> Jumlahkan: 5x + 5y = 40, jadi x + y = <b>8</b>. Tidak perlu mencari x dan y.</div>
<h4>Pecahan bertingkat dengan yz diketahui</h4>
<div class="contoh"><b>Contoh.</b> {12/(1 + z/y)} = 4 dan yz = 8, dengan y dan z positif. Nilai z = ...
<br><b>Jawab.</b> 1 + z/y = 3, jadi z = 2y. Substitusi: 2y^2 = 8, y = 2, sehingga z = <b>4</b>.</div>
<h4>Pertidaksamaan</h4>
<ul><li>Mengali atau membagi dengan bilangan negatif membalik tanda.</li><li>(x − a)(x − b) < 0 dengan a < b berarti a < x < b.</li><li>(x − a)(x − b) > 0 berarti x < a atau x > b.</li></ul>
<div class="jebakan"><b>Jebakan.</b> Jangan membagi kedua ruas dengan x sebelum memastikan x ≠ 0.</div>`);

  m('pk-fungsi', 'PK', 'B', 'Fungsi, garis, dan parabola', `
<ul><li>Komposisi: (f ∘ g)(x) = f(g(x)). Kerjakan dari dalam.</li>
<li>Invers: f^{−1}(k) adalah nilai x yang membuat f(x) = k. Jadi tidak perlu mencari rumus inversnya.</li>
<li>(f ∘ g)^{−1} = g^{−1} ∘ f^{−1}.</li></ul>
<div class="contoh"><b>Contoh.</b> f(x) = 2x − 3 dan g(x) = 4x. Nilai (f^{−1} ∘ g^{−1})(20) = ...
<br><b>Jawab.</b> g^{−1}(20) = 5. Lalu 2x − 3 = 5, sehingga x = <b>4</b>.</div>
<h4>Sifat f(a + b)</h4>
<p>Untuk f(x) = x^2 + px, selalu berlaku f(a + b) − f(a) − f(b) = 2ab. Suku px habis.</p>
<h4>Garis</h4>
<ul><li>Gradien m = {(y_2 − y_1)/(x_2 − x_1)}. Persamaan: y − y_1 = m(x − x_1).</li>
<li>Sejajar: m_1 = m_2. Tegak lurus: m_1 · m_2 = −1.</li>
<li>Jarak dua titik = √((x_2 − x_1)^2 + (y_2 − y_1)^2).</li></ul>
<h4>Parabola y = ax^2 + bx + c</h4>
<ul><li>Sumbu simetri x = −{b/2a}. Nilai puncak = −{D/4a}.</li><li>a > 0 terbuka ke atas dan punya nilai minimum.</li><li>Titik potong dua kurva didapat dengan menyamakan kedua fungsi.</li></ul>`);

  m('pk-geometri', 'PK', 'B', 'Geometri bidang dan ruang', `
<table><tr><th>Bangun</th><th>Rumus</th></tr>
<tr><td>Segitiga</td><td>L = {1/2} alas × tinggi; sudut dalam berjumlah 180°</td></tr>
<tr><td>Segitiga siku-siku</td><td>a^2 + b^2 = c^2; tripel 3-4-5, 5-12-13, 8-15-17, 7-24-25</td></tr>
<tr><td>Sudut istimewa</td><td>30-60-90 sisi 1 : √3 : 2; 45-45-90 sisi 1 : 1 : √2</td></tr>
<tr><td>Segitiga sama sisi</td><td>L = {s^2√3/4}</td></tr>
<tr><td>Trapesium</td><td>L = {1/2}(a + b)t</td></tr>
<tr><td>Lingkaran</td><td>L = πr^2; K = 2πr</td></tr>
<tr><td>Juring sudut θ</td><td>luas = {θ/360} πr^2; busur = {θ/360} 2πr</td></tr>
<tr><td>Segi-n</td><td>jumlah sudut (n − 2) × 180°</td></tr>
<tr><td>Tabung, kerucut</td><td>V = πr^2t; V = {1/3}πr^2t</td></tr>
<tr><td>Prisma, limas</td><td>V = L_a t; V = {1/3}L_a t</td></tr>
<tr><td>Bola</td><td>V = {4/3}πr^3; L = 4πr^2</td></tr>
<tr><td>Kubus rusuk s</td><td>diagonal sisi s√2; diagonal ruang s√3</td></tr></table>
<h4>Skala</h4><p>Jika panjang dikali k, luas dikali k^2 dan volume dikali k^3.</p>
<div class="contoh"><b>Contoh.</b> Keliling lingkaran 12π dan luas juring AOB 6π. Besar sudut AOB = ...
<br><b>Jawab.</b> r = 6 dan luas lingkaran 36π. Perbandingannya {6π/36π} = {1/6}, jadi sudutnya {1/6} × 360° = <b>60°</b>.</div>
<div class="contoh"><b>Contoh.</b> Jarak titik ke sisi segitiga dapat dicari dari luas: tinggi = {2L/alas}. Cara ini sering lebih cepat daripada rumus jarak titik ke garis.</div>`);

  m('pk-data', 'PK', 'B', 'Statistika', `
<ul><li><b>Rata-rata</b> = jumlah data : banyak data. Simpan <b>jumlahnya</b>, bukan rata-ratanya.</li>
<li><b>Median</b> = nilai tengah setelah data diurutkan. Data genap: rata-rata dua nilai tengah.</li>
<li><b>Modus</b> = paling sering muncul. <b>Jangkauan</b> = terbesar − terkecil.</li>
<li><b>Simpangan baku</b> mengukur sebaran. Data yang semuanya sama punya simpangan baku 0.</li></ul>
<table><tr><th>Semua data</th><th>Rata-rata, median, modus</th><th>Jangkauan, simpangan baku</th></tr>
<tr><td>ditambah k</td><td>bertambah k</td><td>tetap</td></tr><tr><td>dikali k positif</td><td>dikali k</td><td>dikali k</td></tr></table>
<div class="contoh"><b>Contoh.</b> Rata-rata 6 siswa adalah 74. Setelah satu siswa bergabung, rata-ratanya 75. Berapa nilai siswa baru?
<br><b>Jawab.</b> Jumlah baru 7 × 75 = 525 dan jumlah lama 6 × 74 = 444. Nilainya <b>81</b>.</div>
<h4>Rata-rata gabungan</h4><p>{(n_1 x_1 + n_2 x_2)/(n_1 + n_2)}. Hasilnya selalu lebih dekat ke kelompok yang anggotanya lebih banyak.</p>
<div class="jebakan"><b>Jebakan.</b> Mencari median tanpa mengurutkan data. Merata-ratakan dua rata-rata padahal jumlah anggotanya berbeda.</div>`);

  m('pk-peluang', 'PK', 'B', 'Pencacahan dan peluang', `
<ul><li>Urutan berpengaruh (jabatan, juara, kata sandi): permutasi P(n, r) = {n!/(n − r)!}.</li>
<li>Urutan tidak berpengaruh (tim, kelompok): kombinasi C(n, r) = {n!/r!(n − r)!}.</li>
<li>Unsur sama: {n!/a! b!}. Susunan melingkar: (n − 1)!.</li></ul>
<h4>Berdampingan dan tidak berdampingan</h4>
<ul><li><b>Harus berdampingan:</b> jadikan satu blok, lalu kalikan susunan di dalam blok.</li>
<li><b>Dua unsur tidak boleh berdampingan:</b> total − berdampingan.</li>
<li><b>Tiga unsur atau lebih, tidak ada dua yang berdampingan:</b> metode sekat. Susun unsur lain dulu, lalu pilih celah.</li></ul>
<div class="contoh"><b>Contoh.</b> 4 putra dan 3 putri duduk berjajar dan tidak ada dua putri berdampingan. Berapa susunannya?
<br><b>Jawab.</b> Susun putra: 4! = 24. Ada 5 celah untuk 3 putri: P(5, 3) = 60. Hasilnya 24 × 60 = <b>1.440</b>. Cara "total − ketiganya satu blok" salah, karena masih memuat dua putri yang berdampingan.</div>
<h4>Peluang</h4>
<ul><li>P(A) = {banyak kejadian/banyak seluruh kemungkinan}. P(minimal satu) = 1 − P(tidak ada).</li>
<li>P(A atau B) = P(A) + P(B) − P(A dan B).</li><li>Tanpa pengembalian: penyebut dan pembilang berkurang.</li></ul>
<h4>Menyusun bilangan</h4><p>Isi tempat yang paling banyak syaratnya dulu. Untuk bilangan genap dari angka yang memuat 0, pisahkan kasus angka satuan 0 dan bukan 0.</p>`);

  m('pk-barisan', 'PK', 'B', 'Barisan dan deret', `
<table><tr><th></th><th>Aritmetika</th><th>Geometri</th></tr>
<tr><td>Suku ke-n</td><td>U_n = a + (n − 1)b</td><td>U_n = a r^{n−1}</td></tr>
<tr><td>Jumlah n suku</td><td>S_n = {n/2}(a + U_n)</td><td>S_n = {a(r^n − 1)/(r − 1)}</td></tr>
<tr><td>Suku tengah</td><td>2U_2 = U_1 + U_3</td><td>U_2^2 = U_1 · U_3</td></tr></table>
<ul><li>U_n = S_n − S_{n−1}.</li><li>Deret geometri tak hingga dengan |r| < 1: S = {a/(1 − r)}.</li><li>Beda dari dua suku: b = {(U_p − U_q)/(p − q)}.</li></ul>
<div class="contoh"><b>Contoh.</b> U_4 = 17 dan U_9 = 37. Nilai U_{12} = ...
<br><b>Jawab.</b> b = {20/5} = 4. U_{12} = 37 + 3 × 4 = <b>49</b>. Kamu tidak perlu mencari a.</div>`);

  m('pk-format', 'PK', 'C', 'Format khusus: kuantitas P dan Q, dan "berapa pernyataan benar"', `
<h4>Perbandingan P dan Q</h4>
<ol><li>Sederhanakan kedua kuantitas dulu.</li><li>Jika ada variabel, coba nilai yang berbeda jenis: positif, negatif, nol, pecahan.</li><li>Jika dua nilai memberi hasil perbandingan berbeda, jawabannya "tidak dapat ditentukan".</li></ol>
<div class="contoh"><b>Contoh.</b> x^2 = 16. P = x, Q = 3. <br><b>Jawab.</b> x = 4 membuat P > Q, tetapi x = −4 membuat P < Q. Jadi hubungannya <b>tidak dapat ditentukan</b>.</div>
<h4>Berapa pernyataan yang benar?</h4>
<p>Nilai setiap pernyataan satu per satu dan tulis B atau S. Satu kesalahan kecil menggugurkan seluruh soal, jadi jangan menilai dari kesan pertama.</p>
<h4>Isian singkat</h4>
<ul><li>Cek ulang apa yang diminta: x, 2x, atau x + y.</li><li>Masukkan kembali hasil ke persamaan awal.</li><li>Tulis sesuai format: bilangan bulat, desimal, atau tanpa satuan.</li></ul>`);

  /* ================= LIP ================= */
  m('lip-info', 'LIP', 'A', 'Menemukan informasi dan membandingkan konsep', `
<p><b>Inti:</b> jawabannya ada di teks, termasuk pada teks kimia atau ekonomi. Tugasmu mencari letaknya.</p>
<ol><li>Baca pertanyaan sebelum membaca teks secara rinci.</li><li>Baca teks sekali. Beri judul 3-5 kata untuk setiap paragraf.</li><li>Untuk setiap jawaban, tunjuk kalimat buktinya.</li></ol>
<h4>Membandingkan dua konsep</h4>
<p>Buat tabel kecil: <b>A | B</b>, dengan baris tujuan, cara, dan dampak. Opsi salah biasanya menukar ciri A dan B.</p>
<h4>Istilah asing di teks saintek</h4>
<p>Cari definisi di sekitar istilah: setelah kata <i>yaitu, yakni, adalah, atau</i>, atau di dalam kurung. Kamu tidak dituntut mengenalnya sebelumnya.</p>
<div class="contoh"><b>Contoh.</b> "Berbeda dengan sanering, redenominasi menyederhanakan penulisan nominal tanpa mengubah nilai tukar uang terhadap barang." Apa yang tetap pada redenominasi? <br><b>Jawab.</b> Daya beli, karena nilai tukar terhadap barang tidak berubah.</div>
<div class="jebakan"><b>Jebakan.</b> Opsi yang benar di dunia nyata tetapi tidak disebut teks. Tanpa bukti di teks, opsi itu gugur.</div>`);

  m('lip-inferensi', 'LIP', 'A', 'Inferensi dan menyatakan ulang gagasan', `
<p><b>Inti:</b> inferensi adalah satu langkah dari teks, bukan lima langkah.</p>
<h4>Menjaga kadar kepastian</h4>
<table><tr><th>Di teks</th><th>Setara</th><th>Tidak setara</th></tr>
<tr><td>dapat, berpotensi</td><td>berpeluang, mungkin</td><td>pasti, selalu</td></tr>
<tr><td>cenderung</td><td>umumnya, lebih sering</td><td>semua</td></tr>
<tr><td>sebagian besar</td><td>mayoritas</td><td>seluruh</td></tr>
<tr><td>berkaitan dengan</td><td>berhubungan dengan</td><td>disebabkan oleh</td></tr></table>
<h4>Menguji opsi</h4>
<ol><li>Cek pelaku, objek, arah hubungan, dan kadar kepastian.</li><li>Jika satu saja berubah, opsi itu salah.</li></ol>
<div class="contoh"><b>Contoh.</b> "Tidur cukup dapat membantu memperkuat ingatan." Pernyataan ulang yang tepat?
<br><b>Jawab.</b> "Ingatan berpotensi menguat dengan tidur yang cukup." Versi "Ingatan hanya kuat jika tidur cukup" mengubah "dapat" menjadi syarat mutlak.</div>`);

  m('lip-evaluasi', 'LIP', 'A', 'Menilai argumen dan bukti', `
<p><b>Inti:</b> pisahkan fakta, pendapat, dan simpulan, lalu nilai apakah buktinya cukup.</p>
<ul><li><b>Fakta</b> bisa diperiksa. <b>Opini</b> memuat penilaian: sebaiknya, layak, terbaik.</li>
<li><b>Bukti relevan</b> mengukur hal yang sama dengan klaim.</li>
<li><b>Bukti memadai</b> punya sampel, pembanding, dan jangka waktu yang masuk akal.</li></ul>
<h4>Kelemahan yang sering diuji</h4>
<table><tr><th>Kelemahan</th><th>Tanda</th></tr>
<tr><td>Korelasi dianggap sebab</td><td>dua hal naik bersama tanpa kontrol</td></tr>
<tr><td>Sampel tidak mewakili</td><td>hanya satu kota atau hanya sukarelawan</td></tr>
<tr><td>Tidak ada pembanding</td><td>hanya data "sesudah"</td></tr>
<tr><td>Generalisasi berlebihan</td><td>dari sebagian menjadi semua</td></tr></table>
<p><b>Sikap penulis</b> terbaca dari kata penilai dan bagian setelah "namun". Penulis yang menyebut manfaat dan syaratnya bersikap mendukung dengan kehati-hatian.</p>`);

  m('lip-data', 'LIP', 'A', 'Membaca tabel, grafik, dan percobaan', `
<ol><li>Baca judul, satuan, dan keterangan sebelum melihat angka.</li><li>Cari nilai terbesar, terkecil, dan titik perubahan arah.</li><li>Bedakan perubahan <b>mutlak</b> (naik 5 ton) dan <b>relatif</b> (naik 25%).</li></ol>
<h4>Percobaan</h4>
<ul><li><b>Variabel bebas:</b> yang sengaja diubah.</li><li><b>Variabel terikat:</b> yang diukur.</li><li><b>Variabel kontrol:</b> yang dijaga tetap.</li><li><b>Kelompok kontrol:</b> pembanding tanpa perlakuan.</li></ul>
<div class="contoh"><b>Contoh.</b> Tiga pot disiram 100, 200, dan 300 ml per hari. Tinggi tanaman diukur setelah 14 hari, dan cahayanya sama. Variabel bebasnya volume air, variabel terikatnya tinggi tanaman, dan kontrolnya cahaya serta lama percobaan.</div>
<h4>Persen dan poin persen</h4><p>Dari 20% menjadi 25% berarti naik <b>5 poin persen</b>, atau naik <b>25%</b> secara relatif.</p>
<div class="jebakan"><b>Jebakan.</b> Data hanya berlaku pada rentang yang diuji. Jika percobaan berhenti di 300 ml, jangan menyimpulkan bahwa 500 ml lebih baik.</div>`);

  /* ================= LBE ================= */
  m('lbe-main', 'LBE', 'A', 'Main idea, purpose, dan tone', `
<p><b>Inti:</b> read the first and last sentences of each paragraph, lalu cari gagasan yang mencakup semuanya.</p>
<ul><li><b>Main idea:</b> bukan detail dan bukan topik yang terlalu luas.</li>
<li><b>Purpose:</b> to explain, to argue, to compare, to warn, to illustrate. Pertanyaan "The author mentions X to ..." menanyakan <b>fungsi</b> X, bukan isi X.</li>
<li><b>Tone:</b> lihat kata penilai.</li></ul>
<table><tr><th>Tone</th><th>Arti</th><th>Tone</th><th>Arti</th></tr>
<tr><td>objective / neutral</td><td>netral</td><td>skeptical</td><td>meragukan</td></tr>
<tr><td>balanced</td><td>menimbang dua sisi</td><td>critical</td><td>mengkritik</td></tr>
<tr><td>cautious</td><td>berhati-hati</td><td>dismissive</td><td>meremehkan</td></tr>
<tr><td>optimistic</td><td>berharap baik</td><td>indifferent</td><td>tidak peduli</td></tr></table>
<div class="jebakan"><b>Jebakan.</b> Kata ekstrem seperti <i>furious</i> atau <i>overjoyed</i> jarang cocok untuk teks ilmiah populer.</div>`);

  m('lbe-detail', 'LBE', 'A', 'Detail dan inference', `
<ul><li><b>According to the passage:</b> jawabannya tertulis, biasanya dengan kata lain (paraphrase).</li>
<li><b>It can be inferred / implies / suggests:</b> tidak tertulis langsung, tetapi satu langkah dari teks.</li>
<li><b>NOT / EXCEPT:</b> cari tiga atau empat yang ada, sisanya jawaban.</li></ul>
<h4>Signal words</h4>
<table><tr><th>Fungsi</th><th>Kata</th></tr><tr><td>Contrast</td><td>however, although, whereas, despite, yet</td></tr><tr><td>Cause/result</td><td>because, due to, therefore, thus, as a result</td></tr><tr><td>Addition</td><td>moreover, furthermore, in addition</td></tr><tr><td>Hedging</td><td>may, might, tend to, appear to, likely</td></tr></table>
<div class="contoh"><b>Contoh.</b> "Although the vaccine was cheap, few villagers received it because the nearest clinic was 40 km away." What can be inferred?
<br><b>Jawab.</b> Access, not cost, was the main obstacle.</div>
<div class="jebakan"><b>Jebakan.</b> Opsi yang menyalin kata teks persis tetapi mengubah hubungannya.</div>`);

  m('lbe-vocab', 'LBE', 'B', 'Vocabulary in context', `
<p><b>Inti:</b> tutup kata itu, tebak artinya dari kalimat, baru lihat opsi.</p>
<table><tr><th>Word</th><th>Closest meaning</th><th>Word</th><th>Closest meaning</th></tr>
<tr><td>mitigate</td><td>lessen</td><td>scarce</td><td>limited</td></tr><tr><td>exacerbate</td><td>worsen</td><td>abundant</td><td>plentiful</td></tr>
<tr><td>robust</td><td>strong</td><td>adverse</td><td>harmful</td></tr><tr><td>inevitable</td><td>unavoidable</td><td>feasible</td><td>achievable</td></tr>
<tr><td>substantial</td><td>considerable</td><td>negligible</td><td>insignificant</td></tr><tr><td>prevalent</td><td>widespread</td><td>detrimental</td><td>damaging</td></tr>
<tr><td>enhance</td><td>improve</td><td>hinder</td><td>obstruct</td></tr><tr><td>sustain</td><td>maintain</td><td>trigger</td><td>cause</td></tr>
<tr><td>resilient</td><td>able to recover</td><td>vulnerable</td><td>easily harmed</td></tr><tr><td>undermine</td><td>weaken</td><td>foster</td><td>encourage</td></tr>
<tr><td>obsolete</td><td>outdated</td><td>subtle</td><td>slight, hard to notice</td></tr><tr><td>compelling</td><td>convincing</td><td>ambiguous</td><td>unclear</td></tr></table>
<h4>Petunjuk bentuk kata</h4><p>un-, in-, dis- (tidak); re- (kembali); over- (berlebihan); -less (tanpa); -able (dapat di-); -ful (penuh).</p>
<h4>Reference</h4><p>Untuk <i>it, they, this, which</i>, ganti dengan kandidat benda sebelumnya. Cocokkan jumlah tunggal/jamak dan maknanya.</p>`);

  /* ================= PM ================= */
  m('pm-spl', 'PM', 'A', 'Cerita menjadi sistem persamaan', `
<ol><li>Baca pertanyaan. Tentukan apa yang tidak diketahui, lengkap dengan satuannya.</li><li>Tulis satu persamaan untuk setiap transaksi atau kejadian.</li><li>Cek apakah kombinasi yang ditanya bisa langsung didapat.</li><li>Periksa hasil: harga tidak negatif, jumlah orang bulat.</li></ol>
<div class="contoh"><b>Contoh.</b> 2 kaleng cat kayu dan 3 cat tembok seharga Rp340.000. 1 cat kayu dan 2 cat tembok seharga Rp210.000. Berapa harga 3 cat kayu dan 1 cat tembok?
<br><b>Jawab.</b> 2k + 3t = 340 dan k + 2t = 210 (ribuan). Dari yang kedua, k = 210 − 2t. Maka 420 − 4t + 3t = 340, t = 80, k = 50. Harga: 150 + 80 = <b>Rp230.000</b>.</div>
<h4>Tiga variabel</h4><p>Hilangkan variabel yang sama dari dua pasang persamaan. Jika hanya ada dua persamaan untuk tiga barang, yang ditanya biasanya kombinasi tertentu, bukan harga satuan.</p>
<h4>Perbandingan koefisien</h4><p>Pada reaksi setara 6CO_2 + 6H_2O → C_6H_{12}O_6 + 6O_2, perbandingan CO_2 : glukosa adalah 6 : 1. Untuk 18 mol CO_2 dihasilkan 3 mol glukosa. Ini perbandingan biasa, bukan hafalan kimia.</p>`);

  m('pm-barisan', 'PM', 'A', 'Pola dan barisan yang punya batas', `
<p><b>Inti:</b> cerita 2026 sering mengubah aturan di tengah: naik tiap pekan <b>sampai</b> target, lalu tetap.</p>
<ol><li>Cari pekan saat target tercapai.</li><li>Hitung bagian naik sebagai deret.</li><li>Hitung bagian tetap sebagai perkalian.</li><li>Jumlahkan.</li></ol>
<div class="contoh"><b>Contoh.</b> Ani berlari 4 km pada pekan pertama dan menambah 0,5 km tiap pekan sampai mencapai 8 km. Setelah itu jaraknya tetap. Berapa total 15 pekan?
<br><b>Jawab.</b> 4 + 0,5(n − 1) = 8, jadi n = 9. Pekan 1-9: {9/2}(4 + 8) = 54. Pekan 10-15 ada 6 pekan: 48. Total <b>102 km</b>.</div>
<h4>Selisih yang berpola</h4><p>Jari-jari 40, 24, 16, 12: selisihnya 16, 8, 4, masing-masing setengah dari sebelumnya. Suku berikutnya 12 − 2 = 10.</p>
<h4>Pelipatan</h4><p>Benda yang menjadi dua kali lipat setiap k jam: jumlah setelah t jam = awal × 2^{t/k}.</p>
<div class="jebakan"><b>Jebakan.</b> Tambahan ditulis dalam meter, jarak dalam kilometer. Samakan satuan sebelum menghitung.</div>`);

  m('pm-sosial', 'PM', 'A', 'Aritmetika sosial: diskon, bunga, cicilan, dan tarif', `
<ul><li>Diskon bertingkat 20% lalu 10%: bayar 0,8 × 0,9 = 72%, jadi diskon totalnya 28%, bukan 30%.</li>
<li>Persentase untung = {untung/harga beli} × 100%.</li>
<li>Bunga tunggal = pokok × bunga × waktu. Bunga majemuk = pokok × (1 + i)^n.</li></ul>
<h4>Cicilan bunga tunggal</h4>
<ol><li>Harga setelah diskon.</li><li>Kurangi uang muka untuk mendapat pokok utang.</li><li>Tambahkan bunga dari <b>pokok utang</b>.</li><li>Bagi dengan banyak bulan.</li></ol>
<div class="contoh"><b>Contoh.</b> Ponsel Rp5.000.000, diskon 10%, uang muka 20% dari harga setelah diskon. Bunga tunggal 1% per bulan dari pokok utang selama 10 bulan. Cicilan per bulan?
<br><b>Jawab.</b> Setelah diskon 4.500.000. Uang muka 900.000, pokok utang 3.600.000. Bunga 10 × 36.000 = 360.000. Cicilan 3.960.000 : 10 = <b>Rp396.000</b>.</div>
<h4>Tarif bertingkat</h4><p>Hitung per blok. Pemakaian 25 m³ dengan tarif 10 m³ pertama Rp2.000 dan sisanya Rp3.000: 20.000 + 45.000 = Rp65.000.</p>
<div class="jebakan"><b>Jebakan.</b> Tentukan dasar persennya: harga awal, harga setelah diskon, atau sisa utang.</div>`);

  m('pm-peluang', 'PM', 'B', 'Memilih dari dua kelompok', `
<ol><li>Jabatan berbeda berarti permutasi. "Dipilih 3 orang" berarti kombinasi.</li><li>Isi posisi yang bersyarat dulu.</li><li>Kata "minimal" atau "tidak semuanya" berarti hitung komplemennya.</li></ol>
<div class="contoh"><b>Contoh.</b> Dari 6 warga utara dan 4 warga selatan dipilih 3 orang. Peluang kedua wilayah terwakili?
<br><b>Jawab.</b> Total C(10, 3) = 120. Semua utara C(6, 3) = 20, semua selatan C(4, 3) = 4. Peluang = {96/120} = <b>{4/5}</b>.</div>
<div class="contoh"><b>Contoh.</b> Dari kelompok yang sama dipilih ketua dan sekretaris, dengan ketua dari utara. Banyak cara = 6 × 9 = <b>54</b>.</div>`);

  m('pm-geometri', 'PM', 'B', 'Geometri dalam cerita', `
<h4>Bayangan dan kesebangunan</h4>
<p>Pada waktu yang sama, {tinggi tiang/bayangan tiang} = {tinggi orang/bayangan orang}.</p>
<div class="contoh"><b>Contoh lampu.</b> Lampu setinggi 6 m. Anak setinggi 1,5 m berdiri 9 m dari tiang. Panjang bayangan b?
<br><b>Jawab.</b> {1,5/6} = {b/(9 + b)}, jadi 9 + b = 4b dan b = <b>3 m</b>. Sisi segitiga besar adalah 9 + b, bukan 9.</div>
<h4>Panel berbingkai</h4>
<p>n panel berjajar dengan rangka di kedua tepi butuh n + 1 batang. Lebar total = n × panel + (n + 1) × rangka.</p>
<h4>Trapesium sama kaki</h4><p>Tarik garis tinggi. Proyeksi kaki = {(alas bawah − alas atas)/2}, lalu pakai Pythagoras.</p>
<h4>Tali busur</h4><p>Panjang tali busur dengan sudut pusat θ = 2r sin {θ/2}. Untuk θ = 60° hasilnya r; untuk 90° hasilnya r√2; untuk 120° hasilnya r√3.</p>
<h4>Pantulan</h4><p>Bayangan di cermin datar atau genangan berjarak sama dengan bendanya. Sudut datang sama dengan sudut pantul, sehingga terbentuk dua segitiga sebangun.</p>`);

  m('pm-data', 'PM', 'A', 'Data harian, stok, dan persentase', `
<ul><li>Stok akhir = stok awal + masuk − keluar. Buat kolom stok berjalan.</li>
<li>Persentase bagian = {bagian/total} × 100%. Diagram lingkaran: 1% = 3,6°.</li>
<li>Kenaikan relatif = {baru − lama/lama} × 100%.</li>
<li>Persen dari persen: 40% dari 25% = 10% dari total.</li></ul>
<div class="contoh"><b>Contoh.</b> Total sampah 200 ton, 45% organik. Sebanyak 60% sampah organik dikomposkan. Berapa ton?
<br><b>Jawab.</b> 200 × 0,45 × 0,60 = <b>54 ton</b>.</div>
<h4>Empat pertanyaan yang biasa mengikuti satu tabel</h4><ol><li>Hari dengan selisih terbesar.</li><li>Stok pada hari tertentu.</li><li>Rata-rata atau median.</li><li>Dampak jika satu nilai berubah.</li></ol>
<div class="jebakan"><b>Jebakan.</b> Hari dengan penjualan tertinggi belum tentu hari dengan stok terendah.</div>`);

  G.MATERI = M;
  G.TOPIK = Object.fromEntries(M.map(x => [x.id, x]));

  // Notasi ringkas menjadi HTML
  G.fmt = function (t) {
    if (t == null) return '';
    t = String(t)
      .replace(/\^\{([^{}]*)\}/g, '\u0001$1\u0002').replace(/\^(\w)/g, '\u0001$1\u0002')
      .replace(/_\{([^{}]*)\}/g, '\u0003$1\u0004').replace(/([A-Za-z\d)])_(\w)/g, '$1\u0003$2\u0004')
      .replace(/\{([^{}\/]+)\/([^{}]+)\}/g, (_, a, b) => { const k = x => x.replace(/^\(([^()]*)\)$/, '$1'); return `<span class="fr"><span>${k(a)}</span><span>${k(b)}</span></span>`; });
    return t.replace(/\u0001/g, '<sup>').replace(/\u0002/g, '</sup>').replace(/\u0003/g, '<sub>').replace(/\u0004/g, '</sub>');
  };
})(typeof window !== 'undefined' ? window : globalThis);
