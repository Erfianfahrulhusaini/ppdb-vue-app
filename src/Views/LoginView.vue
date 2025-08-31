<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useToast } from "vue-toastification";
const router = useRouter();

// Variabel yang hilang kemungkinan ada di sini.
// Pastikan email (atau emailOrNik) dan password didefinisikan.
const email = ref('');
const password = ref('');

const errorMessage = ref('');
const isLoading = ref(false);
const toast = useToast(); 
const handleLogin = async () => {
  if (!email.value || !password.value) {
    toast.error('Email dan Password wajib diisi.');
    
    return;
  }
  isLoading.value = true;
  errorMessage.value = '';

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value);
    const user = userCredential.user;
    const userDocRef = doc(db, "users", user.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
      const userData = userDocSnap.data();
      if (userData.role === 'admin') {
        localStorage.setItem('adminToken', user.accessToken);
        router.push('/admin/dashboard');
      } else {
        localStorage.setItem('userToken', user.accessToken);
        router.push('/dashboard');
      }
    } else {
      throw new Error("Data detail pengguna tidak ditemukan.");
    }
  } catch (error) {
    console.error("Error saat login:", error);
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      toast.error('Email atau password yang Anda masukkan salah.');
    } else {
      toast.error(`Terjadi kesalahan: ${error.message}`);
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="card-header">
        <img src="/Logo SLB.png" alt="Logo Sekolah" class="logo">
        <h2>Portal PPDB SLB Negeri Ceria</h2>
        <p>Silakan masuk untuk melanjutkan proses pendaftaran.</p>
      </div>

      <form @submit.prevent="handleLogin" class="card-body">
        <div v-if="errorMessage" class="error-alert">
          {{ errorMessage }}
        </div>

        <div class="input-group">
          <label for="email">Email</label>
          <input 
            type="email" 
            id="email" 
            v-model="email"
            placeholder="contoh@email.com" 
            required
          />
        </div>
        
        <div class="input-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password"
            v-model="password"
            placeholder="Masukkan password Anda" 
            required
          />
        </div>
        
        <button type="submit" class="btn-login" :disabled="isLoading">
          {{ isLoading ? 'Memproses...' : 'Login' }}
        </button>
      </form>

      <div class="card-footer">
        <router-link to="/register">Belum punya akun? Buat akun baru</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Salin semua style dari jawaban sebelumnya karena tidak ada perubahan di sini */
.login-page { display: flex; justify-content: center; align-items: center; min-height: calc(100vh - 70px); padding: 2rem; background-color: var(--bg-color, #f3f4f6); }
.login-card { background-color: var(--card-bg, #ffffff); border-radius: 16px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.07); border: 1px solid var(--border-color, #e5e7eb); width: 100%; max-width: 450px; overflow: hidden; }
.card-header { text-align: center; padding: 2rem; border-bottom: 1px solid var(--border-color, #e5e7eb); }
.logo { height: 50px; margin-bottom: 1rem; }
.card-header h2 { margin: 0; font-family: 'Poppins', sans-serif; font-size: 1.5rem; color: var(--secondary-color, #111827); }
.card-header p { margin: 0.5rem 0 0; color: #6b7280; }
.card-body { padding: 2rem; }
.error-alert { background-color: #ffebee; color: var(--accent-danger, #dc2626); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: center; font-weight: 600; }
.input-group { margin-bottom: 1.5rem; }
.input-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #374151; }
.input-group input { width: 100%; padding: 12px 16px; border: 1px solid var(--border-color, #d1d5db); border-radius: 8px; font-size: 1rem; box-sizing: border-box; transition: border-color 0.3s ease, box-shadow 0.3s ease; }
.input-group input:focus { outline: none; border-color: var(--primary-color, #2563eb); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2); }
.btn-login { width: 100%; padding: 14px; border: none; border-radius: 8px; background-color: var(--primary-color, #2563eb); color: white; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: all 0.2s ease-in-out; }
.btn-login:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.1); }
.btn-login:disabled { background-color: #9ca3af; cursor: not-allowed; }
.card-footer { text-align: center; padding: 1.5rem; background-color: #f9fafb; border-top: 1px solid var(--border-color, #e5e7eb); }
.card-footer a { color: var(--primary-color, #2563eb); text-decoration: none; font-weight: 600; }
.card-footer a:hover { text-decoration: underline; }
@media (max-width: 480px) { .login-page { padding: 1rem; } .card-header, .card-body { padding: 1.5rem; } }
</style>