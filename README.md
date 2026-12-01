# Website Portofolio Profile

Website portofolio profil pribadi yang modern, responsif, mendukung mode Terang/Gelap, filter proyek, modal detail proyek, pratinjau CV (siap cetak/PDF), dan formulir kontak interaktif.

## Cara Menjalankan di VS Code

1. Buka folder proyek ini di **VS Code** (`File` -> `Open Folder...`).
2. **Cara termudah (Live Server):**
   - Instal ekstensi **Live Server** (`ritwickdey.LiveServer`) yang sudah direkomendasikan di `.vscode/extensions.json`.
   - Klik kanan `index.html` -> **Open with Live Server** (atau klik tombol **Go Live** di kanan bawah VS Code).
3. **Cara tanpa ekstensi (via VS Code Task):**
   - Tekan `Ctrl + Shift + B` di VS Code untuk menjalankan server lokal Node.js di `http://localhost:5500`, lalu buka alamat tersebut di browser.
   - Atau cukup klik ganda file `index.html` di File Explorer untuk membukanya langsung di browser.

## Cara Kustomisasi

Semua konten utama (nama, bio, pengalaman, proyek, kontak) berada di `index.html` dan `js/main.js` (pada objek `PROJECTS_DATA` untuk detail modal proyek). Ganti teks contoh dengan data asli Anda, lalu simpan.
