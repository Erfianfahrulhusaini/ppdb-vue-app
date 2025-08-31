<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { db, auth } from '../firebase';
import { collection, getDocs, query, orderBy } from "firebase/firestore";

const router = useRouter();
const pendaftar = ref([]);
const isLoading = ref(true);
const errorMessage = ref('');

onMounted(async () => {
  try {
    const q = query(collection(db, "pendaftar"), orderBy("tglDaftar", "desc"));
    const querySnapshot = await getDocs(q);
    
    const pendaftarList = [];
    querySnapshot.forEach((doc) => {
      try {
        const data = doc.data();
        let tglDaftarFormatted = 'Tidak ada';
        if (data.tglDaftar && typeof data.tglDaftar.toDate === 'function') {
          tglDaftarFormatted = data.tglDaftar.toDate().toLocaleDateString('id-ID', {
            year: 'numeric', month: 'long', day: 'numeric'
          });
        }
        pendaftarList.push({ 
          id: doc.id,
          nama: data.namaLengkap || 'Tanpa Nama',
          jenjang: data.jenjangTujuan || 'N/A',
          status: data.status || 'Belum Diproses', 
          tglDaftar: tglDaftarFormatted
        });
      } catch (e) {
        console.error(`Gagal memproses dokumen dengan ID: ${doc.id}`, e);
      }
    });
    pendaftar.value = pendaftarList;
  } catch (error) {
    console.error("Gagal mengambil data pendaftar:", error);
    errorMessage.value = "Tidak dapat memuat data dari server.";
  } finally {
    isLoading.value = false;
  }
});

const lihatDetail = (id) => {
  router.push(`/admin/pendaftar/${id}`);
};

const handleLogout = () => {
  auth.signOut().then(() => {
    localStorage.removeItem('adminToken');
    router.push('/login');
  }).catch((error) => {
    console.error("Gagal logout:", error);
  });
};
</script>

<template>
  <div class="admin-container">
    <div class="header">
      <h1>Admin Dasbor PPDB</h1>
      <button @click="handleLogout" class="btn-logout">Logout</button>
    </div>
    
    <div v-if="isLoading" class="loading-message">
      <p>Memuat data pendaftar...</p>
    </div>
    <div v-else-if="errorMessage" class="error-message">
      <p>{{ errorMessage }}</p>
    </div>

    <div v-else class="table-card">
      <div class="responsive-table">
        <div class="table-header">
          <div class="table-cell column-nama">Nama Pendaftar</div>
          <div class="table-cell column-jenjang">Jenjang</div>
          <div class="table-cell column-tanggal">Tanggal Daftar</div>
          <div class="table-cell column-status">Status</div>
          <div class="table-cell column-aksi">Aksi</div>
        </div>
        <div v-if="pendaftar.length === 0" class="empty-data">
          Belum ada data pendaftar.
        </div>
        <div v-else class="table-body">
          <div v-for="p in pendaftar" :key="p.id" class="table-row">
            <div class="table-cell column-nama" data-label="Nama">
              <div class="nama-pendaftar">{{ p.nama }}</div>
              <div class="id-pendaftar">{{ p.id }}</div>
            </div>
            <div class="table-cell column-jenjang" data-label="Jenjang">{{ p.jenjang }}</div>
            <div class="table-cell column-tanggal" data-label="Tgl Daftar">{{ p.tglDaftar }}</div>
            <div class="table-cell column-status" data-label="Status">
              <span class="status" :class="(p.status || '').toLowerCase().replace(/ /g, '-')">
                {{ p.status }}
              </span>
            </div>
            <div class="table-cell column-aksi" data-label="Aksi">
              <button class="btn-detail" @click="lihatDetail(p.id)">Lihat Detail</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-container { max-width: 1200px; margin: 2rem auto; padding: 2rem; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.header h1 { margin: 0; }
.table-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
}
.responsive-table {
  width: 100%;
}
.table-header {
  display: flex;
  background-color: #f9fafb;
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
  border-bottom: 2px solid #e5e7eb;
}
.table-row {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
  transition: background-color 0.2s ease;
}
.table-row:last-child {
  border-bottom: none;
}
.table-row:hover {
  background-color: #f8fafc;
}
.table-cell {
  padding: 1rem 1.5rem;
  text-align: left;
}
.column-nama { flex: 3; min-width: 250px; }
.column-jenjang { flex: 1.5; }
.column-tanggal { flex: 2; }
.column-status { flex: 1.5; text-align: center; }
.column-aksi { flex: 1; text-align: center; }
.nama-pendaftar { font-weight: 600; color: #111827; }
.id-pendaftar { font-family: 'Courier New', Courier, monospace; font-size: 0.8rem; color: #9ca3af; margin-top: 4px; }
.status { padding: 6px 14px; border-radius: 9999px; font-weight: 600; font-size: 0.75rem; color: white; display: inline-block; }
.status.menunggu-verifikasi, .status.belum-diproses, .status.telah-dijadwalkan-asesmen, .status.telah-diasesmen, .status.membutuhkan-perbaikan-data { background-color: var(--accent-warning, #f97316); }
.status.diterima { background-color: var(--accent-success, #16a34a); }
.status.ditolak { background-color: var(--accent-danger, #dc2626); }
.btn-detail { background-color: var(--primary-color); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 500; }
.btn-logout { background-color: var(--accent-danger); color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; }
.loading-message, .empty-data, .error-message { text-align: center; padding: 3rem; color: #6b7280; }
.error-message { color: var(--accent-danger); font-weight: 600; }

@media (max-width: 768px) {
  .admin-container { padding: 1rem; }
  .table-header { display: none; }
  .table-body { border-top: 1px solid #e5e7eb; }
  .table-row {
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
  }
  .table-cell {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    text-align: right;
    border-bottom: 1px solid #f3f4f6;
  }
  .table-cell:last-child {
    border-bottom: none;
  }
  .table-cell::before {
    content: attr(data-label);
    font-weight: 600;
    text-align: left;
    color: #374151;
  }
  .column-nama {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  .column-nama::before {
    margin-bottom: 0.5rem;
  }
  .column-status, .column-aksi {
    justify-content: flex-end;
    padding-top: 1rem;
  }
  .column-status::before, .column-aksi::before {
    flex-grow: 1;
    text-align: left;
  }
}
</style>