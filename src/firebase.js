// Import fungsi yang kita perlukan dari Firebase SDK
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage"; // <-- 1. Impor getStorage
// Kita tidak memerlukan getAnalytics untuk fitur inti kita, jadi bisa diabaikan

// Konfigurasi Firebase Anda (sudah benar dari yang Anda berikan)
const firebaseConfig = {
  apiKey: "AIzaSyAJ5ct3syOvInX1cdltxnj29DmTihkhhjE",
  authDomain: "ppdb-slb-aplikasi.firebaseapp.com",
  projectId: "ppdb-slb-aplikasi",
  storageBucket: "ppdb-slb-aplikasi.firebasestorage.app",
  messagingSenderId: "653998979733",
  appId: "1:653998979733:web:4150297dd1f58d0e53799c",
  measurementId: "G-1TYM6CC24S"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi layanan Firebase yang akan kita gunakan
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app); // <-- 2. Inisialisasi Storage

// Ekspor 'db' dan 'auth' agar bisa digunakan di komponen lain
// INI ADALAH BAGIAN YANG PALING PENTING UNTUK MEMPERBAIKI ERROR ANDA
export { db, auth, storage };
