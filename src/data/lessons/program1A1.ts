import type { LessonItem } from "@/types/learning";

export const PROGRAM1_A1_LESSONS: LessonItem[] = [
  {
    id: "a1-nouns-articles-numbers",
    order: 6,
    title: "Countable/Uncountable Nouns, Articles (a/an/the) & Plurals",
    level: "A1",
    programTrack: "basic_foundation",
    skill: "vocabulary",
    estimatedMinutes: 18,
    description:
      "Membedah penggunaan a/an/the berdasarkan bunyi, aturan kata benda jamak beraturan & tak beraturan, serta perbedaan Countable vs Uncountable Nouns.",
    learningObjective:
      "Mampu memakai artikel a/an/the dengan tepat, membentuk kata benda jamak, dan menghindari kesalahan jamak pada benda yang tidak dapat dihitung.",
    prerequisiteIds: ["pre-a1-to-be"],
    relatedVocabularyCategory: "Daily Objects",
    sections: [
      {
        title: "1. Artikel 'a', 'an', dan 'the' (Berdasarkan Bunyi, Bukan Huruf)",
        explanation:
          "Kata 'a' dan 'an' sama-sama berarti 'satu/sebuah' untuk benda tunggal yang baru pertama kali disebut atau masih umum. Aturan kuncinya BUKAN melihat huruf pertamanya, melainkan BUNYI pengucapannya! Sementara 'the' dipakai ketika pembicara dan pendengar sama-sama tahu benda spesifik mana yang dimaksud.",
        comparisonTable: {
          title: "Kunci Memilih a, an, dan the",
          columns: ["Artikel", "Aturan & Contoh Jebakan"],
          rows: [
            {
              left: "a + bunyi konsonan",
              right: "a book, a university (dibaca 'yu-ni-ver-si-ti' = bunyi konsonan 'y')",
            },
            {
              left: "an + bunyi vokal",
              right: "an apple, an hour (huruf 'h' bisu → dibaca 'au-er')",
            },
            {
              left: "the (spesifik / satu-satunya)",
              right: "Open the door, please. / The sun rises in the east.",
            },
          ],
          note: "Jangan pernah memasang 'a' atau 'an' di depan benda jamak (salah: 'a books') atau uncountable noun (salah: 'an information').",
        },
        examples: [
          {
            english: "I waited for an hour at a bus stop.",
            indonesian: "Saya menunggu selama satu jam di sebuah halte bus.",
            note: "'hour' berbunyi vokal /ˈaʊər/ → pakai 'an'.",
          },
          {
            english: "She studies at a university in Bandung.",
            indonesian: "Dia kuliah di sebuah universitas di Bandung.",
            note: "'university' diawali bunyi konsonan /j/ → pakai 'a'.",
          },
          {
            english: "I bought a pen. The pen is blue.",
            indonesian: "Saya membeli sebuah pulpen. Pulpen itu berwarna biru.",
            note: "Penyebutan pertama pakai 'a'; penyebutan kedua yang sudah jelas pakai 'the'.",
          },
        ],
        commonMistake: {
          wrong: "He is an university student and arrived a hour ago.",
          correct: "He is a university student and arrived an hour ago.",
          reason:
            "'University' diawali bunyi 'y' (konsonan → 'a'), sedangkan 'hour' berbunyi 'au' (vokal → 'an').",
        },
      },
      {
        title: "2. Singular vs Plural & Countable vs Uncountable Nouns",
        explanation:
          "Benda yang bisa dihitung (Countable) berubah menjadi jamak dengan -s/-es atau bentuk tak beraturan (irregular). Sebaliknya, benda yang dihitung sebagai zat/konsep utuh (Uncountable) TIDAK pernah ditambah -s dan selalu dianggap tunggal (pakai 'is', 'much', 'some', bukan 'a' atau 'many').",
        comparisonTable: {
          title: "Bentuk Jamak Tak Beraturan & Uncountable Penting",
          columns: ["Irregular Plural (Countable)", "Selalu Tunggal (Uncountable)"],
          rows: [
            { left: "1 child → 2 children", right: "water, coffee, rice, sugar" },
            { left: "1 person → 2 people", right: "information (BUKAN informations)" },
            { left: "1 man / woman → men / women", right: "advice (BUKAN advices)" },
            { left: "1 tooth / foot → teeth / feet", right: "money, homework, luggage" },
          ],
        },
        examples: [
          {
            english: "There are many people in the room.",
            indonesian: "Ada banyak orang di dalam ruangan itu.",
            note: "'people' sudah jamak → jangan tambahkan -s menjadi 'peoples'.",
          },
          {
            english: "Thank you for the useful information.",
            indonesian: "Terima kasih atas informasi yang bermanfaat ini.",
            note: "'information' adalah uncountable noun (tanpa -s dan tanpa 'a').",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Tentukan 'a' atau 'an' dari BUNYI awal kata, bukan huruf tulisannya (an hour, a university).",
      "Hafalkan bentuk jamak tak beraturan paling umum: child → children, person → people, man → men, woman → women.",
      "Kata seperti information, advice, homework, water, dan money tidak boleh ditambah -s atau memakai 'a/an'.",
    ],
    quickChecks: [
      {
        id: "qc-u6-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih artikel yang paling tepat: 'My brother wants to study at ___ European university.'",
        options: ["a", "an", "the"],
        correctIndex: 0,
        explanation:
          "'European' diawali bunyi konsonan /j/ ('Yu-ro-pi-en'), sehingga menggunakan artikel 'a'.",
      },
      {
        id: "qc-u6-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kata benda jamak tak beraturan (irregular plural) yang benar untuk 'child' dan 'person'?",
        options: [
          "childs dan persons",
          "children dan people",
          "childrens dan peoples",
        ],
        correctIndex: 1,
        explanation:
          "Bentuk jamak baku adalah 'children' dan 'people' (tanpa tambahan -s lagi).",
      },
      {
        id: "qc-u6-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat dengan Uncountable Noun yang benar?",
        options: [
          "I need an advice about my job.",
          "The teacher gave us many homeworks.",
          "She gave me some helpful information.",
        ],
        correctIndex: 2,
        explanation:
          "'Information' adalah uncountable noun sehingga bisa memakai 'some' tanpa huruf -s di akhir kata.",
      },
      {
        id: "qc-u6-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi dengan 'a' atau 'an' (1 kata): It takes ___ hour to go there by train.",
        acceptedAnswers: ["an"],
        hint: "Huruf 'h' pada 'hour' tidak dibaca (berbunyi vokal).",
        explanation:
          "Karena 'hour' dibaca /ˈaʊər/, gunakan artikel 'an'.",
      },
      {
        id: "qc-u6-5",
        type: "fill_blank",
        stage: "production",
        question: "Tuliskan bentuk jamak dari kata 'tooth' (1 kata): Brush your ___ twice a day.",
        acceptedAnswers: ["teeth"],
        hint: "Mirip perubahan pada 'foot → feet'.",
        explanation:
          "Bentuk jamak tak beraturan dari 'tooth' adalah 'teeth'.",
      },
      {
        id: "qc-u6-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi artikel spesifik (1 kata): Please close ___ window near your desk.",
        acceptedAnswers: ["the"],
        hint: "Jendelanya sudah spesifik ('dekat mejamu').",
        explanation:
          "Karena pendengar tahu persis jendela mana yang dimaksud, gunakan 'the'.",
      },
      {
        id: "qc-u6-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'Many peoples need a water every day.'",
        options: [
          "Many people need water every day.",
          "Many people needs a water every day.",
          "Much people need water every day.",
        ],
        correctIndex: 0,
        explanation:
          "'People' sudah jamak (tanpa -s) dan 'water' adalah uncountable noun (tanpa 'a').",
      },
      {
        id: "qc-u6-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kalimat yang benar untuk menyebut dua buku dan sebuah informasi:",
        options: [
          "I have two book and an information.",
          "I have two books and some information.",
          "I have two books and many informations.",
        ],
        correctIndex: 1,
        explanation:
          "'Books' berbentuk jamak (countable), sedangkan 'information' tidak dijamakkan dan dipasangkan dengan 'some'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 6: Audit Benda di Sekitarmu",
      instructions: [
        "Sebutkan 5 benda di meja Anda memakai artikel 'a/an' yang tepat dan ubah menjadi jamak.",
        "Latih kuis Nouns & Articles serta Singular & Plural di modul Grammar.",
      ],
      linkedModules: [
        {
          label: "Drill Kuis Nouns & Articles",
          href: "/grammar/nouns-articles",
          description: "Uji ketepatan memilih a, an, dan the.",
        },
        {
          label: "Pelajari Kosakata Daily Objects",
          href: "/vocabulary?category=Daily%20Objects",
          description: "Tambahkan kosakata benda sehari-hari yang bisa dihitung maupun tidak.",
        },
      ],
    },
  },
  {
    id: "a1-daily-routines",
    order: 7,
    title: "Verbal Sentence: Simple Present (+ / - / ? & Do/Does)",
    level: "A1",
    programTrack: "basic_foundation",
    skill: "grammar",
    estimatedMinutes: 20,
    description:
      "Inti terbesar metode Kampung Inggris: membedakan Kalimat Nominal vs Verbal, aturan imbuhan -s/-es/-ies untuk He/She/It, dan penggunaan do/does pada kalimat negatif & tanya.",
    learningObjective:
      "Mampu menyusun kalimat rutinitas & fakta dalam Simple Present (+, -, ?) tanpa mencampur 'am/is/are' ke dalam kalimat kata kerja.",
    prerequisiteIds: ["a1-nouns-articles-numbers"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Perbandingan Kunci: Kalimat Nominal vs Kalimat Verbal",
        explanation:
          "Inilah garis pemisah terpenting dalam bahasa Inggris dasar: kalau predikatnya bukan kata kerja (Adjective/Noun/Adverb), gunakan To Be (am/is/are). Tetapi begitu kalimatnya berisi KATA KERJA AKSI (study, work, drink, go), buang am/is/are dan gunakan langsung kata kerja bentuk 1 (V1)!",
        comparisonTable: {
          title: "Nominal Sentence vs Verbal Sentence (Simple Present)",
          columns: ["Nominal (Pakai am/is/are)", "Verbal (Pakai V1 + do/does)"],
          rows: [
            {
              left: "(+) She is busy every morning.",
              right: "(+) She works at a clinic every morning.",
            },
            {
              left: "(-) She is not busy.",
              right: "(-) She does not (doesn't) work at a clinic.",
            },
            {
              left: "(?) Is she busy?",
              right: "(?) Does she work at a clinic?",
            },
          ],
          note: "Jebakan klasik: 'I am work' atau 'She is go' itu SALAH karena menggabungkan to be + V1.",
        },
        examples: [
          {
            english: "I wake up at 5:30 and drink warm water.",
            indonesian: "Saya bangun pukul 5:30 dan minum air hangat.",
          },
          {
            english: "He studies English for thirty minutes daily.",
            indonesian: "Dia belajar bahasa Inggris selama 30 menit setiap hari.",
            note: "Akhiran konsonan + 'y' (study) berubah menjadi '-ies' untuk He/She/It.",
          },
          {
            english: "She watches educational videos after dinner.",
            indonesian: "Dia menonton video edukasi setelah makan malam.",
            note: "Kata kerja berakhiran -ch, -sh, -s, -x, -o mendapat akhiran '-es' (watches, goes).",
          },
        ],
        commonMistake: {
          wrong: "I am go to office at seven, and she don't like coffee.",
          correct: "I go to the office at seven, and she doesn't like coffee.",
          reason:
            "'Go' adalah kata kerja aksi sehingga tidak memakai 'am'; untuk subjek tunggal 'she', kata bantu negatifnya adalah 'doesn't', bukan 'don't'.",
        },
      },
      {
        title: "2. Rumus Lengkap (+ / - / ?) & Adverbs of Frequency",
        explanation:
          "Pada kalimat negatif dan tanya Simple Present, imbuhan '-s/-es' pada kata kerja SUDAH PINDAH ke kata bantu 'does'. Jadi kata kerja utamanya wajib kembali ke bentuk dasar murni (V1 tanpa -s)! Posisi kata keterangan frekuensi (always, usually, often, sometimes, never) diletakkan SEBELUM kata kerja utama, tetapi SETELAH 'to be'.",
        formulaTable: {
          positive: "(+) I/You/We/They + V1  |  He/She/It + V1-s/es",
          negative: "(-) I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
          interrogative: "(?) Do + I/You/We/They + V1?  |  Does + He/She/It + V1?",
          note: "Contoh frekuensi: 'I always study at night' (sebelum V1) vs 'I am always on time' (sesudah to be).",
        },
        examples: [
          {
            english: "Does your sister live in Jakarta? — No, she doesn't.",
            indonesian: "Apakah kakak perempuanmu tinggal di Jakarta? — Tidak.",
            note: "Perhatikan 'live' tanpa -s karena sudah ada 'Does' di depan.",
          },
          {
            english: "We usually practice speaking together.",
            indonesian: "Kami biasanya berlatih berbicara bersama.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Jangan pernah memasang 'am/is/are' sebelum V1 untuk kebiasaan rutin (salah: 'I am study', benar: 'I study').",
      "Subjek He, She, It mendapat akhiran -s/-es pada kalimat positif (+), dan kembali ke V1 murni setelah 'does/doesn't'.",
      "Always/usually/sometimes/never diletakkan sebelum V1 ('She always drinks tea') atau setelah to be ('She is always ready').",
    ],
    quickChecks: [
      {
        id: "qc-u7-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih bentuk kalimat positif yang tepat: 'Mr. Arman ___ English at our course.'",
        options: ["teach", "teaches", "is teach"],
        correctIndex: 1,
        explanation:
          "'Mr. Arman' = He (tunggal), dan kata kerja berakhiran '-ch' mendapat imbuhan '-es' menjadi 'teaches'.",
      },
      {
        id: "qc-u7-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat tanya yang benar untuk subjek 'she'?",
        options: [
          "Does she goes to campus by bus?",
          "Is she go to campus by bus?",
          "Does she go to campus by bus?",
        ],
        correctIndex: 2,
        explanation:
          "Setelah 'Does', kata kerja wajib kembali ke bentuk dasar V1 tanpa '-es': 'Does she go...?'",
      },
      {
        id: "qc-u7-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih posisi kata 'usually' yang paling tepat:",
        options: [
          "I drink usually coffee in the morning.",
          "I usually drink coffee in the morning.",
          "Usually I am drink coffee in the morning.",
        ],
        correctIndex: 1,
        explanation:
          "Adverb of frequency seperti 'usually' diletakkan di antara subjek dan kata kerja utama ('I usually drink').",
      },
      {
        id: "qc-u7-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata bantu negatif (1 kata): My parents ___ drink soda at night.",
        acceptedAnswers: ["don't", "do not"],
        hint: "'My parents' berbentuk jamak (= They).",
        explanation:
          "Subjek jamak 'My parents' menggunakan kata bantu negatif 'do not' atau 'don't'.",
      },
      {
        id: "qc-u7-5",
        type: "fill_blank",
        stage: "production",
        question: "Ubah kata 'study' sesuai subjek kalimat ini (1 kata): Rina ___ vocabulary every morning.",
        acceptedAnswers: ["studies"],
        hint: "Konsonan + 'y' berubah menjadi '-ies' untuk He/She/It.",
        explanation:
          "Untuk subjek 'Rina' (= She), kata 'study' berubah menjadi 'studies'.",
      },
      {
        id: "qc-u7-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat tanya (1 kata): ___ your brother work on Saturdays?",
        acceptedAnswers: ["does"],
        hint: "'Your brother' adalah subjek orang ketiga tunggal (= He).",
        explanation:
          "Untuk subjek 'your brother' (= He), kalimat tanya Verbal diawali dengan 'Does'.",
      },
      {
        id: "qc-u7-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'I am wake up early, and my sister don't wakes up early.'",
        options: [
          "I wake up early, and my sister doesn't wake up early.",
          "I wake up early, and my sister doesn't wakes up early.",
          "I am wake up early, and my sister isn't wake up early.",
        ],
        correctIndex: 0,
        explanation:
          "Buang 'am' sebelum 'wake up', gunakan 'doesn't' untuk 'my sister', dan kembalikan 'wakes' menjadi V1 murni 'wake'.",
      },
      {
        id: "qc-u7-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kombinasi Nominal dan Verbal yang tepat:",
        options: [
          "He is a driver, so he drives carefully.",
          "He a driver, so he is drive carefully.",
          "He is a driver, so he drive carefully.",
        ],
        correctIndex: 0,
        explanation:
          "'He is a driver' (Nominal: to be + Noun) diikuti 'he drives' (Verbal: He + V1-s).",
      },
    ],
    practiceMission: {
      title: "Misi Hari 7: Ceritakan Rutinitas & Latih Reading",
      instructions: [
        "Uji perbedaan Nominal vs Verbal di kuis Grammar Present Simple & Negatives.",
        "Baca cerita rutinitas di modul Reading atau tulis 5 kalimat kebiasaan harian di Writing Studio.",
      ],
      linkedModules: [
        {
          label: "Drill Kuis Present Simple",
          href: "/grammar/present-simple",
          description: "Latih refleks Simple Present dan aturan -s/-es.",
        },
        {
          label: "Tulis Rutinitas Harian di Writing",
          href: "/writing",
          description: "Praktik menulis paragraf kebiasaan pagi dengan struktur yang tepat.",
        },
      ],
    },
  },
  {
    id: "a1-wh-questions-time",
    order: 8,
    title: "WH-Questions, Telling Time & Prepositions (in, on, at)",
    level: "A1",
    programTrack: "basic_foundation",
    skill: "speaking",
    estimatedMinutes: 18,
    description:
      "Menguasai pola pertanyaan terbuka (What, Where, When, Who, Why, How), cara membaca jam bahasa Inggris, dan piramida preposisi waktu/tempat in, on, at.",
    learningObjective:
      "Mampu menyusun WH-Questions pada kalimat Nominal maupun Verbal, membaca jam, serta memilih in, on, atau at dengan akurat.",
    prerequisiteIds: ["a1-daily-routines"],
    relatedVocabularyCategory: "Numbers & Time",
    sections: [
      {
        title: "1. Rumus WH-Questions: Nominal vs Verbal",
        explanation:
          "Setelah memahami kalimat tanya Yes/No, Anda tinggal menempelkan kata tanya WH- di bagian paling depan untuk meminta informasi spesifik (apa, di mana, kapan, siapa, mengapa, bagaimana). Jangan lupa: pertanyaan Verbal tetap membutuhkan 'do/does' sebelum subjek!",
        formulaTable: {
          positive: "Pola Nominal: WH-word + am/is/are + Subjek (+ keterangan)?",
          negative: "Pola Verbal: WH-word + do/does + Subjek + V1 (+ objek)?",
          interrogative: "Khusus Who (menanyakan pelaku): Who + V1-s/es + objek? (tanpa do/does)",
          note: "Contoh: 'Where do you live?' (benar) — JANGAN hilangkan 'do' menjadi 'Where you live?'",
        },
        examples: [
          {
            english: "Where is the nearest train station?",
            indonesian: "Di mana stasiun kereta terdekat?",
            note: "Kalimat tanya Nominal (menanyakan lokasi → pakai 'is').",
          },
          {
            english: "What time do you usually go to bed?",
            indonesian: "Jam berapa kamu biasanya tidur?",
            note: "Kalimat tanya Verbal → wajib pakai 'do' sebelum 'you'.",
          },
          {
            english: "Why does she study English?",
            indonesian: "Mengapa dia belajar bahasa Inggris?",
          },
          {
            english: "Who teaches this morning class?",
            indonesian: "Siapa yang mengajar kelas pagi ini?",
          },
        ],
        commonMistake: {
          wrong: "Where you work? / What time she arrives?",
          correct: "Where do you work? / What time does she arrive?",
          reason:
            "Dalam kalimat tanya formal/baku bahasa Inggris, kata bantu 'do' atau 'does' wajib hadir di antara WH-word dan subjek.",
        },
      },
      {
        title: "2. Membaca Jam & Piramida Preposisi Waktu/Tempat (in, on, at)",
        explanation:
          "Piramida Pare untuk preposisi sangat mudah diingat: IN paling luas (tahun, bulan, kota, ruangan), ON di tengah (hari, tanggal, permukaan), dan AT paling sempit/spesifik (jam tepat, titik alamat). Untuk membaca jam, Anda bisa memakai cara digital modern ('seven thirty') atau cara klasik ('half past seven').",
        comparisonTable: {
          title: "Piramida Preposisi Waktu & Tempat",
          columns: ["Preposisi & Skala", "Waktu & Lokasi"],
          rows: [
            {
              left: "IN (Luas / Umum)",
              right: "in 2026, in December, in the morning • in Indonesia, in a room",
            },
            {
              left: "ON (Hari / Tanggal / Permukaan)",
              right: "on Monday, on May 17, on weekends • on the table, on Sudirman Street",
            },
            {
              left: "AT (Spesifik / Titik Jam)",
              right: "at 7:30 AM, at noon, at night • at home, at the station, at Jl. Sudirman 10",
            },
          ],
          note: "Pengecualian wajib hafal: 'in the morning / afternoon / evening', TETAPI 'at night'!",
        },
        examples: [
          {
            english: "The meeting starts at quarter past nine (9:15) on Friday.",
            indonesian: "Rapat dimulai pukul 9.15 pada hari Jumat.",
          },
          {
            english: "I was born in August, and I usually jog in the morning.",
            indonesian: "Saya lahir di bulan Agustus, dan saya biasanya jogging di pagi hari.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Rumus WH-Question Verbal: WH-word + do/does + Subjek + V1 (jangan lupa do/does!).",
      "Gunakan piramida In (bulan/tahun/pagi-sore) → On (hari/tanggal) → At (jam tepat/malam hari).",
      "Pengecualian waktu: 'in the morning/afternoon/evening', tetapi 'at night'.",
    ],
    quickChecks: [
      {
        id: "qc-u8-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pertanyaan yang susunannya benar secara tata bahasa:",
        options: [
          "Where does your brother works?",
          "Where does your brother work?",
          "Where your brother works?",
        ],
        correctIndex: 1,
        explanation:
          "Pola WH-Question Verbal: 'Where' + 'does' + subjek ('your brother') + V1 murni ('work').",
      },
      {
        id: "qc-u8-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pasangan preposisi waktu yang tepat untuk '___ Monday', '___ 7:00 AM', dan '___ night' adalah...",
        options: ["in, on, in", "on, at, at", "at, on, in"],
        correctIndex: 1,
        explanation:
          "Hari menggunakan 'on', jam tepat menggunakan 'at', dan malam hari ('night') berpasangan dengan 'at'.",
      },
      {
        id: "qc-u8-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pukul 08.30 dapat dibaca sebagai...",
        options: [
          "half past eight",
          "quarter past eight",
          "half to eight",
        ],
        correctIndex: 0,
        explanation:
          "'Half past eight' berarti 30 menit melewati pukul delapan (08.30).",
      },
      {
        id: "qc-u8-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi preposisi waktu (1 kata): Our English club meets ___ Saturdays.",
        acceptedAnswers: ["on"],
        hint: "Preposisi untuk nama-nama hari.",
        explanation:
          "Semua nama hari (Monday, Saturdays, etc.) menggunakan 'on'.",
      },
      {
        id: "qc-u8-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata bantu pertanyaan (1 kata): What time ___ the class start?",
        acceptedAnswers: ["does"],
        hint: "'The class' adalah subjek tunggal (= It).",
        explanation:
          "'The class' adalah tunggal, sehingga pertanyaan Verbal memakai 'does'.",
      },
      {
        id: "qc-u8-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi preposisi periode waktu (1 kata): I prefer studying ___ the evening.",
        acceptedAnswers: ["in"],
        hint: "Morning, afternoon, dan evening memakai preposisi yang sama.",
        explanation:
          "Gunakan 'in' untuk 'in the morning', 'in the afternoon', dan 'in the evening'.",
      },
      {
        id: "qc-u8-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'Why you are late at Monday morning?'",
        options: [
          "Why are you late on Monday morning?",
          "Why do you late on Monday morning?",
          "Why are you late in Monday morning?",
        ],
        correctIndex: 0,
        explanation:
          "Dalam pertanyaan Nominal, 'are' mendahului 'you', dan 'Monday morning' memakai 'on' karena mengandung nama hari.",
      },
      {
        id: "qc-u8-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kalimat dengan preposisi tempat dan waktu yang sepenuhnya benar:",
        options: [
          "I wait for you in the bus station at 6 PM.",
          "I wait for you at the bus station at 6 PM.",
          "I wait for you on the bus station on 6 PM.",
        ],
        correctIndex: 1,
        explanation:
          "Titik lokasi spesifik ('the bus station') dan jam ('6 PM') sama-sama memakai 'at'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 8: Wawancara Mini & Jam",
      instructions: [
        "Uji kuis Basic Prepositions dan Negatives & Questions di modul Grammar.",
        "Dengarkan dialog jadwal harian atau pertanyaan lokasi di modul Listening.",
      ],
      linkedModules: [
        {
          label: "Drill Kuis Preposisi in/on/at",
          href: "/grammar/basic-prepositions",
          description: "Mantapkan pilihan preposisi waktu dan tempat.",
        },
        {
          label: "Latihan Dialog di Listening Lab",
          href: "/listening",
          description: "Biasakan telinga menangkap informasi waktu, tempat, dan aktivitas.",
        },
      ],
    },
  },
  {
    id: "a1-present-continuous",
    order: 9,
    title: "Present Continuous: Sedang Terjadi vs Kebiasaan",
    level: "A1",
    programTrack: "basic_foundation",
    skill: "grammar",
    estimatedMinutes: 18,
    description:
      "Menguasai rumus Present Continuous (am/is/are + V-ing) untuk aktivitas yang sedang berlangsung saat ini serta membedakannya dari Simple Present.",
    learningObjective:
      "Mampu menggunakan V-ing dengan benar untuk kejadian saat ini dan mengenali kata kerja yang tidak lazim diberi -ing (stative verbs).",
    prerequisiteIds: ["a1-wh-questions-time"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Rumus Present Continuous (+ / - / ?) & Aturan Ejaan V-ing",
        explanation:
          "Kalau di Unit 7 kita membuang am/is/are untuk kebiasaan rutin, di Present Continuous kita justru WAJIB memadukan 'am/is/are + V-ing' karena aktivitasnya sedang berlangsung tepat saat kalimat diucapkan ('now', 'right now', 'at the moment').",
        formulaTable: {
          positive: "(+) Subjek + am / is / are + V-ing",
          negative: "(-) Subjek + am / is / are + not + V-ing",
          interrogative: "(?) Am / Is / Are + Subjek + V-ing?",
          note: "Ejaan V-ing: akhiran -e dibuang (make → making); pola konsonan-vokal-konsonan pendek digandakan (run → running, sit → sitting).",
        },
        examples: [
          {
            english: "I am reading a grammar module right now.",
            indonesian: "Saya sedang membaca modul tata bahasa saat ini.",
          },
          {
            english: "Look! The children are playing in the yard.",
            indonesian: "Lihat! Anak-anak sedang bermain di halaman.",
            note: "Kata 'Look!' dan 'Listen!' adalah penanda kuat kejadian sedang berlangsung sekarang.",
          },
          {
            english: "Is she writing an email at the moment? — No, she isn't.",
            indonesian: "Apakah dia sedang menulis email saat ini? — Tidak.",
          },
        ],
        commonMistake: {
          wrong: "I reading a book now, and she is writeing notes.",
          correct: "I am reading a book now, and she is writing notes.",
          reason:
            "V-ing tidak boleh berdiri sendiri tanpa 'am/is/are', dan huruf 'e' di akhir kata 'write' wajib dibuang sebelum ditambah '-ing' ('writing').",
        },
      },
      {
        title: "2. Simple Present vs Present Continuous & Stative Verbs",
        explanation:
          "Agar tidak tertukar: gunakan Simple Present untuk rutinitas berulang ('every day'), gunakan Present Continuous untuk kejadian detik ini ('now'). Selain itu, kata kerja rasa/pikiran/kepemilikan (Stative Verbs: know, like, love, want, need, believe, have = memiliki) umumnya TIDAK memakai bentuk -ing.",
        comparisonTable: {
          title: "Kapan Pakai Simple Present vs Present Continuous?",
          columns: ["Simple Present (Rutinitas / Fakta)", "Present Continuous (Sedang Terjadi Sekarang)"],
          rows: [
            {
              left: "She speaks English at work every day.",
              right: "Listen! She is speaking with a client now.",
            },
            {
              left: "I drink coffee every morning.",
              right: "I am drinking tea right now.",
            },
            {
              left: "I know the answer. (Stative Verb)",
              right: "SALAH: 'I am knowing the answer.'",
            },
          ],
        },
        examples: [
          {
            english: "Usually I take the bus, but today I am walking.",
            indonesian: "Biasanya saya naik bus, tetapi hari ini saya sedang berjalan kaki.",
          },
          {
            english: "Do you understand this lesson? (bukan 'Are you understanding?')",
            indonesian: "Apakah kamu memahami pelajaran ini?",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Present Continuous wajib menggabungkan 'am/is/are + V-ing' (jangan hilangkan to be-nya!).",
      "Hapus huruf -e akhir sebelum -ing (write → writing, make → making), dan gandakan huruf akhir pendek CVC (sit → sitting, run → running).",
      "Stative verbs (know, like, want, need, understand) tetap memakai Simple Present meskipun waktunya sekarang.",
    ],
    quickChecks: [
      {
        id: "qc-u9-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat yang benar untuk situasi yang sedang terjadi saat ini:",
        options: [
          "Quiet, please! The baby sleeps.",
          "Quiet, please! The baby is sleeping.",
          "Quiet, please! The baby sleeping.",
        ],
        correctIndex: 1,
        explanation:
          "Perintah 'Quiet, please!' menandakan kejadian berlangsung detik ini, sehingga memakai 'is + V-ing'.",
      },
      {
        id: "qc-u9-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat dengan Stative Verb yang benar?",
        options: [
          "I am wanting a glass of water right now.",
          "I want a glass of water right now.",
          "I am knowing her name now.",
        ],
        correctIndex: 1,
        explanation:
          "'Want' dan 'know' termasuk Stative Verbs yang tidak lazim memakai '-ing', jadi gunakan Simple Present ('I want').",
      },
      {
        id: "qc-u9-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Ejaan bentuk V-ing yang benar untuk kata 'make' dan 'sit' adalah...",
        options: [
          "makeing dan siting",
          "making dan sitting",
          "making dan siting",
        ],
        correctIndex: 1,
        explanation:
          "'Make' kehilangan huruf -e ('making'), sedangkan 'sit' menggandakan huruf 't' ('sitting').",
      },
      {
        id: "qc-u9-4",
        type: "fill_blank",
        stage: "production",
        question: "Ubah kata 'run' ke bentuk yang tepat (2 kata): Look! The boys ___ ___ in the park.",
        acceptedAnswers: ["are running"],
        hint: "'The boys' jamak (= They), dan huruf 'n' pada 'run' perlu digandakan.",
        explanation:
          "'The boys' memakai to be 'are', dan 'run' menjadi 'running'.",
      },
      {
        id: "qc-u9-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat tanya (1 kata): ___ you listening to the audio right now?",
        acceptedAnswers: ["are"],
        hint: "To be untuk subjek 'you' di awal kalimat tanya.",
        explanation:
          "Kalimat tanya untuk 'you' dengan V-ing diawali dengan 'Are'.",
      },
      {
        id: "qc-u9-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat negatif sekarang (2–3 kata): Don't turn off the lamp; I ___ ___ my essay.",
        acceptedAnswers: ["am writing", "'m writing"],
        hint: "Subjek 'I' + kata 'write' dalam bentuk V-ing (tanpa -e).",
        explanation:
          "'I am writing' (atau 'I'm writing') menyatakan aktivitas menulis yang sedang berlangsung.",
      },
      {
        id: "qc-u9-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'She is always walking to school every morning.'",
        options: [
          "She always walks to school every morning.",
          "She always walking to school every morning.",
          "She is walk to school every morning.",
        ],
        correctIndex: 0,
        explanation:
          "Kata 'every morning' menandakan kebiasaan rutin, sehingga gunakan Simple Present ('always walks'), bukan Present Continuous.",
      },
      {
        id: "qc-u9-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat: 'Why you are looking at your phone during the quiz?'",
        options: [
          "Why are you looking at your phone during the quiz?",
          "Why do you looking at your phone during the quiz?",
          "Why are you look at your phone during the quiz?",
        ],
        correctIndex: 0,
        explanation:
          "Pada kalimat tanya Present Continuous, 'are' berada sebelum 'you', dan kata kerjanya tetap V-ing ('looking').",
      },
    ],
    practiceMission: {
      title: "Misi Hari 9: Deskripsikan Kondisi Sekarang",
      instructions: [
        "Lihat sekeliling Anda dan ucapkan 3 kalimat tentang apa yang sedang terjadi sekarang memakai 'is/are + V-ing'.",
        "Uji perbedaan rutinitas vs kejadian sekarang di kuis Grammar Present Continuous.",
      ],
      linkedModules: [
        {
          label: "Latihan Kuis Present Continuous",
          href: "/grammar/present-continuous",
          description: "Bedakan Simple Present dan Present Continuous lewat latihan soal.",
        },
        {
          label: "Baca Bacaan A1 di Reading Corner",
          href: "/reading",
          description: "Temukan penggunaan tenses dalam teks bacaan nyata.",
        },
      ],
    },
  },
  {
    id: "a1-simple-past-foundation",
    order: 10,
    title: "Simple Past: Cerita Masa Lalu (Was/Were, V2 & Did)",
    level: "A1",
    programTrack: "basic_foundation",
    skill: "reading",
    estimatedMinutes: 20,
    description:
      "Penutup Program 1 Basic Foundation: menguasai cara menceritakan peristiwa lampau (kemarin, minggu lalu) menggunakan Nominal Past (was/were) dan Verbal Past (V2 & did).",
    learningObjective:
      "Mampu membedakan was/were vs V2/did, menguasai daftar kata kerja lampau tak beraturan paling sering dipakai, dan menghindari kesalahan 'Did you went?'.",
    prerequisiteIds: ["a1-present-continuous"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Nominal Past (was/were) vs Verbal Past (V2 & did)",
        explanation:
          "Sama persis dengan logika Present di Unit 5 & 7, masa lalu juga terbagi dua: jika tidak ada aksi (hanya sifat/profesi/lokasi di masa lalu), ubah am/is menjadi 'was' dan are menjadi 'were'. Tetapi jika ada kata kerja aksi, gunakan Kata Kerja Bentuk 2 (V2) pada kalimat positif (+), dan kembalikan ke V1 saat muncul 'did / didn't'!",
        comparisonTable: {
          title: "Nominal Past vs Verbal Past (Simple Past)",
          columns: ["Nominal Past (was / were + ANA)", "Verbal Past (V2 / did + V1)"],
          rows: [
            {
              left: "(+) I was tired yesterday. / They were late.",
              right: "(+) I went to Bandung. / She studied last night.",
            },
            {
              left: "(-) I wasn't tired. / They weren't late.",
              right: "(-) I didn't go to Bandung. / She didn't study.",
            },
            {
              left: "(?) Were you tired? / Was she at home?",
              right: "(?) Did you go to Bandung? / Did she study?",
            },
          ],
          note: "Penanda waktu lampau: yesterday, last night/week/month, two days ago, in 2022.",
        },
        examples: [
          {
            english: "Yesterday was busy, so I stayed at home.",
            indonesian: "Kemarin hari yang sibuk, jadi saya tinggal di rumah.",
            note: "'was' (Nominal) + 'stayed' (Verbal regular V2 + -ed).",
          },
          {
            english: "We ate lunch together an hour ago.",
            indonesian: "Kami makan siang bersama satu jam yang lalu.",
            note: "'ate' adalah V2 tak beraturan dari 'eat'.",
          },
          {
            english: "Did you see Rani at the station? — Yes, I did.",
            indonesian: "Apakah kamu melihat Rani di stasiun? — Ya.",
            note: "Perhatikan: setelah 'Did', pakai 'see' (V1), BUKAN 'saw' (V2).",
          },
        ],
        commonMistake: {
          wrong: "Did you went to the market? — No, I wasn't go.",
          correct: "Did you go to the market? — No, I didn't go.",
          reason:
            "Di kalimat negatif dan tanya Verbal Past, 'did/didn't' sudah menandakan lampau — jadi kata kerja wajib kembali ke V1 ('go'), dan jangan pernah memakai 'was/were' sebelum kata kerja aksi dasar.",
        },
      },
      {
        title: "2. Kata Kerja Tak Beraturan (Irregular Verbs) Paling Krusial",
        explanation:
          "Kata kerja beraturan cukup ditambah '-ed' (work → worked, visit → visited, study → studied). Namun kata kerja harian paling populer kebanyakan tak beraturan (Irregular Verbs) sehingga wajib dihafal pasangannya sejak level A1.",
        comparisonTable: {
          title: "10 Pasangan V1 → V2 Wajib Hafal di Program 1",
          columns: ["V1 → V2", "V1 → V2"],
          rows: [
            { left: "go → went (pergi)", right: "eat → ate (makan)" },
            { left: "see → saw (melihat)", right: "buy → bought (membeli)" },
            { left: "take → took (mengambil)", right: "write → wrote (menulis)" },
            { left: "speak → spoke (berbicara)", right: "make → made (membuat)" },
            { left: "have → had (memiliki)", right: "come → came (datang)" },
          ],
        },
        examples: [
          {
            english: "She bought a new notebook and wrote five sentences.",
            indonesian: "Dia membeli buku catatan baru dan menulis lima kalimat.",
          },
          {
            english: "I didn't have time yesterday, but I had a great morning today.",
            indonesian: "Saya tidak punya waktu kemarin, tetapi pagi ini sangat menyenangkan.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan 'was' (I, He, She, It) dan 'were' (You, We, They) untuk kalimat Nominal masa lalu.",
      "Pada kalimat Verbal Past positif (+), gunakan V2; pada bentuk negatif (-) dan tanya (?), gunakan 'didn't / Did + V1'.",
      "Kuasai minimal 10 irregular verbs inti (went, ate, saw, bought, took, wrote, spoke, made, had, came).",
    ],
    quickChecks: [
      {
        id: "qc-u10-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih bentuk lampau Nominal yang tepat: 'Where ___ you and your brother last Sunday?'",
        options: ["was", "were", "did"],
        correctIndex: 1,
        explanation:
          "Subjek 'you and your brother' berjumlah jamak dan tidak ada kata kerja aksi di kalimat, sehingga memakai 'were'.",
      },
      {
        id: "qc-u10-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat tanya Simple Past yang benar?",
        options: [
          "Did you bought the book yesterday?",
          "Were you buy the book yesterday?",
          "Did you buy the book yesterday?",
        ],
        correctIndex: 2,
        explanation:
          "Setelah 'Did', kata kerja utama wajib kembali ke V1 ('buy', bukan 'bought').",
      },
      {
        id: "qc-u10-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pasangan bentuk V2 tak beraturan yang benar untuk 'speak', 'write', dan 'take' adalah...",
        options: [
          "speaked, writed, taked",
          "spoke, wrote, took",
          "spoken, written, taken",
        ],
        correctIndex: 1,
        explanation:
          "Bentuk V2 (Simple Past) untuk ketiganya adalah 'spoke', 'wrote', dan 'took'.",
      },
      {
        id: "qc-u10-4",
        type: "fill_blank",
        stage: "production",
        question: "Isi dengan V2 yang tepat dari kata 'go' (1 kata): Last weekend, my family ___ to the beach.",
        acceptedAnswers: ["went"],
        hint: "Bentuk lampau tak beraturan dari 'go'.",
        explanation:
          "Bentuk V2 dari 'go' adalah 'went'.",
      },
      {
        id: "qc-u10-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat negatif masa lalu (1–2 kata): I was tired, so I ___ watch TV last night.",
        acceptedAnswers: ["didn't", "did not"],
        hint: "Gabungkan kata bantu lampau 'did' dengan 'not'.",
        explanation:
          "Untuk meniadakan kata kerja aksi di masa lalu, gunakan 'didn't' atau 'did not' sebelum V1.",
      },
      {
        id: "qc-u10-6",
        type: "fill_blank",
        stage: "production",
        question: "Isi dengan was/were (1 kata): The exam questions ___ very clear yesterday.",
        acceptedAnswers: ["were"],
        hint: "Perhatikan bentuk jamak 'questions'.",
        explanation:
          "Karena 'The exam questions' berbentuk jamak (= They), gunakan 'were'.",
      },
      {
        id: "qc-u10-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'She didn't went to class because she was sick.'",
        options: [
          "She didn't go to class because she was sick.",
          "She wasn't go to class because she was sick.",
          "She didn't went to class because she were sick.",
        ],
        correctIndex: 0,
        explanation:
          "Setelah 'didn't', gunakan V1 murni ('go'), sedangkan 'she' memakai 'was'.",
      },
      {
        id: "qc-u10-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat cerita: 'Two days ago, I buy some fruit and eat it after dinner.'",
        options: [
          "Two days ago, I bought some fruit and ate it after dinner.",
          "Two days ago, I buyed some fruit and eated it after dinner.",
          "Two days ago, I was buy some fruit and ate it after dinner.",
        ],
        correctIndex: 0,
        explanation:
          "'Two days ago' menandakan masa lalu, jadi kedua kata kerja wajib memakai V2 irregular: 'bought' dan 'ate'.",
      },
    ],
    practiceMission: {
      title: "Misi Hari 10: Lulus Program 1 Basic Foundation!",
      instructions: [
        "Uji penguasaan Simple Past Anda lewat kuis Grammar Simple Past.",
        "Ceritakan kegiatan Anda kemarin (minimal 4 kalimat memakai was/were dan V2) di Writing Studio, lalu lanjutkan ke Unit 11 (Program 2: A2)!",
      ],
      linkedModules: [
        {
          label: "Drill Kuis Grammar: Simple Past",
          href: "/grammar/simple-past",
          description: "Uji ketepatan was/were, did, dan irregular verbs V2.",
        },
        {
          label: "Tulis Cerita Kemarin di Writing",
          href: "/writing",
          description: "Terapkan materi Program 1 ke dalam satu paragraf pengalaman nyata.",
        },
      ],
    },
  },
];
