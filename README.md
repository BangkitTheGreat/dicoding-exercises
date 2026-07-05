# Dicoding Exercises

Kumpulan latihan dan proyek kecil dari kelas-kelas Dicoding (front-end web & JavaScript). Satu folder = satu latihan. Proyek submission yang lebih besar punya repo sendiri: [notes-app](https://github.com/BangkitTheGreat/notes-app) dan [bookshelf-app](https://github.com/BangkitTheGreat/bookshelf-app).

| Folder | Isi | Materi |
|---|---|---|
| `final-assessment/` | Assessment akhir JS: 7 modul — komentar, code style, unit testing (`node:test`), OOP, rekursif, full coverage, skenario real-world | JavaScript fundamental & testing |
| `web-clock/` | Jam digital dengan webpack, jQuery, dan moment.js — latihan setup module bundler (dev/prod config terpisah) | Tooling & bundler |
| `todo-apps/` | Todo list dengan custom event dan `localStorage` | DOM & Web Storage |
| `clubs-finder/` | Pencarian klub sepak bola — Web Components + modul ES6 | Web Components |
| `image-figure/` | Custom element `<image-figure>` | Web Components |
| `belajar-alfabet/` | Latihan render daftar karakter dari data | DOM dasar |
| `dom-dan-event-lab/` | Kumpulan file latihan kecil: event, custom event, form, web storage, tebak angka | DOM, event, storage |
| `aplikasi-login/` | Studi kasus halaman login + home | DOM & form |
| `portfolio-html-css/` | Halaman portfolio statis — submission kelas pemrograman web dasar | HTML & CSS |
| `landing-page/` | Landing page latihan | HTML & CSS |
| `profil-bandung/` | Halaman profil kota Bandung | HTML & CSS |

## Menjalankan

Mayoritas cukup buka `index.html` di browser. Khusus `web-clock`:

```bash
cd web-clock
npm install
npm run start-dev
```

`final-assessment`: tiap modul punya `instruksi.md` sendiri; test dijalankan dengan `node --test`.
