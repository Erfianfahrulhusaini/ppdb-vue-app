<script setup>
// Tidak ada script yang dibutuhkan untuk halaman statis ini
</script>

<template>
  <div class="alur-container">
    <div class="header">
      <h1>Alur Pendaftaran PPDB</h1>
      <p>Ikuti 6 langkah mudah di bawah ini untuk menyelesaikan proses pendaftaran.</p>
    </div>

    <div class="timeline">
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 1</span>
          <h3>Buat Akun & Login</h3>
          <p>Daftarkan akun Anda menggunakan email yang valid, lalu masuk ke sistem untuk mengakses dasbor personal Anda.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 2</span>
          <h3>Lengkapi Formulir & Berkas</h3>
          <p>Isi formulir pendaftaran secara lengkap dan unggah semua dokumen pendukung yang diperlukan seperti KK dan Akta Kelahiran.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 3</span>
          <h3>Verifikasi & Jadwal Asesmen</h3>
          <p>Panitia akan memverifikasi kelengkapan data Anda. Jika lengkap, Anda akan mendapatkan jadwal asesmen yang akan tampil di dasbor.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 4</span>
          <h3>Pelaksanaan Asesmen</h3>
          <p>Ikuti proses asesmen sesuai jadwal dan lokasi yang telah ditentukan. Hasilnya akan diinput ke sistem oleh admin.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 5</span>
          <h3>Pengumuman Hasil Seleksi</h3>
          <p>Pantau dasbor Anda untuk melihat pengumuman hasil akhir kelulusan yang didasarkan pada data dan hasil asesmen.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-step">Langkah 6</span>
          <h3>Daftar Ulang & Pesan Seragam</h3>
          <p>Jika dinyatakan diterima, Anda dapat melanjutkan ke proses daftar ulang dan melakukan pemesanan seragam melalui dasbor.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.alur-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 4rem;
}
.header h1 {
  font-size: 2.5rem;
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}
.header p {
  font-size: 1.1rem;
  color: #6b7280;
}

/* --- Desain Timeline Vertikal --- */
.timeline {
  position: relative;
  /* Garis vertikal di tengah */
  border-left: 3px solid var(--primary-color);
  margin-left: 2rem;
  padding: 1rem 0;
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  padding-left: 4rem;
}
/* Hapus margin bawah untuk item terakhir */
.timeline-item:last-child {
  margin-bottom: 0;
}

/* Titik di garis timeline */
.timeline-dot {
  position: absolute;
  left: -14px; /* (Lebar dot + border) / -2 */
  top: 5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: white;
  border: 4px solid var(--primary-color);
}

/* Kartu Konten */
.timeline-content {
  background-color: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.07);
  position: relative;
}

/* Panah kecil yang menunjuk ke garis */
.timeline-content::before {
  content: '';
  position: absolute;
  left: -10px;
  top: 8px;
  width: 20px;
  height: 20px;
  background-color: white;
  transform: rotate(45deg);
  z-index: -1;
}

.timeline-step {
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 9999px;
  margin-bottom: 1rem;
}

.timeline-content h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
}
.timeline-content p {
  margin: 0;
  color: #6b7280;
}

/* Tampilan Mobile */
@media (max-width: 768px) {
  .alur-container {
    padding: 1rem;
  }
  .timeline {
    margin-left: 1rem;
  }
  .timeline-item {
    padding-left: 3rem;
  }
  .timeline-dot {
    left: -12px;
  }
}
</style>