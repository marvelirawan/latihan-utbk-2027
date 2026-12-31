// Akun dan sinkronisasi (Firebase Authentication + Cloud Firestore).
(function (G) {
  'use strict';
  const V = '13.5.1', CDN = `https://www.gstatic.com/firebasejs/${V}/firebase-`, dengar = [];
  const W = G.AWAN = { ada: !!G.FIREBASE, siap: false, user: null, status: '', kait: null, saat: f => dengar.push(f) };
  if (!W.ada) return;
  let A, F, auth, db, timer = 0, jalan = null, ulang = false;
  const kabar = s => { W.status = s; dengar.forEach(f => f()); };
  const doc = () => F.doc(db, 'pengguna', W.user.uid);
  W.mulai = async function (kait) {
    W.kait = kait;
    try {
      const [app, a, f] = await Promise.all(['app', 'auth', 'firestore-lite'].map(x => import(CDN + x + '.js'))); A = a; F = f;
      const ap = app.initializeApp(G.FIREBASE); auth = A.getAuth(ap); auth.languageCode = 'id'; db = F.getFirestore(ap);
      if (G.FIREBASE_EMULATOR) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8080); }
      A.onAuthStateChanged(auth, async u => { const lama = W.user; W.user = u ? { uid: u.uid, nama: u.displayName || '', email: u.email } : null; W.siap = true; if ((lama && lama.uid) !== (u && u.uid)) kait.ganti(W.user); if (u) { kabar('Menyinkronkan...'); await W.sinkron(); } else kabar(''); });
    } catch (e) { kabar('Layanan akun tidak terjangkau. Progres tetap tersimpan di browser ini.'); }
  };
  // Baca salinan awan, gabungkan dengan data lokal, lalu tulis hasilnya dalam satu transaksi
  W.sinkron = function () {
    if (!W.user) return Promise.resolve(false); clearTimeout(timer); timer = 0;
    if (jalan) { ulang = true; return jalan; }
    const uid = W.user.uid;
    jalan = (async () => {
      try {
        let hasil; await F.runTransaction(db, async t => { const s = await t.get(F.doc(db, 'pengguna', uid)); hasil = W.kait.gabung(s.exists() ? s.data().data : null, uid); if (hasil) t.set(F.doc(db, 'pengguna', uid), { data: hasil, w: F.serverTimestamp() }); });
        if (W.user && W.user.uid === uid && hasil) { W.kait.terima(hasil, uid); kabar('Tersinkron ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })); } return true;
      } catch (e) { if (W.user) kabar('Belum tersinkron. Dicoba lagi otomatis saat ada perubahan atau koneksi kembali.'); return false; }
      finally { jalan = null; if (ulang) { ulang = false; W.jadwal(); } }
    })(); return jalan;
  };
  W.jadwal = () => { if (W.user) { clearTimeout(timer); timer = setTimeout(W.sinkron, 4000); } };
  const PESAN = { 'auth/invalid-credential': 'Email atau kata sandi salah.', 'auth/wrong-password': 'Email atau kata sandi salah.', 'auth/user-not-found': 'Email atau kata sandi salah.', 'auth/email-already-in-use': 'Email ini sudah terdaftar. Silakan masuk.', 'auth/weak-password': 'Kata sandi terlalu lemah. Pakai minimal 8 karakter.', 'auth/invalid-email': 'Format email tidak valid.', 'auth/too-many-requests': 'Terlalu banyak percobaan. Tunggu beberapa menit.', 'auth/network-request-failed': 'Koneksi internet terputus.', 'auth/popup-blocked': 'Browser memblokir jendela login. Izinkan pop-up lalu coba lagi.', 'auth/popup-closed-by-user': 'Jendela login ditutup sebelum selesai.', 'auth/requires-recent-login': 'Demi keamanan, keluar lalu masuk lagi sebelum menghapus akun.', 'auth/unauthorized-domain': 'Alamat website ini belum diizinkan di Firebase.', 'auth/operation-not-allowed': 'Cara masuk ini belum diaktifkan di Firebase.' };
  const aman = f => async (...x) => { try { await f(...x); return ''; } catch (e) { return PESAN[e.code] || 'Gagal. Coba lagi sebentar.'; } };
  W.google = aman(() => A.signInWithPopup(auth, new A.GoogleAuthProvider()));
  W.masuk = aman((e, p) => A.signInWithEmailAndPassword(auth, e, p));
  W.daftar = aman(async (e, p, nama) => { const c = await A.createUserWithEmailAndPassword(auth, e, p); if (nama) { await A.updateProfile(c.user, { displayName: nama }); W.user.nama = nama; } kabar(W.status); });
  W.lupa = aman(e => A.sendPasswordResetEmail(auth, e));
  // Keluar menghapus salinan lokal akun hanya jika sinkron terakhir berhasil
  W.keluar = async () => { const uid = W.user.uid; if (jalan) await jalan; const ok = await W.sinkron(); W.kait.keluar(uid, ok); await A.signOut(auth); return ok; };
  W.hapusAkun = aman(async () => { clearTimeout(timer); if (jalan) await jalan; const u = auth.currentUser, uid = u.uid; if (Date.now() - new Date(u.metadata.lastSignInTime) > 24e4) throw { code: 'auth/requires-recent-login' }; await F.deleteDoc(doc()); clearTimeout(timer); W.user = null; await A.deleteUser(u); W.kait.keluar(uid, true); W.kait.ganti(null); kabar(''); });
  addEventListener('online', () => W.sinkron()); document.addEventListener('visibilitychange', () => { if (document.hidden && timer) W.sinkron(); });
})(window);
