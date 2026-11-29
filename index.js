// Penyimpanan sementara di memori Worker selama instance aktif
let daftarCatatan = [
  { nama: "Haidar", pesan: "Halo, ini catatan pertama di Cloudflare Workers!" }
];

export default {
  async fetch(request) {
    // Jika user mengirim form (POST), tambahkan data ke daftar
    if (request.method === "POST") {
      const formData = await request.formData();
      const nama = formData.get("nama");
      const pesan = formData.get("pesan");

      if (nama && pesan) {
        daftarCatatan.push({ nama, pesan });
      }
      // Redirect kembali ke halaman utama agar tidak double-submit saat refresh
      return Response.redirect(request.url, 303);
    }

    const waktu = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
    const listHtml = daftarCatatan
      .map((item) => `<li><b>${item.nama}:</b> ${item.pesan}</li>`)
      .join("");

    const html = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Tugas Serverless - Buku Tamu</title>
        <style>
          body { font-family: system-ui, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px; line-height: 1.6; }
          .box { border: 1px solid #ddd; border-radius: 8px; padding: 20px; background: #f9f9f9; }
          input { padding: 8px; width: 95%; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px; }
          button { padding: 8px 16px; background: #f38020; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
          ul { background: white; padding: 15px 30px; border-radius: 6px; border: 1px solid #eee; }
        </style>
      </head>
      <body>
        <div class="box">
          <h2>Buku Tamu Serverless 📝</h2>
          <p>Dijalankan di atas <b>Cloudflare Workers</b> | Waktu Server: ${waktu} WIB</p>
          <hr>
          <form method="POST">
            <input type="text" name="nama" placeholder="Nama kamu..." required><br>
            <input type="text" name="pesan" placeholder="Tulis pesan / catatan baru..." required><br>
            <button type="submit">+ Tambah Data</button>
          </form>
          <h3>Daftar Catatan (${daftarCatatan.length}):</h3>
          <ul>${listHtml}</ul>
        </div>
      </body>
      </html>
    `;

    return new Response(html, {
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  },
};
