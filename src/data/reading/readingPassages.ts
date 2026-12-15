import type { ReadingPassage } from "@/types/learning";

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: "basic-words-phrases",
    order: 1,
    title: "Signs & Basic Phrases Around Us",
    category: "Kata & Frasa Dasar",
    level: "Pre-A1",
    estimatedMinutes: 6,
    readingGoal:
      "Mengenali kata dan frasa bahasa Inggris sederhana yang sering muncul di tempat umum.",
    readingTip:
      "Cari kata penanda jam/hari ('Open', 'Closed') serta larangan singkat ('No...') saat membaca papan informasi.",
    textParagraphs: [
      "Welcome to City Library!",
      "Open: Monday to Saturday, 08:00 – 17:00. Closed on Sunday.",
      "Please keep quiet. No food and no drink inside the reading room. Thank you!",
    ],
    indonesianSummary:
      "Papan informasi Perpustakaan Kota: buka Senin sampai Sabtu pukul 08:00–17:00, tutup hari Minggu. Pengunjung diminta tenang serta tidak membawa makanan dan minuman ke ruang baca.",
    keyVocabulary: [
      {
        word: "Welcome",
        meaning: "Selamat datang",
        partOfSpeech: "expression",
        example: "Welcome to City Library!",
        exampleTranslation: "Selamat datang di Perpustakaan Kota!",
      },
      {
        word: "Open / Closed",
        meaning: "Buka / Tutup",
        partOfSpeech: "adjective",
        example: "The library is closed on Sunday.",
        exampleTranslation: "Perpustakaan tutup pada hari Minggu.",
      },
      {
        word: "Keep quiet",
        meaning: "Harap tenang / Jangan berisik",
        partOfSpeech: "expression",
        example: "Please keep quiet inside the reading room.",
        exampleTranslation: "Harap tenang di dalam ruang baca.",
      },
      {
        word: "Inside",
        meaning: "Di dalam",
        partOfSpeech: "adverb",
        example: "No food is allowed inside.",
        exampleTranslation: "Tidak boleh ada makanan di dalam.",
      },
    ],
    questions: [
      {
        id: "r1-q1",
        skillTag: "Detail",
        question: "Kapan perpustakaan ini tutup?",
        options: ["Senin", "Sabtu", "Minggu"],
        correctIndex: 2,
        explanation:
          "Tertulis 'Closed on Sunday', yang berarti perpustakaan tutup pada hari Minggu.",
      },
      {
        id: "r1-q2",
        skillTag: "Detail",
        question: "Apa yang dilarang di dalam ruang baca?",
        options: [
          "Membawa buku",
          "Membawa makanan dan minuman",
          "Datang pada hari Senin",
        ],
        correctIndex: 1,
        explanation:
          "'No food and no drink inside the reading room' berarti dilarang membawa makanan dan minuman.",
      },
      {
        id: "r1-q3",
        skillTag: "Kosakata Konteks",
        question: "Apa arti frasa 'Please keep quiet' pada papan informasi tersebut?",
        options: [
          "Harap menutup pintu dengan rapat",
          "Harap tenang / jangan berisik",
          "Harap datang lebih awal",
        ],
        correctIndex: 1,
        explanation:
          "'Keep quiet' adalah instruksi umum di tempat belajar atau perpustakaan agar menjaga ketenangan.",
      },
    ],
  },
  {
    id: "short-dialogue-greeting",
    order: 2,
    title: "Meeting a New Classmate",
    category: "Dialog Pendek",
    level: "Pre-A1",
    estimatedMinutes: 8,
    readingGoal:
      "Memahami alur dialog perkenalan singkat antara dua siswa baru.",
    readingTip:
      "Perhatikan siapa yang bertanya dan siapa yang menjawab di tiap baris agar nama dan kota asal tidak tertukar.",
    textParagraphs: [
      "Dina: Good morning! Are you a new student?",
      "Raka: Yes, I am. My name is Raka. What is your name?",
      "Dina: I am Dina. Nice to meet you, Raka. Where are you from?",
      "Raka: Nice to meet you too. I am from Surabaya.",
    ],
    indonesianSummary:
      "Dina menyapa Raka di pagi hari dan menanyakan apakah ia siswa baru. Mereka saling berkenalan dan Raka menyebutkan bahwa ia berasal dari Surabaya.",
    keyVocabulary: [
      {
        word: "New student",
        meaning: "Siswa baru",
        partOfSpeech: "noun",
        example: "Are you a new student?",
        exampleTranslation: "Apakah kamu siswa baru?",
      },
      {
        word: "Nice to meet you",
        meaning: "Senang bertemu denganmu",
        partOfSpeech: "expression",
        example: "Nice to meet you, Raka.",
        exampleTranslation: "Senang bertemu denganmu, Raka.",
      },
      {
        word: "Where are you from?",
        meaning: "Dari mana asalmu?",
        partOfSpeech: "expression",
        example: "Where are you from? I am from Surabaya.",
        exampleTranslation: "Dari mana asalmu? Saya berasal dari Surabaya.",
      },
    ],
    questions: [
      {
        id: "r2-q1",
        skillTag: "Detail",
        question: "Kapan percakapan antara Dina dan Raka terjadi?",
        options: ["Pagi hari", "Sore hari", "Malam hari"],
        correctIndex: 0,
        explanation:
          "Dina membuka percakapan dengan 'Good morning!' (Selamat pagi).",
      },
      {
        id: "r2-q2",
        skillTag: "Detail",
        question: "Dari mana asal Raka?",
        options: ["Jakarta", "Surabaya", "Bandung"],
        correctIndex: 1,
        explanation: "Raka menjawab 'I am from Surabaya.'",
      },
      {
        id: "r2-q3",
        skillTag: "Ide Utama",
        question: "Apa tujuan utama percakapan Dina dan Raka?",
        options: [
          "Menanyakan jadwal ujian sekolah",
          "Berkenalan sebagai teman sekelas baru",
          "Memesan makanan di kantin",
        ],
        correctIndex: 1,
        explanation:
          "Keduanya saling menanyakan nama, asal kota, dan mengucapkan salam perkenalan.",
      },
    ],
  },
  {
    id: "self-and-family",
    order: 3,
    title: "My Small Family",
    category: "Deskripsi Diri & Keluarga",
    level: "Pre-A1",
    estimatedMinutes: 10,
    readingGoal:
      "Menangkap informasi dasar tentang anggota keluarga dan profesi mereka.",
    readingTip:
      "Tandai kata ganti kepemilikan ('My father', 'My mother', 'His name') untuk menghubungkan tiap anggota keluarga dengan pekerjaannya.",
    textParagraphs: [
      "Hello! My name is Tari. I am twenty-two years old. I live in Bandung with my family.",
      "My father is a teacher, and my mother is a nurse. I have one younger brother. His name is Bagas. He is a high school student.",
      "We are a happy family. Every evening, we eat dinner together at home.",
    ],
    indonesianSummary:
      "Tari (22 tahun) tinggal di Bandung bersama keluarganya. Ayahnya guru, ibunya perawat, dan adik laki-lakinya Bagas seorang siswa SMA. Mereka makan malam bersama setiap malam.",
    keyVocabulary: [
      {
        word: "Nurse",
        meaning: "Perawat",
        partOfSpeech: "noun",
        example: "My mother is a nurse at the clinic.",
        exampleTranslation: "Ibu saya adalah seorang perawat di klinik.",
      },
      {
        word: "Younger brother",
        meaning: "Adik laki-laki",
        partOfSpeech: "noun",
        example: "I have one younger brother.",
        exampleTranslation: "Saya punya satu adik laki-laki.",
      },
      {
        word: "Dinner",
        meaning: "Makan malam",
        partOfSpeech: "noun",
        example: "We eat dinner together at home.",
        exampleTranslation: "Kami makan malam bersama di rumah.",
      },
      {
        word: "Together",
        meaning: "Bersama-sama",
        partOfSpeech: "adverb",
        example: "Every evening, we eat together.",
        exampleTranslation: "Setiap malam, kami makan bersama-sama.",
      },
    ],
    questions: [
      {
        id: "r3-q1",
        skillTag: "Detail",
        question: "Apa pekerjaan ibu Tari?",
        options: ["Guru", "Perawat", "Siswa SMA"],
        correctIndex: 1,
        explanation:
          "Tertulis 'my mother is a nurse' yang berarti ibunya seorang perawat.",
      },
      {
        id: "r3-q2",
        skillTag: "Detail",
        question: "Siapa nama adik laki-laki Tari?",
        options: ["Bandung", "Bagas", "Tari"],
        correctIndex: 1,
        explanation:
          "Tertulis 'I have one younger brother. His name is Bagas.'",
      },
      {
        id: "r3-q3",
        skillTag: "Inferensi",
        question: "Apa yang biasa dilakukan keluarga Tari setiap malam?",
        options: [
          "Pergi ke sekolah bersama",
          "Makan malam bersama di rumah",
          "Berkunjung ke rumah kakek",
        ],
        correctIndex: 1,
        explanation:
          "Di paragraf ketiga tertulis 'Every evening, we eat dinner together at home.'",
      },
    ],
  },
  {
    id: "daily-routine-story",
    order: 4,
    title: "Rani's Daily Routine",
    category: "Rutinitas Harian",
    level: "A1",
    estimatedMinutes: 10,
    readingGoal:
      "Memahami urutan kegiatan harian dan keterangan waktu dalam teks pendek.",
    readingTip:
      "Gunakan teknik scanning angka jam ('5:30', '6:30', '7:15', '22:00') dan kata urutan ('First', 'In the evening') untuk memahami kronologi kegiatan.",
    textParagraphs: [
      "Rani wakes up at 5:30 every morning. First, she drinks a glass of water and takes a shower. At 6:30, she eats breakfast with her parents.",
      "She goes to work by bus at 7:15. She works at an office from 8:00 to 16:00.",
      "In the evening, Rani studies English for thirty minutes. She reads short stories and reviews new words before going to bed at 22:00.",
    ],
    indonesianSummary:
      "Rani bangun pukul 5:30, sarapan pukul 6:30, lalu naik bus ke kantor pukul 7:15. Pada malam hari ia belajar bahasa Inggris selama 30 menit sebelum tidur pukul 22:00.",
    keyVocabulary: [
      {
        word: "Take a shower",
        meaning: "Mandi",
        partOfSpeech: "expression",
        example: "First, she drinks water and takes a shower.",
        exampleTranslation: "Pertama, ia minum air lalu mandi.",
      },
      {
        word: "Breakfast",
        meaning: "Sarapan",
        partOfSpeech: "noun",
        example: "At 6:30, she eats breakfast with her parents.",
        exampleTranslation: "Pukul 6:30, ia sarapan bersama orang tuanya.",
      },
      {
        word: "By bus",
        meaning: "Naik bus",
        partOfSpeech: "expression",
        example: "She goes to work by bus.",
        exampleTranslation: "Ia pergi bekerja naik bus.",
      },
      {
        word: "Review",
        meaning: "Mengulas kembali",
        partOfSpeech: "verb",
        example: "She reviews new words before bed.",
        exampleTranslation: "Ia mengulas kata-kata baru sebelum tidur.",
      },
    ],
    questions: [
      {
        id: "r4-q1",
        skillTag: "Detail",
        question: "Bagaimana cara Rani pergi ke tempat kerja?",
        options: ["Berjalan kaki", "Naik bus", "Naik kereta"],
        correctIndex: 1,
        explanation: "Tertulis 'She goes to work by bus at 7:15.'",
      },
      {
        id: "r4-q2",
        skillTag: "Detail",
        question: "Berapa lama Rani belajar bahasa Inggris di malam hari?",
        options: ["15 menit", "30 menit", "60 menit"],
        correctIndex: 1,
        explanation:
          "Tertulis 'Rani studies English for thirty minutes.' (thirty = 30).",
      },
      {
        id: "r4-q3",
        skillTag: "Kosakata Konteks",
        question: "Apa arti kata 'reviews' dalam kalimat 'reviews new words'?",
        options: [
          "Menghapus seluruh catatan lama",
          "Mengulas atau mempelajari ulang kata-kata baru",
          "Membeli kamus baru",
        ],
        correctIndex: 1,
        explanation:
          "'Review' dalam konteks belajar berarti meninjau atau mengulang kembali materi agar tidak lupa.",
      },
    ],
  },
  {
    id: "places-and-activities",
    order: 5,
    title: "Sunday at the City Park",
    category: "Tempat & Aktivitas",
    level: "A1",
    estimatedMinutes: 12,
    readingGoal:
      "Memahami deskripsi tempat dan aktivitas yang sedang berlangsung di akhir pekan.",
    readingTip:
      "Perhatikan bentuk '-ing' ('are playing', 'is reading', 'are drinking') untuk melihat apa yang sedang terjadi pada saat itu.",
    textParagraphs: [
      "Today is Sunday. The weather is sunny and warm. Many people are at the city park.",
      "Near the big tree, two boys are playing football. On the bench, an old man is reading a newspaper. Near the small cafe, my friend and I are drinking iced tea and talking about our plans for next week.",
      "The park is clean and peaceful. It is my favorite place to relax on weekends.",
    ],
    indonesianSummary:
      "Di hari Minggu yang cerah, banyak orang berada di taman kota. Ada anak-anak bermain bola, seorang pria tua membaca koran di bangku, serta penulis dan temannya minum es teh dekat kafe kecil.",
    keyVocabulary: [
      {
        word: "Sunny and warm",
        meaning: "Cerah dan hangat",
        partOfSpeech: "expression",
        example: "The weather is sunny and warm.",
        exampleTranslation: "Cuacanya cerah dan hangat.",
      },
      {
        word: "Bench",
        meaning: "Bangku taman",
        partOfSpeech: "noun",
        example: "An old man is sitting on the bench.",
        exampleTranslation: "Seorang pria tua sedang duduk di bangku taman.",
      },
      {
        word: "Peaceful",
        meaning: "Tenang / Damai",
        partOfSpeech: "adjective",
        example: "The park is clean and peaceful.",
        exampleTranslation: "Taman ini bersih dan tenang.",
      },
      {
        word: "Relax",
        meaning: "Bersantai",
        partOfSpeech: "verb",
        example: "It is my favorite place to relax.",
        exampleTranslation: "Ini tempat favorit saya untuk bersantai.",
      },
    ],
    questions: [
      {
        id: "r5-q1",
        skillTag: "Detail",
        question: "Apa yang sedang dilakukan pria tua di bangku taman?",
        options: [
          "Bermain sepak bola",
          "Minum es teh",
          "Membaca koran",
        ],
        correctIndex: 2,
        explanation:
          "Tertulis 'On the bench, an old man is reading a newspaper.'",
      },
      {
        id: "r5-q2",
        skillTag: "Detail",
        question: "Mengapa penulis menyukai taman kota di akhir pekan?",
        options: [
          "Karena tempatnya bersih dan tenang",
          "Karena dekat dengan kantor",
          "Karena buka hanya hari Minggu",
        ],
        correctIndex: 0,
        explanation:
          "Tertulis 'The park is clean and peaceful. It is my favorite place to relax on weekends.'",
      },
      {
        id: "r5-q3",
        skillTag: "Kosakata Konteks",
        question: "Jika sebuah tempat digambarkan sebagai 'peaceful', suasananya terasa...",
        options: [
          "Sangat bising dan ramai kendaraan",
          "Tenang, damai, dan nyaman untuk bersantai",
          "Gelap dan penuh polusi",
        ],
        correctIndex: 1,
        explanation:
          "Kata 'peaceful' dikaitkan dengan taman bersih tempat bersantai, artinya damai dan tenang.",
      },
    ],
  },
  {
    id: "a2-travel-itinerary",
    order: 6,
    title: "A Weekend Trip to Bandung",
    category: "Travel & Pengalaman",
    level: "A2",
    estimatedMinutes: 10,
    readingGoal:
      "Memahami cerita perjalanan akhir pekan dengan urutan peristiwa dan kosakata transportasi.",
    readingTip:
      "Kenali kata kerja lampau (took, checked, arrived, left, bought) serta penanda waktu ('Last Saturday', 'When we arrived', 'In the afternoon').",
    textParagraphs: [
      "Last Saturday, my sister and I took an early morning train from Jakarta to Bandung. Before boarding at the station, we checked our itinerary carefully so we would not miss any local landmarks or museums. As the train moved past green rice fields and quiet villages, we talked happily about the places we wanted to visit.",
      "The train journey was very convenient and affordable, taking just under three hours. When we arrived in Bandung, the streets were lively yet relaxed. We left our luggage at a small hotel near the city center and walked to an old cafe for lunch. I recommended the warm soup because the mountain air was cool and refreshing after our walk.",
      "In the afternoon, we explored a historic street, bought local souvenirs for our parents, and took plenty of photos near colorful colonial buildings. Later, we rested briefly at a park before returning home on Sunday evening with great memories.",
    ],
    indonesianSummary:
      "Sabtu lalu penulis dan kakaknya naik kereta pagi ke Bandung, menikmati pemandangan desa di perjalanan, menitipkan bagasi di hotel kecil, makan siang sup hangat di kafe tua, berjalan-jalan sore membeli suvenir dan berfoto, lalu pulang Minggu malam.",
    keyVocabulary: [
      {
        word: "Itinerary",
        meaning: "Rencana perjalanan",
        partOfSpeech: "noun",
        example: "We checked our itinerary carefully.",
        exampleTranslation: "Kami memeriksa rencana perjalanan kami dengan teliti.",
      },
      {
        word: "Convenient",
        meaning: "Praktis / Nyaman",
        partOfSpeech: "adjective",
        example: "The train journey was very convenient.",
        exampleTranslation: "Perjalanan kereta itu sangat praktis dan nyaman.",
      },
      {
        word: "Affordable",
        meaning: "Terjangkau",
        partOfSpeech: "adjective",
        example: "The ticket price was affordable.",
        exampleTranslation: "Harga tiketnya terjangkau.",
      },
      {
        word: "Luggage",
        meaning: "Bagasi / Koper",
        partOfSpeech: "noun",
        example: "We left our luggage at a small hotel.",
        exampleTranslation: "Kami menitipkan bagasi di sebuah hotel kecil.",
      },
    ],
    questions: [
      {
        id: "r6-q1",
        skillTag: "Detail",
        question: "Transportasi apa yang digunakan penulis menuju Bandung?",
        options: ["Pesawat", "Kereta pagi", "Bus malam"],
        correctIndex: 1,
        explanation:
          "Tertulis 'took an early morning train from Jakarta to Bandung'.",
      },
      {
        id: "r6-q2",
        skillTag: "Inferensi",
        question: "Mengapa penulis merekomendasikan sup hangat?",
        options: [
          "Karena harganya paling murah",
          "Karena udara pegunungan terasa sejuk/dingin",
          "Karena tidak ada menu lain",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'because the mountain air was cool'.",
      },
      {
        id: "r6-q3",
        skillTag: "Kosakata Konteks",
        question: "Apa fungsi 'itinerary' bagi penulis dan kakaknya pada paragraf pertama?",
        options: [
          "Sebagai tiket kereta api elektronik",
          "Sebagai daftar rencana perjalanan agar tidak melewatkan tempat penting",
          "Sebagai menu makanan di kafe tua",
        ],
        correctIndex: 1,
        explanation:
          "Tertulis 'checked our itinerary carefully so we would not miss any local landmarks'.",
      },
    ],
  },
  {
    id: "b1-remote-collaboration",
    order: 7,
    title: "Making Remote Teamwork Work",
    category: "Dunia Kerja & Kolaborasi",
    level: "B1",
    estimatedMinutes: 12,
    readingGoal:
      "Menangkap ide utama dan solusi praktis dalam artikel singkat tentang kolaborasi tim jarak jauh.",
    readingTip:
      "Baca kalimat pertama tiap paragraf untuk melihat pola Masalah ('challenges when team members miss context') -> Solusi ('agree on clear deadlines', 'constructive feedback').",
    textParagraphs: [
      "Over the past few years, many companies have allowed employees to collaborate from home instead of commuting to a central office every day. While working remotely saves valuable commuting time and gives people quieter spaces for deep concentration, it also creates subtle communication challenges when team members miss important context from casual hallway conversations.",
      "To stay efficient without feeling disconnected, successful teams agree on clear deadlines from the start of every project and hold brief check-ins twice a week. Rather than filling calendars with long video calls, they keep those meetings focused on blockers and immediate priorities so everyone knows who owns each task.",
      "Just as importantly, healthy remote teams deal with friction early. When a misunderstanding comes up in chat, they address it directly in a short call rather than putting off difficult conversations until frustration grows.",
      "Finally, constructive feedback written clearly in shared documents helps everyone stay aligned even across different time zones. Documenting decisions allows teammates in another city to review the reasoning at their own pace without having to guess what was agreed.",
    ],
    indonesianSummary:
      "Kerja jarak jauh menghemat waktu perjalanan tetapi menantang komunikasi karena minimnya obrolan langsung. Tim yang efektif menyepakati tenggat jelas, check-in singkat dua kali seminggu, segera meluruskan kesalahpahaman lewat panggilan singkat, serta mendokumentasikan keputusan dan masukan secara tertulis.",
    keyVocabulary: [
      {
        word: "Collaborate",
        meaning: "Berkolaborasi",
        partOfSpeech: "verb",
        example: "Many teams collaborate from home.",
        exampleTranslation: "Banyak tim berkolaborasi dari rumah.",
      },
      {
        word: "Deadline",
        meaning: "Batas waktu",
        partOfSpeech: "noun",
        example: "Successful teams agree on clear deadlines.",
        exampleTranslation: "Tim yang berhasil menyepakati tenggat waktu yang jelas.",
      },
      {
        word: "Put off",
        meaning: "Menunda",
        partOfSpeech: "phrasal verb",
        example: "Address issues early rather than putting them off.",
        exampleTranslation: "Tangani masalah lebih awal daripada menundanya.",
      },
      {
        word: "Feedback",
        meaning: "Umpan balik / Masukan",
        partOfSpeech: "noun",
        example: "Constructive feedback helps everyone stay aligned.",
        exampleTranslation: "Masukan yang membangun membantu semua orang tetap selaras.",
      },
    ],
    questions: [
      {
        id: "r7-q1",
        skillTag: "Detail",
        question:
          "Apa langkah yang disarankan saat muncul kesalahpahaman dalam tim?",
        options: [
          "Menundanya hingga akhir bulan",
          "Menanganinya sejak awal alih-alih menundanya",
          "Menghindari rapat mingguan",
        ],
        correctIndex: 1,
        explanation:
          "Tertulis 'they address it early rather than putting off difficult conversations'.",
      },
      {
        id: "r7-q2",
        skillTag: "Detail",
        question:
          "Mengapa umpan balik tertulis yang jelas penting untuk tim lintas zona waktu?",
        options: [
          "Agar seluruh anggota tetap selaras pemahaman",
          "Agar jam kerja bertambah panjang",
          "Agar tidak perlu tenggat waktu",
        ],
        correctIndex: 0,
        explanation:
          "Tertulis 'helps everyone stay aligned even across different time zones'.",
      },
      {
        id: "r7-q3",
        skillTag: "Ide Utama",
        question: "Apa gagasan utama seluruh bacaan di atas?",
        options: [
          "Kerja jarak jauh sebaiknya dilarang oleh semua perusahaan",
          "Kolaborasi jarak jauh berhasil bila tim menjaga komunikasi jelas, jadwal rapat singkat, dan tenggat terukur",
          "Karyawan yang bekerja dari rumah tidak membutuhkan masukan",
        ],
        correctIndex: 1,
        explanation:
          "Empat paragraf membahas tantangan kerja remote dan cara praktis tim menjaga efisiensi.",
      },
      {
        id: "r7-q4",
        skillTag: "Inferensi",
        question:
          "Mengapa tim jarak jauh disarankan mendokumentasikan keputusan di dokumen bersama?",
        options: [
          "Agar rekan di zona waktu lain dapat memahami alasan keputusan tanpa menebak-nebak",
          "Agar jumlah rapat video setiap hari semakin banyak",
          "Agar karyawan tidak perlu menyepakati tenggat waktu",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf terakhir menyebutkan dokumentasi membantu anggota tim di kota berbeda meninjau alasan keputusan tanpa menebak.",
      },
    ],
  },
  {
    id: "b2-sustainable-habits",
    order: 8,
    title: "Why Small Daily Habits Outlast Intensity",
    category: "Opini & Produktivitas",
    level: "B2",
    estimatedMinutes: 14,
    readingGoal:
      "Menganalisis argumen penulis serta memahami penggunaan idiom dan alasan di balik konsistensi belajar.",
    readingTip:
      "Di level B2, perhatikan kata kontras ('However', 'Although', 'Instead of') serta makna idiom dari konteks kalimat sekelilingnya.",
    textParagraphs: [
      "Many ambitious language learners initially burn the midnight oil during their first week, memorizing hundreds of disconnected vocabulary cards and grammar rules in a single weekend. At first, that surge of effort feels exciting because their notebooks fill up rapidly. However, relying on sheer intensity often leads to exhaustion, and before long, they call it a day altogether when real-life schedules get busy.",
      "Research on skill acquisition hits the nail on the head: a sustainable thirty-minute routine outperforms sporadic cramming almost every time. Although progress may appear gradual at first, small daily investments compound steadily over months. Reading one short passage in the morning and speaking out loud for ten minutes at night trains the brain to retrieve words automatically.",
      "Just as crucial is the quality of attention during those thirty minutes. Instead of cutting corners by skipping active speaking or writing in favor of passive scrolling, learners who test themselves regularly build sharper recall. Passive exposure creates a pleasant sense of familiarity, whereas active production reveals exact gaps that can be repaired immediately.",
      "Finally, learners who embrace inevitable mistakes build lasting confidence far sooner than perfectionists. Treating an awkward sentence as useful feedback rather than a personal flaw transforms daily study from a tiring chore into a steady, rewarding craft.",
    ],
    indonesianSummary:
      "Belajar maraton semalam suntuk sering berujung kelelahan. Kebiasaan berkelanjutan 30 menit sehari jauh lebih unggul daripada belajar sporadis, terutama bila waktu tersebut diisi praktik aktif (bukan sekadar membaca pasif) dan menerima kesalahan sebagai umpan balik alami.",
    keyVocabulary: [
      {
        word: "Burn the midnight oil",
        meaning: "Belajar/bekerja hingga larut malam",
        partOfSpeech: "idiom",
        example: "Learners often burn the midnight oil during week one.",
        exampleTranslation: "Pembelajar sering belajar hingga larut malam di minggu pertama.",
      },
      {
        word: "Call it a day",
        meaning: "Mengakhiri aktivitas",
        partOfSpeech: "idiom",
        example: "Exhaustion makes people call it a day.",
        exampleTranslation: "Kelelahan membuat orang berhenti dan menyudahi aktivitasnya.",
      },
      {
        word: "Hit the nail on the head",
        meaning: "Tepat mengenai inti persoalan",
        partOfSpeech: "idiom",
        example: "Research on skill acquisition hits the nail on the head.",
        exampleTranslation: "Riset penguasaan keterampilan tepat mengenai inti persoalan.",
      },
      {
        word: "Cut corners",
        meaning: "Mengambil jalan pintas yang menurunkan mutu",
        partOfSpeech: "idiom",
        example: "Do not cut corners by skipping active practice.",
        exampleTranslation: "Jangan mengambil jalan pintas dengan melewatkan latihan aktif.",
      },
    ],
    questions: [
      {
        id: "r8-q1",
        skillTag: "Detail",
        question:
          "Apa konsekuensi dari mengandalkan intensitas belajar berlebihan di minggu pertama?",
        options: [
          "Langsung mencapai level mahir dalam seminggu",
          "Sering memicu kelelahan hingga berhenti belajar",
          "Tidak pernah membuat kesalahan tata bahasa",
        ],
        correctIndex: 1,
        explanation:
          "Tertulis 'often leads to exhaustion, and before long, they call it a day altogether'.",
      },
      {
        id: "r8-q2",
        skillTag: "Kosakata Konteks",
        question: "Apa arti 'cutting corners' dalam bacaan tersebut?",
        options: [
          "Melewatkan praktik aktif demi jalan pintas",
          "Menambah durasi latihan menulis",
          "Membagi waktu belajar menjadi 5 bagian",
        ],
        correctIndex: 0,
        explanation:
          "Dalam konteks ini, 'cutting corners' merujuk pada melewatkan latihan speaking/writing aktif.",
      },
      {
        id: "r8-q3",
        skillTag: "Ide Utama",
        question: "Apa pesan kunci yang ingin disampaikan penulis pada paragraf kedua?",
        options: [
          "Belajar sporadis sebelum ujian adalah cara paling efisien",
          "Rutinitas singkat yang konsisten setiap hari menghasilkan kemajuan jangka panjang lebih baik daripada belajar kebut sesekali",
          "Kemajuan belajar bahasa harus terlihat drastis dalam dua hari",
        ],
        correctIndex: 1,
        explanation:
          "Penulis membandingkan 'sustainable thirty-minute routine' yang berlipat hasil seiring bulan dibanding 'sporadic cramming'.",
      },
      {
        id: "r8-q4",
        skillTag: "Inferensi",
        question:
          "Mengapa pembelajar yang perfeksionis cenderung lebih lambat membangun kepercayaan diri dibanding mereka yang menerima kesalahan?",
        options: [
          "Karena perfeksionis menganggap kalimat yang canggung sebagai kegagalan pribadi, bukan umpan balik berguna",
          "Karena perfeksionis belajar terlalu lama setiap pagi",
          "Karena mereka menghafal lebih sedikit kosakata di minggu pertama",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf keempat menyimpulkan bahwa memperlakukan kesalahan sebagai umpan balik membuat belajar menjadi proses yang membangun rasa percaya diri.",
      },
    ],
  },
  {
    id: "c1-cognitive-bias",
    order: 9,
    title: "The Fluency Illusion in Self-Directed Study",
    category: "Akademik & Psikologi Belajar",
    level: "C1",
    estimatedMinutes: 15,
    readingGoal:
      "Memahami argumen akademik C1 mengenai perbedaan antara merasa paham (passive recognition) dan penguasaan aktif.",
    readingTip:
      "Ikuti klaim sebab-akibat akademik dan perhatikan definisi istilah yang diselipkan dengan tanda hubung em-dash (— ... —).",
    textParagraphs: [
      "Digital platforms have made instructional content ubiquitous, placing curated grammar charts, bilingual podcasts, and video lectures within instant reach. Yet easy access can inadvertently foster a subtle fluency illusion. When learners passively reread polished explanations or highlight neat notes, the material feels smoothly familiar, leading them to overestimate their actual recall once the screen is turned off.",
      "Cognitive psychologists corroborate that retrieval practice—actively recalling vocabulary or constructing novel sentences from memory—mitigates this distortion. Although deliberate testing feels noticeably harder in the moment than simply rereading a summary, its long-term ramifications for retention are substantial. Effortful retrieval forces neural pathways to reconstruct knowledge rather than merely recognize it on sight.",
      "Spacing study sessions across several days amplifies this effect even further. When a learner revisits a newly encountered phrase right before it is about to fade, memory consolidation becomes markedly stronger than during uninterrupted marathon repetition. Short gaps create productive friction that passive cramming removes.",
      "Pragmatic learners therefore read between the lines of their own comfort: struggle during practice is rarely a sign of failure, but rather a reliable indicator of durable encoding. By welcoming brief moments of uncertainty and verifying answers independently, self-directed students convert fleeting familiarity into dependable linguistic command.",
    ],
    indonesianSummary:
      "Akses materi yang mudah dapat memicu ilusi kefasihan saat pembelajar hanya membaca ulang secara pasif. Latihan mengingat aktif (retrieval practice) yang dipadukan dengan pengulangan berjeda waktu memang terasa lebih menantang, tetapi terbukti mengurangi bias tersebut dan membangun penguasaan bahasa jangka panjang.",
    keyVocabulary: [
      {
        word: "Ubiquitous",
        meaning: "Ada di mana-mana",
        partOfSpeech: "adjective",
        example: "Digital platforms have made content ubiquitous.",
        exampleTranslation: "Platform digital membuat materi pembelajaran ada di mana-mana.",
      },
      {
        word: "Corroborate",
        meaning: "Menguatkan dengan bukti",
        partOfSpeech: "verb",
        example: "Cognitive psychologists corroborate that retrieval practice works.",
        exampleTranslation: "Psikolog kognitif menguatkan dengan bukti bahwa latihan mengingat aktif efektif.",
      },
      {
        word: "Mitigate",
        meaning: "Mengurangi dampak negatif",
        partOfSpeech: "verb",
        example: "Active recall mitigates the fluency illusion.",
        exampleTranslation: "Mengingat aktif mengurangi distorsi ilusi kefasihan.",
      },
      {
        word: "Ramification",
        meaning: "Dampak / Konsekuensi lanjutan",
        partOfSpeech: "noun",
        example: "Deliberate testing has substantial long-term ramifications.",
        exampleTranslation: "Pengujian terarah memiliki konsekuensi jangka panjang yang besar.",
      },
    ],
    questions: [
      {
        id: "r9-q1",
        skillTag: "Kosakata Konteks",
        question: "Apa yang dimaksud dengan 'fluency illusion' dalam bacaan ini?",
        options: [
          "Ketidakmampuan membaca teks berbahasa Inggris",
          "Perasaan seolah sudah menguasai materi hanya karena terbiasa membacanya secara pasif",
          "Kebiasaan menulis catatan dalam dua bahasa",
        ],
        correctIndex: 1,
        explanation:
          "Membaca ulang secara pasif membuat materi terasa akrab sehingga pembelajar melebih-lebihkan kemampuannya mengingat.",
      },
      {
        id: "r9-q2",
        skillTag: "Inferensi",
        question:
          "Bagaimana pandangan penulis terhadap rasa sulit saat mengerjakan latihan aktif?",
        options: [
          "Sebagai tanda kegagalan metode belajar",
          "Sebagai sinyal bahwa proses penguatan ingatan sedang berlangsung",
          "Sebagai alasan untuk menghindari kuis",
        ],
        correctIndex: 1,
        explanation:
          "Tertulis 'struggle during practice is... an indicator of durable encoding'.",
      },
      {
        id: "r9-q3",
        skillTag: "Detail",
        question:
          "Apa dua contoh 'retrieval practice' yang dijelaskan langsung di paragraf kedua?",
        options: [
          "Menonton video berulang kali dan menyalin daftar kata secara pasif",
          "Mengingat kosakata secara aktif dan menyusun kalimat baru",
          "Membaca ringkasan terjemahan sebelum membaca teks",
        ],
        correctIndex: 1,
        explanation:
          "Di antara tanda pisah em-dash tertulis 'actively recalling vocabulary or constructing novel sentences'.",
      },
      {
        id: "r9-q4",
        skillTag: "Ide Utama",
        question:
          "Mengapa pengulangan berjeda waktu ('spacing study sessions') dibahas di paragraf ketiga?",
        options: [
          "Untuk menjelaskan bahwa mengulang materi tepat sebelum hampir lupa memperkuat konsolidasi memori lebih baik daripada maraton terus-menerus",
          "Untuk menyarankan agar pembelajar berhenti berlatih selama berbulan-bulan",
          "Untuk menggantikan seluruh latihan membaca aktif",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf ketiga menegaskan bahwa jeda singkat menciptakan gesekan produktif yang memperkuat penyimpanan memori.",
      },
    ],
  },
  {
    id: "c2-language-and-nuance",
    order: 10,
    title: "Precision, Ambiguity, and the Art of Register",
    category: "Esai Kritis & Retorika",
    level: "C2",
    estimatedMinutes: 18,
    readingGoal:
      "Mengevaluasi esai tingkat C2 tentang mengapa ketepatan register dan penguasaan idiom menentukan kematangan berbahasa.",
    readingTip:
      "Perhatikan kontras retoris ('Ostensibly ... Yet', 'rather than', 'Conversely', 'rigid enough ... yet flexible enough') untuk menangkap posisi esai yang berimbang.",
    textParagraphs: [
      "Ostensibly, attaining proficiency in a second language appears to be a linear accumulation of lexicon and syntax. Yet any perspicacious observer recognizes that mechanical correctness alone often leaves prose wooden and curiously detached. True mastery resides in register—the nuanced capacity to juxtapose formal restraint with idiomatic warmth according to audience, medium, and communicative intent.",
      "Excessive reliance on ornate vocabulary can easily obfuscate meaning rather than illuminate it, turning desired clarity into an academic anachronism. A policy brief overloaded with Latinate abstractions, for example, may impress a careless reader at first glance while quietly alienating practitioners who need actionable precision. Conversely, dismissing subtle lexical distinctions as ephemeral trifles deprives serious discourse of rigor and tonal balance.",
      "Register also shifts along cultural and situational lines that rarely appear in introductory textbooks. An expression that feels refreshingly candid among close colleagues can register as brusque or presumptuous in diplomatic correspondence, just as overly stiff phrasing can freeze rapport during an informal conversation. Reading widely across genres—from editorials to spoken transcripts—trains this ear far better than isolated vocabulary lists.",
      "Consequently, mature communicators treat every stylistic rule as a double-edged sword: rigid enough to anchor coherence across complex ideas, yet flexible enough to welcome an idiosyncratic, authentic voice. Only when precision serves human understanding does linguistic sophistication fulfill its genuine purpose.",
    ],
    indonesianSummary:
      "Kemahiran C2 bukan sekadar akumulasi aturan tata bahasa, melainkan kepekaan memilih register—kapan menahan gaya formal dan kapan memakai kehangatan idiomatis sesuai audiens serta situasi, sehingga presisi bahasa tetap melayani kejernihan makna.",
    keyVocabulary: [
      {
        word: "Ostensibly",
        meaning: "Tampaknya / Secara lahiriah",
        partOfSpeech: "adverb",
        example: "Ostensibly, language learning looks purely linear.",
        exampleTranslation: "Tampaknya di permukaan, belajar bahasa terlihat serba linier.",
      },
      {
        word: "Perspicacious",
        meaning: "Tajam pengamatannya",
        partOfSpeech: "adjective",
        example: "Any perspicacious observer sees beyond mechanical rules.",
        exampleTranslation: "Pengamat yang tajam melihat melampaui aturan mekanis semata.",
      },
      {
        word: "Obfuscate",
        meaning: "Mengaburkan makna",
        partOfSpeech: "verb",
        example: "Ornate vocabulary can obfuscate meaning.",
        exampleTranslation: "Kosakata yang terlalu berhias dapat mengaburkan makna.",
      },
      {
        word: "Double-edged sword",
        meaning: "Pedang bermata dua",
        partOfSpeech: "idiom",
        example: "Mature communicators treat stylistic rules as a double-edged sword.",
        exampleTranslation: "Komunikator matang memperlakukan aturan gaya sebagai pedang bermata dua.",
      },
    ],
    questions: [
      {
        id: "r10-q1",
        skillTag: "Detail",
        question:
          "Menurut penulis, apa risiko penggunaan kosakata yang terlalu berhias secara berlebihan?",
        options: [
          "Membuat tulisan lebih ramah bagi pemula",
          "Mengaburkan makna alih-alih memperjelasnya",
          "Menghilangkan kebutuhan terhadap tanda baca",
        ],
        correctIndex: 1,
        explanation:
          "Tertulis 'ornate vocabulary can easily obfuscate meaning rather than illuminate it'.",
      },
      {
        id: "r10-q2",
        skillTag: "Ide Utama",
        question: "Di mana letak penguasaan bahasa sejati menurut paragraf pertama?",
        options: [
          "Pada kemampuan menghafal daftar kata terpanjang",
          "Pada kepekaan register dalam menyesuaikan nada formal dan idiomatis sesuai audiens",
          "Pada penghindaran seluruh ekspresi idiomatis",
        ],
        correctIndex: 1,
        explanation:
          "Penulis menegaskan 'True mastery resides in register—the capacity to juxtapose formal restraint with idiomatic warmth according to audience and intent.'",
      },
      {
        id: "r10-q3",
        skillTag: "Inferensi",
        question:
          "Mengapa penulis menyimpulkan bahwa aturan gaya bahasa adalah 'double-edged sword'?",
        options: [
          "Karena aturan tersebut harus menjaga koherensi namun tetap lentur bagi suara khas penulisnya",
          "Karena semua aturan tata bahasa harus dihapuskan pada level C2",
          "Karena penulis profesional dilarang menggunakan ungkapan idiomatis",
        ],
        correctIndex: 0,
        explanation:
          "Di kalimat penutup tertulis 'rigid enough to anchor coherence, yet flexible enough to welcome an idiosyncratic voice.'",
      },
      {
        id: "r10-q4",
        skillTag: "Kosakata Konteks",
        question:
          "Apa yang terjadi jika gaya bahasa yang terlalu kaku digunakan dalam percakapan informal menurut paragraf ketiga?",
        options: [
          "Dapat membekukan kehangatan hubungan ('freeze rapport') meski tata bahasanya benar",
          "Otomatis meningkatkan kejelasan makna di semua situasi",
          "Menggantikan perlunya membaca berbagai jenis genre tulisan",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf ketiga menegaskan bahwa ungkapan yang terlalu kaku dapat membekukan kedekatan suasana dalam percakapan santai.",
      },
    ],
  },
];

export function getReadingPassageById(
  passageId: string
): ReadingPassage | undefined {
  return READING_PASSAGES.find((passage) => passage.id === passageId);
}
