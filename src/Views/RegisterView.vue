<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// 1. Impor 'auth' dan 'db' dari file konfigurasi firebase Anda
import { auth, db } from '../firebase'; 
// 2. Impor fungsi yang dibutuhkan dari Firebase SDK
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { useToast } from "vue-toastification"; // Impor useToast

const router = useRouter();
const toast = useToast();
// Variabel reaktif untuk form (tetap sama)
const fullName = ref('');
const nik = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');

// 3. Fungsi handleRegister yang sudah terhubung dengan Firebase
const handleRegister = async () => {
  // Validasi dasar (tetap sama)
  if (!fullName.value || !email.value || !password.value) {
    alert('Nama, Email, dan Password wajib diisi!');
    return;
  }
  if (password.value !== confirmPassword.value) {
    alert('Password dan Konfirmasi Password tidak cocok!');
    return;
  }

  try {
    // LANGKAH A: Membuat user di Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value);
    const user = userCredential.user;

    // LANGKAH B: Menyimpan data tambahan (nama, nik, role) ke Firestore Database
    // Membuat dokumen baru di koleksi 'users' dengan ID yang sama dengan UID user
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      namaLengkap: fullName.value,
      nik: nik.value,
      email: email.value,
      role: 'siswa', // Set role default sebagai siswa
      createdAt: new Date()
    });
    
    toast.success(`Registrasi untuk ${fullName.value} berhasil!`);
    router.push('/login');

  } catch (error) {
    // Menangani error dari Firebase
   if (error.code === 'auth/email-already-in-use') {
      toast.error('Gagal mendaftar: Email ini sudah digunakan.');
    } else {
      toast.error('Gagal mendaftar: ' + error.message);
    }
  }
};
</script>

<template>
  <div class="register-container">
    <div class="register-card">
      <h2>Buat Akun Baru</h2>
      <p class="subtitle">Lengkapi data di bawah ini untuk memulai pendaftaran.</p>
      
      <form @submit.prevent="handleRegister">
        <div class="input-group">
          <label for="fullName">Nama Lengkap</label>
          <input type="text" id="fullName" v-model="fullName" placeholder="Sesuai Akta Kelahiran" required />
        </div>

        <div class="input-group">
          <label for="nik">NIK (Nomor Induk Kependudukan)</label>
          <input type="text" id="nik" v-model="nik" placeholder="16 digit NIK" required />
        </div>
        
        <div class="input-group">
          <label for="email">Email</label>
          <input type="email" id="email" v-model="email" placeholder="contoh@email.com" required />
        </div>
        
        <div class="input-group">
          <label for="password">Password</label>
          <input type="password" id="password" v-model="password" placeholder="Minimal 8 karakter" required />
        </div>

        <div class="input-group">
          <label for="confirmPassword">Konfirmasi Password</label>
          <input type="password" id="confirmPassword" v-model="confirmPassword" placeholder="Ulangi password" required />
        </div>
        
        <button type="submit" class="btn-register">Daftar</button>
      </form>
      
      <div class="extra-links">
        Sudah punya akun? <router-link to="/login">Login di sini</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Menggunakan gaya yang sama dengan halaman login untuk konsistensi */
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 2rem;
  background-color: var(--bg-light, #f9f9f9);
}

.register-card {
  background-color: white;
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: var(--shadow, 0 4px 12px rgba(0, 0, 0, 0.08));
  width: 100%;
  max-width: 480px; /* Sedikit lebih lebar untuk form yang lebih panjang */
  text-align: center;
}

h2 {
  margin-top: 0;
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  color: var(--secondary-color, #35495e);
}

.subtitle {
  margin-bottom: 2rem;
  color: #666;
}

.input-group {
  margin-bottom: 1.2rem; /* Sedikit lebih rapat */
  text-align: left;
}

.input-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

.input-group input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

.input-group input:focus {
  outline: none;
  border-color: var(--primary-color, #42b883);
}

.btn-register {
  width: 100%;
  padding: 14px;
  margin-top: 1rem;
  border: none;
  border-radius: 8px;
  background-color: var(--primary-color, #42b883);
  color: white;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-register:hover {
  background-color: #35a071;
}

.extra-links {
  margin-top: 1.5rem;
  font-size: 0.9rem;
}

.extra-links a {
  color: var(--primary-color, #42b883);
  text-decoration: none;
  font-weight: 600;
}
.extra-links a:hover {
  text-decoration: underline;
}
</style>