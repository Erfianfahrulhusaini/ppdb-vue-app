<script setup>
import { ref } from 'vue';

// State untuk melacak item FAQ mana yang sedang terbuka
const openIndex = ref(null);

// Fungsi untuk membuka/menutup item FAQ
const toggleFAQ = (index) => {
  if (openIndex.value === index) {
    // Jika item yang sama diklik lagi, tutup
    openIndex.value = null;
  } else {
    // Jika item lain diklik, buka item tersebut
    openIndex.value = index;
  }
};

// Daftar pertanyaan dan jawaban
const faqs = ref([
  {
    question: 'Kapan jadwal pendaftaran dibuka?',
    answer: 'Jadwal pendaftaran akan diumumkan secara resmi di halaman utama website ini. Mohon untuk memantau secara berkala.'
  },
  {
    question: 'Dokumen apa saja yang perlu disiapkan?',
    answer: 'Dokumen utama yang diperlukan adalah Kartu Keluarga (KK), Akta Kelahiran, dan Pas Foto terbaru. Dokumen pendukung lainnya akan diinformasikan jika diperlukan.'
  },
  {
    question: 'Bagaimana cara mengetahui status pendaftaran saya?',
    answer: 'Setelah Anda membuat akun dan login, semua pembaruan status (mulai dari verifikasi, jadwal asesmen, hingga hasil akhir) akan ditampilkan secara real-time di Dasbor Siswa Anda.'
  },
  {
    question: 'Apakah ada proses asesmen untuk calon siswa?',
    answer: 'Ya, setelah verifikasi berkas dinyatakan lengkap, akan ada proses asesmen untuk memahami kebutuhan dan potensi setiap calon siswa. Jadwalnya akan diinformasikan melalui dasbor.'
  },
  {
    question: 'Siapa yang bisa saya hubungi jika ada kendala teknis?',
    answer: 'Jika Anda mengalami kendala teknis, silakan hubungi nomor kontak panitia PPDB yang tertera di halaman Profil Sekolah.'
  }
]);
</script>

<template>
  <div class="faq-container">
    <div class="header">
      <h1>Frequently Asked Questions (FAQ)</h1>
      <p>Temukan jawaban untuk pertanyaan yang paling sering diajukan.</p>
    </div>

    <div class="accordion">
      <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
        <button class="faq-question" @click="toggleFAQ(index)">
          <span>{{ faq.question }}</span>
          <span class="faq-toggle" :class="{ 'is-open': openIndex === index }">+</span>
        </button>
        <div v-if="openIndex === index" class="faq-answer">
          <p>{{ faq.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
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

.accordion {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  background-color: white;
  border-radius: 12px;
  border: 1px solid var(--border-color);
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 1.5rem;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  color: var(--secondary-color);
}

.faq-toggle {
  font-size: 2rem;
  font-weight: 300;
  color: var(--primary-color);
  transition: transform 0.3s ease;
}

.faq-toggle.is-open {
  transform: rotate(45deg);
}

.faq-answer {
  padding: 0 1.5rem 1.5rem 1.5rem;
}

.faq-answer p {
  margin: 0;
  line-height: 1.6;
  color: #333;
}
</style>