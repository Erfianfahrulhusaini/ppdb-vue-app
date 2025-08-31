const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.onStatusUpdate = functions.firestore
    .document("pendaftar/{pendaftarId}")
    .onUpdate(async (change, context) => {
      const dataBaru = change.after.data();
      const dataLama = change.before.data();

      console.log(`Status berubah dari ${dataLama.status} ke ${dataBaru.status}`);

      if (
        dataBaru.status !== dataLama.status &&
      (dataBaru.status === "Diterima" || dataBaru.status === "Ditolak")
      ) {
        const userId = dataBaru.userId;
        const userDoc = await admin.firestore()
            .collection("users").doc(userId).get();

        if (!userDoc.exists) {
          console.log("Dokumen user tidak ditemukan:", userId);
          return null;
        }

        const notificationToken = userDoc.data().notificationToken;

        if (notificationToken) {
          console.log("Menyiapkan notifikasi untuk token:", notificationToken);

          const payload = {
            notification: {
              title: "Update Status Pendaftaran PPDB",
              body: `Status pendaftaran Anda diubah: ${dataBaru.status}`,
              icon: "/logo-slb.png",
            },
          };

          try {
            const response = await admin.messaging()
                .sendToDevice(notificationToken, payload);
            console.log("Notifikasi berhasil dikirim:", response);
          } catch (error) {
            console.error("Gagal mengirim notifikasi:", error);
          }
        } else {
          console.log("User tidak memiliki token notifikasi.");
        }
      }
      return null;
    });