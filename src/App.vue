<script setup>
import TheNavbar from './components/TheNavbar.vue';
// 1. Impor 'watch' dari Vue dan composable PWA kita
import { watch } from 'vue';
import { usePwaInstall } from './composables/usePwaInstall';
// 2. Impor useToast
import { useToast } from "vue-toastification";

// 3. Inisialisasi semuanya
const { isInstallable, installPWA } = usePwaInstall();
const toast = useToast();

// 4. Gunakan 'watch' untuk memantau status instalasi
watch(isInstallable, (newValue) => {
  // Jika nilai isInstallable berubah menjadi true...
  if (newValue) {
    // ...tampilkan notifikasi toast
    toast.info(
      "Install aplikasi ini untuk akses lebih cepat!", 
      {
        position: "bottom-right",
        timeout: false, // Biarkan toast tampil sampai ditutup manual
        closeOnClick: false,
        pauseOnFocusLoss: true,
        pauseOnHover: true,
        draggable: true,
        draggablePercent: 0.6,
        showCloseButtonOnHover: false,
        hideProgressBar: true,
        closeButton: "button",
        icon: true,
        rtl: false,
        // Ini bagian terpenting: saat toast diklik, jalankan fungsi instalasi
        onClick: () => {
          installPWA();
        }
      }
    );
  }
});

</script>

<template>
  <div id="app-container">
    <TheNavbar />
    <main>
      <router-view />
    </main>
    <footer class="footer">
      <p>&copy; 2025 PPDB SLB. All rights reserved.</p>
    </footer>

     <InstallPwaButton />
  </div>

</template>

<style>
/* Style Global Anda */
:root {
  --primary-color: #2563eb;
  --secondary-color: #111827;
  --bg-color: #f3f4f6;
  --card-bg: #ffffff;
  --border-color: #e5e7eb;
  --accent-success: #16a34a;
  --accent-danger: #dc2626;
  --accent-warning: #f97316;
}

body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-color);
  color: var(--secondary-color);
}
#app-container { display: flex; flex-direction: column; min-height: 100vh; }
main { flex: 1; }
.footer { text-align: center; padding: 1.5rem; background-color: var(--secondary-color); color: white; }
h1, h2, h3, h4, h5, h6 { font-family: 'Poppins', sans-serif; }
</style>