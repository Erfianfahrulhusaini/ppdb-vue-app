<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { db, auth } from '../firebase';
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { supabase } from '../supabase';
import { useToast } from "vue-toastification";

const route = useRoute();
const router = useRouter();
const toast = useToast();

const pendaftarData = ref(null);
const isLoading = ref(true);
const errorMessage = ref('');
const pendaftarId = route.params.id;

// State untuk form jadwal
const showJadwalForm = ref(false);
const jadwal = ref({ tanggal: '', waktu: '', lokasi: 'Kantor SLB Negeri Ceria' });

// State untuk form hasil asesmen
const showHasilForm = ref(false);
const fileHasilAsesmen = ref(null);

onMounted(async () => {
  try {
    const docRef = doc(db, "pendaftar", pendaftarId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      pendaftarData.value = { id: docSnap.id, ...docSnap.data() };
      if (pendaftarData.value.jadwalAsesmen) {
        jadwal.value = { ...pendaftarData.value.jadwalAsesmen };
      }
    } else {
      throw new Error("Data pendaftar tidak ditemukan.");
    }
  } catch (error) {
    errorMessage.value = `Gagal memuat data. Error: ${error.message}`;
  } finally {
    isLoading.value = false;
  }
});

const handleSimpanJadwal = async () => {
  if (!jadwal.value.tanggal || !jadwal.value.waktu) {
    toast.error('Tanggal dan Waktu wajib diisi.');
    return;
  }
  try {
    const docRef = doc(db, "pendaftar", pendaftarId);
    await updateDoc(docRef, {
      jadwalAsesmen: jadwal.value,
      status: 'Telah Dijadwalkan Asesmen'
    });
    pendaftarData.value.jadwalAsesmen = jadwal.value;
    pendaftarData.value.status = 'Telah Dijadwalkan Asesmen';
    showJadwalForm.value = false;
    toast.success('Jadwal asesmen berhasil disimpan!');
  } catch (error) {
    toast.error('Gagal menyimpan jadwal.');
  }
};

const handleHasilFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    fileHasilAsesmen.value = file;
  }
};

const handleSimpanHasilAsesmen = async () => {
  if (!fileHasilAsesmen.value) {
    toast.error('Silakan pilih file hasil asesmen terlebih dahulu.');
    return;
  }
  isLoading.value = true;
  try {
    const file = fileHasilAsesmen.value;
    const fileName = `${pendaftarId}/asesmen/${Date.now()}_${file.name}`;
    
    const { data, error: uploadError } = await supabase.storage
      .from('berkas-ppdb')
      .upload(fileName, file);
    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage
      .from('berkas-ppdb')
      .getPublicUrl(data.path);
    const fileURL = urlData.publicUrl;

    const docRef = doc(db, "pendaftar", pendaftarId);
    await updateDoc(docRef, {
      hasilAsesmen: fileURL,
      status: 'Telah Diasesmen'
    });
    
    pendaftarData.value.hasilAsesmen = fileURL;
    pendaftarData.value.status = 'Telah Diasesmen';
    showHasilForm.value = false;
    toast.success('File hasil asesmen berhasil diunggah!');
  } catch (error) {
    console.error("Gagal mengunggah hasil asesmen:", error);
    toast.error('Gagal mengunggah hasil asesmen.');
  } finally {
    isLoading.value = false;
  }
};

const handleApproval = async (isApproved) => {
  const newStatus = isApproved ? 'Diterima' : 'Ditolak';
  const actionText = isApproved ? 'MENYETUJUI' : 'MENOLAK';
  if (confirm(`Apakah Anda yakin ingin ${actionText} pendaftaran untuk ${pendaftarData.value.namaLengkap}?`)) {
    try {
      const docRef = doc(db, "pendaftar", pendaftarId);
      await updateDoc(docRef, { status: newStatus });
      toast.success(`Pendaftaran berhasil diubah menjadi: ${newStatus}`);
      router.push('/admin/dashboard');
    } catch (error) {
      toast.error("Terjadi kesalahan saat mengubah status pendaftar.");
    }
  }
};
</script>

<template>
  <div class="detail-container">
    <div v-if="isLoading" class="loading-message">Memuat data...</div>
    <div v-else-if="errorMessage" class="error-message">{{ errorMessage }}</div>
    
    <div v-else-if="pendaftarData" class="detail-card">
      <div class="header">
        <h2>Detail Pendaftar</h2>
        <router-link to="/admin/dashboard" class="btn-back">Kembali</router-link>
      </div>

      <div class="content-grid">
        <div class="data-section">
          <div class="data-item"><strong>ID Pendaftar:</strong> <span class="id-column">{{ pendaftarData.id }}</span></div>
          <div class="data-item"><strong>Nama Lengkap:</strong> {{ pendaftarData.namaLengkap }}</div>
          <div class="data-item"><strong>Status:</strong>
            <span class="status" :class="(pendaftarData.status || '').toLowerCase().replace(/ /g, '-')">
              {{ pendaftarData.status }}
            </span>
          </div>
          </div>

        <div class="action-section">
          <div class="action-box">
            <h4>Jadwal Asesmen</h4>
            <div v-if="pendaftarData.jadwalAsesmen && !showJadwalForm" class="info-box">
              <p><strong>Tanggal:</strong> {{ pendaftarData.jadwalAsesmen.tanggal }}</p>
              <p><strong>Waktu:</strong> {{ pendaftarData.jadwalAsesmen.waktu }}</p>
              <p><strong>Lokasi:</strong> {{ pendaftarData.jadwalAsesmen.lokasi }}</p>
            </div>
            <button v-if="!showJadwalForm" @click="showJadwalForm = true" class="btn-secondary">{{ pendaftarData.jadwalAsesmen ? 'Ubah Jadwal' : 'Input Jadwal' }}</button>
            <form v-if="showJadwalForm" @submit.prevent="handleSimpanJadwal" class="action-form">
              <div class="input-group"><label>Tanggal</label><input type="date" v-model="jadwal.tanggal" required></div>
              <div class="input-group"><label>Waktu</label><input type="time" v-model="jadwal.waktu" required></div>
              <div class="input-group"><label>Lokasi / Catatan</label><input type="text" v-model="jadwal.lokasi"></div>
              <div class="form-actions"><button type="button" @click="showJadwalForm = false">Batal</button><button type="submit">Simpan Jadwal</button></div>
            </form>
          </div>
          
          <div class="action-box">
            <h4>Hasil Asesmen</h4>
            <div v-if="pendaftarData.hasilAsesmen && !showHasilForm" class="info-box">
              <a :href="pendaftarData.hasilAsesmen" target="_blank" rel="noopener noreferrer" class="link-dokumen">Lihat Dokumen Hasil Asesmen</a>
            </div>
            <button v-if="!showHasilForm" @click="showHasilForm = true" class="btn-secondary">{{ pendaftarData.hasilAsesmen ? 'Unggah Ulang Hasil' : 'Unggah Hasil' }}</button>
            <form v-if="showHasilForm" @submit.prevent="handleSimpanHasilAsesmen" class="action-form">
              <div class="input-group"><label>Pilih Dokumen (PDF, Word)</label><input type="file" @change="handleHasilFileUpload" required /></div>
              <div class="form-actions"><button type="button" @click="showHasilForm = false">Batal</button><button type="submit" :disabled="isLoading">{{ isLoading ? 'Mengunggah...' : 'Simpan' }}</button></div>
            </form>
          </div>

          <div class="action-box">
            <h4>Dokumen Pendukung Siswa</h4>
            <ul v-if="pendaftarData.berkas && Object.keys(pendaftarData.berkas).length > 0" class="document-list">
              <li v-if="pendaftarData.berkas.kk"><a :href="pendaftarData.berkas.kk" target="_blank">📄 Kartu Keluarga</a></li>
              <li v-if="pendaftarData.berkas.akta"><a :href="pendaftarData.berkas.akta" target="_blank">📄 Akta Kelahiran</a></li>
              <li v-if="pendaftarData.berkas.foto"><a :href="pendaftarData.berkas.foto" target="_blank">🖼️ Pas Foto</a></li>
            </ul>
            <p v-else class="no-doc"><em>Tidak ada dokumen yang diunggah.</em></p>
          </div>
          
          <div class="action-box">
            <h4>Tindakan Verifikasi Final</h4>
            <div class="action-buttons">
              <button class="btn-approve" @click="handleApproval(true)">Setujui Pendaftaran</button>
              <button class="btn-reject" @click="handleApproval(false)">Tolak Pendaftaran</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Layout */
.detail-container { max-width: 1000px; margin: 2rem auto; padding: 2rem; }
.detail-card { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
.loading-message, .error-message { text-align: center; padding: 3rem; background-color: white; border-radius: 12px; }
.content-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2.5rem; }
@media (max-width: 768px) { .content-grid { grid-template-columns: 1fr; } }

/* Header */
.header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e5e7eb; padding-bottom: 1rem; margin-bottom: 2rem; }
.btn-back { background: #f3f4f6; border: 1px solid #e5e7eb; padding: 10px 15px; border-radius: 8px; cursor: pointer; font-weight: 600; text-decoration: none; color: #374151; }

/* Kolom Kiri: Data Pendaftar */
.data-section .data-item { padding: 10px 0; border-bottom: 1px solid #f3f4f6; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }
.data-item strong { padding-right: 1rem; }
.id-column { font-family: 'Courier New', Courier, monospace; font-size: 0.9rem; color: #6b7280; }
.status { padding: 5px 12px; border-radius: 9999px; font-weight: 600; font-size: 0.8rem; color: white; margin-left: 8px; }
.status.menunggu-verifikasi, .status.belum-diproses, .status.telah-dijadwalkan-asesmen, .status.telah-diasesmen { background-color: var(--accent-warning, #f97316); }
.status.diterima { background-color: var(--accent-success, #16a34a); }
.status.ditolak { background-color: var(--accent-danger, #dc2626); }

/* Kolom Kanan: Aksi */
.action-section { display: flex; flex-direction: column; gap: 1.5rem; }
.action-box { background-color: #f9fafb; padding: 1.5rem; border-radius: 8px; border: 1px solid #e5e7eb; }
.action-box h4 { margin-top: 0; margin-bottom: 1rem; }
.info-box p { margin: 0.5rem 0; font-size: 0.95rem; }
.link-dokumen, .document-list a { color: var(--primary-color); font-weight: 600; text-decoration: none; }
.link-dokumen:hover, .document-list a:hover { text-decoration: underline; }
.document-list { list-style: none; padding: 0; }
.document-list li { margin-bottom: 0.75rem; }
.no-doc { color: #888; font-style: italic; margin: 0; }
.action-form { margin-top: 1rem; }
.input-group { margin-bottom: 1rem; }
.input-group label { display: block; font-weight: 500; margin-bottom: 0.25rem; font-size: 0.9rem; }
.input-group input, .input-group textarea { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
.form-actions { display: flex; gap: 0.5rem; margin-top: 1rem; }
.form-actions button { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; font-weight: 600; }
.form-actions button:first-child { background-color: #f3f4f6; }
.form-actions button:last-child { background-color: var(--primary-color); color: white; border-color: var(--primary-color); }
.btn-secondary { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; font-weight: 600; background-color: white; }
.action-buttons { display: flex; flex-direction: column; gap: 1rem; }
.btn-approve, .btn-reject { width: 100%; padding: 12px; border: none; color: white; font-weight: 700; border-radius: 8px; cursor: pointer; }
.btn-approve { background-color: var(--accent-success); }
.btn-reject { background-color: var(--accent-danger); }
</style>