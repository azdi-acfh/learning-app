# LingoPath --- Product Requirements Document (PRD)

**Versi:** 1.1\
**Status:** Draft untuk implementasi\
**Tanggal:** 2 Desember 2026\
**Jenis produk:** Personal English Learning Web Application\
**Target implementasi:** Learning project, gratis pada tahap awal

------------------------------------------------------------------------

## 1. Ringkasan Produk

LingoPath adalah aplikasi web pembelajaran bahasa Inggris untuk
penggunaan personal. Aplikasi membantu pengguna belajar dari tingkat
pemula (Pre-A1/A1) menuju tingkat yang lebih tinggi melalui materi
terstruktur, latihan interaktif, pembelajaran tujuh keterampilan bahasa,
dan pelacakan perkembangan.

LingoPath harus ramah bagi pengguna yang benar-benar belum memahami
dasar bahasa Inggris. Penjelasan awal menggunakan Bahasa Indonesia
dengan contoh bahasa Inggris sederhana. Porsi penggunaan bahasa Inggris
dapat meningkat seiring kemajuan pengguna.

**Tagline:** *Learn step by step. Practice every day. Grow with
confidence.*

### 1.1 Visi Produk

Menyediakan pendamping belajar bahasa Inggris personal yang membuat
proses belajar terarah, konsisten, mudah dipahami, dan dapat diukur.

### 1.2 Tujuan Produk

1.  Membantu pengguna memulai pembelajaran dari dasar.
2.  Menyediakan urutan materi yang jelas dan bertahap.
3.  Mengembangkan speaking, writing, dan listening sebagai prioritas
    hasil belajar.
4.  Memperkuat kemampuan melalui vocabulary, grammar, reading, dan
    pronunciation.
5.  Mencatat aktivitas, hasil latihan, dan perkembangan belajar.
6.  Menjadi fondasi yang dapat dikembangkan dengan AI dan database cloud
    di tahap berikutnya.

### 1.3 Bukan Tujuan MVP

-   Menjadi platform kursus publik multi-pengguna yang lengkap.
-   Memberikan sertifikasi CEFR resmi.
-   Menggantikan guru atau pengajar profesional.
-   Menyediakan AI voice tutor dan penilaian aksen otomatis pada rilis
    pertama.
-   Mengimplementasikan sistem pembayaran atau langganan.

------------------------------------------------------------------------

## 2. Target Pengguna dan Konteks

### 2.1 Pengguna Utama

Satu pengguna personal yang ingin belajar bahasa Inggris dari tingkat
pemula hingga mahir.

### 2.2 Profil Awal Pengguna

-   Kemampuan awal: benar-benar pemula, belum memahami dasar bahasa
    Inggris.
-   Tujuan: meningkatkan kemampuan untuk percakapan sehari-hari,
    pekerjaan, akademik, dan komunikasi internasional.
-   Prioritas: speaking lancar, writing benar dan terstruktur, serta
    listening yang baik.
-   Waktu belajar: sekitar 30 menit per hari.
-   Preferensi: kombinasi materi terstruktur, latihan interaktif, dan
    gamification sederhana.
-   Bahasa instruksi awal: Bahasa Indonesia.

### 2.3 Tingkatan Pembelajaran

Gunakan CEFR sebagai referensi penyusunan materi:

  Tingkat   Deskripsi
  --------- -----------------------------------------------------
  Pre-A1    Pengenalan bahasa Inggris dari nol
  A1        Beginner: ekspresi dan komunikasi dasar
  A2        Elementary: situasi sehari-hari
  B1        Intermediate: komunikasi mandiri dalam situasi umum
  B2        Upper Intermediate: komunikasi lebih kompleks
  C1        Advanced: penggunaan bahasa fleksibel dan efektif
  C2        Proficient: penguasaan bahasa tingkat tinggi

MVP harus berfokus pada konten Pre-A1 dan A1. Level lain disiapkan dalam
arsitektur konten, tetapi tidak boleh ditampilkan sebagai materi lengkap
jika kontennya belum tersedia. Hasil placement test internal hanya
estimasi dan bukan sertifikasi CEFR.

------------------------------------------------------------------------

## 3. Prinsip Pengalaman Belajar

1.  **Beginner first:** jangan mengasumsikan pengguna sudah memahami
    istilah atau konsep grammar.
2.  **Scaffolded learning:** materi bergerak dari pengenalan, contoh,
    latihan terbimbing, hingga praktik mandiri.
3.  **Practice over passive reading:** setiap materi inti harus disertai
    latihan.
4.  **Actionable feedback:** feedback menjelaskan kesalahan, alasan, dan
    contoh perbaikan.
5.  **Small daily progress:** aktivitas harian realistis dan dapat
    diselesaikan dalam sekitar 30 menit.
6.  **Visible progress:** pengguna dapat melihat apa yang telah
    dipelajari dan apa langkah berikutnya.
7.  **Honest functionality:** jangan menampilkan tombol atau fitur yang
    terlihat aktif tetapi belum berfungsi.

------------------------------------------------------------------------

## 4. Ruang Lingkup Fitur

### 4.1 Fitur MVP --- Wajib

  Fitur           Deskripsi
  --------------- -------------------------------------------------
  Dashboard       Ringkasan aktivitas dan rekomendasi belajar
  Learning Path   Urutan materi dan status penyelesaian
  Vocabulary      Kosakata, contoh kalimat, flashcard, dan review
  Grammar         Materi dasar, contoh, kuis, dan pembahasan
  Listening       Audio latihan dan comprehension quiz
  Speaking        Latihan berbicara terpandu berbasis prompt
  Writing         Latihan menyusun kalimat dan paragraf
  Reading         Bacaan pendek dan comprehension quiz
  Pronunciation   Contoh audio pelafalan dan latihan dasar
  Progress        Riwayat aktivitas dan hasil latihan
  Daily Plan      Rencana belajar harian sekitar 30 menit
  Responsive UI   Tampilan nyaman di desktop dan mobile

### 4.2 Fitur Setelah MVP

-   XP, streak, daily mission, dan achievement.
-   Personal vocabulary collection yang lebih lengkap.
-   Weekly learning report.
-   Dark mode.
-   AI writing feedback.
-   AI grammar coach dan vocabulary coach.
-   AI conversation partner.
-   Speech recognition dan evaluasi pronunciation.

Jangan mengimplementasikan fitur pasca-MVP sebelum alur inti MVP stabil.

------------------------------------------------------------------------

## 5. Detail Kebutuhan Fungsional

### 5.1 Dashboard

Dashboard adalah halaman utama setelah pengguna membuka aplikasi.

Informasi yang ditampilkan:

-   Sapaan pengguna.
-   Tanggal atau konteks hari ini.
-   Target belajar harian.
-   Tombol **Continue Learning**.
-   Materi yang direkomendasikan.
-   Ringkasan progress.
-   Aktivitas belajar terbaru.
-   Ringkasan skill yang dilatih.
-   Streak atau XP hanya jika mekanismenya sudah benar-benar berfungsi.

**Acceptance criteria:**

-   Dashboard menampilkan data dari sumber penyimpanan aplikasi, bukan
    angka dekoratif permanen.
-   Pengguna dapat melanjutkan materi terakhir.
-   Kondisi pengguna baru memiliki empty state dan arahan untuk memulai.
-   Komponen dashboard responsif.

### 5.2 Learning Path

Learning Path menampilkan urutan materi berdasarkan level dan prasyarat.

Setiap lesson memiliki:

-   Judul.
-   Level.
-   Skill atau kategori.
-   Deskripsi singkat.
-   Estimasi durasi.
-   Status: locked, available, in progress, atau completed.
-   Tombol untuk memulai atau melanjutkan.

**Acceptance criteria:**

-   Pengguna memahami materi mana yang harus dikerjakan berikutnya.
-   Status berubah setelah lesson diselesaikan.
-   Materi terkunci hanya jika ada prasyarat yang jelas.
-   Progress tetap tersedia setelah halaman dimuat ulang.

### 5.3 Vocabulary Mastery

Setiap item kosakata setidaknya memiliki:

-   Word.
-   Part of speech jika relevan.
-   Arti Bahasa Indonesia.
-   Contoh kalimat bahasa Inggris.
-   Terjemahan contoh.
-   Audio pelafalan jika aset tersedia.
-   Kategori dan level.
-   Status penguasaan pengguna.

Interaksi:

-   Membuka detail kata.
-   Menandai kata untuk dipelajari.
-   Menandai kata sudah dikuasai.
-   Mengikuti flashcard atau quiz.
-   Mengulang kata yang belum dikuasai.

Gunakan mekanisme review sederhana pada MVP. Jangan mengklaim
menggunakan spaced repetition adaptif sebelum algoritmanya
diimplementasikan.

### 5.4 Grammar Academy

Materi awal yang disarankan:

1.  Alphabet dan basic expressions.
2.  Subject pronouns.
3.  To be: am, is, are.
4.  Nouns dan articles.
5.  Singular dan plural.
6.  Basic adjectives.
7.  Simple sentence structure.
8.  Present simple.
9.  Negatives dan questions.
10. Basic prepositions.
11. Present continuous.
12. Simple past sebagai materi lanjutan A1.

Setiap lesson harus berisi:

-   Learning objective.
-   Penjelasan singkat dalam Bahasa Indonesia.
-   Pola atau rumus bila relevan.
-   Contoh benar.
-   Contoh kesalahan umum.
-   Latihan bertahap.
-   Feedback dan pembahasan.

**Acceptance criteria:**

-   Materi dapat dibaca dengan jelas.
-   Quiz memiliki jawaban benar yang terdefinisi.
-   Setelah menjawab, pengguna menerima hasil dan penjelasan.
-   Skor dan status penyelesaian tercatat.

### 5.5 Listening Lab

Setiap latihan listening memiliki:

-   Judul dan level.
-   Tujuan latihan.
-   Audio yang dapat diputar, dijeda, dan diulang.
-   Pertanyaan pemahaman.
-   Pilihan jawaban atau isian.
-   Transcript yang dapat dibuka setelah pengguna mencoba menjawab.
-   Feedback dan skor.

Gunakan audio yang memiliki izin penggunaan jelas atau audio buatan
sendiri. Jangan mengandalkan URL audio yang tidak diverifikasi.

**Acceptance criteria:**

-   Kontrol audio berfungsi.
-   Pengguna dapat mengulang audio.
-   Transcript tidak menghalangi latihan; secara default dapat
    disembunyikan sampai percobaan dilakukan.
-   Skor latihan tersimpan.

### 5.6 Speaking Room

Untuk MVP, mulai dari latihan terpandu tanpa AI voice conversation.

Jenis latihan awal:

-   Repeat after listening.
-   Read aloud.
-   Self-introduction.
-   Answer a simple question.
-   Guided dialogue.
-   Role-play dengan prompt.

Setiap latihan menyediakan:

-   Situasi atau topik.
-   Contoh ungkapan.
-   Instruksi dalam Bahasa Indonesia.
-   Prompt untuk dijawab.
-   Contoh jawaban yang dapat dibuka setelah mencoba.
-   Checklist evaluasi mandiri.

Jika browser mendukung dan pengguna memberikan izin, fitur rekaman suara
dapat ditambahkan sebagai peningkatan. Jangan menjanjikan penilaian
pronunciation otomatis tanpa teknologi evaluasi yang benar-benar
tersedia.

### 5.7 Writing Studio

Latihan bertahap:

1.  Melengkapi kalimat.
2.  Menyusun kata menjadi kalimat.
3.  Menulis kalimat sederhana.
4.  Menulis paragraf pendek.
5.  Menulis jurnal harian.
6.  Menulis email sederhana.

Setiap task memiliki instruksi, batas atau target tulisan yang sesuai
level, dan contoh jawaban yang dapat dibuka setelah pengguna mencoba.

Feedback MVP dapat berbasis aturan atau kunci jawaban untuk latihan
tertutup. Untuk tugas terbuka, sediakan checklist evaluasi mandiri. AI
correction ditambahkan setelah integrasi AI tersedia.

Data tulisan dapat disimpan agar pengguna bisa melihat riwayat dan
melakukan revisi.

### 5.8 Reading Corner

Konten awal:

-   Kata dan frasa dasar.
-   Dialog pendek.
-   Deskripsi diri dan keluarga.
-   Rutinitas harian.
-   Teks sederhana tentang tempat dan aktivitas.

Setiap bacaan dilengkapi:

-   Level.
-   Tujuan membaca.
-   Teks.
-   Kosakata penting.
-   Pertanyaan pemahaman.
-   Pembahasan jawaban.

### 5.9 Pronunciation Lab

MVP menyediakan:

-   Audio contoh kata atau frasa.
-   Perbedaan bunyi yang sering membingungkan.
-   Syllable awareness.
-   Word stress dasar.
-   Latihan mendengarkan dan menirukan.

Jangan menampilkan skor akurasi pengucapan otomatis jika belum ada
speech evaluation yang valid.

### 5.10 Progress Tracking

Catat sekurang-kurangnya:

-   Lesson yang selesai.
-   Skor quiz.
-   Kosakata yang dipelajari.
-   Aktivitas per skill.
-   Waktu atau sesi belajar jika dapat diukur secara andal.
-   Tulisan yang disimpan.
-   Tanggal aktivitas.

Tampilkan ringkasan sederhana, misalnya jumlah lesson selesai dan hasil
latihan terbaru. Jangan membuat grafik dengan data dummy yang
seolah-olah merupakan progress nyata.

### 5.11 Daily Learning Plan

Target default adalah 30 menit per hari. Rekomendasi pembagian awal:

  Aktivitas                     Durasi
  --------------------- --------------
  Vocabulary review            5 menit
  Grammar/core lesson          7 menit
  Listening                    6 menit
  Speaking                     7 menit
  Writing                      5 menit
  **Total**               **30 menit**

Jadwal bersifat fleksibel dan dapat diubah. Reading dan pronunciation
tetap memiliki tempat dalam rotasi materi mingguan.

------------------------------------------------------------------------

## 6. User Flow

### 6.1 First Visit

1.  Pengguna membuka aplikasi.
2.  Pengguna melihat dashboard atau halaman pengenalan.
3.  Pengguna memilih mulai belajar.
4.  Aplikasi menampilkan profil belajar sederhana.
5.  Pengguna mengonfirmasi bahwa ia memulai dari level pemula.
6.  Aplikasi mengarahkan ke Pre-A1 atau materi pengenalan.
7.  Pengguna memulai lesson pertama.

Untuk MVP personal, autentikasi tidak wajib. Jangan menambahkan proses
registrasi yang tidak dibutuhkan. Arsitektur boleh disiapkan agar
autentikasi dapat ditambahkan kemudian.

### 6.2 Daily Learning

1.  Pengguna membuka dashboard.
2.  Pengguna melihat target dan rekomendasi hari ini.
3.  Pengguna melanjutkan lesson.
4.  Pengguna membaca atau mendengarkan materi.
5.  Pengguna mengerjakan latihan.
6.  Aplikasi menampilkan feedback.
7.  Hasil tersimpan.
8.  Dashboard memperbarui progress.

### 6.3 Returning User

1.  Pengguna membuka aplikasi.
2.  Aplikasi memuat progress yang tersimpan.
3.  Pengguna melanjutkan aktivitas terakhir atau memilih modul.
4.  Pengguna menyelesaikan latihan.
5.  Aplikasi menyimpan hasil terbaru.

------------------------------------------------------------------------

## 7. Sitemap dan Navigasi

### Main Navigation

-   Dashboard
-   Learning Path
-   Vocabulary
-   Grammar
-   Listening
-   Speaking
-   Writing
-   Reading
-   Pronunciation
-   Progress

### Secondary Navigation

-   Settings
-   About LingoPath
-   Help / Learning Guide

Gunakan sidebar pada desktop dan navigasi yang sesuai untuk layar
mobile. Navigasi harus konsisten di seluruh halaman.

------------------------------------------------------------------------

## 8. UI/UX dan Design Direction

### 8.1 Visual Direction

Gaya: modern learning SaaS, minimalis, ramah pemula, rapi, dan
profesional.

Arah warna:

-   Primary: deep navy.
-   Accent: violet atau indigo.
-   Background: warm white.
-   Surface: putih atau neutral gray.
-   Success/warning/error: warna semantik yang konsisten.

Typography: Inter atau Plus Jakarta Sans.

Gunakan: - Spacing yang konsisten. - Hierarki tipografi yang jelas. -
Card yang tidak berlebihan. - Border dan shadow yang halus. - Ikon
konsisten. - Empty, loading, success, dan error states. - Kontras dan
ukuran teks yang mudah dibaca.

### 8.2 Responsive Design

Prioritaskan desktop untuk dashboard dan pengembangan awal, tetapi
seluruh halaman wajib responsif pada tablet dan ponsel.

### 8.3 UX Requirements

-   Pengguna selalu mengetahui posisi dan langkah berikutnya.
-   Instruksi menggunakan bahasa sederhana.
-   Hindari terlalu banyak informasi dalam satu layar.
-   Feedback harus spesifik dan membantu.
-   Jangan menggunakan tombol dekoratif yang tidak memiliki aksi.

------------------------------------------------------------------------

## 9. Technical Requirements

### 9.1 Technology Stack

  Area                  Teknologi
  --------------------- ---------------------------------------
  Framework             Next.js dengan App Router
  Language              TypeScript
  Styling               Tailwind CSS
  UI Components         shadcn/ui bila diperlukan
  Icons                 Lucide React
  Initial persistence   localStorage melalui utility terpusat
  Future database       Supabase / PostgreSQL
  Version control       Git dan GitHub
  Future deployment     Vercel

Gunakan versi stabil yang kompatibel pada saat implementasi. Jangan
memasang dependency tambahan tanpa alasan yang jelas.

### 9.2 Architecture Principles

-   Gunakan struktur komponen yang reusable.
-   Pisahkan data konten dari komponen UI.
-   Pisahkan business logic dari tampilan.
-   Gunakan TypeScript types untuk model data.
-   Buat utility penyimpanan terpusat.
-   Tangani kondisi data kosong dan error.
-   Hindari duplikasi kode.
-   Jangan menyimpan secret atau API key di client-side.
-   Jangan menambahkan backend terpisah sebelum dibutuhkan.

### 9.3 Suggested Folder Structure

Struktur dapat disesuaikan oleh implementer, tetapi pertahankan
pemisahan tanggung jawab seperti berikut:

``` text
lingopath/
├── public/
│   ├── images/
│   └── audio/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── dashboard/
│   │   ├── vocabulary/
│   │   ├── grammar/
│   │   ├── listening/
│   │   ├── speaking/
│   │   ├── writing/
│   │   ├── reading/
│   │   ├── pronunciation/
│   │   └── progress/
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── learning/
│   │   └── ui/
│   ├── data/
│   │   ├── vocabulary/
│   │   ├── grammar/
│   │   └── lessons/
│   ├── lib/
│   │   ├── storage/
│   │   └── utils/
│   └── types/
└── ...
```

### 9.4 Data Persistence

Pada MVP, gunakan localStorage untuk menyimpan progress personal.

Buat satu lapisan abstraction agar komponen tidak mengakses localStorage
secara tersebar. Pastikan penggunaan localStorage aman pada Next.js:
akses hanya di sisi browser, bukan saat server rendering.

Data minimum: - lesson completion. - quiz attempts dan scores. -
vocabulary status. - learning activity. - writing drafts.

Berikan penanganan jika data belum tersedia atau format data lama tidak
kompatibel.

### 9.5 Future Supabase Integration

Supabase dapat digunakan pada fase berikutnya untuk: - Authentication. -
User profile. - Learning progress. - Vocabulary records. - Writing
history.

Integrasi ini bukan syarat untuk MVP personal.

------------------------------------------------------------------------

## 10. Non-Functional Requirements

### Performance

-   Navigasi terasa responsif.
-   Hindari library besar yang tidak diperlukan.
-   Optimalkan gambar dan audio.
-   Hindari rendering ulang yang tidak perlu.

### Reliability

-   Progress tidak hilang saat halaman dimuat ulang.
-   Setiap interaksi memiliki hasil yang jelas.
-   Error ditangani dengan pesan yang dapat dipahami.

### Security and Privacy

-   Jangan menaruh API key atau secret di frontend.
-   Jangan meminta izin mikrofon tanpa kebutuhan dan penjelasan.
-   Jika rekaman suara disimpan, jelaskan tujuan dan minta persetujuan.
-   Data personal tidak boleh dikirim ke layanan eksternal tanpa
    kebutuhan yang jelas.

### Accessibility

-   Navigasi keyboard.
-   Label yang jelas untuk kontrol.
-   Kontras warna memadai.
-   Audio memiliki dukungan teks/transkrip yang relevan.
-   Form memiliki pesan validasi yang jelas.

------------------------------------------------------------------------

## 11. Acceptance Criteria MVP

MVP dapat dinyatakan selesai apabila:

1.  Aplikasi dapat dijalankan secara lokal tanpa error kritis.
2.  Dashboard dapat dibuka dan menampilkan kondisi pengguna baru.
3.  Navigasi menuju seluruh modul utama berfungsi.
4.  Learning Path menampilkan materi dan statusnya.
5.  Vocabulary dapat dipelajari dan statusnya disimpan.
6.  Grammar lesson dan quiz dapat diselesaikan.
7.  Listening audio dapat diputar dan quiz dapat dikerjakan.
8.  Speaking menyediakan latihan terpandu yang dapat digunakan.
9.  Writing menyediakan latihan dan penyimpanan draft.
10. Reading menyediakan bacaan dan comprehension quiz.
11. Pronunciation menyediakan contoh audio yang berfungsi.
12. Progress diperbarui berdasarkan aktivitas nyata.
13. Data lokal tetap tersedia setelah reload.
14. Tampilan responsif pada desktop dan mobile.
15. Tidak ada tombol utama yang tidak berfungsi.
16. Tidak ada angka progress palsu yang disajikan sebagai data pengguna.

------------------------------------------------------------------------

## 12. Development Roadmap

### Phase 1 --- Foundation and Design

-   Inisialisasi project Next.js.
-   Tetapkan design tokens.
-   Buat typography dan komponen dasar.
-   Buat layout dan navigasi.
-   Buat dashboard.

### Phase 2 --- Learning Core

-   Learning Path.
-   Vocabulary.
-   Grammar.
-   Reading.
-   Listening.
-   Speaking exercises.
-   Writing exercises.
-   Pronunciation basics.

### Phase 3 --- Persistence and Progress

-   Data model.
-   Local storage utility.
-   Penyimpanan hasil quiz.
-   Penyimpanan lesson completion.
-   Progress dashboard.
-   Writing drafts.

### Phase 4 --- Polish and Testing

-   Responsive refinement.
-   Accessibility review.
-   Empty/loading/error states.
-   Functional testing.
-   Perbaikan bug.
-   Konten dan UX refinement.

### Phase 5 --- Optional Enhancements

-   Gamification.
-   Supabase.
-   AI writing feedback.
-   AI tutor.
-   Voice interaction.
-   Deployment.

------------------------------------------------------------------------

## 13. Definition of Done

Setiap fitur dianggap selesai jika:

-   UI mengikuti design system.
-   Alur utama berfungsi.
-   Data yang relevan tersimpan.
-   Loading, empty, dan error state ditangani.
-   Tidak ada error kritis pada browser console.
-   Responsif pada ukuran layar utama.
-   Acceptance criteria fitur terpenuhi.
-   Tidak ada data dummy yang disamarkan sebagai hasil nyata.

------------------------------------------------------------------------

## 14. Instruksi Implementasi untuk AI Coding Agent

Gunakan bagian ini sebagai pedoman wajib ketika mengimplementasikan
LingoPath.

1.  Baca seluruh PRD sebelum mengubah atau membuat file.
2.  Periksa struktur project dan package yang sudah tersedia sebelum
    memasang dependency.
3.  Jangan mengganti teknologi utama tanpa alasan teknis dan persetujuan
    pengguna.
4.  Implementasikan secara bertahap, bukan menghasilkan semua fitur
    sekaligus tanpa pengujian.
5.  Mulai dari design system, application shell, navigasi, dan
    dashboard.
6.  Setelah fondasi stabil, lanjutkan modul pembelajaran satu per satu.
7.  Gunakan konten pembelajaran yang benar, konsisten, dan sesuai level.
    Jangan mengisi aplikasi dengan lorem ipsum sebagai konten final.
8.  Jangan membuat tombol, grafik, skor, atau fitur palsu.
9.  Jika suatu fitur belum diimplementasikan, tampilkan status yang
    jujur atau jangan tampilkan sebagai fitur aktif.
10. Gunakan komponen reusable dan TypeScript yang jelas.
11. Pastikan data persistence berjalan setelah reload.
12. Jalankan lint dan build checks setelah perubahan penting.
13. Perbaiki error sebelum melanjutkan ke fase berikutnya.
14. Jangan mengintegrasikan layanan berbayar atau API eksternal tanpa
    persetujuan pengguna.
15. Berikan ringkasan file yang dibuat/diubah, fitur yang selesai, cara
    menjalankan aplikasi, hasil pengujian, dan pekerjaan yang belum
    selesai.

### Urutan Implementasi Pertama

**Sprint 1: Design Foundation** - Design tokens dan global styles. -
Typography. - Button, card, badge, progress bar, dan form components. -
Responsive sidebar dan header. - Application shell.

**Sprint 2: Dashboard** - Welcome section. - Daily learning target. -
Continue learning. - Learning path preview. - Skill progress. - Recent
activity. - Empty state untuk pengguna baru.

**Sprint 3: Learning Path and Vocabulary** - Struktur lesson. -
Vocabulary list. - Vocabulary detail. - Flashcard interaction. - Local
progress persistence.

**Sprint 4: Grammar and Exercises** - Grammar lesson. - Quiz. -
Feedback. - Score persistence.

Sprint berikutnya melanjutkan Reading, Listening, Speaking, Writing,
Pronunciation, dan Progress.

------------------------------------------------------------------------

## 15. Product Success Definition

LingoPath berhasil sebagai learning project apabila pengguna dapat
menjalankan rutinitas belajar yang nyata dari satu aplikasi,
menyelesaikan materi dasar, mengerjakan latihan, menyimpan hasil, dan
melihat perkembangan.

Keberhasilan project tidak hanya dinilai dari tampilan visual, tetapi
dari kualitas pengalaman belajar, keandalan fungsi, dan pemahaman
developer terhadap struktur aplikasi.

**Prinsip produk:**

> Build a learning experience, not just a collection of features.

**End of LingoPath PRD v1.1**
