// Konfigurasi Firebase. Nilai ini memang tampil di browser dan bukan kata sandi;
// data pengguna dilindungi oleh firestore.rules. Jika null, website berjalan tanpa login.
window.FIREBASE = {
  apiKey: 'AIzaSyCS6xpjVcNuHCtMeqC-CNX8xznLthaQvCk',
  authDomain: 'utbk-2027.firebaseapp.com',
  projectId: 'utbk-2027',
  storageBucket: 'utbk-2027.firebasestorage.app',
  messagingSenderId: '388020712588',
  appId: '1:388020712588:web:5f6bb92727cb8f115237a9'
};
// Ubah ke true setelah penyedia Google diaktifkan di Firebase Authentication.
window.MASUK_GOOGLE = false;
