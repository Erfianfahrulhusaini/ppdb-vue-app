<script setup>
// Untuk halaman statis ini, kita tidak memerlukan script kompleks.
</script>

<template>
  <div class="profil-container">
    <section class="hero-section">
      <div class="hero-content">
        <h1>Profil SLB BHINNEKA</h1>
        <h4>Membentuk Generasi Mandiri, Kreatif, dan Berakhlak Mulia.</h4>
      </div>
    </section>

    <main class="content-section">
      <section class="about-us">
        <h2>Tentang Kami</h2>
        <p>
          SLB Negeri Ceria berdiri sejak tahun 1990 dengan komitmen untuk memberikan pendidikan terbaik bagi anak-anak berkebutuhan khusus. Kami percaya setiap anak memiliki potensi unik yang dapat dikembangkan secara optimal dengan pendekatan yang tepat, fasilitas yang mendukung, dan lingkungan yang penuh kasih sayang.
        </p>
        <h3>Visi & Misi</h3>
        <p>
          <strong>Visi:</strong> Menjadi lembaga pendidikan khusus terdepan yang menghasilkan lulusan mandiri, berprestasi, dan diterima di masyarakat.
          <br>
          <strong>Misi:</strong> Menyelenggarakan pendidikan yang adaptif, mengembangkan bakat dan minat siswa, serta menjalin kemitraan dengan orang tua dan masyarakat.
        </p>
      </section>

      <section class="facilities">
        <h2>Fasilitas Unggulan</h2>
        <div class="grid">
          <div class="card">
            <h4>Ruang Terapi</h4>
            <p>Dilengkapi peralatan modern untuk terapi wicara, motorik, dan sensori.</p>
          </div>
          <div class="card">
            <h4>Laboratorium Komputer</h4>
            <p>Perangkat lunak adaptif untuk membantu siswa belajar teknologi.</p>
          </div>
          <div class="card">
            <h4>Perpustakaan Inklusif</h4>
            <p>Koleksi buku braille, buku audio, dan sumber belajar lainnya.</p>
          </div>
           <div class="card">
            <h4>Aula Serbaguna</h4>
            <p>Untuk kegiatan seni, olahraga, dan pertemuan bersama orang tua.</p>
          </div>
        </div>
      </section>

      <section class="extracurriculars">
        <h2>Ekstrakurikuler</h2>
        <div class="grid">
          <div class="card">
            <h4>Pramuka</h4>
            <p>Membangun kemandirian, kerjasama, dan cinta alam.</p>
          </div>
          <div class="card">
            <h4>Seni Musik</h4>
            <p>Mengasah bakat dan ekspresi diri melalui alat musik.</p>
          </div>
          <div class="card">
            <h4>Olahraga Adaptif</h4>
            <p>Kegiatan olahraga yang disesuaikan dengan kemampuan siswa.</p>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.profil-container {
  background-color: #f9fafb;
}

/* Hero Section Styling */
.hero-section {
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/img/ANBK SMALB-B.jpg');
  background-size: cover;
  background-position: center;
  color: white;
  text-align: center;
  padding: 5rem 2rem;
}

.hero-content h1 {
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

/* Main Content Styling */
.content-section {
  max-width: 1000px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

section {
  margin-bottom: 3rem;
}

h2 {
  font-size: 2rem;
  color: var(--secondary-color);
  border-bottom: 3px solid var(--primary-color);
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
}

h3 {
  font-size: 1.5rem;
  color: var(--secondary-color);
  margin-top: 2rem;
}

p {
  line-height: 1.7;
  color: #555;
}

/* Grid & Card Styling */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  border-left: 5px solid var(--primary-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.card h4 {
  margin-top: 0;
  font-size: 1.2rem;
}
</style>