export default {
  async fetch(request) {
    const url = new URL(request.url);
    const nama = url.searchParams.get("nama") || "Pengunjung";
    const waktu = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

    const html = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Tugas Serverless - Cloudflare Workers</title>
        <style>
          body { font-family: system-ui, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; line-height: 1.6; }
          .box { border: 1px solid #ddd; border-radius: 8px; padding: 20px; background: #f9f9f9; }
          input { padding: 8px; width: 65%; border: 1px solid #ccc; border-radius: 4px; }
          button { padding: 8px 16px; background: #f38020; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="box">
          <h2>Halo, ${nama}! 👋</h2>
          <p>Aplikasi web dinamis ini berjalan secara <b>Serverless</b> di atas <b>Cloudflare Workers</b>.</p>
          <p><b>Waktu Eksekusi Server (WIB):</b> ${waktu}</p>
          <hr>
          <form method="GET">
            <label>Tes Interaktif (Masukkan Nama):</label><br><br>
            <input type="text" name="nama" placeholder="Ketik nama kamu..." required>
            <button type="submit">Sapa Saya</button>
          </form>
        </div>
      </body>
      </html>
    `;

    return new Response(html, {
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  },
};
