<script setup>
import { ref, computed } from 'vue';
// Impor yang kita butuhkan dari Firebase
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const props = defineProps({
  pendaftar: Object
});
const emit = defineEmits(['close', 'order-success']);

const viewState = ref('form');
const isLoading = ref(false);
const successfulOrder = ref(null);

const seragamList = ref([
  { nama: 'Seragam Olahraga', harga: 150000, ukuran: '', jumlah: 0, image: '/img/seragam/olahraga.jpg' },
  { nama: 'Seragam Batik', harga: 120000, ukuran: '', jumlah: 0, image: '/img/seragam/batik.jpg' },
  { nama: 'Seragam Harian', harga: 110000, ukuran: '', jumlah: 0, image: '/img/seragam/harian.jpg' },
]);

const totalHarga = computed(() => {
  return seragamList.value.reduce((total, item) => total + (item.harga * item.jumlah), 0);
});

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
};

const submitPesanan = async () => {
  const itemsToOrder = seragamList.value
    .filter(item => item.jumlah > 0 && item.ukuran !== '')
    .map(item => ({
      nama: item.nama,
      ukuran: item.ukuran,
      jumlah: item.jumlah,
      harga: item.harga
    }));

  if (itemsToOrder.length === 0) {
    alert('Silakan pilih ukuran dan jumlah seragam yang ingin dipesan.');
    return;
  }
  isLoading.value = true;

  try {
    const payload = {
      pendaftarId: props.pendaftar.id,
      namaPendaftar: props.pendaftar.namaLengkap,
      items: itemsToOrder,
      totalHarga: totalHarga.value,
      statusPesanan: 'Belum Dibayar',
      tanggalPesan: serverTimestamp(),
    };
    
    await addDoc(collection(db, "pesananSeragam"), payload);
    
    successfulOrder.value = payload;
    viewState.value = 'success';
    emit('order-success', 'Pesanan seragam Anda telah berhasil dibuat!');

  } catch (error) {
    console.error("Gagal membuat pesanan:", error);
    alert('Gagal membuat pesanan. Silakan coba lagi.');
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      
      <div v-if="viewState === 'form'">
        <div class="modal-header">
          <h2>Pemesanan Seragam Sekolah</h2>
          <p>Silakan pilih ukuran dan jumlah seragam yang dibutuhkan.</p>
        </div>

        <div class="modal-body">
          <table class="seragam-table">
            <thead>
              <tr>
                <th>Contoh</th>
                <th>Jenis Seragam</th>
                <th>Harga Satuan</th>
                <th>Ukuran</th>
                <th>Jumlah</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in seragamList" :key="index">
                <td>
                  <img :src="item.image" alt="Contoh Seragam" class="seragam-image">
                </td>
                <td>{{ item.nama }}</td>
                <td>{{ formatRupiah(item.harga) }}</td>
                <td>
                  <select v-model="item.ukuran" class="input-select">
                    <option value="" disabled>Pilih</option>
                    <option>S</option> <option>M</option> <option>L</option>
                    <option>XL</option> <option>XXL</option>
                  </select>
                </td>
                <td>
                  <input type="number" min="0" v-model.number="item.jumlah" class="input-jumlah" />
                </td>
              </tr>
            </tbody>
          </table>
          <div class="total-section">
            <strong>Total Pembayaran:</strong>
            <span class="total-harga">{{ formatRupiah(totalHarga) }}</span>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn-secondary" @click="$emit('close')">Batal</button>
          <button class="btn-primary" @click="submitPesanan" :disabled="isLoading">
            {{ isLoading ? 'Memproses...' : 'Konfirmasi Pesanan' }}
          </button>
        </div>
      </div>

      <div v-else-if="viewState === 'success'" class="success-view">
        <div class="success-icon">✅</div>
        <h2>Pesanan Berhasil Dibuat!</h2>
        <p>Langkah selanjutnya adalah melakukan pembayaran.</p>
        <div class="payment-details">
          <p>Total Pembayaran:</p>
          <p class="final-price">{{ formatRupiah(successfulOrder.totalHarga) }}</p>
          <p>Silakan transfer ke rekening berikut:</p>
          <p>
            <strong>Bank ABC</strong><br>
            No. Rekening: <strong>123-456-7890</strong><br>
            Atas Nama: <strong>Yayasan SLB Negeri Ceria</strong>
          </p>
          <small>Mohon sertakan nama siswa pada berita transfer.</small>
        </div>
        <div class="modal-footer">
          <button class="btn-primary" @click="$emit('close')">Tutup</button>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; z-index: 1000; padding: 1rem; }
.modal-content { background: white; border-radius: 12px; width: 100%; max-width: 650px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); display: flex; flex-direction: column; }
.modal-header { padding: 1.5rem; border-bottom: 1px solid #eee; }
.modal-header h2 { margin: 0; }
.modal-header p { margin: 0.5rem 0 0; color: #666; }
.modal-body { padding: 1.5rem; }
.modal-footer { padding: 1.5rem; background-color: #f9f9f9; border-top: 1px solid #eee; display: flex; justify-content: flex-end; gap: 1rem; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; }
.seragam-table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 12px; border-bottom: 1px solid #eee; vertical-align: middle; }
th { background: #f9f9f9; font-weight: 600; font-size: 0.9rem; }
.seragam-image { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; border: 1px solid #eee; }
.input-select, .input-jumlah { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
.input-jumlah { max-width: 80px; }
.total-section { margin-top: 1.5rem; text-align: right; font-size: 1.2rem; font-weight: 600; }
.total-harga { color: var(--primary-color); margin-left: 1rem; }
.btn-primary, .btn-secondary { padding: 10px 20px; border-radius: 8px; border: none; font-weight: 600; cursor: pointer; }
.btn-primary { background-color: var(--primary-color); color: white; }
.btn-primary:disabled { background-color: #ccc; cursor: not-allowed; }
.btn-secondary { background-color: #e5e7eb; color: #333; }
.success-view { display: flex; flex-direction: column; align-items: center; padding: 2rem; text-align: center; }
.success-icon { font-size: 4rem; margin-bottom: 1rem; }
.success-view h2 { color: var(--accent-success); margin: 0 0 0.5rem 0; }
.payment-details { background-color: #f9fafb; border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem; margin-top: 1.5rem; text-align: left; width: 100%; }
.payment-details p { margin: 0.5rem 0; }
.final-price { font-size: 2rem; font-weight: 700; color: var(--primary-color); text-align: center; width: 100%; }
.payment-details small { display: block; margin-top: 1rem; color: #6b7280; }
.success-view .modal-footer { justify-content: center; width: 100%; box-sizing: border-box; }
</style>