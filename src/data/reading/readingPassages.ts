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
    textParagraphs: [
      "Welcome to City Library!",
      "Open: Monday to Saturday, 08:00 – 17:00. Closed on Sunday.",
      "Please keep quiet. No food and no drink inside the reading room. Thank you!",
    ],
    indonesianSummary:
      "Papan informasi Perpustakaan Kota: buka Senin sampai Sabtu pukul 08:00–17:00, tutup hari Minggu. Pengunjung diminta tenang serta tidak membawa makanan dan minuman ke ruang baca.",
    keyVocabulary: [
      { word: "Welcome", meaning: "Selamat datang" },
      { word: "Open / Closed", meaning: "Buka / Tutup" },
      { word: "Keep quiet", meaning: "Harap tenang / Jangan berisik" },
      { word: "Inside", meaning: "Di dalam" },
    ],
    questions: [
      {
        id: "r1-q1",
        question: "Kapan perpustakaan ini tutup?",
        options: ["Senin", "Sabtu", "Minggu"],
        correctIndex: 2,
        explanation:
          "Tertulis 'Closed on Sunday', yang berarti perpustakaan tutup pada hari Minggu.",
      },
      {
        id: "r1-q2",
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
    textParagraphs: [
      "Dina: Good morning! Are you a new student?",
      "Raka: Yes, I am. My name is Raka. What is your name?",
      "Dina: I am Dina. Nice to meet you, Raka. Where are you from?",
      "Raka: Nice to meet you too. I am from Surabaya.",
    ],
    indonesianSummary:
      "Dina menyapa Raka di pagi hari dan menanyakan apakah ia siswa baru. Mereka saling berkenalan dan Raka menyebutkan bahwa ia berasal dari Surabaya.",
    keyVocabulary: [
      { word: "New student", meaning: "Siswa baru" },
      { word: "Nice to meet you", meaning: "Senang bertemu denganmu" },
      { word: "Where are you from?", meaning: "Dari mana asalmu?" },
    ],
    questions: [
      {
        id: "r2-q1",
        question: "Kapan percakapan antara Dina dan Raka terjadi?",
        options: ["Pagi hari", "Sore hari", "Malam hari"],
        correctIndex: 0,
        explanation:
          "Dina membuka percakapan dengan 'Good morning!' (Selamat pagi).",
      },
      {
        id: "r2-q2",
        question: "Dari mana asal Raka?",
        options: ["Jakarta", "Surabaya", "Bandung"],
        correctIndex: 1,
        explanation: "Raka menjawab 'I am from Surabaya.'",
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
    textParagraphs: [
      "Hello! My name is Tari. I am twenty-two years old. I live in Bandung with my family.",
      "My father is a teacher, and my mother is a nurse. I have one younger brother. His name is Bagas. He is a high school student.",
      "We are a happy family. Every evening, we eat dinner together at home.",
    ],
    indonesianSummary:
      "Tari (22 tahun) tinggal di Bandung bersama keluarganya. Ayahnya guru, ibunya perawat, dan adik laki-lakinya Bagas seorang siswa SMA. Mereka makan malam bersama setiap malam.",
    keyVocabulary: [
      { word: "Nurse", meaning: "Perawat" },
      { word: "Younger brother", meaning: "Adik laki-laki" },
      { word: "Dinner", meaning: "Makan malam" },
      { word: "Together", meaning: "Bersama-sama" },
    ],
    questions: [
      {
        id: "r3-q1",
        question: "Apa pekerjaan ibu Tari?",
        options: ["Guru", "Perawat", "Siswa SMA"],
        correctIndex: 1,
        explanation:
          "Tertulis 'my mother is a nurse' yang berarti ibunya seorang perawat.",
      },
      {
        id: "r3-q2",
        question: "Siapa nama adik laki-laki Tari?",
        options: ["Bandung", "Bagas", "Tari"],
        correctIndex: 1,
        explanation:
          "Tertulis 'I have one younger brother. His name is Bagas.'",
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
    textParagraphs: [
      "Rani wakes up at 5:30 every morning. First, she drinks a glass of water and takes a shower. At 6:30, she eats breakfast with her parents.",
      "She goes to work by bus at 7:15. She works at an office from 8:00 to 16:00.",
      "In the evening, Rani studies English for thirty minutes. She reads short stories and reviews new words before going to bed at 22:00.",
    ],
    indonesianSummary:
      "Rani bangun pukul 5:30, sarapan pukul 6:30, lalu naik bus ke kantor pukul 7:15. Pada malam hari ia belajar bahasa Inggris selama 30 menit sebelum tidur pukul 22:00.",
    keyVocabulary: [
      { word: "Take a shower", meaning: "Mandi" },
      { word: "Breakfast", meaning: "Sarapan" },
      { word: "By bus", meaning: "Naik bus" },
      { word: "Review", meaning: "Mengulas kembali" },
    ],
    questions: [
      {
        id: "r4-q1",
        question: "Bagaimana cara Rani pergi ke tempat kerja?",
        options: ["Berjalan kaki", "Naik bus", "Naik kereta"],
        correctIndex: 1,
        explanation: "Tertulis 'She goes to work by bus at 7:15.'",
      },
      {
        id: "r4-q2",
        question: "Berapa lama Rani belajar bahasa Inggris di malam hari?",
        options: ["15 menit", "30 menit", "60 menit"],
        correctIndex: 1,
        explanation:
          "Tertulis 'Rani studies English for thirty minutes.' (thirty = 30).",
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
    textParagraphs: [
      "Today is Sunday. The weather is sunny and warm. Many people are at the city park.",
      "Near the big tree, two boys are playing football. On the bench, an old man is reading a newspaper. Near the small cafe, my friend and I are drinking iced tea and talking about our plans for next week.",
      "The park is clean and peaceful. It is my favorite place to relax on weekends.",
    ],
    indonesianSummary:
      "Di hari Minggu yang cerah, banyak orang berada di taman kota. Ada anak-anak bermain bola, seorang pria tua membaca koran di bangku, serta penulis dan temannya minum es teh dekat kafe kecil.",
    keyVocabulary: [
      { word: "Sunny and warm", meaning: "Cerah dan hangat" },
      { word: "Bench", meaning: "Bangku taman" },
      { word: "Peaceful", meaning: "Tenang / Damai" },
      { word: "Relax", meaning: "Bersantai" },
    ],
    questions: [
      {
        id: "r5-q1",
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
    textParagraphs: [
      "Last Saturday, my sister and I took an early morning train from Jakarta to Bandung. We checked our itinerary carefully so we would not miss any local landmarks.",
      "The train journey was very convenient and affordable. When we arrived, we left our luggage at a small hotel and walked to an old cafe for lunch. I recommended the warm soup because the mountain air was cool.",
      "In the afternoon, we bought local souvenirs and took photos before returning on Sunday evening.",
    ],
    indonesianSummary:
      "Sabtu lalu penulis dan kakaknya naik kereta pagi ke Bandung, menitipkan bagasi di hotel, makan siang di kafe, berbelanja suvenir, dan pulang Minggu malam.",
    keyVocabulary: [
      { word: "Itinerary", meaning: "Rencana perjalanan" },
      { word: "Convenient", meaning: "Praktis / Nyaman" },
      { word: "Affordable", meaning: "Terjangkau" },
      { word: "Luggage", meaning: "Bagasi / Koper" },
    ],
    questions: [
      {
        id: "r6-q1",
        question: "Transportasi apa yang digunakan penulis menuju Bandung?",
        options: ["Pesawat", "Kereta pagi", "Bus malam"],
        correctIndex: 1,
        explanation: "Tertulis 'took an early morning train from Jakarta to Bandung'.",
      },
      {
        id: "r6-q2",
        question: "Mengapa penulis merekomendasikan sup hangat?",
        options: [
          "Karena harganya paling murah",
          "Karena udara pegunungan terasa sejuk/dingin",
          "Karena tidak ada menu lain",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'because the mountain air was cool'.",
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
    textParagraphs: [
      "Over the past few years, many companies have allowed employees to collaborate from home. While working remotely saves commuting time, it also creates challenges when team members miss important context.",
      "To stay efficient, successful teams agree on clear deadlines and hold brief check-ins twice a week. When a misunderstanding comes up, they address it early rather than putting off difficult conversations.",
      "Constructive feedback written clearly helps everyone stay aligned even across different time zones.",
    ],
    indonesianSummary:
      "Kerja jarak jauh menghemat waktu perjalanan tetapi menantang komunikasi. Tim yang efektif menyepakati tenggat jelas, check-in singkat, dan memberi masukan tertulis secara konstruktif.",
    keyVocabulary: [
      { word: "Collaborate", meaning: "Berkolaborasi" },
      { word: "Deadline", meaning: "Batas waktu" },
      { word: "Put off", meaning: "Menunda" },
      { word: "Feedback", meaning: "Umpan balik / Masukan" },
    ],
    questions: [
      {
        id: "r7-q1",
        question: "Apa langkah yang disarankan saat muncul kesalahpahaman dalam tim?",
        options: [
          "Menundanya hingga akhir bulan",
          "Menanganinya sejak awal alih-alih menundanya",
          "Menghindari rapat mingguan",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'they address it early rather than putting off difficult conversations'.",
      },
      {
        id: "r7-q2",
        question: "Mengapa umpan balik tertulis yang jelas penting untuk tim lintas zona waktu?",
        options: [
          "Agar seluruh anggota tetap selaras pemahaman",
          "Agar jam kerja bertambah panjang",
          "Agar tidak perlu tenggat waktu",
        ],
        correctIndex: 0,
        explanation: "Tertulis 'helps everyone stay aligned even across different time zones'.",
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
    textParagraphs: [
      "Many language learners initially burn the midnight oil during their first week, memorizing hundreds of disconnected terms. However, relying on sheer intensity often leads to exhaustion, and before long, they call it a day altogether.",
      "Research on skill acquisition hits the nail on the head: a sustainable thirty-minute routine outperforms sporadic cramming. Although progress may appear gradual at first, small daily investments compound over months.",
      "Instead of cutting corners by skipping active speaking or writing, learners who embrace inevitable mistakes build lasting confidence.",
    ],
    indonesianSummary:
      "Belajar maraton semalam suntuk sering berujung kelelahan. Kebiasaan berkelanjutan 30 menit sehari jauh lebih unggul daripada belajar sporadis, terutama bila pembelajar menerima kesalahan sebagai proses alami.",
    keyVocabulary: [
      { word: "Burn the midnight oil", meaning: "Belajar/bekerja hingga larut malam" },
      { word: "Call it a day", meaning: "Mengakhiri aktivitas" },
      { word: "Hit the nail on the head", meaning: "Tepat mengenai inti persoalan" },
      { word: "Cut corners", meaning: "Mengambil jalan pintas yang menurunkan mutu" },
    ],
    questions: [
      {
        id: "r8-q1",
        question: "Apa konsekuensi dari mengandalkan intensitas belajar berlebihan di minggu pertama?",
        options: [
          "Langsung mencapai level mahir dalam seminggu",
          "Sering memicu kelelahan hingga berhenti belajar",
          "Tidak pernah membuat kesalahan tata bahasa",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'often leads to exhaustion, and before long, they call it a day altogether'.",
      },
      {
        id: "r8-q2",
        question: "Apa arti 'cutting corners' dalam paragraf terakhir?",
        options: [
          "Melewatkan praktik aktif demi jalan pintas",
          "Menambah durasi latihan menulis",
          "Membagi waktu belajar menjadi 5 bagian",
        ],
        correctIndex: 0,
        explanation: "Dalam konteks ini, 'cutting corners' merujuk pada melewatkan latihan speaking/writing aktif.",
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
    textParagraphs: [
      "Digital platforms have made instructional content ubiquitous, yet easy access can inadvertently foster a fluency illusion. When learners passively reread polished explanations, the material feels familiar, leading them to overestimate their actual recall.",
      "Cognitive psychologists corroborate that retrieval practice—actively recalling vocabulary or constructing novel sentences—mitigates this distortion. Although deliberate testing feels harder in the moment, its long-term ramifications for retention are substantial.",
      "Pragmatic learners therefore read between the lines of their own comfort: struggle during practice is rarely a sign of failure, but rather an indicator of durable encoding.",
    ],
    indonesianSummary:
      "Akses materi yang mudah dapat memicu ilusi kefasihan saat pembelajar hanya membaca ulang secara pasif. Latihan mengingat aktif (retrieval practice) justru mengurangi bias tersebut dan memperkuat daya ingat jangka panjang.",
    keyVocabulary: [
      { word: "Ubiquitous", meaning: "Ada di mana-mana" },
      { word: "Corroborate", meaning: "Menguatkan dengan bukti" },
      { word: "Mitigate", meaning: "Mengurangi dampak negatif" },
      { word: "Ramification", meaning: "Dampak / Konsekuensi lanjutan" },
    ],
    questions: [
      {
        id: "r9-q1",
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
        question: "Bagaimana pandangan penulis terhadap rasa sulit saat mengerjakan latihan aktif?",
        options: [
          "Sebagai tanda kegagalan metode belajar",
          "Sebagai sinyal bahwa proses penguatan ingatan sedang berlangsung",
          "Sebagai alasan untuk menghindari kuis",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'struggle during practice is... an indicator of durable encoding'.",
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
    textParagraphs: [
      "Ostensibly, attaining proficiency in a second language appears to be a linear accumulation of lexicon and syntax. Yet any perspicacious observer recognizes that mechanical correctness alone leaves prose wooden. True mastery resides in register—the capacity to juxtapose formal restraint with idiomatic warmth according to audience and intent.",
      "Excessive reliance on ornate vocabulary can easily obfuscate meaning rather than illuminate it, turning clarity into an academic anachronism. Conversely, dismissing subtle distinctions as ephemeral trifles deprives discourse of precision.",
      "Consequently, mature communicators treat every stylistic rule as a double-edged sword: rigid enough to anchor coherence, yet flexible enough to welcome an idiosyncratic voice.",
    ],
    indonesianSummary:
      "Kemahiran C2 bukan sekadar akumulasi aturan tata bahasa, melainkan kepekaan memilih register—kapan menahan gaya formal dan kapan memakai kehangatan idiomatis tanpa mengaburkan kejernihan makna.",
    keyVocabulary: [
      { word: "Ostensibly", meaning: "Tampaknya / Secara lahiriah" },
      { word: "Perspicacious", meaning: "Tajam pengamatannya" },
      { word: "Obfuscate", meaning: "Mengaburkan makna" },
      { word: "Double-edged sword", meaning: "Pedang bermata dua" },
    ],
    questions: [
      {
        id: "r10-q1",
        question: "Menurut penulis, apa risiko penggunaan kosakata yang terlalu berhias secara berlebihan?",
        options: [
          "Membuat tulisan lebih ramah bagi pemula",
          "Mengaburkan makna alih-alih memperjelasnya",
          "Menghilangkan kebutuhan terhadap tanda baca",
        ],
        correctIndex: 1,
        explanation: "Tertulis 'ornate vocabulary can easily obfuscate meaning rather than illuminate it'.",
      },
      {
        id: "r10-q2",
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
    ],
  },
];

export function getReadingPassageById(
  passageId: string
): ReadingPassage | undefined {
  return READING_PASSAGES.find((passage) => passage.id === passageId);
}
