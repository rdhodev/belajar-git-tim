# Tasks REST API (`belajar-git-tim`)

Project REST API sederhana dengan Node.js + Express.js untuk simulasi alur Git tim, standarisasi repository, dan CI/CD menggunakan GitHub Actions.

## Cara Menjalankan

Pastikan Node.js v18+ sudah terpasang.

```powershell
# Install dependencies
npm install

# Jalankan server REST API (default port 3000)
npm start

# Jalankan integration test API
npm test
```

## Daftar Endpoint

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/health` | Cek status server |
| `GET` | `/api/tasks` | Ambil semua daftar task |
| `POST` | `/api/tasks` | Tambah task baru (`{"title": "..."}`) |
| `DELETE` | `/api/tasks/:id` | Hapus task berdasarkan ID |

## Contoh Tes Cepat (PowerShell)

```powershell
# Cek daftar task
Invoke-RestMethod http://localhost:3000/api/tasks

# Tambah task baru
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/tasks -ContentType "application/json" -Body '{"title":"Latihan CI/CD"}'
```

## Struktur Folder

- `src/app.js` — Definisi route dan logic REST API (Express.js)
- `src/server.js` — Entrypoint untuk menjalankan server HTTP
- `tests/api.test.js` — Automated API test menggunakan `node:test` + `fetch`
- `.env.example` — Contoh konfigurasi environment (salin ke `.env` untuk lokal)
- `.github/` — Template PR, Template Issue, dan `CODEOWNERS`
