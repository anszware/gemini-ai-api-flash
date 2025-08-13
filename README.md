# gemini-ai-api-flash

**gemini-ai-api-flash** adalah **REST API berbasis Node.js** yang menggunakan **Gemini 2.5 Flash** untuk pemrosesan AI generatif secara cepat dan fleksibel. API ini mendukung berbagai jenis input seperti teks, gambar, dokumen, dan audio, sehingga cocok untuk aplikasi multi-modal dengan latensi rendah dan respons lebih akurat.

## 🚀 Fitur Utama
- ⚡ **Performa Tinggi** — Menggunakan *low-latency model* Gemini 2.5 Flash.
- 📝 **Text Generation** — Menghasilkan teks berdasarkan prompt.
- 🖼 **Image Understanding** — Menganalisis gambar dan memberikan deskripsi/jawaban.
- 📄 **Document Analysis** — Mengekstrak dan menganalisis isi dokumen.
- 🎙 **Audio Processing** — Memahami dan merespons dari file audio.
- 🛡 **File Handling Aman** — File yang diunggah dihapus otomatis setelah diproses (`fs.unlinkSync()`).

## 📌 Endpoint API
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `POST` | `/generate-text` | Menghasilkan teks dari prompt. |
| `POST` | `/generate-from-image` | Menganalisis gambar dan memberikan deskripsi/jawaban. |
| `POST` | `/generate-from-document` | Mengekstrak dan menganalisis isi dokumen. |
| `POST` | `/generate-from-audio` | Memproses file audio untuk transkripsi atau jawaban. |

## 🛠 Teknologi
- Node.js + Express.js — Backend API
- Google Gemini API (2.5 Flash) — Model AI generatif terbaru
- Multer — Middleware upload file
- fs — Penghapusan file otomatis

## 📥 Instalasi
```bash
# Clone repository
git clone https://github.com/username/gemini-ai-api-flash.git
cd gemini-ai-api-flash

# Install dependencies
npm install

# Buat .env untuk memasukan API KEY Gemini
GEMINI_API_KEY=your_gemini_api_key
PORT=3000

# Menjalankan project
npm start
