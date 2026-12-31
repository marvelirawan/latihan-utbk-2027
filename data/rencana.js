// Rencana 15 minggu. Dipakai website dan PDF; isinya sama dengan bagian 7 riset-utbk-2027.md.
(function (G) {
  const r = (mulai, tgl, fase, tps, lit, ev, t) => ({ mulai, tgl, fase, tps, lit, ev, t: t.split(' ').filter(Boolean) });
  G.FASE = ['Fondasi', 'Penguatan', 'Campuran dan kecepatan', 'Simulasi'];
  G.RENCANA = [
    r('2027-01-04', '4-10 Jan', 0, 'Simpulan logis; bilangan dan persen', 'Detail bacaan LIP', 'Mini 7 subtes', 'pu-logika pk-bilangan lip-info'),
    r('2027-01-11', '11-17 Jan', 0, 'Ejaan; aljabar dan xy', 'SPL cerita; main idea LBE', 'Uji ulang. Registrasi akun mulai 13 Januari', 'pbm-ejaan pk-aljabar pm-spl lbe-main'),
    r('2027-01-18', '18-24 Jan', 0, 'Argumen; kalimat efektif', 'Data dan persen (LIP, PM)', 'Mini', 'pu-argumen pbm-kalimat lip-data pm-data'),
    r('2027-01-25', '25-31 Jan', 0, 'Sebab-akibat; makna kata', 'Inferensi LIP; detail LBE', 'Tryout penuh 1', 'pu-sebab ppu-makna lip-inferensi lbe-detail'),
    r('2027-02-01', '1-7 Feb', 0, 'Fungsi; relasi kata', 'Barisan PM; aritmetika sosial', 'Mini', 'pk-fungsi ppu-relasi pk-barisan pm-barisan pm-sosial'),
    r('2027-02-08', '8-14 Feb', 1, 'Pencacahan dan peluang; diksi', 'Evaluasi bukti LIP', 'Mini', 'pk-peluang pbm-diksi lip-evaluasi'),
    r('2027-02-15', '15-21 Feb', 1, 'Statistika; kepaduan paragraf', 'Inference LBE; peluang PM', 'Tryout penuh 2', 'pk-data pbm-padu ppu-wacana lbe-detail pm-peluang'),
    r('2027-02-22', '22-28 Feb', 1, 'Geometri; imbuhan', 'Kesebangunan dan bingkai PM', 'Mini', 'pk-geometri ppu-bentuk pm-geometri'),
    r('2027-03-01', '1-7 Mar', 1, 'Penalaran analitik; bahasa buatan', 'Data dan percobaan LIP', 'Tryout penuh 3', 'pu-analitik ppu-bahasa lip-data'),
    r('2027-03-08', '8-14 Mar', 1, 'Ulang topik terlemah', 'Vocabulary dan tone LBE', 'Minggu ringan', 'lbe-vocab lbe-main pu-kuant'),
    r('2027-03-15', '15-21 Mar', 2, 'Campuran PU + PK berwaktu', 'Campuran LIP + PM berwaktu', 'Tryout penuh 4', 'pk-format pu-analogi'),
    r('2027-03-22', '22-28 Mar', 2, 'Campuran PPU + PBM berwaktu', 'LBE + topik terlemah', 'Tryout penuh 5', ''),
    r('2027-03-29', '29 Mar-4 Apr', 2, 'Buku kesalahan', 'Buku kesalahan', 'Daftar UTBK (sampai 5 April). Tryout 6', ''),
    r('2027-04-05', '5-11 Apr', 3, 'Dua simulasi sesuai jam ujian', 'Hanya topik yang masih salah', 'Tryout 7 dan 8. Unduh kartu mulai 11 April', ''),
    r('2027-04-12', '12-18 Apr', 3, 'Volume turun 50%', 'Ulang rumus dan ejaan', 'Satu simulasi awal minggu, lalu istirahat', '')
  ];
})(typeof window !== 'undefined' ? window : globalThis);
