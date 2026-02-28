# Demo Art Korea - Wedding Invitation

Website undangan pernikahan **Widya & Habib** (5 April 2026).

## Struktur Folder

```
demo-art-korea/
├── index.html          ← Halaman utama undangan
├── css/
│   └── style.css       ← Custom styles (extracted dari inline)
├── js/
│   └── script.js       ← Custom scripts (extracted dari inline)
└── README.md           ← File ini
```

## Cara Edit Konten

### Mengganti Teks
Edit `index.html`, cari teks yang ingin diganti (nama, tanggal, alamat, dll).

### Mengganti Tanggal Countdown
Cari `data-date="1775358000"` di `index.html` (Unix timestamp untuk target date).

### Mengganti Gambar/Video
Gambar dan video di-load dari CDN external (`ejg4fbqxdgz.exactdn.com`).
Untuk mengganti, update URL `data-src` dan `src` pada tag `<img>` / `<video>`.

### Mengganti Musik
Cari `<source src="..."` di bagian audio, ganti URL MP3-nya.

### Mengganti Nomor Rekening
Cari "No. Rekening" dan `copy-content` di `index.html`.

## Dependencies (External CDN)
- jQuery 3.7.1
- Elementor 3.28.4
- Swiper 8.4.5
- Lottie Player
- WeddingPress Plugin
- Google Fonts (Roboto, Lora, Poppins, dll)

## Test
Buka `index.html` di browser. Tambahkan `?to=NamaTamu` di URL untuk test nama tamu.
