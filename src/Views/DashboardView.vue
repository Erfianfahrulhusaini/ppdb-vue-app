<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
// Impor semua yang kita butuhkan dari Firebase
import { auth, db } from '../firebase';
import { doc, getDoc } from "firebase/firestore";
import ModalPesanSeragam from '../components/ModalPesanSeragam.vue';

const router = useRouter();

const userData = ref(null);
const isLoading = ref(true);
const errorMessage = ref('');
const showOrderModal = ref(false);
const successMessage = ref('');

// onMounted berjalan saat komponen pertama kali dimuat
onMounted(async () => {
  const user = auth.currentUser;
  if (!user) {
    isLoading.value = false;
    router.push('/login');
    return;
  }

  try {
    // Ambil data dari dua koleksi: 'users' dan 'pendaftar'
    const userDocRef = doc(db, "users", user.uid);
    const pendaftarDocRef = doc(db, "pendaftar", user.uid);

    const userDocSnap = await getDoc(userDocRef);
    const pendaftarDocSnap = await getDoc(pendaftarDocRef);

    let finalUserData = {};

    if (userDocSnap.exists()) {
      finalUserData = { id: userDocSnap.id, ...userDocSnap.data() };
    } else {
      throw new Error("Data user dasar tidak ditemukan.");
    }

    if (pendaftarDocSnap.exists()) {
      // Gabungkan data user dengan data pendaftarannya
      finalUserData = { ...finalUserData, ...pendaftarDocSnap.data() };
    } else {
      // Jika belum mengisi formulir, beri status default
      finalUserData.status = 'Belum Melengkapi Formulir';
    }
    
    userData.value = finalUserData;

  } catch (error) {
    console.error("Gagal mengambil data siswa:", error);
    errorMessage.value = "Gagal memuat data Anda. Silakan coba muat ulang halaman.";
  } finally {
    isLoading.value = false;
  }
});

const handleLogout = () => {
  auth.signOut();
  localStorage.removeItem('userToken');
  localStorage.removeItem('adminToken');
  router.push('/login');
};

const handleOrderSuccess = (message) => {
  successMessage.value = message;
  setTimeout(() => {
    successMessage.value = '';
  }, 5000);
}
</script>

<template>
  <div class="dashboard-container">
    <div v-if="isLoading" class="loading-message">Memuat data Anda...</div>
    <div v-else-if="errorMessage" class="error-message">{{ errorMessage }}</div>

    <div v-else-if="userData">
      <div class="header">
        <h1>Dasbor Siswa</h1>
        <button @click="handleLogout" class="btn-logout">Logout</button>
      </div>

      <div v-if="successMessage" class="success-alert">
        {{ successMessage }}
      </div>

      <div class="welcome-card">
        <h2>Selamat Datang, {{ userData.namaLengkap }}!</h2>
        <p>NIK: {{ userData.nik }}</p>
      </div>

      <div class="status-card">
        <h3>Status Pendaftaran Anda:</h3>
        <p class="status" :class="(userData.status || '').toLowerCase().replace(/ /g, '-')">
          {{ userData.status }}
        </p>
      </div>

      <div v-if="userData.jadwalAsesmen" class="jadwal-card">
        <h3>Jadwal Asesmen Anda</h3>
        <p><strong>Tanggal:</strong> {{ userData.jadwalAsesmen.tanggal }}</p>
        <p><strong>Waktu:</strong> {{ userData.jadwalAsesmen.waktu }}</p>
        <p><strong>Lokasi/Catatan:</strong> {{ userData.jadwalAsesmen.lokasi }}</p>
        <small>Mohon hadir tepat waktu sesuai dengan jadwal yang telah ditentukan.</small>
      </div>

      <div v-if="userData.status === 'Diterima'" class="action-card">
        <h3>Selamat! Anda Diterima</h3>
        <p>Langkah selanjutnya adalah melakukan pemesanan seragam dan daftar ulang.</p>
        <button class="btn-action" @click="showOrderModal = true">Pesan Seragam Sekolah</button>
      </div>
      <div v-else-if="userData.status === 'Membutuhkan Perbaikan Data'" class="action-card">
        <h3>Perbaikan Data Diperlukan</h3>
        <p>Panitia meminta Anda untuk meninjau dan memperbaiki data pada formulir pendaftaran Anda. Silakan klik tombol di bawah ini.</p>
        <router-link to="/formulir"><button class="btn-action">Perbaiki Formulir</button></router-link>
      </div>
      <div v-else-if="userData.status === 'Belum Melengkapi Formulir'" class="action-card">
        <h3>Langkah Selanjutnya</h3>
        <p>Lengkapi formulir pendaftaran dengan data yang benar dan akurat.</p>
        <router-link to="/formulir"><button class="btn-action">Isi Formulir Pendaftaran</button></router-link>
      </div>
       <div v-else class="action-card">
        <h3>Terima Kasih</h3>
        <p>Data Anda sedang dalam proses verifikasi. Silakan pantau halaman ini secara berkala untuk pembaruan status pendaftaran Anda.</p>
      </div>
    </div>
  </div>

  <ModalPesanSeragam 
    v-if="showOrderModal" 
    :pendaftar="userData"
    @close="showOrderModal = false"
    @order-success="handleOrderSuccess"
  />
</template>

<style scoped>
.dashboard-container { max-width: 900px; margin: 2rem auto; padding: 2rem; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.btn-logout { background-color: var(--accent-danger); color: white; border-radius: 8px; padding: 10px 18px; border: none; font-weight: 600; cursor: pointer; }
.welcome-card, .status-card, .action-card, .jadwal-card { background-color: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); margin-bottom: 1.5rem; }
.btn-action { background-color: var(--primary-color); color: white; font-size: 1.1rem; font-weight: 700; padding: 14px 25px; border: none; border-radius: 8px; cursor: pointer; margin-top: 1rem; }
.loading-message, .error-message { text-align: center; padding: 3rem; background-color: white; border-radius: 12px; }
.success-alert { background-color: var(--accent-success); color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: center; font-weight: 600; }
.status { display: inline-block; padding: 8px 16px; border-radius: 9999px; font-weight: 600; font-size: 1rem; color: white; text-transform: capitalize; }
.status.menunggu-verifikasi, .status.belum-diproses, .status.telah-dijadwalkan-asesmen, .status.telah-diasesmen, .status.belum-melengkapi-formulir, .status.membutuhkan-perbaikan-data { background-color: var(--accent-warning, #f97316); }
.status.diterima { background-color: var(--accent-success, #16a34a); }
.status.ditolak { background-color: var(--accent-danger, #dc2626); }
.jadwal-card { border-left: 5px solid var(--primary-color); }
.jadwal-card h3 { margin-top: 0; }
.jadwal-card p { margin: 0.5rem 0; }
.jadwal-card small { display: block; margin-top: 1rem; color: #555; font-style: italic; }
</style>