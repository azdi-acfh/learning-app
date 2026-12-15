import type { ListeningExercise } from "@/types/learning";

export const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: "listen-1-morning-greeting",
    order: 1,
    title: "Sapaan Pagi dan Nama",
    level: "Pre-A1",
    estimatedMinutes: 5,
    objective:
      "Menangkap nama pembicara dan waktu sapaan dari percakapan sangat singkat.",
    listeningTip:
      "Fokus pada kata sapaan di kalimat pertama ('Good morning') dan kata setelah 'My name is' atau 'I am'.",
    transcript: [
      {
        speaker: "Andi",
        english: "Good morning! My name is Andi.",
        indonesian: "Selamat pagi! Nama saya Andi.",
      },
      {
        speaker: "Sari",
        english: "Good morning, Andi! I am Sari. Nice to meet you.",
        indonesian: "Selamat pagi, Andi! Saya Sari. Senang bertemu denganmu.",
      },
    ],
    questions: [
      {
        id: "l1-q1",
        question: "Kapan percakapan ini berlangsung?",
        options: ["Pagi hari", "Siang hari", "Malam hari"],
        correctIndex: 0,
        explanation:
          "Keduanya mengucapkan 'Good morning' yang berarti selamat pagi.",
      },
      {
        id: "l1-q2",
        question: "Siapa nama pembicara kedua?",
        options: ["Andi", "Sari", "Budi"],
        correctIndex: 1,
        explanation: "Pembicara kedua mengatakan 'I am Sari.'",
      },
      {
        id: "l1-q3",
        question: "Ungkapan sopan apa yang diucapkan Sari di akhir dialog?",
        options: ["See you later", "Nice to meet you", "Good night"],
        correctIndex: 1,
        explanation:
          "Di akhir kalimat kedua, Sari mengatakan 'Nice to meet you.' (Senang bertemu denganmu).",
      },
    ],
    dictationBlanks: [
      {
        id: "l1-d1",
        lineIndex: 0,
        sentenceWithBlank: "Good ___! My name is Andi.",
        acceptedAnswers: ["morning"],
        hint: "Kata waktu untuk pagi hari.",
        explanation: "Andi menyapa dengan 'Good morning!' di awal percakapan.",
      },
      {
        id: "l1-d2",
        lineIndex: 1,
        sentenceWithBlank: "Good morning, Andi! I am Sari. Nice to ___ you.",
        acceptedAnswers: ["meet"],
        hint: "Kata kerja yang berarti 'bertemu'.",
        explanation: "Frasa baku berkenalan adalah 'Nice to meet you.'",
      },
    ],
    keyVocabulary: [
      {
        word: "Good morning",
        meaning: "Selamat pagi",
        partOfSpeech: "expression",
        example: "Good morning! My name is Andi.",
        exampleTranslation: "Selamat pagi! Nama saya Andi.",
      },
      {
        word: "Nice to meet you",
        meaning: "Senang bertemu denganmu",
        partOfSpeech: "expression",
        example: "I am Sari. Nice to meet you.",
        exampleTranslation: "Saya Sari. Senang bertemu denganmu.",
      },
    ],
  },
  {
    id: "listen-2-numbers-order",
    order: 2,
    title: "Memesan Minuman di Kafe",
    level: "Pre-A1",
    estimatedMinutes: 6,
    objective:
      "Mengenali jenis minuman dan jumlah yang dipesan dalam dialog sederhana.",
    listeningTip:
      "Dengarkan angka jumlah pesanan sebelum nama minuman ('Two cups of...', 'one bottle of...').",
    transcript: [
      {
        speaker: "Waiter",
        english: "Hello! How can I help you?",
        indonesian: "Halo! Ada yang bisa saya bantu?",
      },
      {
        speaker: "Customer",
        english: "Hi. Two cups of hot tea and one bottle of water, please.",
        indonesian:
          "Hai. Tolong dua cangkir teh panas dan satu botol air mineral.",
      },
      {
        speaker: "Waiter",
        english: "Sure. Two hot teas and one water. Thank you!",
        indonesian: "Baik. Dua teh panas dan satu air. Terima kasih!",
      },
    ],
    questions: [
      {
        id: "l2-q1",
        question: "Berapa cangkir teh panas yang dipesan pelanggan?",
        options: ["Satu cangkir", "Dua cangkir", "Tiga cangkir"],
        correctIndex: 1,
        explanation:
          "Pelanggan menyebutkan 'Two cups of hot tea' (dua cangkir teh panas).",
      },
      {
        id: "l2-q2",
        question: "Minuman apa lagi yang dipesan bersama teh?",
        options: ["Kopi", "Jus jeruk", "Air (water)"],
        correctIndex: 2,
        explanation: "Pelanggan memesan 'one bottle of water'.",
      },
      {
        id: "l2-q3",
        question: "Dalam kondisi apa teh yang dipesan pelanggan?",
        options: ["Teh dingin dengan es", "Teh panas (hot tea)", "Teh manis kemasan"],
        correctIndex: 1,
        explanation: "Disebutkan dengan jelas 'hot tea' (teh panas).",
      },
    ],
    dictationBlanks: [
      {
        id: "l2-d1",
        lineIndex: 1,
        sentenceWithBlank: "Hi. ___ cups of hot tea and one bottle of water, please.",
        acceptedAnswers: ["two", "2"],
        hint: "Jumlah cangkir teh panas (huruf atau angka).",
        explanation: "Pelanggan memesan 'Two cups of hot tea'.",
      },
      {
        id: "l2-d2",
        lineIndex: 1,
        sentenceWithBlank: "Hi. Two cups of hot tea and one ___ of water, please.",
        acceptedAnswers: ["bottle"],
        hint: "Wadah kemasan air ('botol' dalam bahasa Inggris).",
        explanation: "Air dipesan dalam kemasan 'one bottle of water'.",
      },
    ],
    keyVocabulary: [
      {
        word: "a cup of",
        meaning: "secangkir",
        partOfSpeech: "expression",
        example: "Two cups of hot tea, please.",
        exampleTranslation: "Tolong dua cangkir teh panas.",
      },
      {
        word: "a bottle of",
        meaning: "sebotol",
        partOfSpeech: "expression",
        example: "Can I get one bottle of water?",
        exampleTranslation: "Bolehkah saya minta satu botol air?",
      },
    ],
  },
  {
    id: "listen-3-daily-schedule",
    order: 3,
    title: "Jadwal Belajar Malam",
    level: "A1",
    estimatedMinutes: 7,
    objective:
      "Memahami jam dan kegiatan yang disebutkan dalam monolog pendek.",
    listeningTip:
      "Perhatikan preposisi waktu 'from ... until ...' dan kata 'at' yang selalu menandai angka jam.",
    transcript: [
      {
        speaker: "Riko",
        english:
          "Hi, I am Riko. I work from eight in the morning until four in the afternoon.",
        indonesian:
          "Hai, saya Riko. Saya bekerja dari jam delapan pagi sampai jam empat sore.",
      },
      {
        speaker: "Riko",
        english:
          "At seven in the evening, I study English for thirty minutes at home.",
        indonesian:
          "Pada jam tujuh malam, saya belajar bahasa Inggris selama tiga puluh menit di rumah.",
      },
    ],
    questions: [
      {
        id: "l3-q1",
        question: "Jam berapa Riko mulai belajar bahasa Inggris?",
        options: ["Jam 4 sore", "Jam 7 malam", "Jam 8 pagi"],
        correctIndex: 1,
        explanation:
          "Riko berkata 'At seven in the evening, I study English...'",
      },
      {
        id: "l3-q2",
        question: "Di mana Riko belajar bahasa Inggris?",
        options: ["Di kantor", "Di taman", "Di rumah"],
        correctIndex: 2,
        explanation: "Tertulis di akhir audio: '...for thirty minutes at home.'",
      },
      {
        id: "l3-q3",
        question: "Berapa lama durasi belajar bahasa Inggris Riko?",
        options: ["15 menit", "30 menit", "60 menit"],
        correctIndex: 1,
        explanation: "Riko belajar 'for thirty minutes' (30 menit).",
      },
    ],
    dictationBlanks: [
      {
        id: "l3-d1",
        lineIndex: 0,
        sentenceWithBlank:
          "I work from eight in the morning ___ four in the afternoon.",
        acceptedAnswers: ["until", "till"],
        hint: "Kata hubung waktu yang berarti 'sampai/hingga'.",
        explanation: "Pasangan preposisi rentang waktu adalah 'from ... until ...'.",
      },
      {
        id: "l3-d2",
        lineIndex: 1,
        sentenceWithBlank:
          "At seven in the evening, I study English for ___ minutes at home.",
        acceptedAnswers: ["thirty", "30"],
        hint: "Durasi belajar Riko dalam menit.",
        explanation: "Riko menyebutkan 'thirty minutes'.",
      },
    ],
    keyVocabulary: [
      {
        word: "until",
        meaning: "sampai / hingga",
        partOfSpeech: "expression",
        example: "I work from eight until four.",
        exampleTranslation: "Saya bekerja dari jam delapan sampai jam empat.",
      },
      {
        word: "in the evening",
        meaning: "di malam / petang hari",
        partOfSpeech: "expression",
        example: "At seven in the evening, I study English.",
        exampleTranslation: "Pada jam tujuh malam, saya belajar bahasa Inggris.",
      },
    ],
  },
  {
    id: "listen-4-asking-direction",
    order: 4,
    title: "Menanyakan Lokasi Perpustakaan",
    level: "A1",
    estimatedMinutes: 7,
    objective:
      "Menangkap kata kunci petunjuk arah sederhana dalam percakapan singkat.",
    listeningTip:
      "Catat kata kerja perintah arah ('go straight', 'turn left/right') serta bangunan patokan ('next to...').",
    transcript: [
      {
        speaker: "Maya",
        english: "Excuse me, where is the city library?",
        indonesian: "Permisi, di mana perpustakaan kota?",
      },
      {
        speaker: "Local",
        english:
          "Go straight and turn left. It is next to the post office.",
        indonesian:
          "Jalan lurus lalu belok kiri. Lokasinya di sebelah kantor pos.",
      },
      {
        speaker: "Maya",
        english: "Next to the post office. Thank you very much!",
        indonesian: "Di sebelah kantor pos. Terima kasih banyak!",
      },
    ],
    questions: [
      {
        id: "l4-q1",
        question: "Tempat apa yang sedang dicari Maya?",
        options: ["Kantor pos", "Perpustakaan kota", "Stasiun"],
        correctIndex: 1,
        explanation: "Maya bertanya 'where is the city library?'",
      },
      {
        id: "l4-q2",
        question: "Ke arah mana Maya harus berbelok setelah jalan lurus?",
        options: ["Belok kiri", "Belok kanan", "Kembali ke belakang"],
        correctIndex: 0,
        explanation: "Petunjuknya adalah 'Go straight and turn left.'",
      },
      {
        id: "l4-q3",
        question: "Di sebelah bangunan apa perpustakaan itu berada?",
        options: ["Bank", "Rumah sakit", "Kantor pos"],
        correctIndex: 2,
        explanation: "Warga lokal menjelaskan 'It is next to the post office.'",
      },
    ],
    dictationBlanks: [
      {
        id: "l4-d1",
        lineIndex: 1,
        sentenceWithBlank: "Go ___ and turn left.",
        acceptedAnswers: ["straight"],
        hint: "Kata keterangan arah yang berarti 'lurus'.",
        explanation: "'Go straight' berarti berjalan lurus terus.",
      },
      {
        id: "l4-d2",
        lineIndex: 1,
        sentenceWithBlank: "It is ___ to the post office.",
        acceptedAnswers: ["next"],
        hint: "Bagian dari frasa 'di sebelah' (4 huruf).",
        explanation: "'Next to' berarti di sebelah / bersebelahan dengan.",
      },
    ],
    keyVocabulary: [
      {
        word: "go straight",
        meaning: "jalan lurus",
        partOfSpeech: "expression",
        example: "Go straight and turn left at the corner.",
        exampleTranslation: "Jalan lurus lalu belok kiri di tikungan.",
      },
      {
        word: "next to",
        meaning: "di sebelah",
        partOfSpeech: "expression",
        example: "The library is next to the post office.",
        exampleTranslation: "Perpustakaan ada di sebelah kantor pos.",
      },
    ],
  },
  {
    id: "listen-5-weekend-plan",
    order: 5,
    title: "Rencana Akhir Pekan",
    level: "A1",
    estimatedMinutes: 8,
    objective:
      "Memahami hari, tempat, dan aktivitas yang direncanakan dua teman.",
    listeningTip:
      "Perhatikan kata 'usually' untuk kebiasaan rutin dan kata kerja modal 'Can I...?' untuk ajakan.",
    transcript: [
      {
        speaker: "Tania",
        english: "What do you usually do on Sunday morning?",
        indonesian: "Apa yang biasanya kamu lakukan pada Minggu pagi?",
      },
      {
        speaker: "Nadia",
        english:
          "I usually walk in the park and read a book near the lake.",
        indonesian:
          "Saya biasanya berjalan di taman dan membaca buku dekat danau.",
      },
      {
        speaker: "Tania",
        english: "That sounds relaxing! Can I join you this Sunday?",
        indonesian:
          "Kedengarannya santai sekali! Bolehkah saya ikut hari Minggu ini?",
      },
    ],
    questions: [
      {
        id: "l5-q1",
        question: "Kapan Nadia biasanya berjalan di taman?",
        options: ["Sabtu malam", "Minggu pagi", "Senin pagi"],
        correctIndex: 1,
        explanation: "Tania bertanya tentang 'Sunday morning' (Minggu pagi).",
      },
      {
        id: "l5-q2",
        question: "Apa yang dilakukan Nadia di dekat danau?",
        options: ["Membaca buku", "Berenang", "Bersepeda"],
        correctIndex: 0,
        explanation:
          "Nadia menyebutkan '...and read a book near the lake.'",
      },
      {
        id: "l5-q3",
        question: "Apa maksud pertanyaan Tania di baris terakhir?",
        options: [
          "Meminjam buku Nadia",
          "Meminta izin ikut bergabung hari Minggu ini",
          "Mengubah jadwal ke hari Senin",
        ],
        correctIndex: 1,
        explanation: "'Can I join you this Sunday?' berarti bolehkah saya ikut.",
      },
    ],
    dictationBlanks: [
      {
        id: "l5-d1",
        lineIndex: 1,
        sentenceWithBlank:
          "I usually walk in the ___ and read a book near the lake.",
        acceptedAnswers: ["park"],
        hint: "Tempat umum untuk berjalan santai ('taman').",
        explanation: "Nadia berjalan di 'the park'.",
      },
      {
        id: "l5-d2",
        lineIndex: 2,
        sentenceWithBlank: "That sounds ___! Can I join you this Sunday?",
        acceptedAnswers: ["relaxing"],
        hint: "Kata sifat yang berarti 'menenangkan / santai'.",
        explanation: "Tania merespons dengan 'That sounds relaxing!'",
      },
    ],
    keyVocabulary: [
      {
        word: "usually",
        meaning: "biasanya",
        partOfSpeech: "adverb",
        example: "What do you usually do on Sunday?",
        exampleTranslation: "Apa yang biasanya kamu lakukan pada hari Minggu?",
      },
      {
        word: "That sounds relaxing",
        meaning: "Kedengarannya santai",
        partOfSpeech: "expression",
        example: "Walking near the lake? That sounds relaxing!",
        exampleTranslation: "Jalan di dekat danau? Kedengarannya santai!",
      },
    ],
  },
  {
    id: "listen-6-a2-station",
    order: 6,
    title: "Pengumuman Perubahan Peron Kereta",
    level: "A2",
    estimatedMinutes: 8,
    objective:
      "Menangkap informasi perubahan jadwal dan nomor peron dari pengumuman perjalanan.",
    listeningTip:
      "Pada pengumuman transportasi, langsung tandai alasan penundaan, durasi menit, dan angka 'from ... to ...'.",
    transcript: [
      {
        speaker: "Announcer",
        english:
          "Attention passengers. The afternoon train to Bandung has been delayed by fifteen minutes due to heavy rain.",
        indonesian:
          "Perhatian para penumpang. Kereta sore menuju Bandung ditunda lima belas menit karena hujan deras.",
      },
      {
        speaker: "Announcer",
        english:
          "Please keep your luggage with you and move from platform two to platform five.",
        indonesian:
          "Harap jaga bagasi Anda dan berpindah dari peron dua ke peron lima.",
      },
    ],
    questions: [
      {
        id: "l6-q1",
        question: "Berapa lama kereta menuju Bandung mengalami penundaan?",
        options: ["5 menit", "15 menit", "50 menit"],
        correctIndex: 1,
        explanation: "Pengumuman menyebutkan 'delayed by fifteen minutes'.",
      },
      {
        id: "l6-q2",
        question: "Ke peron nomor berapa penumpang diminta berpindah?",
        options: ["Peron 2", "Peron 4", "Peron 5"],
        correctIndex: 2,
        explanation:
          "Penumpang diminta berpindah 'from platform two to platform five'.",
      },
      {
        id: "l6-q3",
        question: "Apa penyebab kereta mengalami keterlambatan?",
        options: [
          "Kerusakan mesin kereta",
          "Hujan deras (heavy rain)",
          "Jadwal keberangkatan dimajukan",
        ],
        correctIndex: 1,
        explanation: "Alasan disebutkan setelah 'due to heavy rain'.",
      },
    ],
    dictationBlanks: [
      {
        id: "l6-d1",
        lineIndex: 0,
        sentenceWithBlank:
          "The afternoon train to Bandung has been ___ by fifteen minutes due to heavy rain.",
        acceptedAnswers: ["delayed"],
        hint: "Kata kerja pasif untuk 'ditunda'.",
        explanation: "Pengumuman menggunakan frasa 'has been delayed'.",
      },
      {
        id: "l6-d2",
        lineIndex: 1,
        sentenceWithBlank:
          "Please keep your ___ with you and move from platform two to platform five.",
        acceptedAnswers: ["luggage"],
        hint: "Kata benda untuk koper / barang bawaan penumpang.",
        explanation: "'Luggage' berarti koper atau bagasi bawaan.",
      },
    ],
    keyVocabulary: [
      {
        word: "delayed",
        meaning: "tertunda / terlambat",
        partOfSpeech: "adjective",
        example: "The train has been delayed by fifteen minutes.",
        exampleTranslation: "Kereta telah ditunda selama lima belas menit.",
      },
      {
        word: "due to",
        meaning: "karena / disebabkan oleh",
        partOfSpeech: "expression",
        example: "The delay happened due to heavy rain.",
        exampleTranslation: "Penundaan terjadi karena hujan deras.",
      },
      {
        word: "luggage",
        meaning: "bagasi / koper bawaan",
        partOfSpeech: "noun",
        example: "Please keep your luggage with you.",
        exampleTranslation: "Harap jaga bagasi Anda bersama Anda.",
      },
    ],
  },
  {
    id: "listen-7-b1-project-sync",
    order: 7,
    title: "Sinkronisasi Tenggat Proyek",
    level: "B1",
    estimatedMinutes: 9,
    objective:
      "Memahami kesepakatan jadwal dan alasan penyesuaian rencana kerja dalam dialog kantor.",
    listeningTip:
      "Kenali phrasal verb kerja seperti 'brought up' (mengangkat topik), 'figure out' (menyelesaikan), dan 'put off' (menunda).",
    transcript: [
      {
        speaker: "Dian",
        english:
          "Hi Alex, have you had a chance to review the client feedback I sent yesterday?",
        indonesian:
          "Hai Alex, apakah kamu sempat meninjau masukan klien yang saya kirim kemarin?",
      },
      {
        speaker: "Alex",
        english:
          "Yes, I have. They brought up two design changes, so we should figure out the updates before Friday's deadline.",
        indonesian:
          "Ya, sudah. Mereka mengangkat dua perubahan desain, jadi kita perlu menyelesaikan pembaruannya sebelum batas waktu hari Jumat.",
      },
      {
        speaker: "Dian",
        english:
          "Agreed. Let's collaborate this afternoon so we do not put it off.",
        indonesian:
          "Setuju. Mari berkolaborasi siang ini agar kita tidak menundanya.",
      },
    ],
    questions: [
      {
        id: "l7-q1",
        question: "Kapan batas waktu proyek yang disebutkan Alex?",
        options: ["Hari Kamis", "Hari Jumat", "Hari Senin"],
        correctIndex: 1,
        explanation: "Alex menyebutkan 'before Friday's deadline'.",
      },
      {
        id: "l7-q2",
        question: "Apa keputusan Dian dan Alex di akhir percakapan?",
        options: [
          "Menunda pekerjaan sampai minggu depan",
          "Berkolaborasi siang ini agar tidak tertunda",
          "Menolak masukan klien",
        ],
        correctIndex: 1,
        explanation:
          "Dian mengajak 'Let's collaborate this afternoon so we do not put it off.'",
      },
      {
        id: "l7-q3",
        question: "Apa yang disampaikan klien menurut Alex?",
        options: [
          "Dua perubahan desain ('two design changes')",
          "Pembatalan kontrak proyek",
          "Penambahan anggaran proyek",
        ],
        correctIndex: 0,
        explanation: "Alex berkata 'They brought up two design changes...'",
      },
    ],
    dictationBlanks: [
      {
        id: "l7-d1",
        lineIndex: 1,
        sentenceWithBlank:
          "They brought up two design changes, so we should ___ out the updates before Friday's deadline.",
        acceptedAnswers: ["figure"],
        hint: "Bagian dari phrasal verb 'menyelesaikan/menemukan solusi'.",
        explanation: "'Figure out' berarti mencari tahu atau menyelesaikan solusi.",
      },
      {
        id: "l7-d2",
        lineIndex: 2,
        sentenceWithBlank:
          "Let's collaborate this afternoon so we do not ___ it off.",
        acceptedAnswers: ["put"],
        hint: "Bagian dari phrasal verb 'menunda' (3 huruf).",
        explanation: "'Put off' berarti menunda pekerjaan.",
      },
    ],
    keyVocabulary: [
      {
        word: "bring up",
        meaning: "mengangkat / menyebutkan topik",
        partOfSpeech: "phrasal verb",
        example: "They brought up two design changes.",
        exampleTranslation: "Mereka menyampaikan dua perubahan desain.",
      },
      {
        word: "figure out",
        meaning: "menemukan solusi / menyelesaikan",
        partOfSpeech: "phrasal verb",
        example: "We should figure out the updates soon.",
        exampleTranslation: "Kita harus segera menyelesaikan pembaruannya.",
      },
      {
        word: "put off",
        meaning: "menunda",
        partOfSpeech: "phrasal verb",
        example: "Let's not put this task off until Friday.",
        exampleTranslation: "Jangan menunda tugas ini sampai Jumat.",
      },
    ],
  },
  {
    id: "listen-8-b2-idioms-podcast",
    order: 8,
    title: "Diskusi Podcast: Kebiasaan Belajar & Idiom",
    level: "B2",
    estimatedMinutes: 10,
    objective:
      "Memahami makna idiom alami dalam percakapan diskusi santai tingkat B2.",
    listeningTip:
      "Jangan artikan idiom secara harfiah kata per kata; tangkap keseluruhan emosi dan kontras kalimat narasumber.",
    transcript: [
      {
        speaker: "Host",
        english:
          "Welcome back! Today let's talk about why learners burn the midnight oil right before an interview.",
        indonesian:
          "Selamat datang kembali! Hari ini mari bahas mengapa pembelajar sering belajar larut malam tepat sebelum wawancara.",
      },
      {
        speaker: "Guest",
        english:
          "You hit the nail on the head. Cramming usually gets out of hand and makes people stressed. A sustainable daily routine is much better.",
        indonesian:
          "Kamu tepat sasaran. Belajar kebut semalam biasanya menjadi tak terkendali dan memicu stres. Rutinitas harian yang berkelanjutan jauh lebih baik.",
      },
    ],
    questions: [
      {
        id: "l8-q1",
        question: "Apa makna komentar tamu 'You hit the nail on the head'?",
        options: [
          "Topik pembawa acara tepat mengenai inti masalah",
          "Pembawa acara salah memahami situasi",
          "Wawancara kerja sebaiknya dibatalkan",
        ],
        correctIndex: 0,
        explanation:
          "'Hit the nail on the head' berarti pernyataan pembawa acara sangat akurat.",
      },
      {
        id: "l8-q2",
        question: "Pendekatan apa yang direkomendasikan narasumber?",
        options: [
          "Belajar larut malam setiap akhir pekan",
          "Rutinitas harian yang berkelanjutan",
          "Menghindari persiapan wawancara",
        ],
        correctIndex: 1,
        explanation:
          "Narasumber menekankan 'A sustainable daily routine is much better.'",
      },
      {
        id: "l8-q3",
        question: "Menurut narasumber, apa dampak negatif dari 'cramming' (sistem kebut semalam)?",
        options: [
          "Membuat orang stres dan situasi menjadi tak terkendali",
          "Menghemat banyak waktu istirahat",
          "Langsung meningkatkan skor tes secara permanen",
        ],
        correctIndex: 0,
        explanation:
          "Tamu menyebut 'Cramming usually gets out of hand and makes people stressed.'",
      },
    ],
    dictationBlanks: [
      {
        id: "l8-d1",
        lineIndex: 0,
        sentenceWithBlank:
          "Today let's talk about why learners ___ the midnight oil right before an interview.",
        acceptedAnswers: ["burn"],
        hint: "Kata kerja awal dari idiom 'belajar/bekerja hingga larut malam'.",
        explanation: "Idiom lengkapnya adalah 'burn the midnight oil'.",
      },
      {
        id: "l8-d2",
        lineIndex: 1,
        sentenceWithBlank:
          "Cramming usually gets out of ___ and makes people stressed.",
        acceptedAnswers: ["hand"],
        hint: "Bagian akhir dari idiom 'menjadi tak terkendali'.",
        explanation: "'Get out of hand' berarti lepas kendali / sulit dikendalikan.",
      },
    ],
    keyVocabulary: [
      {
        word: "burn the midnight oil",
        meaning: "belajar atau bekerja keras hingga larut malam",
        partOfSpeech: "idiom",
        example: "Many learners burn the midnight oil before an exam.",
        exampleTranslation: "Banyak pembelajar belajar hingga larut malam sebelum ujian.",
      },
      {
        word: "hit the nail on the head",
        meaning: "tepat sasaran / akurat",
        partOfSpeech: "idiom",
        example: "You hit the nail on the head with that observation.",
        exampleTranslation: "Pengamatanmu tepat mengenai inti masalah.",
      },
      {
        word: "get out of hand",
        meaning: "menjadi tidak terkendali",
        partOfSpeech: "idiom",
        example: "Stress can get out of hand without a daily routine.",
        exampleTranslation: "Stres bisa menjadi tak terkendali tanpa rutinitas harian.",
      },
    ],
  },
  {
    id: "listen-9-c1-lecture",
    order: 9,
    title: "Cuplikan Kuliah: Desain Kota Berkelanjutan",
    level: "C1",
    estimatedMinutes: 12,
    objective:
      "Menangkap poin utama dan hubungan sebab-akibat dari paparan akademik C1.",
    listeningTip:
      "Ikuti penanda hubungan sebab-akibat seperti 'therefore' serta kata kerja akademik ('mitigates', 'corroborate').",
    transcript: [
      {
        speaker: "Lecturer",
        english:
          "As urban traffic congestion becomes ubiquitous, piecemeal road widening rarely mitigates long-term gridlock.",
        indonesian:
          "Ketika kemacetan lalu lintas kota ada di mana-mana, pelebaran jalan yang tambal sulam jarang mengurangi kemacetan jangka panjang.",
      },
      {
        speaker: "Lecturer",
        english:
          "Pragmatic planners therefore corroborate transit data before investing, recognizing the economic ramifications of unreliable commuting.",
        indonesian:
          "Oleh karena itu perencana yang pragmatis memverifikasi data transportasi sebelum berinvestasi, menyadari dampak ekonomi dari perjalanan komuter yang tidak andal.",
      },
    ],
    questions: [
      {
        id: "l9-q1",
        question:
          "Apa penilaian dosen terhadap pelebaran jalan yang tambal sulam ('piecemeal road widening')?",
        options: [
          "Solusi terbaik untuk semua kota besar",
          "Jarang mengurangi kemacetan jangka panjang",
          "Menghapus kebutuhan akan transportasi umum",
        ],
        correctIndex: 1,
        explanation:
          "Dosen menyatakan strategi tersebut 'rarely mitigates long-term gridlock'.",
      },
      {
        id: "l9-q2",
        question: "Apa yang dilakukan perencana pragmatis sebelum berinvestasi?",
        options: [
          "Menguatkan keputusan dengan memeriksa data transportasi",
          "Mengabaikan dampak ekonomi komuter",
          "Menghentikan seluruh proyek transportasi",
        ],
        correctIndex: 0,
        explanation: "Tertulis 'corroborate transit data before investing'.",
      },
      {
        id: "l9-q3",
        question: "Apa konsekuensi perjalanan komuter yang tidak andal menurut dosen?",
        options: [
          "Penurunan biaya infrastruktur kota",
          "Dampak atau konsekuensi ekonomi ('economic ramifications')",
          "Bertambahnya jalur pejalan kaki secara otomatis",
        ],
        correctIndex: 1,
        explanation:
          "Dosen menyebut 'recognizing the economic ramifications of unreliable commuting'.",
      },
    ],
    dictationBlanks: [
      {
        id: "l9-d1",
        lineIndex: 0,
        sentenceWithBlank:
          "As urban traffic congestion becomes ___, piecemeal road widening rarely mitigates long-term gridlock.",
        acceptedAnswers: ["ubiquitous"],
        hint: "Kata sifat C1 yang berarti 'ada di mana-mana'.",
        explanation: "'Ubiquitous' berarti umum ditemui di mana-mana.",
      },
      {
        id: "l9-d2",
        lineIndex: 1,
        sentenceWithBlank:
          "Pragmatic planners therefore ___ transit data before investing.",
        acceptedAnswers: ["corroborate"],
        hint: "Kata kerja akademik untuk 'menguatkan / memverifikasi dengan bukti'.",
        explanation: "'Corroborate' berarti menguatkan klaim dengan data atau bukti.",
      },
    ],
    keyVocabulary: [
      {
        word: "ubiquitous",
        meaning: "ada di mana-mana / sangat umum",
        partOfSpeech: "adjective",
        example: "Urban traffic congestion has become ubiquitous.",
        exampleTranslation: "Kemacetan lalu lintas kota kini ada di mana-mana.",
      },
      {
        word: "mitigate",
        meaning: "mengurangi dampak / meredakan",
        partOfSpeech: "verb",
        example: "Road widening rarely mitigates long-term gridlock.",
        exampleTranslation: "Pelebaran jalan jarang mengurangi kemacetan jangka panjang.",
      },
      {
        word: "corroborate",
        meaning: "menguatkan / memverifikasi dengan data",
        partOfSpeech: "verb",
        example: "Planners corroborate transit data before investing.",
        exampleTranslation: "Perencana memverifikasi data transportasi sebelum berinvestasi.",
      },
    ],
  },
  {
    id: "listen-10-c2-nuanced-debate",
    order: 10,
    title: "Debat Kebijakan: Otomatisasi & Penilaian Manusia",
    level: "C2",
    estimatedMinutes: 14,
    objective:
      "Menganalisis sikap kritis, idiom tingkat lanjut, dan argumen berimbang dalam wacana C2.",
    listeningTip:
      "Cermati kata pengubah nuansa seperti 'ostensibly' (tampaknya di permukaan) dan kontras retoris 'rather than'.",
    transcript: [
      {
        speaker: "Panelist A",
        english:
          "Automated screening ostensibly accelerates hiring, yet we must take promises of absolute neutrality with a grain of salt.",
        indonesian:
          "Penyaringan otomatis tampaknya mempercepat rekrutmen, namun kita harus menyikapi janji netralitas mutlak dengan sikap kritis.",
      },
      {
        speaker: "Panelist B",
        english:
          "Indeed. Efficiency is a double-edged sword: left unchecked, opaque algorithms obfuscate accountability rather than enhance fairness.",
        indonesian:
          "Benar. Efisiensi adalah pedang bermata dua: bila dibiarkan tanpa pengawasan, algoritma yang tertutup mengaburkan akuntabilitas alih-alih meningkatkan keadilan.",
      },
    ],
    questions: [
      {
        id: "l10-q1",
        question:
          "Apa sikap Panelist A terhadap klaim 'netralitas mutlak' sistem otomatis?",
        options: [
          "Menerimanya tanpa keraguan",
          "Menyikapinya secara kritis dan berhati-hati ('with a grain of salt')",
          "Menyatakan teknologi harus dilarang total",
        ],
        correctIndex: 1,
        explanation:
          "'Take with a grain of salt' berarti tidak menelan klaim secara mentah-mentah.",
      },
      {
        id: "l10-q2",
        question:
          "Mengapa Panelist B menyebut efisiensi sebagai 'double-edged sword'?",
        options: [
          "Karena tanpa pengawasan dapat mengaburkan akuntabilitas meski mempercepat proses",
          "Karena biaya perangkat lunak selalu sangat mahal",
          "Karena tidak ada manfaat sama sekali dari otomatisasi",
        ],
        correctIndex: 0,
        explanation:
          "Panelis menjelaskan bahwa tanpa pengawasan, algoritma tertutup justru mengaburkan akuntabilitas.",
      },
      {
        id: "l10-q3",
        question:
          "Apa makna kata 'ostensibly' yang digunakan Panelist A di kalimat pertama?",
        options: [
          "Secara rahasia atau ilegal",
          "Tampaknya di permukaan (belum tentu sepenuhnya demikian)",
          "Secara lambat dan bertahap",
        ],
        correctIndex: 1,
        explanation:
          "'Ostensibly' menunjukkan sesuatu yang tampak benar di permukaan sebelum dikritisi lebih lanjut.",
      },
    ],
    dictationBlanks: [
      {
        id: "l10-d1",
        lineIndex: 0,
        sentenceWithBlank:
          "Automated screening ___ accelerates hiring, yet we must take promises of absolute neutrality with a grain of salt.",
        acceptedAnswers: ["ostensibly"],
        hint: "Adverbia C2 yang berarti 'tampaknya di permukaan'.",
        explanation: "'Ostensibly' sering dipakai untuk membuka sanggahan bernuansa.",
      },
      {
        id: "l10-d2",
        lineIndex: 1,
        sentenceWithBlank:
          "Left unchecked, opaque algorithms ___ accountability rather than enhance fairness.",
        acceptedAnswers: ["obfuscate"],
        hint: "Kata kerja C2 yang berarti 'mengaburkan / mempersulit kejelasan'.",
        explanation: "'Obfuscate' adalah lawan dari memperjelas atau membuat transparan.",
      },
    ],
    keyVocabulary: [
      {
        word: "ostensibly",
        meaning: "tampaknya di permukaan (seolah-olah)",
        partOfSpeech: "adverb",
        example: "Automated screening ostensibly accelerates hiring.",
        exampleTranslation: "Penyaringan otomatis tampaknya mempercepat rekrutmen.",
      },
      {
        word: "with a grain of salt",
        meaning: "dengan sikap kritis / tidak menelan mentah-mentah",
        partOfSpeech: "idiom",
        example: "Take promises of absolute neutrality with a grain of salt.",
        exampleTranslation: "Sikapi janji netralitas mutlak secara kritis.",
      },
      {
        word: "obfuscate",
        meaning: "mengaburkan / mengacaukan kejelasan",
        partOfSpeech: "verb",
        example: "Opaque algorithms can obfuscate accountability.",
        exampleTranslation: "Algoritma yang tertutup dapat mengaburkan akuntabilitas.",
      },
    ],
  },
];
