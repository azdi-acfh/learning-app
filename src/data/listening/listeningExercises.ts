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
        indonesian:
          "Baik. Dua teh panas dan satu air. Terima kasih!",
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
    transcript: [
      {
        speaker: "Riko",
        english: "Hi, I am Riko. I work from eight in the morning until four in the afternoon.",
        indonesian:
          "Hai, saya Riko. Saya bekerja dari jam delapan pagi sampai jam empat sore.",
      },
      {
        speaker: "Riko",
        english: "At seven in the evening, I study English for thirty minutes at home.",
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
    transcript: [
      {
        speaker: "Maya",
        english: "Excuse me, where is the city library?",
        indonesian: "Permisi, di mana perpustakaan kota?",
      },
      {
        speaker: "Local",
        english: "Go straight and turn left. It is next to the post office.",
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
    transcript: [
      {
        speaker: "Tania",
        english: "What do you usually do on Sunday morning?",
        indonesian: "Apa yang biasanya kamu lakukan pada Minggu pagi?",
      },
      {
        speaker: "Nadia",
        english: "I usually walk in the park and read a book near the lake.",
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
        explanation: "Penumpang diminta berpindah 'from platform two to platform five'.",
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
        explanation: "Dian mengajak 'Let's collaborate this afternoon so we do not put it off.'",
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
        explanation: "'Hit the nail on the head' berarti pernyataan pembawa acara sangat akurat.",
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
        explanation: "Narasumber menekankan 'A sustainable daily routine is much better.'",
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
        question: "Apa penilaian dosen terhadap pelebaran jalan yang tambal sulam ('piecemeal road widening')?",
        options: [
          "Solusi terbaik untuk semua kota besar",
          "Jarang mengurangi kemacetan jangka panjang",
          "Menghapus kebutuhan akan transportasi umum",
        ],
        correctIndex: 1,
        explanation: "Dosen menyatakan strategi tersebut 'rarely mitigates long-term gridlock'.",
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
        question: "Apa sikap Panelist A terhadap klaim 'netralitas mutlak' sistem otomatis?",
        options: [
          "Menerimanya tanpa keraguan",
          "Menyikapinya secara kritis dan berhati-hati ('with a grain of salt')",
          "Menyatakan teknologi harus dilarang total",
        ],
        correctIndex: 1,
        explanation: "'Take with a grain of salt' berarti tidak menelan klaim secara mentah-mentah.",
      },
      {
        id: "l10-q2",
        question: "Mengapa Panelist B menyebut efisiensi sebagai 'double-edged sword'?",
        options: [
          "Karena tanpa pengawasan dapat mengaburkan akuntabilitas meski mempercepat proses",
          "Karena biaya perangkat lunak selalu sangat mahal",
          "Karena tidak ada manfaat sama sekali dari otomatisasi",
        ],
        correctIndex: 0,
        explanation:
          "Panelis menjelaskan bahwa tanpa pengawasan, algoritma tertutup justru mengaburkan akuntabilitas.",
      },
    ],
  },
];
