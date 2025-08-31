<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
// Impor firebase untuk menyimpan data formulir
import { auth, db } from '../firebase';
import { setDoc, doc, getDoc } from "firebase/firestore";
// Impor supabase untuk unggah file
import { supabase } from '../supabase';
// Impor library untuk notifikasi
import { useToast } from "vue-toastification";

const router = useRouter();
const toast = useToast();
const isUploading = ref(false);
const isEditMode = ref(false);
const existingFiles = ref({});
const existingData = ref(null);

const formData = ref({
  jenjangTujuan: '',
  jenisKebutuhanKhusus: '',
  namaLengkap: '',
  nisn: '',
  jenisKelamin: '',
  tempatLahir: '',
  tanggalLahir: '',
  agama: '',
  alamat: '',
  namaAyah: '',
  pekerjaanAyah: '',
  namaIbu: '',
  pekerjaanIbu: '',
  noTeleponOrtu: '',
  asalSekolah: '',
  nilaiRataRata: 0,
  berkasKK: null,
  berkasAkta: null,
  pasFoto: null,
});

onMounted(async () => {
  const user = auth.currentUser;
  if (user) {
    const docRef = doc(db, "pendaftar", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      isEditMode.value = true;
      const data = docSnap.data();
      existingData.value = data;
      Object.keys(formData.value).forEach(key => {
        if (data[key] !== undefined && !key.startsWith('berkas')) {
          formData.value[key] = data[key];
        }
      });
      if (data.berkas) {
        existingFiles.value = data.berkas;
      }
    }
  }
});

const handleFileUpload = (event, key) => {
  const file = event.target.files[0];
  if (!file) return;

  const isPDF = file.type === 'application/pdf';
  const maxSize = 1 * 1024 * 1024; // Batas ukuran 1 MB

  if (isPDF && file.size > maxSize) {
    toast.error(`Ukuran file PDF melebihi 1 MB. Mohon kompres file Anda terlebih dahulu.`);
    event.target.value = null; // Reset input file
    return;
  }
  
  formData.value[key] = file;
};

const uploadFile = async (file) => {
  if (!file) return null;
  const user = auth.currentUser;
  const fileName = `${user.uid}/${Date.now()}_${file.name}`;
  
  try {
    const { data, error } = await supabase
      .storage
      .from('berkas-ppdb') // Pastikan nama bucket Anda benar
      .upload(fileName, file);

    if (error) throw error;

    const { data: urlData } = supabase
      .storage
      .from('berkas-ppdb')
      .getPublicUrl(data.path);
      
    return urlData.publicUrl;
  } catch (error) {
    console.error('Supabase upload error:', error);
    throw new Error(`Gagal mengunggah file: ${error.message}`);
  }
};

const handleSubmit = async () => {
  const user = auth.currentUser;
  if (!user) { 
    toast.error('Anda harus login untuk mengirim formulir!');
    return; 
  }
  
  isUploading.value = true;

  try {
    const berkasURLs = { ...existingFiles.value };

    if (formData.value.berkasKK) berkasURLs.kk = await uploadFile(formData.value.berkasKK);
    if (formData.value.berkasAkta) berkasURLs.akta = await uploadFile(formData.value.berkasAkta);
    if (formData.value.pasFoto) berkasURLs.foto = await uploadFile(formData.value.pasFoto);

    const pendaftarData = {
      userId: user.uid,
      email: user.email,
      status: 'Menunggu Verifikasi',
      tglDaftar: isEditMode.value && existingData.value ? existingData.value.tglDaftar : new Date(),
      tglUpdate: new Date(),
      berkas: berkasURLs,
      jenjangTujuan: formData.value.jenjangTujuan,
      jenisKebutuhanKhusus: formData.value.jenisKebutuhanKhusus,
      namaLengkap: formData.value.namaLengkap,
      nisn: formData.value.nisn,
      jenisKelamin: formData.value.jenisKelamin,
      tempatLahir: formData.value.tempatLahir,
      tanggalLahir: formData.value.tanggalLahir,
      agama: formData.value.agama,
      alamat: formData.value.alamat,
      namaAyah: formData.value.namaAyah,
      pekerjaanAyah: formData.value.pekerjaanAyah,
      namaIbu: formData.value.namaIbu,
      pekerjaanIbu: formData.value.pekerjaanIbu,
      noTeleponOrtu: formData.value.noTeleponOrtu,
      asalSekolah: formData.value.asalSekolah,
      nilaiRataRata: formData.value.nilaiRataRata,
    };

    await setDoc(doc(db, "pendaftar", user.uid), pendaftarData, { merge: true });
    
    toast.success('Formulir berhasil dikirim!');
    router.push('/dashboard');

  } catch (error) {
    console.error("Gagal menyimpan atau mengunggah:", error);
    toast.error("Terjadi kesalahan. Silakan coba lagi.");
  } finally {
    isUploading.value = false;
  }
};
</script>

<template>
  <div class="form-container">
    <div class="form-card">
      <div class="form-header">
        <h1>{{ isEditMode ? 'Perbarui Formulir Pendaftaran' : 'Formulir Pendaftaran' }}</h1>
        <p v-if="isEditMode" class="edit-notice">Anda sedang dalam mode perbaikan. Silakan perbarui data atau unggah ulang dokumen yang diperlukan.</p>
        <p v-else>Mohon isi semua data dengan benar.</p>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-section-divider"><h3>Informasi Pendaftaran</h3></div>
        <div class="form-row">
          <div class="input-group"><label for="jenjangTujuan">Jenjang Pendidikan Tujuan</label><select id="jenjangTujuan" v-model="formData.jenjangTujuan" required><option value="" disabled>-- Pilih Jenjang --</option><option value="SD">SDLB</option><option value="SMP">SMPLB</option><option value="SMA">SMALB</option></select></div>
          <div class="input-group"><label for="jenisKebutuhanKhusus">Jenis Kebutuhan Khusus</label><select id="jenisKebutuhanKhusus" v-model="formData.jenisKebutuhanKhusus" required><option value="" disabled>-- Pilih --</option><option>Tunanetra (A)</option><option>Tunarungu (B)</option><option>Tunagrahita (C)</option><option>Tunadaksa (D)</option><option>Autis</option><option>Lainnya</option></select></div>
        </div>

        <div class="form-section-divider"><h3>Data Diri Siswa</h3></div>
        <div class="input-group"><label for="namaLengkap">Nama Lengkap</label><input type="text" id="namaLengkap" v-model="formData.namaLengkap" required /></div>
        <div class="form-row"><div class="input-group"><label for="nisn">NISN</label><input type="number" id="nisn" v-model="formData.nisn"/></div><div class="input-group"><label for="jenisKelamin">Jenis Kelamin</label><select id="jenisKelamin" v-model="formData.jenisKelamin"><option value="" disabled>-- Pilih --</option><option>Laki-laki</option><option>Perempuan</option></select></div></div>
        <div class="form-row"><div class="input-group"><label for="tempatLahir">Tempat Lahir</label><input type="text" id="tempatLahir" v-model="formData.tempatLahir"/></div><div class="input-group"><label for="tanggalLahir">Tanggal Lahir</label><input type="date" id="tanggalLahir" v-model="formData.tanggalLahir"/></div></div>
        <div class="input-group"><label for="agama">Agama</label><select id="agama" v-model="formData.agama"><option value="" disabled>-- Pilih --</option><option>Islam</option><option>Kristen</option><option>Katolik</option><option>Hindu</option><option>Buddha</option></select></div>
        <div class="input-group"><label for="alamat">Alamat Lengkap</label><textarea id="alamat" v-model="formData.alamat" rows="3"></textarea></div>

        <div class="form-section-divider"><h3>Data Orang Tua / Wali</h3></div>
        <div class="form-row"><div class="input-group"><label for="namaAyah">Nama Ayah</label><input type="text" id="namaAyah" v-model="formData.namaAyah"/></div><div class="input-group"><label for="pekerjaanAyah">Pekerjaan Ayah</label><input type="text" id="pekerjaanAyah" v-model="formData.pekerjaanAyah"/></div></div>
        <div class="form-row"><div class="input-group"><label for="namaIbu">Nama Ibu</label><input type="text" id="namaIbu" v-model="formData.namaIbu"/></div><div class="input-group"><label for="pekerjaanIbu">Pekerjaan Ibu</label><input type="text" id="pekerjaanIbu" v-model="formData.pekerjaanIbu"/></div></div>
        <div class="input-group"><label for="noTeleponOrtu">No. Telepon Orang Tua/Wali</label><input type="tel" id="noTeleponOrtu" v-model="formData.noTeleponOrtu"/></div>

        <div v-if="formData.jenjangTujuan === 'SMP' || formData.jenjangTujuan === 'SMA'">
            <div class="form-section-divider"><h3>Data Asal Sekolah & Nilai</h3></div>
            <div class="input-group"><label for="asalSekolah">Asal Sekolah ({{ formData.jenjangTujuan === 'SMP' ? 'SD/SDLB' : 'SMP/SMPLB' }})</label><input type="text" id="asalSekolah" v-model="formData.asalSekolah" /></div>
            <div class="input-group"><label for="nilaiRataRata">Nilai Rata-Rata Ijazah/Rapor Terakhir</label><input type="number" step="0.01" id="nilaiRataRata" v-model.number="formData.nilaiRataRata"/></div>
        </div>
        
        <div class="form-section-divider"><h3>Unggah Berkas</h3></div>
        <div class="input-group">
          <label for="berkasKK">Kartu Keluarga (KK)</label>
          <div v-if="existingFiles.kk" class="file-existing">File saat ini: <a :href="existingFiles.kk" target="_blank" rel="noopener noreferrer">Lihat KK</a></div>
          <input type="file" id="berkasKK" @change="handleFileUpload($event, 'berkasKK')" accept=".pdf,.jpg,.jpeg,.png" />
          <small v-if="isEditMode">Pilih file baru untuk menggantikan yang lama.</small>
          <small v-else>File PDF maksimal 1MB.</small>
        </div>
        <div class="input-group">
          <label for="berkasAkta">Akta Kelahiran</label>
          <div v-if="existingFiles.akta" class="file-existing">File saat ini: <a :href="existingFiles.akta" target="_blank" rel="noopener noreferrer">Lihat Akta</a></div>
          <input type="file" id="berkasAkta" @change="handleFileUpload($event, 'berkasAkta')" accept=".pdf,.jpg,.jpeg,.png" />
          <small v-if="isEditMode">Pilih file baru untuk menggantikan yang lama.</small>
          <small v-else>File PDF maksimal 1MB.</small>
        </div>
        <div class="input-group">
          <label for="pasFoto">Pas Foto 3x4</label>
          <div v-if="existingFiles.foto" class="file-existing">File saat ini: <a :href="existingFiles.foto" target="_blank" rel="noopener noreferrer">Lihat Foto</a></div>
          <input type="file" id="pasFoto" @change="handleFileUpload($event, 'pasFoto')" accept=".jpg,.jpeg,.png" />
          <small v-if="isEditMode">Pilih file baru untuk menggantikan yang lama.</small>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-secondary" @click="router.push('/dashboard')">Kembali</button>
          <button type="submit" class="btn-primary" :disabled="isUploading">
            {{ isUploading ? 'Mengunggah...' : (isEditMode ? 'Simpan Perubahan' : 'Kirim Formulir') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.form-container { max-width: 900px; margin: 2rem auto; padding: 1rem; }
.form-card { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
.form-header { text-align: center; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
.form-header h1 { margin: 0; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.input-group { margin-bottom: 1.5rem; }
.input-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; }
.input-group input, .input-group select, .input-group textarea { width: 100%; padding: 12px; border: 1px solid #ccc; border-radius: 8px; font-size: 1rem; box-sizing: border-box; }
.form-actions { margin-top: 2rem; display: flex; justify-content: flex-end; gap: 1rem; }
.btn-primary, .btn-secondary { padding: 12px 24px; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; }
.btn-primary { background-color: var(--primary-color); color: white; }
.btn-primary:disabled { background-color: #9ca3af; cursor: not-allowed; }
.btn-secondary { background-color: #f0f0f0; color: #333; }
.form-section-divider { margin-top: 2.5rem; margin-bottom: 1.5rem; border-top: 1px solid #eee; padding-top: 1.5rem; }
.form-section-divider h3 { margin: 0; color: var(--primary-color); }
.edit-notice { background-color: #fffbeb; color: #b45309; padding: 0.75rem 1rem; border-radius: 8px; margin-top: 1rem; }
.file-existing { font-size: 0.9rem; margin-bottom: 0.5rem; background-color: #f3f4f6; padding: 8px; border-radius: 6px; }
.file-existing a { color: var(--primary-color); font-weight: 600; }
small { font-size: 0.8rem; color: #6b7280; margin-top: 4px; display: block; }

@media (max-width: 768px) {
  .form-card {
    padding: 1.5rem;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .form-actions {
    flex-direction: column-reverse;
  }
  .btn-primary, .btn-secondary {
    width: 100%;
  }
}
</style>