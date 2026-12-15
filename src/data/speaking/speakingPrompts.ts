import type { SpeakingPrompt } from "@/types/learning";

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: "speak-1-repeat",
    order: 1,
    type: "repeat_after_listening",
    typeLabel: "Repeat After Listening",
    title: "Menirukan Sapaan Dasar",
    level: "Pre-A1",
    estimatedMinutes: 5,
    situation: "Menyapa orang yang baru Anda temui dengan intonasi ramah.",
    instruction:
      "Putar baris audio di Shadowing Deck terlebih dahulu, lalu tirukan setiap kalimat dengan suara lantang dan jelas sebanyak 2–3 kali.",
    pronunciationTip:
      "Pada 'thank you', tempelkan ujung lidah ringan di antara gigi atas-bawah (/θ/), jangan dibaca 'tengkyu' keras. Naikkan sedikit nada di akhir pertanyaan 'How are you today?'.",
    keyTargetWords: ["hello", "good morning", "how are you", "fine", "thank you"],
    usefulExpressions: [
      { english: "Hello! Good morning.", indonesian: "Halo! Selamat pagi." },
      { english: "How are you today?", indonesian: "Bagaimana kabarmu hari ini?" },
      { english: "I am fine, thank you.", indonesian: "Saya baik, terima kasih." },
    ],
    shadowingLines: [
      {
        english: "Hello! Good morning.",
        indonesian: "Halo! Selamat pagi.",
        focus: "Huruf 'r' pada 'morning' halus, tidak perlu digetarkan keras.",
      },
      {
        english: "How are you today?",
        indonesian: "Bagaimana kabarmu hari ini?",
        focus: "Tekan kata 'today' dengan intonasi ramah.",
      },
      {
        english: "I am fine, thank you.",
        indonesian: "Saya baik, terima kasih.",
        focus: "Bunyi 'f' pada 'fine' dan 'th' ringan pada 'thank'.",
      },
    ],
    promptQuestion:
      "Ucapkan rangkaian sapaan: 'Hello! Good morning. How are you today? I am fine, thank you.'",
    sampleAnswer:
      "Hello! Good morning. How are you today? I am fine, thank you.",
    sampleTranslation:
      "Halo! Selamat pagi. Bagaimana kabarmu hari ini? Saya baik, terima kasih.",
    followUpQuestion:
      "Coba ganti 'Good morning' dengan sapaan sore ('Good afternoon') atau malam ('Good evening') tanpa melihat teks!",
    selfChecklist: [
      "Mengucapkan kalimat dengan suara jelas (bukan hanya membaca di dalam hati).",
      "Kata 'thank you' dan 'morning' terdengar jelas.",
      "Mengucapkan dengan tempo tenang tanpa terburu-buru.",
    ],
  },
  {
    id: "speak-2-read-aloud",
    order: 2,
    type: "read_aloud",
    typeLabel: "Read Aloud",
    title: "Membaca Nyaring Paragraf Pendek",
    level: "Pre-A1",
    estimatedMinutes: 6,
    situation: "Melatih kelancaran lidah dan jeda napas di setiap tanda titik.",
    instruction:
      "Baca teks pendek berikut dengan lantang. Berhentilah sejenak setiap kali bertemu tanda titik.",
    pronunciationTip:
      "Bunyikan akhiran '-s' pada 'words' (/z/) dan jangan membaca 'happy' dengan huruf 'e' keras — buka rahang sedikit (/ˈhæpi/).",
    keyTargetWords: ["my name", "from indonesia", "study english", "every day", "happy"],
    usefulExpressions: [
      { english: "I live in Indonesia.", indonesian: "Saya tinggal di Indonesia." },
      { english: "Every morning, I drink water.", indonesian: "Setiap pagi, saya minum air." },
    ],
    shadowingLines: [
      {
        english: "My name is Dimas. I am from Indonesia.",
        indonesian: "Nama saya Dimas. Saya berasal dari Indonesia.",
        focus: "Beri jeda napas singkat setelah kata 'Dimas'.",
      },
      {
        english: "I study English every day.",
        indonesian: "Saya belajar bahasa Inggris setiap hari.",
        focus: "Bunyikan /ʃ/ ('sy') lembut di akhir kata 'English'.",
      },
      {
        english: "I am happy to learn new words.",
        indonesian: "Saya senang mempelajari kata-kata baru.",
        focus: "Jaga akhiran '-s' pada 'words' tetap terdengar.",
      },
    ],
    promptQuestion:
      "Bacalah dengan lantang: 'My name is Dimas. I am from Indonesia. I study English every day. I am happy to learn new words.'",
    sampleAnswer:
      "My name is Dimas. I am from Indonesia. I study English every day. I am happy to learn new words.",
    sampleTranslation:
      "Nama saya Dimas. Saya berasal dari Indonesia. Saya belajar bahasa Inggris setiap hari. Saya senang mempelajari kata-kata baru.",
    followUpQuestion:
      "Ulangi paragraf di atas sambil mengganti nama 'Dimas' dengan nama Anda sendiri!",
    selfChecklist: [
      "Berhenti sejenak di setiap tanda titik.",
      "Kata 'English' dan 'happy' diucapkan dengan mantap.",
      "Mencoba mengulang minimal dua kali agar lebih lancar.",
    ],
  },
  {
    id: "speak-3-self-intro",
    order: 3,
    type: "self_introduction",
    typeLabel: "Self-Introduction",
    title: "Memperkenalkan Diri Sendiri",
    level: "Pre-A1",
    estimatedMinutes: 7,
    situation: "Perkenalan diri di hari pertama kelas atau pertemuan baru.",
    instruction:
      "Perkenalkan diri Anda menggunakan informasi nyata: nama, kota asal, dan pekerjaan atau status Anda saat ini.",
    pronunciationTip:
      "Jangan lupa pasang 'to be' ('I am ...', 'My name is ...'). Hubungkan ringan 'an office' seperti 'an-office' agar terdengar mengalir.",
    keyTargetWords: ["my name is", "i am from", "i am", "english"],
    usefulExpressions: [
      { english: "Hello, my name is [Nama].", indonesian: "Halo, nama saya [Nama]." },
      { english: "I am from [Kota].", indonesian: "Saya berasal dari [Kota]." },
      {
        english: "I work as a [Profesi] / I am a student.",
        indonesian: "Saya bekerja sebagai... / Saya seorang pelajar.",
      },
    ],
    shadowingLines: [
      {
        english: "Hello, my name is Rina.",
        indonesian: "Halo, nama saya Rina.",
      },
      {
        english: "I am from Bandung, Indonesia.",
        indonesian: "Saya berasal dari Bandung, Indonesia.",
      },
      {
        english: "I am an office worker, and I am learning English.",
        indonesian: "Saya karyawan kantor, dan saya sedang belajar bahasa Inggris.",
        focus: "Sertakan artikel 'an' sebelum 'office worker'.",
      },
    ],
    promptQuestion:
      "Silakan perkenalkan diri Anda dalam 3 kalimat bahasa Inggris!",
    sampleAnswer:
      "Hello, my name is Rina. I am from Bandung, Indonesia. I am an office worker, and I am learning English.",
    sampleTranslation:
      "Halo, nama saya Rina. Saya berasal dari Bandung, Indonesia. Saya karyawan kantor, dan saya sedang belajar bahasa Inggris.",
    followUpQuestion:
      "Tambahkan satu kalimat tentang hobi Anda ('In my free time, I like...') atau alasan belajar bahasa Inggris!",
    selfChecklist: [
      "Menyebutkan nama dengan 'My name is...' atau 'I am...'.",
      "Menyebutkan kota asal dengan 'I am from...'.",
      "Berbicara tanpa membaca teks secara penuh pada percobaan kedua.",
    ],
  },
  {
    id: "speak-4-answer-question",
    order: 4,
    type: "answer_question",
    typeLabel: "Answer a Simple Question",
    title: "Menjawab Pertanyaan Rutinitas",
    level: "A1",
    estimatedMinutes: 7,
    situation: "Teman Anda bertanya tentang kebiasaan pagi hari Anda.",
    instruction:
      "Dengarkan atau baca pertanyaan di bawah, lalu jawab dengan kalimat lengkap (minimal 2 kalimat), bukan hanya satu kata.",
    pronunciationTip:
      "Perhatikan tidak menambahkan 'am' sebelum kata kerja aksi ('I wake up', bukan 'I am wake up'). Pada kata 'usually' (/ˈjuːʒuəli/), bunyinya mengalir seperti 'yu-zhu-e-li'.",
    keyTargetWords: ["usually", "wake up", "after that", "breakfast"],
    usefulExpressions: [
      { english: "I usually wake up at...", indonesian: "Saya biasanya bangun pukul..." },
      { english: "After that, I...", indonesian: "Setelah itu, saya..." },
    ],
    shadowingLines: [
      {
        english: "I usually wake up at six o'clock.",
        indonesian: "Saya biasanya bangun pukul enam.",
        focus: "Sambungkan bunyi 'wake-up' secara halus.",
      },
      {
        english: "After that, I take a shower, drink tea, and eat a simple breakfast.",
        indonesian: "Setelah itu, saya mandi, minum teh, dan sarapan sederhana.",
        focus: "Beri jeda koma ringan di setiap kegiatan.",
      },
    ],
    promptQuestion:
      "Question: What do you usually do in the morning before you start your day?",
    sampleAnswer:
      "I usually wake up at six o'clock. After that, I take a shower, drink tea, and eat a simple breakfast.",
    sampleTranslation:
      "Saya biasanya bangun pukul enam. Setelah itu, saya mandi, minum teh, dan sarapan sederhana.",
    followUpQuestion:
      "Bagaimana dengan akhir pekan? Apakah Anda bangun lebih siang ('On weekends, I usually...')?",
    selfChecklist: [
      "Menjawab dengan kalimat lengkap (mengandung subjek + kata kerja).",
      "Menyebutkan minimal dua kegiatan pagi hari.",
      "Menggunakan kata penghubung sederhana seperti 'after that' atau 'and'.",
    ],
  },
  {
    id: "speak-5-guided-dialogue",
    order: 5,
    type: "guided_dialogue",
    typeLabel: "Guided Dialogue",
    title: "Dialog Terpandu: Bertemu Rekan Kerja",
    level: "A1",
    estimatedMinutes: 8,
    situation: "Anda bertemu rekan baru di kantor pada jam istirahat siang.",
    instruction:
      "Ikuti bagian Anda [Anda] dalam dialog berikut dengan suara lantang setelah mendengar atau membaca bagian [Rekan].",
    pronunciationTip:
      "Pada pertanyaan WH- seperti 'What is your name?', nada kalimat biasanya turun lembut di akhir, bukan melengking tinggi seperti pertanyaan Yes/No.",
    keyTargetWords: ["yes", "new here", "my name", "nice to meet you", "what is your name"],
    usefulExpressions: [
      { english: "Yes, I am new here.", indonesian: "Ya, saya baru di sini." },
      { english: "Nice to meet you too!", indonesian: "Senang bertemu denganmu juga!" },
    ],
    shadowingLines: [
      {
        english: "Hi! Yes, I am new here.",
        indonesian: "Hai! Ya, saya baru di sini.",
      },
      {
        english: "My name is Bagas. Nice to meet you!",
        indonesian: "Nama saya Bagas. Senang bertemu denganmu!",
      },
      {
        english: "What is your name?",
        indonesian: "Siapa namamu?",
      },
    ],
    promptQuestion:
      "[Rekan]: 'Hi! Are you new in this office? What is your name?' -> [Anda]: (Jawab ya, sebutkan nama Anda, dan tanyakan balik namanya!)",
    sampleAnswer:
      "Hi! Yes, I am new here. My name is Bagas. Nice to meet you! What is your name?",
    sampleTranslation:
      "Hai! Ya, saya baru di sini. Nama saya Bagas. Senang bertemu denganmu! Siapa namamu?",
    followUpQuestion:
      "Jika rekan itu menjawab namanya, balaslah dengan bertanya departemen atau lama ia bekerja di kantor tersebut!",
    selfChecklist: [
      "Menjawab pertanyaan dengan ramah.",
      "Menyebutkan nama diri dengan jelas.",
      "Mengajukan pertanyaan balik 'What is your name?' dengan intonasi bertanya.",
    ],
  },
  {
    id: "speak-6-role-play",
    order: 6,
    type: "role_play",
    typeLabel: "Role-Play",
    title: "Role-Play: Memesan Makanan",
    level: "A1",
    estimatedMinutes: 8,
    situation: "Anda berada di sebuah kafe dan ingin memesan minuman serta makanan ringan dengan sopan.",
    instruction:
      "Bayangkan Anda sedang berbicara langsung dengan kasir. Ucapkan pesanan Anda lengkap dengan kata 'please' dan 'thank you'.",
    pronunciationTip:
      "Pada kata 'coffee' (/ˈkɔːfi/) hindari bunyi /p/ ('kopi'). Pastikan juga 'cup' dibaca pendek /kʌp/ dan 'sandwich' jelas di akhir.",
    keyTargetWords: ["good afternoon", "can i have", "please", "how much", "thank you"],
    usefulExpressions: [
      { english: "Can I have..., please?", indonesian: "Bolehkah saya pesan..., tolong?" },
      { english: "How much is it?", indonesian: "Berapa harganya?" },
      { english: "Thank you very much.", indonesian: "Terima kasih banyak." },
    ],
    shadowingLines: [
      {
        english: "Good afternoon! Can I have one cup of hot coffee and one sandwich, please?",
        indonesian: "Selamat siang! Bolehkah saya pesan satu cangkir kopi panas dan satu sandwich?",
        focus: "Sertakan 'please' di ujung permintaan agar terdengar ramah.",
      },
      {
        english: "How much is it? Thank you.",
        indonesian: "Berapa harganya? Terima kasih.",
      },
    ],
    promptQuestion:
      "[Kasir]: 'Good afternoon! What would you like to order today?' -> [Anda]: (Pesan satu minuman, satu makanan, dan tanyakan harganya!)",
    sampleAnswer:
      "Good afternoon! Can I have one cup of hot coffee and one sandwich, please? How much is it? Thank you.",
    sampleTranslation:
      "Selamat siang! Bolehkah saya pesan satu cangkir kopi panas dan satu sandwich? Berapa harganya? Terima kasih.",
    followUpQuestion:
      "Kasir bertanya: 'For here or to go?' (Makan di sini atau dibungkus?) — ucapkan jawaban Anda!",
    selfChecklist: [
      "Menggunakan ungkapan sopan ('please' dan 'thank you').",
      "Menyebutkan jumlah dan item pesanan dengan jelas.",
      "Menanyakan harga dengan 'How much is it?'.",
    ],
  },
  {
    id: "speak-7-a2-storytelling",
    order: 7,
    type: "answer_question",
    typeLabel: "Past Storytelling (A2)",
    title: "Menceritakan Perjalanan Terakhir",
    level: "A2",
    estimatedMinutes: 8,
    situation: "Teman Anda bertanya ke mana Anda pergi pada liburan atau akhir pekan terakhir.",
    instruction:
      "Ceritakan secara singkat tempat yang Anda kunjungi, dengan siapa Anda pergi, dan satu hal berkesan menggunakan bentuk lampau.",
    pronunciationTip:
      "Perhatikan bunyi akhiran '-ed' bentuk lampau! 'Walked' berbunyi akhiran /t/ ('walkt'), sedangkan 'tried' dan 'enjoyed' berbunyi /d/ lembut tanpa suku kata tambahan 'ed'.",
    keyTargetWords: ["last weekend", "went", "first", "then", "because"],
    usefulExpressions: [
      { english: "Last month, I went to...", indonesian: "Bulan lalu, saya pergi ke..." },
      { english: "It was a great experience because...", indonesian: "Itu pengalaman yang luar biasa karena..." },
    ],
    shadowingLines: [
      {
        english: "Last weekend, I went to a quiet park in Bogor with my family.",
        indonesian: "Akhir pekan lalu saya pergi ke taman yang tenang di Bogor bersama keluarga.",
      },
      {
        english: "First, we walked around the garden, and then we tried affordable local snacks.",
        indonesian: "Pertama kami berjalan keliling taman, lalu mencoba jajanan lokal yang terjangkau.",
        focus: "Bunyikan 'walked' (/t/) dan 'tried' (/d/) dengan tegas namun ringkas.",
      },
      {
        english: "I enjoyed it because the weather was cool and refreshing.",
        indonesian: "Saya menikmatinya karena cuacanya sejuk dan menyegarkan.",
      },
    ],
    promptQuestion:
      "Question: Where did you go on your last trip or weekend outing, and what did you enjoy most?",
    sampleAnswer:
      "Last weekend, I went to a quiet park in Bogor with my family. First, we walked around the garden, and then we tried affordable local snacks. I enjoyed it because the weather was cool and refreshing.",
    sampleTranslation:
      "Akhir pekan lalu saya pergi ke taman yang tenang di Bogor bersama keluarga. Pertama kami berjalan keliling taman, lalu mencoba jajanan lokal yang terjangkau. Saya menikmatinya karena cuacanya sejuk.",
    followUpQuestion:
      "Apakah Anda berencana mengunjungi tempat itu lagi suatu hari nanti ('Would you go back there again? Why?')?",
    selfChecklist: [
      "Menggunakan minimal tiga kata kerja bentuk lampau (went, walked, tried, enjoyed).",
      "Memakai kata penghubung urutan seperti 'first' dan 'then'.",
      "Menyebutkan alasan mengapa pengalaman itu berkesan.",
    ],
  },
  {
    id: "speak-8-b1-opinions",
    order: 8,
    type: "guided_dialogue",
    typeLabel: "Opinion & Discussion (B1)",
    title: "Menyampaikan Pendapat di Diskusi",
    level: "B1",
    estimatedMinutes: 9,
    situation: "Dalam diskusi tim, rekan Anda mengusulkan menghapus catatan belajar dan hanya menonton video.",
    instruction:
      "Tanggapi pendapat tersebut secara sopan dengan mengakui sisi baiknya terlebih dahulu, lalu sampaikan sudut pandang Anda.",
    pronunciationTip:
      "Beri jeda sepersekian detik setelah 'However' dan tekankan kata 'perspective' (/pərˈspektɪv/) di suku kata tengah agar terdengar berwibawa namun tetap ramah.",
    keyTargetWords: ["see your point", "however", "perspective", "because", "feedback"],
    usefulExpressions: [
      { english: "I see your point; however...", indonesian: "Saya mengerti maksud Anda; namun..." },
      {
        english: "From my perspective, active practice is essential.",
        indonesian: "Menurut sudut pandang saya, latihan aktif sangat penting.",
      },
    ],
    shadowingLines: [
      {
        english: "I see your point—videos are great for listening.",
        indonesian: "Saya mengerti maksud Anda—video sangat bagus untuk listening.",
      },
      {
        english: "However, from my perspective, watching alone is not enough",
        indonesian: "Namun menurut sudut pandang saya, menonton saja belum cukup",
        focus: "Berikan jeda halus setelah 'However'.",
      },
      {
        english: "because we also need to collaborate, speak aloud, and get feedback on our writing.",
        indonesian: "karena kita juga perlu berkolaborasi, berbicara lantang, dan mendapat umpan balik tulisan.",
      },
    ],
    promptQuestion:
      "Rekan: 'I think watching videos alone is enough to become fluent.' -> Berikan tanggapan diplomatis Anda!",
    sampleAnswer:
      "I see your point—videos are great for listening. However, from my perspective, watching alone is not enough because we also need to collaborate, speak aloud, and get feedback on our writing.",
    sampleTranslation:
      "Saya mengerti maksud Anda—video sangat bagus untuk listening. Namun menurut saya, menonton saja belum cukup karena kita juga perlu berbicara lantang dan mendapat umpan balik tulisan.",
    followUpQuestion:
      "Coba ajukan satu kompromi konkret: misalnya menggabungkan video 10 menit dengan praktik berbicara 10 menit!",
    selfChecklist: [
      "Mengakui poin lawan bicara dengan sopan sebelum berbeda pendapat.",
      "Memberikan minimal satu alasan logis yang mendukung pendapat Anda.",
      "Nada bicara tetap tenang dan kolaboratif.",
    ],
  },
  {
    id: "speak-9-b2-idiomatic-persuasion",
    order: 9,
    type: "role_play",
    typeLabel: "Persuasive Pitch (B2)",
    title: "Meyakinkan Tim Tanpa Jalan Pintas",
    level: "B2",
    estimatedMinutes: 10,
    situation: "Sebagian anggota tim tergoda mempercepat rilis proyek dengan melewatkan tahap pengujian.",
    instruction:
      "Yakinkan tim dalam 30–45 detik mengapa kualitas tidak boleh dikorbankan. Coba selipkan minimal satu idiom (misal 'cut corners' atau 'on the same page').",
    pronunciationTip:
      "Tekankan frasa kontras seperti 'yet' dan kata kunci 'cannot afford' serta 'twice as long' untuk memberi bobot persuasif pada argumen Anda.",
    keyTargetWords: ["deadline", "cut corners", "testing", "same page"],
    usefulExpressions: [
      { english: "We cannot afford to cut corners here.", indonesian: "Kita tidak boleh mengambil jalan pintas yang sembrono di sini." },
      { english: "Let's make sure we are on the same page.", indonesian: "Mari pastikan kita semua sepemahaman." },
    ],
    shadowingLines: [
      {
        english: "I understand we are eager to meet the deadline, yet we cannot afford to cut corners on testing.",
        indonesian: "Saya mengerti kita ingin mengejar tenggat, namun kita tidak bisa memangkas proses pengujian.",
      },
      {
        english: "If bugs get out of hand later, fixing them will take twice as long.",
        indonesian: "Jika bug lepas kendali nanti, memperbaikinya akan memakan waktu dua kali lipat.",
      },
      {
        english: "Let's bite the bullet, complete the final checks today, and keep everyone on the same page.",
        indonesian: "Mari hadapi tantangannya, selesaikan pengecekan akhir hari ini, dan jaga kesepahaman tim.",
      },
    ],
    promptQuestion:
      "Sampaikan argumen singkat Anda agar tim tetap melakukan pengujian penuh sebelum tenggat!",
    sampleAnswer:
      "I understand we are eager to meet the deadline, yet we cannot afford to cut corners on testing. If bugs get out of hand later, fixing them will take twice as long. Let's bite the bullet, complete the final checks today, and keep everyone on the same page.",
    sampleTranslation:
      "Saya mengerti kita ingin mengejar tenggat, namun kita tidak bisa memangkas proses pengujian. Jika bug lepas kendali nanti, memperbaikinya akan memakan waktu dua kali lipat.",
    followUpQuestion:
      "Bagaimana jika manajer tetap meminta rilis cepat? Tawarkan opsi rilis bertahap (*phased rollout*) untuk mengurangi risiko!",
    selfChecklist: [
      "Mengakui urgensi tenggat sebelum mengajukan argumen kualitas.",
      "Menggunakan minimal satu idiom B2 secara tepat konteks.",
      "Menyampaikan kesimpulan atau ajakan tindakan yang jelas.",
    ],
  },
  {
    id: "speak-10-c1-structured-briefing",
    order: 10,
    type: "answer_question",
    typeLabel: "Executive Briefing (C1)",
    title: "Paparan Strategis & Mitigasi Risiko",
    level: "C1",
    estimatedMinutes: 12,
    situation: "Anda diminta memberi briefing 1 menit kepada pimpinan mengenai risiko adopsi teknologi baru.",
    instruction:
      "Susun jawaban terstruktur: (1) konteks, (2) potensi risiko/ramifications, dan (3) solusi pragmatis untuk memitigasinya.",
    pronunciationTip:
      "Jaga kejelasan kata multi-suku kata seperti 'ubiquitous' (/juːˈbɪkwɪtəs/) dan 'ambiguity' (/ˌæmbɪˈɡjuːəti/) dengan memperlambat sedikit ritme pada kata kunci tersebut.",
    keyTargetWords: ["ubiquitous", "ramifications", "mitigate", "pragmatic", "review"],
    usefulExpressions: [
      { english: "To mitigate these ramifications, we propose...", indonesian: "Untuk memitigasi dampak lanjutan ini, kami mengusulkan..." },
      { english: "What matters most is a pragmatic rollout.", indonesian: "Yang terpenting adalah peluncuran yang pragmatis." },
    ],
    shadowingLines: [
      {
        english: "While automation tools have become ubiquitous, adopting them without clear governance carries significant ramifications.",
        indonesian: "Meskipun alat otomatisasi ada di mana-mana, adopsi tanpa tata kelola membawa dampak besar.",
        focus: "Tekankan kata 'governance' dan 'significant ramifications'.",
      },
      {
        english: "To mitigate errors and ambiguity, we should take a pragmatic approach:",
        indonesian: "Untuk memitigasi kesalahan dan ambiguitas, kita perlu pendekatan pragmatis:",
      },
      {
        english: "pilot the workflow on a small scope, corroborate outputs with human review, and train staff continuously.",
        indonesian: "uji coba alur kerja dalam lingkup kecil, verifikasi hasil dengan tinjauan manusia, dan latih staf secara berkala.",
      },
    ],
    promptQuestion:
      "Question: How should an organization adopt ubiquitous AI or automation tools responsibly?",
    sampleAnswer:
      "While automation tools have become ubiquitous, adopting them without clear governance carries significant ramifications. To mitigate errors and ambiguity, we should take a pragmatic approach: pilot the workflow on a small scope, corroborate outputs with human review, and train staff continuously.",
    sampleTranslation:
      "Meskipun alat otomatisasi ada di mana-mana, adopsi tanpa tata kelola membawa dampak besar. Untuk memitigasi kesalahan, kita perlu pendekatan pragmatis dengan uji coba bertahap dan tinjauan manusia.",
    followUpQuestion:
      "Ringkas rekomendasi Anda di atas menjadi 1 kalimat penutup (*executive takeaway*) untuk direksi!",
    selfChecklist: [
      "Struktur bicara runtut (konteks -> risiko -> solusi).",
      "Menggunakan bahasa berimbang (hedging) dan kosakata C1.",
      "Menjaga artikulasi tetap jelas pada kata multi-suku kata.",
    ],
  },
  {
    id: "speak-11-c2-nuanced-synthesis",
    order: 11,
    type: "answer_question",
    typeLabel: "Rhetorical Synthesis (C2)",
    title: "Sintesis Spontan Bernuansa Tinggi",
    level: "C2",
    estimatedMinutes: 12,
    situation: "Dalam forum panel tingkat mahir, moderator menanyakan makna penguasaan bahasa sejati di era serba cepat.",
    instruction:
      "Jawab secara spontan dengan menggabungkan sudut pandang berlawanan, menjaga tempo penuh kendali, serta memilih kata yang presisi.",
    pronunciationTip:
      "Manfaatkan jeda retoris sebelum kata kontras ('Yet...') dan setelah tanda titik dua ('double-edged sword:') agar pendengar mencerna nuansa gagasan Anda.",
    keyTargetWords: ["ostensibly", "obsolete", "double-edged sword", "subtext", "trust"],
    usefulExpressions: [
      { english: "Ostensibly, speed seems paramount; yet...", indonesian: "Secara lahiriah, kecepatan tampak utama; namun..." },
      { english: "It remains a double-edged sword.", indonesian: "Hal tersebut tetap menjadi pedang bermata dua." },
    ],
    shadowingLines: [
      {
        english: "Ostensibly, instant tools appear to render language study obsolete.",
        indonesian: "Sekilas alat instan tampak membuat belajar bahasa tak lagi penting.",
      },
      {
        english: "Yet any perspicacious communicator knows that automated convenience is a double-edged sword:",
        indonesian: "Namun komunikator yang jeli tahu bahwa kemudahan otomatis itu bermata dua:",
        focus: "Beri jeda tipis setelah 'sword:' sebelum memaparkan alasannya.",
      },
      {
        english: "it conveys literal words while often missing tone, humor, and cultural subtext.",
        indonesian: "ia menyampaikan kata harfiah namun kerap kehilangan nada, humor, dan subteks budaya.",
      },
      {
        english: "True fluency allows us to navigate delicate disagreements with equanimity and build genuine human trust.",
        indonesian: "Kefasihan sejati memampukan kita menavigasi perbedaan sensitif dengan tenang dan membangun kepercayaan tulus.",
      },
    ],
    promptQuestion:
      "Moderator: 'In an era of instant translation, why does deep, nuanced mastery of a language still matter?'",
    sampleAnswer:
      "Ostensibly, instant tools appear to render language study obsolete. Yet any perspicacious communicator knows that automated convenience is a double-edged sword: it conveys literal words while often missing tone, humor, and cultural subtext. True fluency allows us to navigate delicate disagreements with equanimity and build genuine human trust.",
    sampleTranslation:
      "Sekilas alat instan tampak membuat belajar bahasa tak lagi penting. Namun komunikator yang jeli tahu bahwa kemudahan otomatis itu bermata dua: ia menyampaikan kata harfiah namun kerap kehilangan nada dan konteks budaya.",
    followUpQuestion:
      "Berikan satu contoh nyata situasi di mana salah memilih nada bahasa bisa menimbulkan kesalahpahaman budaya!",
    selfChecklist: [
      "Mampu menimbang dua sisi isu tanpa nada menghakimi.",
      "Menggunakan ekspresi tingkat C2 secara alami dan tidak kaku.",
      "Intonasi dan jeda menekankan gagasan kunci secara efektif.",
    ],
  },
];
