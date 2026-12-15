import type { LessonItem } from "@/types/learning";

export const PROGRAM1_PRE_A1_LESSONS: LessonItem[] = [
  {
    id: "pre-a1-alphabet-greetings",
    order: 1,
    title: "Alphabet Sounds, Spelling & Greetings",
    level: "Pre-A1",
    programTrack: "basic_foundation",
    skill: "pronunciation",
    estimatedMinutes: 15,
    description:
      "Pondasi pertama ala Kampung Inggris: pelafalan huruf A–Z yang sering tertukar di lidah Indonesia, cara mengeja nama, dan sapaan tepat sesuai waktu.",
    learningObjective:
      "Mampu melafalkan huruf-huruf krusial (A/E/I, G/J, V/F), mengeja nama sendiri dengan benar, serta menyapa dan menanyakan kabar secara alami.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Greetings & Polite Words",
    sections: [
      {
        title: "1. Bunyi Huruf Kritis & Teknik Mengeja (Spelling)",
        explanation:
          "Berbeda dengan bahasa Indonesia yang bunyi tulisannya selalu sama, huruf vokal dan beberapa konsonan bahasa Inggris memiliki bunyi khas saat dieja. Menguasai bunyi huruf ini di hari pertama mencegah salah eja nama, email, atau alamat saat berbicara dengan penutur asing.",
        formula: "How do you spell your name? → It's B-U-D-I (bi - yu - di - ai)",
        comparisonTable: {
          title: "Huruf yang Paling Sering Tertukar bagi Pemula Indonesia",
          columns: ["Huruf & Cara Baca", "Perbedaan Penting"],
          rows: [
            {
              left: "A (ei) • E (i) • I (ai)",
              right: "A dibaca 'ei', E dibaca 'i', sedangkan I dibaca 'ai' (sering terbalik!)",
            },
            {
              left: "G (ji) vs J (jei)",
              right: "G berbunyi pendek 'ji', J berbunyi panjang 'jei'",
            },
            {
              left: "F (ef) vs V (vi)",
              right: "F tanpa getaran tenggorokan; V bibir bawah menyentuh gigi atas + bergetar",
            },
            {
              left: "C (si) vs Z (zi / zed)",
              right: "Z bergetar jelas seperti lebah ('zzz'), bukan dibaca 'jet'",
            },
          ],
          note: "Jika ada huruf kembar seperti 'oo' atau 'll', gunakan kata 'double' (contoh: B-O-O-K = bi - double ou - kei).",
        },
        examples: [
          {
            english: "How do you spell your name?",
            indonesian: "Bagaimana cara mengeja namamu?",
            note: "Kalimat paling berguna saat mengisi data atau berkenalan.",
          },
          {
            english: "It is R-I-N-A: ar - ai - en - ei.",
            indonesian: "Dieja R-I-N-A: ar - ai - en - ei.",
          },
          {
            english: "Very good, thank you!",
            indonesian: "Bagus sekali, terima kasih!",
            note: "Latih getaran bibir pada kata 'Very' dan ujung lidah pada 'Thank'.",
          },
        ],
        commonMistake: {
          wrong: "Membaca huruf 'I' sebagai 'i' dan 'E' sebagai 'e' saat mengeja.",
          correct: "Huruf 'E' dibaca /iː/ ('i'), sedangkan huruf 'I' dibaca /aɪ/ ('ai').",
          reason:
            "Dalam alfabet Inggris, huruf A-E-I berbunyi 'ei - i - ai'. Mengingat pola tiga huruf ini langsung menghilangkan 70% kesalahan mengeja pemula.",
        },
      },
      {
        title: "2. Sapaan Berdasarkan Waktu & Menanyakan Kabar",
        explanation:
          "Sapaan bahasa Inggris terikat dengan waktu dan konteks pertemuan. Kesalahan klasik pemula adalah mengucapkan 'Good night' saat baru bertemu di malam hari—padahal dalam budaya Inggris, 'Good night' khusus untuk perpisahan malam atau sebelum tidur.",
        formulaTable: {
          positive: "Sapaan Pembuka: Good morning / Good afternoon / Good evening / Hello",
          negative: "Sapaan Perpisahan: Goodbye / See you later / Good night (khusus malam)",
          interrogative: "Tanya Kabar: How are you? → I'm great, thanks. How about you?",
          note: "Selalu tulis kata ganti 'I' (saya) dengan huruf kapital di mana pun posisinya dalam kalimat.",
        },
        examples: [
          {
            english: "Good morning! How are you today?",
            indonesian: "Selamat pagi! Bagaimana kabarmu hari ini?",
            note: "Dipakai dari bangun tidur hingga pukul 12.00 siang.",
          },
          {
            english: "Good evening, everyone.",
            indonesian: "Selamat malam, semuanya.",
            note: "Sapaan pembuka setelah pukul 18.00 saat kelas atau rapat dimulai.",
          },
          {
            english: "I'm doing well, thank you. And you?",
            indonesian: "Kabar saya baik, terima kasih. Kalau kamu?",
          },
          {
            english: "Good night! Have a nice rest.",
            indonesian: "Selamat malam/tidur! Selamat beristirahat.",
            note: "Hanya dipakai saat menutup percakapan malam atau hendak tidur.",
          },
        ],
        commonMistake: {
          wrong: "Good night, teacher! (diucapkan saat baru masuk kelas pukul 19.30)",
          correct: "Good evening, teacher!",
          reason:
            "'Good evening' adalah salam kedatangan di malam hari, sedangkan 'Good night' adalah salam perpisahan sebelum pulang atau tidur.",
        },
      },
    ],
    keyTakeaways: [
      "Hafalkan tiga bunyi vokal inti saat mengeja: A (ei), E (i), I (ai).",
      "Gunakan 'Good evening' untuk menyapa saat bertemu malam hari, dan 'Good night' hanya untuk berpisah/tidur.",
      "Kata ganti 'I' (saya) wajib selalu ditulis dengan huruf kapital.",
    ],
    quickChecks: [
      {
        id: "qc-u1-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Saat baru bertemu teman di kafe pukul 20.00 malam, sapaan pembuka yang tepat adalah...",
        options: ["Good night", "Good evening", "Good afternoon"],
        correctIndex: 1,
        explanation:
          "'Good evening' dipakai saat baru bertemu di malam hari; 'Good night' dipakai saat berpisah.",
      },
      {
        id: "qc-u1-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Urutan bunyi ejaan yang benar untuk huruf 'E - I - A' adalah...",
        options: ["e - i - a", "i - ai - ei", "ai - i - ei"],
        correctIndex: 1,
        explanation:
          "E dibaca 'i', I dibaca 'ai', dan A dibaca 'ei'. Jadi E-I-A dibaca 'i - ai - ei'.",
      },
      {
        id: "qc-u1-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Bagaimana cara mengeja dua huruf kembar 'L' pada kata 'HELLO'?",
        options: ["el - el", "double el", "two el"],
        correctIndex: 1,
        explanation:
          "Dalam kebiasaan mengeja bahasa Inggris, huruf kembar dibaca menggunakan kata 'double' (double L).",
      },
      {
        id: "qc-u1-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat tanya ejaan (1 kata): How do you ___ your name?",
        acceptedAnswers: ["spell"],
        hint: "Kata kerja bahasa Inggris untuk 'mengeja'.",
        explanation:
          "'How do you spell your name?' adalah pola baku untuk menanyakan ejaan nama.",
      },
      {
        id: "qc-u1-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi sapaan sore pukul 15.00 (1 kata): Good ___, Mr. Adi!",
        acceptedAnswers: ["afternoon"],
        hint: "Waktu antara pukul 12.00 hingga sekitar 18.00.",
        explanation:
          "'Good afternoon' digunakan setelah tengah hari hingga menjelang petang.",
      },
      {
        id: "qc-u1-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi balasan kabar sopan (2 kata): I am fine, ___ ___.",
        acceptedAnswers: ["thank you"],
        hint: "Ucapan 'terima kasih' dalam bahasa Inggris.",
        explanation:
          "'I am fine, thank you' adalah respons sopan dasar untuk menjawab 'How are you?'.",
      },
      {
        id: "qc-u1-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih perbaikan kalimat yang paling tepat untuk: 'hello, i am rina.'",
        options: [
          "Hello, i am Rina.",
          "Hello, I am Rina.",
          "hello, I am Rina.",
        ],
        correctIndex: 1,
        explanation:
          "Awal kalimat ('Hello'), kata ganti orang pertama ('I'), dan nama orang ('Rina') wajib memakai huruf kapital.",
      },
      {
        id: "qc-u1-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Temanmu berkata 'See you tomorrow night!' sebelum pulang tidur. Balasan yang paling wajar adalah...",
        options: [
          "Good evening! See you.",
          "Good afternoon! Sleep well.",
          "Good night! See you tomorrow.",
        ],
        correctIndex: 2,
        explanation:
          "Karena konteksnya berpisah di malam hari sebelum istirahat, gunakan 'Good night!'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 1: Latih Telinga & Mulut",
      instructions: [
        "Ucapkan ejaan nama lengkap Anda huruf per huruf dengan suara lantang sebanyak 3 kali.",
        "Latih bunyi konsonan V vs F dan TH di modul Pronunciation selama 3 menit.",
        "Hafalkan minimal 5 kata sapaan dasar di modul Vocabulary.",
      ],
      linkedModules: [
        {
          label: "Latih Bunyi V/F & TH di Pronunciation",
          href: "/pronunciation",
          description: "Bandingkan bunyi huruf yang paling sering tertukar bagi penutur Indonesia.",
        },
        {
          label: "Review Kosakata Sapaan",
          href: "/vocabulary?category=Greetings%20%26%20Polite%20Words",
          description: "Kuasai kata sapaan dan ungkapan sopan dengan audio TTS.",
        },
      ],
    },
  },
  {
    id: "pre-a1-polite-introductions",
    order: 2,
    title: "Polite Expressions, Self-Introduction & Numbers",
    level: "Pre-A1",
    programTrack: "basic_foundation",
    skill: "speaking",
    estimatedMinutes: 15,
    description:
      "Ungkapan sopan sehari-hari, kerangka perkenalan diri 5 kalimat yang rapi, serta angka dasar & puluhan (1–100) untuk menyebut usia dan nomor.",
    learningObjective:
      "Mampu menyusun perkenalan diri singkat dengan sopan dan membedakan angka akhiran '-teen' (belasan) dengan '-ty' (puluhan).",
    prerequisiteIds: ["pre-a1-alphabet-greetings"],
    relatedVocabularyCategory: "Greetings & Polite Words",
    sections: [
      {
        title: "1. Empat Ungkapan Sopan & Kerangka Perkenalan Diri",
        explanation:
          "Di kelas dasar Kampung Inggris, peserta dilatih memperkenalkan diri dengan struktur 4–5 kalimat agar langsung percaya diri saat diminta berbicara tanpa menghafal teks rumit. Gunakan 'Excuse me' untuk meminta perhatian atau izin lewat, dan 'I'm sorry' saat melakukan kesalahan.",
        formula: "Greeting → Name → Origin (I'm from...) → Activity/Job → Closing (Nice to meet you)",
        examples: [
          {
            english: "Excuse me, may I sit here?",
            indonesian: "Permisi, bolehkah saya duduk di sini?",
            note: "'Excuse me' dipakai sebelum menyela atau bertanya pada orang asing.",
          },
          {
            english: "Hello! My name is Dimas. I'm from Surabaya.",
            indonesian: "Halo! Nama saya Dimas. Saya berasal dari Surabaya.",
          },
          {
            english: "I am twenty-four years old.",
            indonesian: "Umur saya dua puluh empat tahun.",
            note: "Umur dalam bahasa Inggris menggunakan 'am/is/are', bukan 'have'.",
          },
          {
            english: "Nice to meet you! — Nice to meet you too.",
            indonesian: "Senang bertemu denganmu! — Senang bertemu denganmu juga.",
          },
        ],
        commonMistake: {
          wrong: "I have 20 years old.",
          correct: "I am 20 years old.",
          reason:
            "Dalam bahasa Indonesia kita berkata 'punya umur', tetapi dalam bahasa Inggris usia selalu dinyatakan dengan 'to be' (I am / She is), bukan 'have'.",
        },
      },
      {
        title: "2. Angka Dasar, Belasan (-teen) vs Puluhan (-ty)",
        explanation:
          "Kesalahan paling sering saat mendengar harga, jam, atau umur adalah tertukarnya bunyi '-teen' (13–19) dengan '-ty' (30–90). Kuncinya ada pada penekanan suara: akhiran '-TEEN' ditekan panjang di belakang (thir-TEEN), sedangkan '-ty' ditekan pendek di depan (THIR-ty).",
        comparisonTable: {
          title: "Membedakan Angka Belasan (-teen) vs Puluhan (-ty)",
          columns: ["Belasan (-TEEN • Tekan Belakang)", "Puluhan (-TY • Tekan Depan)"],
          rows: [
            { left: "13 = thirteen", right: "30 = thirty" },
            { left: "14 = fourteen", right: "40 = forty (tanpa huruf 'u'!)" },
            { left: "15 = fifteen", right: "50 = fifty" },
            { left: "18 = eighteen", right: "80 = eighty" },
          ],
          note: "Untuk menyebutkan nomor telepon, baca digit satu per satu dan angka '0' lazim dibaca 'oh' (0812 = oh - eight - one - two).",
        },
        examples: [
          {
            english: "My room number is fifteen, not fifty.",
            indonesian: "Nomor kamar saya lima belas, bukan lima puluh.",
          },
          {
            english: "There are forty students in this class.",
            indonesian: "Ada empat puluh siswa di kelas ini.",
            note: "Perhatikan ejaan: 'four' (4) dan 'fourteen' (14) memakai 'u', tetapi 'forty' (40) tidak memakai 'u'.",
          },
        ],
        commonMistake: {
          wrong: "Fourty students attended the class.",
          correct: "Forty students attended the class.",
          reason:
            "Banyak orang menuliskan 'fourty' karena mengikuti kata 'four'. Penulisan baku bahasa Inggris untuk 40 adalah 'forty'.",
        },
      },
    ],
    keyTakeaways: [
      "Gunakan 'I am [angka] years old' untuk menyebut usia — jangan pernah memakai 'I have ... years old'.",
      "Tekan suku kata akhir untuk belasan (-TEEN) dan suku kata awal untuk puluhan (-TY).",
      "Penulisan angka 40 adalah 'forty' (tanpa huruf 'u'), berbeda dengan 'four' dan 'fourteen'.",
    ],
    quickChecks: [
      {
        id: "qc-u2-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Anda ingin melewati dua orang yang berdiri di depan pintu. Ungkapan sopan yang tepat adalah...",
        options: ["I am sorry", "Excuse me", "You are welcome"],
        correctIndex: 1,
        explanation:
          "'Excuse me' dipakai untuk meminta izin lewat atau meminta perhatian sebelum bertanya.",
      },
      {
        id: "qc-u2-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah cara menyebutkan umur yang benar dalam bahasa Inggris?",
        options: [
          "I have twenty-two years old.",
          "I am twenty-two years old.",
          "My age have twenty-two.",
        ],
        correctIndex: 1,
        explanation:
          "Usia dalam bahasa Inggris menggunakan 'to be' (am/is/are): 'I am twenty-two years old.'",
      },
      {
        id: "qc-u2-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah penulisan angka 40 dan 15 yang tepat?",
        options: ["fourty & fiveteen", "forty & fifteen", "forty & fiveteen"],
        correctIndex: 1,
        explanation:
          "Penulisan baku 40 adalah 'forty' (tanpa 'u') dan 15 adalah 'fifteen' (bukan 'fiveteen').",
      },
      {
        id: "qc-u2-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat perkenalan asal daerah (1 kata): Hello, I am ___ Bandung.",
        acceptedAnswers: ["from"],
        hint: "Preposisi yang berarti 'dari'.",
        explanation:
          "Gunakan 'I am from [kota/negara]' untuk menyatakan asal daerah.",
      },
      {
        id: "qc-u2-5",
        type: "fill_blank",
        stage: "production",
        question: "Tuliskan dalam huruf kata bahasa Inggris untuk angka 40 (1 kata): ___",
        acceptedAnswers: ["forty"],
        hint: "Hati-hati, tidak memakai huruf 'u'.",
        explanation:
          "Angka 40 ditulis 'forty'.",
      },
      {
        id: "qc-u2-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi balasan perkenalan sopan (1 kata): Nice to meet you ___!",
        acceptedAnswers: ["too"],
        hint: "Kata yang berarti 'juga' di akhir kalimat.",
        explanation:
          "'Nice to meet you too' berarti 'Senang bertemu denganmu juga'.",
      },
      {
        id: "qc-u2-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'My brother have nineteen years old.'",
        options: [
          "My brother is nineteen years old.",
          "My brother are nineteen years old.",
          "My brother has nineteen years old.",
        ],
        correctIndex: 0,
        explanation:
          "Untuk subjek tunggal 'My brother' (= He), gunakan 'is' untuk menyatakan usia.",
      },
      {
        id: "qc-u2-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Teman Anda berkata 'Thank you so much for your help!' — balasan paling tepat adalah...",
        options: [
          "I am sorry.",
          "Excuse me.",
          "You are welcome.",
        ],
        correctIndex: 2,
        explanation:
          "'You are welcome' digunakan untuk membalas ucapan terima kasih.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 2: Perkenalan 30 Detik",
      instructions: [
        "Buka modul Speaking dan praktikkan perkenalan diri 5 kalimat (nama, asal, usia, aktivitas, penutup).",
        "Pelajari kosakata angka dan waktu dasar di Vocabulary.",
      ],
      linkedModules: [
        {
          label: "Praktik Perkenalan di Speaking Room",
          href: "/speaking",
          description: "Latih kelancaran memperkenalkan diri menggunakan prompt terpandu.",
        },
        {
          label: "Pelajari Numbers & Time",
          href: "/vocabulary?category=Numbers%20%26%20Time",
          description: "Kuasai angka dasar hingga puluhan dan ekspresi waktu.",
        },
      ],
    },
  },
  {
    id: "pre-a1-parts-of-speech",
    order: 3,
    title: "Parts of Speech: Peta Kelas Kata (PANCA-VIP)",
    level: "Pre-A1",
    programTrack: "basic_foundation",
    skill: "grammar",
    estimatedMinutes: 18,
    description:
      "Materi wajib khas Kampung Inggris Pare sebelum masuk tenses: mengenal 8 kelas kata (PANCA-VIP) agar Anda bisa membedakan kata kerja vs kata sifat vs kata benda.",
    learningObjective:
      "Mampu mengidentifikasi Noun, Verb, Adjective, Adverb, Pronoun, dan Preposition dalam kalimat bahasa Inggris sederhana.",
    prerequisiteIds: ["pre-a1-polite-introductions"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Kenapa Wajib Paham Kelas Kata Sebelum Belajar Tenses?",
        explanation:
          "Di Kampung Inggris Pare, kelas kata disingkat menjadi PANCA-VIP: Pronoun, Adjective, Noun, Conjunction, Adverb, Verb, Interjection, Preposition. Alasan terbesar pemula sering salah menyusun kalimat adalah tertukarnya Verb (kata kerja aksi) dengan Adjective (kata sifat) atau Noun (kata benda). Padahal rumus kalimat Nominal vs Verbal di Unit 5–7 ditentukan 100% oleh jenis kata ini.",
        comparisonTable: {
          title: "4 Kelas Kata Paling Vital dalam Kalimat Dasar",
          columns: ["Kelas Kata & Fungsi", "Contoh Nyata"],
          rows: [
            {
              left: "Verb (Kata Kerja • V) — Aksi/tindakan",
              right: "study (belajar), eat (makan), work (bekerja), go (pergi)",
            },
            {
              left: "Adjective (Kata Sifat • Adj) — Keadaan/sifat",
              right: "happy (senang), tired (lelah), busy (sibuk), smart (pintar)",
            },
            {
              left: "Noun (Kata Benda • N) — Orang/benda/konsep",
              right: "teacher (guru), book (buku), student (murid), coffee (kopi)",
            },
            {
              left: "Adverb (Kata Keterangan • Adv) — Waktu/cara/tempat",
              right: "today (hari ini), quickly (dengan cepat), here (di sini)",
            },
          ],
          note: "Tips cepat: jika kata bisa diisi di belakang 'sangat ...' (sangat lelah, sangat sibuk), itu hampir pasti Adjective!",
        },
        examples: [
          {
            english: "She works hard every day.",
            indonesian: "Dia bekerja keras setiap hari.",
            note: "'works' = Verb (aksi), 'hard' = Adverb (cara), 'every day' = keterangan waktu.",
          },
          {
            english: "He is very tired today.",
            indonesian: "Dia sangat lelah hari ini.",
            note: "'tired' adalah Adjective (sifat), BUKAN Verb — jadi wajib didahului to be 'is'.",
          },
          {
            english: "The book is on the table.",
            indonesian: "Buku itu ada di atas meja.",
            note: "'on' adalah Preposition (kata depan) yang menunjukkan posisi benda.",
          },
        ],
        commonMistake: {
          wrong: "I am hungry and I am eat rice.",
          correct: "I am hungry, so I eat rice.",
          reason:
            "'Hungry' adalah Adjective sehingga wajib memakai 'am', sedangkan 'eat' adalah Verb (aksi) sehingga tidak boleh memakai 'am' di kalimat fakta kebiasaan.",
        },
      },
      {
        title: "2. Pronoun, Preposition & Conjunction sebagai Perekat Kalimat",
        explanation:
          "Selain empat kata inti di atas, tiga kelas kata ini bertugas menghubungkan dan memperpendek kalimat agar terdengar natural: Pronoun menggantikan nama (he, she, they), Preposition menunjukkan posisi/waktu (in, on, at), dan Conjunction menyambung dua ide (and, but, because, so).",
        examples: [
          {
            english: "I like tea, but my sister prefers coffee.",
            indonesian: "Saya suka teh, tetapi kakak perempuan saya lebih suka kopi.",
            note: "'but' adalah Conjunction untuk menyatakan pertentangan.",
          },
          {
            english: "We study at the library because it is quiet.",
            indonesian: "Kami belajar di perpustakaan karena suasananya tenang.",
            note: "'at' = Preposition tempat, 'because' = Conjunction alasan.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "PANCA-VIP: Pronoun, Adjective, Noun, Conjunction, Adverb, Verb, Interjection, Preposition.",
      "Bedakan Verb (aksi seperti 'work', 'go') dengan Adjective (keadaan seperti 'busy', 'happy').",
      "Conjunction (and, but, because, so) menyambung dua ide agar tidak terdengar seperti kata-kata terputus.",
    ],
    quickChecks: [
      {
        id: "qc-u3-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Dalam kalimat 'The student is very diligent', kata 'diligent' (rajin) termasuk kelas kata...",
        options: ["Verb (Kata Kerja)", "Adjective (Kata Sifat)", "Preposition (Kata Depan)"],
        correctIndex: 1,
        explanation:
          "'Diligent' menjelaskan sifat/karakter seseorang dan bisa didahului kata 'very' (sangat rajin), jadi ia adalah Adjective.",
      },
      {
        id: "qc-u3-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kelompok kata yang seluruhnya adalah Verb (Kata Kerja aksi)?",
        options: [
          "happy, tired, busy",
          "write, speak, study",
          "book, table, teacher",
        ],
        correctIndex: 1,
        explanation:
          "'Write', 'speak', dan 'study' menyatakan tindakan/aktivitas (Verb).",
      },
      {
        id: "qc-u3-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Fungsi utama Conjunction seperti 'because', 'and', dan 'but' adalah...",
        options: [
          "Menunjukkan letak benda di ruang",
          "Menghubungkan kata atau klausa dalam kalimat",
          "Menggantikan nama orang agar tidak berulang",
        ],
        correctIndex: 1,
        explanation:
          "Conjunction adalah kata sambung untuk menghubungkan kata, frasa, atau klausa.",
      },
      {
        id: "qc-u3-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Conjunction alasan yang tepat (1 kata): I drink water ___ I am thirsty.",
        acceptedAnswers: ["because"],
        hint: "Kata sambung yang berarti 'karena'.",
        explanation:
          "'Because' digunakan untuk memperkenalkan alasan.",
      },
      {
        id: "qc-u3-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Conjunction pertentangan (1 kata): English is challenging, ___ it is fun.",
        acceptedAnswers: ["but"],
        hint: "Kata sambung yang berarti 'tetapi'.",
        explanation:
          "'But' menghubungkan dua informasi yang kontras.",
      },
      {
        id: "qc-u3-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Preposition tempat di dalam kotak (1 kata): My phone is ___ my bag.",
        acceptedAnswers: ["in"],
        hint: "Kata depan untuk posisi 'di dalam'.",
        explanation:
          "'In' menunjukkan posisi berada di dalam suatu ruang atau wadah.",
      },
      {
        id: "qc-u3-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perhatikan kalimat: 'My friend very kind.' Mengapa kalimat ini kurang tepat?",
        options: [
          "Karena 'kind' adalah Adjective sehingga butuh to be 'is' setelah subjek",
          "Karena 'very' tidak boleh dipakai sebelum Adjective",
          "Karena 'My friend' harus diganti dengan 'Me'",
        ],
        correctIndex: 0,
        explanation:
          "Kalimat bahasa Inggris tanpa Verb aksi wajib memakai 'to be' sebelum Adjective: 'My friend is very kind.'",
      },
      {
        id: "qc-u3-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kalimat yang memadukan Pronoun, Verb, dan Adverb dengan tepat:",
        options: [
          "She happy speaks English.",
          "She speaks English clearly.",
          "Her speaks English clearly.",
        ],
        correctIndex: 1,
        explanation:
          "'She' (Pronoun subjek) + 'speaks' (Verb) + 'English' (Noun) + 'clearly' (Adverb cara).",
      },
    ],
    practiceMission: {
      title: "Misi Hari 3: Kenali Kata Sifat vs Kata Kerja",
      instructions: [
        "Buka modul Vocabulary dan pelajari kategori Basic Adjectives dan Common Verbs.",
        "Uji pengenalan kata kerja vs kata sifat lewat Grammar Topic Basic Adjectives.",
      ],
      linkedModules: [
        {
          label: "Pelajari Basic Adjectives",
          href: "/vocabulary?category=Basic%20Adjectives",
          description: "Kenali kata-kata sifat dasar yang paling sering muncul di percakapan.",
        },
        {
          label: "Latihan Kuis Basic Adjectives",
          href: "/grammar/basic-adjectives",
          description: "Uji pemahaman posisi kata sifat dalam kalimat.",
        },
      ],
    },
  },
  {
    id: "pre-a1-subject-pronouns",
    order: 4,
    title: "Subject, Object & Possessive Pronouns",
    level: "Pre-A1",
    programTrack: "basic_foundation",
    skill: "grammar",
    estimatedMinutes: 16,
    description:
      "Menguasai kata ganti subjek (I, you, we, they, he, she, it), objek (me, him, her, them), dan kepemilikan (my, your, his, her, their) tanpa tertukar.",
    learningObjective:
      "Mampu memilih pronoun yang tepat sesuai posisinya sebagai pelaku (subjek), penerima aksi (objek), atau penunjuk kepemilikan.",
    prerequisiteIds: ["pre-a1-parts-of-speech"],
    relatedVocabularyCategory: "People & Pronouns",
    sections: [
      {
        title: "1. Peta Lengkap Subject, Object & Possessive Adjective",
        explanation:
          "Dalam bahasa Indonesia, kata 'saya' tetap 'saya' baik di depan, di belakang, maupun untuk milik ('buku saya'). Dalam bahasa Inggris, bentuk kata ganti berubah tergantung perannya di dalam kalimat.",
        comparisonTable: {
          title: "Perubahan Bentuk 7 Kata Ganti Utama",
          columns: ["Subjek (Di Depan Kata Kerja)", "Objek & Kepemilikan (+ Noun)"],
          rows: [
            { left: "I (saya)", right: "me (objek) • my + benda (milik saya)" },
            { left: "You (kamu/kalian)", right: "you (objek) • your + benda (milikmu)" },
            { left: "We (kami/kita)", right: "us (objek) • our + benda (milik kami)" },
            { left: "They (mereka)", right: "them (objek) • their + benda (milik mereka)" },
            { left: "He (dia laki-laki)", right: "him (objek) • his + benda (miliknya)" },
            { left: "She (dia perempuan)", right: "her (objek) • her + benda (miliknya)" },
            { left: "It (benda/hewan tunggal)", right: "it (objek) • its + benda (miliknya)" },
          ],
          note: "Jika ada dua benda/orang ('Andi and Dina'), kata gantinya selalu 'They' — jangan gunakan 'He' atau 'She'.",
        },
        examples: [
          {
            english: "She helps me with my homework.",
            indonesian: "Dia membantu saya mengerjakan PR saya.",
            note: "'She' = subjek, 'me' = objek (bukan 'I'), 'my' = kepemilikan + 'homework'.",
          },
          {
            english: "We invite them to our house.",
            indonesian: "Kami mengundang mereka ke rumah kami.",
            note: "'We' = subjek, 'them' = objek, 'our' = kepemilikan.",
          },
          {
            english: "The cat is cute. Its tail is long.",
            indonesian: "Kucing itu lucu. Ekornya panjang.",
            note: "'Its' (tanpa apostrof) berarti kepemilikan benda/hewan; beda dengan 'It's' (= It is).",
          },
        ],
        commonMistake: {
          wrong: "Me like English, and she teacher helps I.",
          correct: "I like English, and her teacher helps me.",
          reason:
            "'Me' tidak boleh dipakai sebagai subjek di depan kata kerja ('I'), 'she' tidak bisa langsung menempel ke benda ('her teacher'), dan 'I' setelah kata kerja harus menjadi 'me'.",
        },
      },
      {
        title: "2. Jebakan Khas: 'It's' vs 'Its' dan Subjek Benda Jamak",
        explanation:
          "Banyak pemula mengira 'It' hanya untuk benda mati dan bingung memilih pronoun untuk 2 benda seperti 'my shoes'. Ingat aturan emas ini: 'It' hanya untuk SATU benda/hewan/konsep; begitu jumlahnya lebih dari satu, gunakan 'They' (subjek) dan 'them/their' (objek/kepemilikan).",
        examples: [
          {
            english: "This laptop is new. It works very fast.",
            indonesian: "Laptop ini baru. Ia bekerja sangat cepat.",
          },
          {
            english: "These laptops are new. They work very fast.",
            indonesian: "Laptop-laptop ini baru. Mereka bekerja sangat cepat.",
            note: "Benda jamak menggunakan 'They', bukan 'It'.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan Subject Pronoun (I, you, we, they, he, she, it) di posisi pelaku sebelum kata kerja.",
      "Gunakan Object Pronoun (me, you, us, them, him, her, it) setelah kata kerja atau preposisi.",
      "'Its' tanpa koma atas = kepemilikan, sedangkan 'It's' = singkatan dari 'It is'.",
    ],
    quickChecks: [
      {
        id: "qc-u4-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kata ganti subjek yang tepat untuk menggantikan 'Rafi and Sinta': ___ study together every evening.",
        options: ["We", "They", "Them"],
        correctIndex: 1,
        explanation:
          "'Rafi and Sinta' adalah dua orang lain (jamak), sehingga kata ganti subjeknya adalah 'They'.",
      },
      {
        id: "qc-u4-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kata ganti objek yang tepat: Mr. Budi teaches ___ English on Mondays.",
        options: ["we", "us", "our"],
        correctIndex: 1,
        explanation:
          "Setelah kata kerja 'teaches', posisinya adalah objek sehingga bentuk dari 'we' adalah 'us'.",
      },
      {
        id: "qc-u4-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat yang membedakan 'its' dan 'it's' dengan benar?",
        options: [
          "Look at that dog! It's tail is white.",
          "Look at that dog! Its tail is white.",
          "Look at that dog! His is tail white.",
        ],
        correctIndex: 1,
        explanation:
          "'Its' (tanpa apostrof) menyatakan kepemilikan ekor milik anjing tersebut.",
      },
      {
        id: "qc-u4-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata ganti kepemilikan (1 kata): Budi always washes ___ hands before eating.",
        acceptedAnswers: ["his"],
        hint: "Bentuk kepemilikan untuk 'He' (laki-laki).",
        explanation:
          "Budi adalah laki-laki (He), jadi bentuk kepemilikannya adalah 'his'.",
      },
      {
        id: "qc-u4-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata ganti objek (1 kata): I know Dina. I often call ___ on weekends.",
        acceptedAnswers: ["her"],
        hint: "Bentuk objek untuk 'She' (perempuan).",
        explanation:
          "Bentuk objek untuk 'She' (Dina) setelah kata kerja 'call' adalah 'her'.",
      },
      {
        id: "qc-u4-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata ganti kepemilikan jamak (1 kata): The students open ___ books quietly.",
        acceptedAnswers: ["their"],
        hint: "Bentuk kepemilikan untuk 'They'.",
        explanation:
          "'The students' = 'They', sehingga kepemilikannya adalah 'their'.",
      },
      {
        id: "qc-u4-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih perbaikan yang benar untuk kalimat: 'Her and me go to the market.'",
        options: [
          "She and I go to the market.",
          "She and me go to the market.",
          "Her and I goes to the market.",
        ],
        correctIndex: 0,
        explanation:
          "Karena posisinya sebagai subjek sebelum kata kerja 'go', keduanya harus berbentuk Subject Pronoun: 'She and I'.",
      },
      {
        id: "qc-u4-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat: 'Where are my keys? It is on the sofa.'",
        options: [
          "Where are my keys? They are on the sofa.",
          "Where are my keys? Them are on the sofa.",
          "Where are my keys? Its on the sofa.",
        ],
        correctIndex: 0,
        explanation:
          "'My keys' berbentuk jamak (lebih dari satu), sehingga harus diganti dengan 'They are'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 4: Otomatisasi Pronoun",
      instructions: [
        "Latih kuis Subject Pronouns di modul Grammar untuk memperkuat refleks subjek & objek.",
        "Ucapkan 3 kalimat tentang keluarga Anda memakai 'he/his', 'she/her', dan 'they/their'.",
      ],
      linkedModules: [
        {
          label: "Drill Kuis Subject Pronouns",
          href: "/grammar/subject-pronouns",
          description: "Uji ketepatan memilih I/you/we/they/he/she/it dalam konteks.",
        },
        {
          label: "Pelajari Kosakata People & Pronouns",
          href: "/vocabulary?category=People%20%26%20Pronouns",
          description: "Perkaya kosakata anggota keluarga dan kata ganti dasar.",
        },
      ],
    },
  },
  {
    id: "pre-a1-to-be",
    order: 5,
    title: "Nominal Sentence: To Be (am, is, are) + / - / ?",
    level: "Pre-A1",
    programTrack: "basic_foundation",
    skill: "grammar",
    estimatedMinutes: 20,
    description:
      "Konsep emas Kampung Inggris Pare: membangun kalimat Nominal lengkap bentuk Positif (+), Negatif (-), dan Tanya (?) ketika kalimat tidak memiliki kata kerja aksi.",
    learningObjective:
      "Menguasai rumus S + to be + ANA (Adjective, Noun, Adverb) serta membuat kalimat menyangkal dan bertanya memakai am/is/are dengan tepat.",
    prerequisiteIds: ["pre-a1-subject-pronouns"],
    relatedVocabularyCategory: "People & Pronouns",
    sections: [
      {
        title: "1. Konsep Emas Pare: Kapan Harus Memakai To Be (am, is, are)?",
        explanation:
          "Dalam bahasa Indonesia kita bisa berkata 'Saya senang' atau 'Dia dokter' tanpa penghubung. Dalam bahasa Inggris, setiap kalimat WAJIB punya kata kerja. Jika kalimatnya TIDAK berisi aksi (melainkan kata sifat / kata benda / lokasi — di Pare disingkat ANA: Adjective, Noun, Adverb), kita wajib memasang 'to be' (am, is, are) sebagai penyangga kalimat.",
        formulaTable: {
          positive: "(+) Subjek + am / is / are + ANA (Adjective / Noun / Adverb)",
          negative: "(-) Subjek + am / is / are + not + ANA  (isn't / aren't)",
          interrogative: "(?) Am / Is / Are + Subjek + ANA? → Yes, S + to be. / No, S + to be + not.",
          note: "Pasangan mutlak: I → am | He, She, It, 1 nama → is | You, We, They, 2+ nama → are.",
        },
        examples: [
          {
            english: "I am ready for the class.",
            indonesian: "Saya siap untuk kelas.",
            note: "'ready' = Adjective, jadi wajib pakai 'am'.",
          },
          {
            english: "She is a dedicated nurse.",
            indonesian: "Dia adalah seorang perawat yang berdedikasi.",
            note: "'nurse' = Noun profesi tunggal (pakai 'is' dan artikel 'a').",
          },
          {
            english: "They are not (aren't) at home right now.",
            indonesian: "Mereka tidak berada di rumah sekarang.",
            note: "'at home' = Adverb lokasi.",
          },
          {
            english: "Are you tired? — No, I'm not.",
            indonesian: "Apakah kamu lelah? — Tidak, saya tidak lelah.",
            note: "Di kalimat tanya, 'Are' pindah ke depan sebelum subjek 'you'.",
          },
        ],
        commonMistake: {
          wrong: "I happy today, and she not busy.",
          correct: "I am happy today, and she is not busy.",
          reason:
            "'Happy' dan 'busy' adalah kata sifat (Adjective), bukan kata kerja. Keduanya wajib disertai 'am' / 'is'.",
        },
      },
      {
        title: "2. Mengubah Kalimat Positif ↔ Negatif ↔ Tanya dengan Cepat",
        explanation:
          "Di kelas speaking & grammar Pare, siswa dilatih mengubah satu kalimat menjadi tiga bentuk dalam hitungan detik agar refleks otak terbentuk. Perhatikan bahwa pada bentuk negatif dan tanya dengan 'to be', kita TIDAK memakai 'do/does' (jangan pernah berkata 'Do you are a student?').",
        comparisonTable: {
          title: "Contoh Transformasi 3 Bentuk Nominal",
          columns: ["Bentuk Kalimat", "Contoh Nyata (Tunggal & Jamak)"],
          rows: [
            {
              left: "(+) Positif",
              right: "He is from Malang. / We are ready.",
            },
            {
              left: "(-) Negatif",
              right: "He isn't from Malang. / We aren't ready.",
            },
            {
              left: "(?) Tanya (Yes/No)",
              right: "Is he from Malang? / Are we ready?",
            },
          ],
          note: "Tidak ada singkatan standar untuk 'am not' selain 'I'm not' pada kalimat berita, atau dalam tanya resmi tetap 'Am I...?'",
        },
        examples: [
          {
            english: "Is your brother at school? — Yes, he is.",
            indonesian: "Apakah saudara laki-lakimu di sekolah? — Ya, betul.",
          },
          {
            english: "My parents are not strict.",
            indonesian: "Orang tua saya tidak galak.",
            note: "'My parents' berjumlah 2 orang (jamak) → pakai 'are'.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan 'to be' (am, is, are) hanya saat kalimat menjelaskan Sifat (Adjective), Benda/Profesi (Noun), atau Posisi/Lokasi (Adverb).",
      "Untuk negatif, cukup tambahkan 'not' setelah am/is/are; untuk tanya, majukan am/is/are ke depan subjek.",
      "Jangan menggabungkan 'do/does' dengan 'am/is/are' dalam satu klausa.",
    ],
    quickChecks: [
      {
        id: "qc-u5-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pasangan to be yang tepat: 'My sister and I ___ in the library.'",
        options: ["am", "is", "are"],
        correctIndex: 2,
        explanation:
          "'My sister and I' sama dengan 'We' (lebih dari satu orang), sehingga to be-nya adalah 'are'.",
      },
      {
        id: "qc-u5-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat tanya Nominal yang benar?",
        options: [
          "Do you are a new student?",
          "Are you a new student?",
          "You are a new student?",
        ],
        correctIndex: 1,
        explanation:
          "Kalimat tanya Nominal cukup memindahkan 'Are' ke posisi paling depan sebelum subjek, tanpa 'Do'.",
      },
      {
        id: "qc-u5-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Jawaban singkat yang tepat untuk 'Is Mr. Dani in his office?' (jika tidak) adalah...",
        options: ["No, he doesn't.", "No, he isn't.", "No, he not is."],
        correctIndex: 1,
        explanation:
          "Pertanyaan yang diawali 'Is' dijawab singkat menggunakan 'is' atau 'isn't'.",
      },
      {
        id: "qc-u5-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat positif (1 kata): The coffee ___ still very hot.",
        acceptedAnswers: ["is"],
        hint: "'The coffee' termasuk benda tunggal yang tidak bisa dihitung (= It).",
        explanation:
          "Subjek benda tunggal/uncountable 'The coffee' memakai to be 'is'.",
      },
      {
        id: "qc-u5-5",
        type: "fill_blank",
        stage: "production",
        question: "Ubah ke bentuk negatif (1–2 kata): Today is Sunday, so the bank ___ open.",
        acceptedAnswers: ["is not", "isn't"],
        hint: "Gabungkan 'is' dengan 'not' (atau singkatannya).",
        explanation:
          "'The bank' = 'it', sehingga bentuk negatifnya adalah 'is not' atau 'isn't'.",
      },
      {
        id: "qc-u5-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat tanya (1 kata): ___ your friends ready to start?",
        acceptedAnswers: ["are"],
        hint: "Perhatikan huruf 's' pada 'friends' (jamak).",
        explanation:
          "'Your friends' berbentuk jamak (= They), jadi kalimat tanya diawali dengan 'Are'.",
      },
      {
        id: "qc-u5-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat yang salah berikut: 'She is not a lazy, she is very hardworking.'",
        options: [
          "She is not lazy; she is very hardworking.",
          "She does not lazy; she is very hardworking.",
          "She not lazy; she very hardworking.",
        ],
        correctIndex: 0,
        explanation:
          "'Lazy' adalah kata sifat (Adjective) tanpa kata benda di belakangnya, sehingga tidak memakai artikel 'a'.",
      },
      {
        id: "qc-u5-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih bentuk negatif yang paling benar untuk: 'I am not sleep yet, I just tired.'",
        options: [
          "I am not sleepy yet; I am just tired.",
          "I do not sleepy yet; I just tired.",
          "I am not sleep yet; I is just tired.",
        ],
        correctIndex: 0,
        explanation:
          "'Sleepy' (mengantuk) dan 'tired' (lelah) adalah Adjective, keduanya membutuhkan 'am'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 5: Drilling Kalimat Nominal (+/-/?)",
      instructions: [
        "Pilih 3 kata sifat (misal: hungry, busy, ready) lalu ucapkan bentuk (+), (-), dan (?) dengan subjek I, She, dan They.",
        "Uji penguasaan To Be Anda lewat kuis Grammar To Be.",
      ],
      linkedModules: [
        {
          label: "Latihan Kuis Grammar: To Be",
          href: "/grammar/to-be",
          description: "Uji kecepatan Anda memasangkan am, is, dan are.",
        },
        {
          label: "Tulis 3 Kalimat Nominal di Writing Studio",
          href: "/writing",
          description: "Buat deskripsi singkat tentang diri Anda dan anggota keluarga.",
        },
      ],
    },
  },
];
