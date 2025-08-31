<script setup>
import { ref, onMounted, onUnmounted } from 'vue'; // <-- onUnmounted sudah ditambahkan di sini
import { db } from '../firebase';
import { collection, query, where, getDocs } from "firebase/firestore";
import { usePwaInstall } from '../composables/usePwaInstall';



const { isInstallable, installPWA } = usePwaInstall();



const slides = ref([
  '/img/slider/slider1.jpg',
  '/img/slider/slider2.jpg',
  '/img/slider/Kolase1.jpg',
  '/img/slider/Kolase2.jpg',
  '/img/slider/Kolase3.jpg',
  
]);
const currentSlide = ref(0);
let slideInterval = null;

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
};


const stats = ref({ sd: 0, smp: 0, sma: 0 });
const isLoading = ref(true);

onMounted(async () => {

  slideInterval = setInterval(nextSlide, 5000); // Ganti gambar setiap 5 detik
  try {
    const q = query(collection(db, "pendaftar"), where("status", "==", "Diterima"));
    const querySnapshot = await getDocs(q);
    
    let sdCount = 0, smpCount = 0, smaCount = 0;
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.jenjangTujuan === 'SD') sdCount++;
      else if (data.jenjangTujuan === 'SMP') smpCount++;
      else if (data.jenjangTujuan === 'SMA') smaCount++;
    });

    stats.value = { sd: sdCount, smp: smpCount, sma: smaCount };
  } catch (error) {
    console.error("Gagal mengambil data statistik:", error);
  } finally {
    isLoading.value = false;
  }

  onUnmounted(() => {
  clearInterval(slideInterval);
})
});
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-content">
        <h1>PPDB Online Sekolah Bhinneka 2025</h1>
        <p>Membentuk Generasi Unggul, Kreatif, dan Berakhlak Mulia.</p>
        
      </div>

         <div class="hero-actions">
          <router-link to="/register" class="btn-cta">Daftar Sekarang!</router-link>
          
        </div>
      
      
 
     
      <div class="hero-slider">
        <div v-for="(slide, index) in slides" :key="index" class="slide" :class="{ active: index === currentSlide }">
          <img :src="slide" alt="Foto Kegiatan Sekolah">
        </div>
        <button @click="prevSlide" class="slider-nav prev">&#10094;</button>
        <button @click="nextSlide" class="slider-nav next">&#10095;</button>
      </div>
    </section>

    <section class="info-section">
      <div class="info-card">
        <h3>Jalur Pendaftaran</h3>
        <p>Zonasi, Afirmasi, Prestasi, dan Perpindahan Tugas Orang Tua.</p>
      </div>
      <div class="info-card">
        <h3>Siswa Diterima</h3>
        <div v-if="isLoading" class="loading-spinner"></div>
        <div v-else class="stats-container">
          <div class="stat-item"><span>SDLB</span><strong>{{ stats.sd }}</strong></div>
          <div class="stat-item"><span>SMPLB</span><strong>{{ stats.smp }}</strong></div>
          <div class="stat-item"><span>SMALB</span><strong>{{ stats.sma }}</strong></div>
        </div>
      </div>
      <div class="info-card">
        <h3>Jadwal Penting</h3>
        <p>Pendaftaran dibuka hingga tanggal 30 Juli 2025.</p>
      </div>
    </section>

    <section class="timeline-section">
      <h2>Alur Pendaftaran</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <h4>1. Buat Akun</h4>
          <p>Siswa membuat akun pendaftaran menggunakan NIK.</p>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <h4>2. Isi Formulir</h4>
          <p>Login dan lengkapi formulir pendaftaran serta unggah berkas.</p>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <h4>3. Asesmen</h4>
          <p>Panitia akan menjadwalkan dan melakukan asesmen.</p>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <h4>4. Pengumuman</h4>
          <p>Lihat hasil seleksi melalui akun masing-masing.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 5%;
  background: white;
  max-width: 1200px;
  margin: 2rem auto;
  border-radius: 16px;
}

.hero-slider {
  position: relative;
  width: 50%;
  max-width: 500px;
  aspect-ratio: 4 / 5; /* Menjaga rasio gambar */
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
}
.slide.active {
  opacity: 1;
}
.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Memastikan gambar memenuhi slide tanpa distorsi */
}
.slider-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.4);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  font-size: 1.5rem;
  cursor: pointer;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background-color 0.3s ease;
}
.slider-nav:hover {
  background-color: rgba(0, 0, 0, 0.7);
}
.prev { left: 1rem; }
.next { right: 1rem; }



/* Penyesuaian untuk Tampilan Mobile */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    padding: 2rem;
    text-align: center;
  }
  .hero-slider {
    width: 100%;
    margin-top: 2rem;
  }
}
















.hero-content { flex: 1; }
.hero-content h1 { font-size: 2.8rem; color: var(--secondary-color); line-height: 1.2; }
.hero-content p { font-size: 1.2rem; margin: 1rem 0 2rem 0; max-width: 500px; }
.btn-cta { background-color: var(--primary-color); color: white; border: none; padding: 16px 32px; font-size: 1.1rem; font-weight: 700; border-radius: 12px; cursor: pointer; text-decoration: none; transition: all 0.3s ease; }
.btn-cta:hover { transform: translateY(-3px); }
.hero-image img { max-width: 450px; }

/* Info Section */
.info-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  padding: 0 5%;
  max-width: 1200px;
  margin: 4rem auto;
}
.info-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-left: 5px solid var(--primary-color);
  text-align: center;
}
.info-card h3 { margin-top: 0; color: var(--secondary-color); }

/* Timeline Section */
.timeline-section {
  background-color: #fff;
  padding: 4rem 5%;
  text-align: center;
}
.timeline-section h2 { font-size: 2.2rem; color: var(--secondary-color); margin-bottom: 3rem; }
.timeline { display: flex; justify-content: space-between; max-width: 1000px; margin: 0 auto; position: relative; }
.timeline::before { content: ''; position: absolute; top: 15px; left: 5%; right: 5%; height: 4px; background-color: #e0e0e0; z-index: 1; }
.timeline-item { position: relative; z-index: 2; width: 22%; }
.timeline-dot { width: 30px; height: 30px; background-color: #e0e0e0; border-radius: 50%; margin: 0 auto; border: 4px solid white; transition: background-color 0.3s ease; }
.timeline-item:hover .timeline-dot { background-color: var(--primary-color); }
.timeline-item h4 { margin-top: 1.5rem; font-size: 1.1rem; }
.timeline-item p { font-size: 0.9rem; color: #666; }

/* Statistik */
.stats-container { display: flex; justify-content: space-around; margin-top: 1.5rem; text-align: center; }
.stat-item { display: flex; flex-direction: column; }
.stat-item span { font-size: 0.9rem; color: #6b7280; margin-bottom: 0.25rem; }
.stat-item strong { font-size: 2.5rem; font-family: 'Poppins', sans-serif; color: var(--primary-color); }
.loading-spinner { border: 4px solid #f3f3f3; border-top: 4px solid var(--primary-color); border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; margin: 1.5rem auto 0; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

/* ==================================================== */
/* ===== STYLE BARU UNTUK TAMPILAN MOBILE ===== */
/* ==================================================== */
@media (max-width: 768px) {
  /* Atur ulang padding halaman */
  .home-page {
    padding: 0;
  }
  
  /* Seksi Hero menjadi 1 kolom */
  .hero {
    flex-direction: column;
    padding: 2rem;
    text-align: center;
  }
  .hero-content h1 {
    font-size: 2rem; /* Perkecil ukuran judul */
  }
  .hero-image img {
    max-width: 80%;
    margin-top: 2rem;
  }

  /* Seksi Info sudah responsif, tapi kita beri sedikit padding */
  .info-section {
    padding: 0 2rem;
  }

  /* Seksi Timeline menjadi 1 kolom */
  .timeline {
    flex-direction: column;
    gap: 2rem;
  }
  .timeline::before {
    /* Ubah garis dari horizontal menjadi vertikal */
    left: 15px; 
    top: 0;
    bottom: 0;
    width: 4px;
    height: 100%;
  }
  .timeline-item {
    width: 100%;
    text-align: left;
    padding-left: 45px; /* Beri jarak dari garis vertikal */
  }
  .timeline-dot {
    position: absolute;
    left: 0;
    margin: 0;
  }
  .timeline-item h4, .timeline-item p {
    margin-top: 0;
  }

  .hero-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn-cta, .btn-install {
  padding: 16px 32px;
  font-size: 1.1rem;
  font-weight: 700;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
}

.btn-cta {
  background-color: var(--primary-color);
  color: white;
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
}

.btn-install {
  background-color: #f3f4f6;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
}
}

</style>