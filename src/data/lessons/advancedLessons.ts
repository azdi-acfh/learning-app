import type { LessonItem } from "@/types/learning";

export const ADVANCED_LESSONS: LessonItem[] = [
  {
    id: "a2-past-experiences",
    order: 7,
    title: "Past Experiences & Travel Stories",
    level: "A2",
    skill: "speaking",
    estimatedMinutes: 15,
    description:
      "Menceritakan pengalaman perjalanan dan kejadian akhir pekan secara runtut menggunakan Simple Past.",
    learningObjective:
      "Mampu menceritakan pengalaman masa lalu dengan urutan waktu yang jelas (first, then, after that).",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Travel & Everyday Life",
    sections: [
      {
        title: "1. Menjelaskan Pengalaman Masa Lalu",
        explanation:
          "Pada tingkat A2, Anda mulai merangkai beberapa kalimat masa lalu menjadi cerita singkat menggunakan kata hubung urutan seperti 'First', 'Then', dan 'Finally'.",
        formula: "Time Marker (Last week) + Subject + Verb 2 + Details",
        examples: [
          {
            english: "Last month, I visited Yogyakarta by train.",
            indonesian: "Bulan lalu, saya mengunjungi Yogyakarta naik kereta.",
          },
          {
            english: "First, we checked in at a cozy hotel near the station.",
            indonesian: "Pertama, kami check-in di hotel yang nyaman dekat stasiun.",
          },
          {
            english: "It was an unforgettable experience.",
            indonesian: "Itu adalah pengalaman yang tak terlupakan.",
          },
        ],
        commonMistake: {
          wrong: "Last weekend, I go to the beach and eat seafood.",
          correct: "Last weekend, I went to the beach and ate seafood.",
          reason:
            "Semua kata kerja yang menceritakan peristiwa yang sudah selesai di masa lalu perlu memakai bentuk lampau (V2).",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-a2-1",
        question: "Pilih kalimat cerita lampau yang paling tepat:",
        options: [
          "Yesterday, I lose my luggage at the station.",
          "Yesterday, I lost my luggage at the station.",
          "Yesterday, I losing my luggage at the station.",
        ],
        correctIndex: 1,
        explanation:
          "'Lose' berubah menjadi bentuk lampau tidak beraturan 'lost' karena terjadi 'yesterday'.",
      },
      {
        id: "qc-a2-2",
        question: "Kata penghubung mana yang berarti 'Setelah itu'?",
        options: ["First", "After that", "Before"],
        correctIndex: 1,
        explanation: "'After that' digunakan untuk melanjutkan urutan cerita.",
      },
    ],
  },
  {
    id: "a2-comparisons-plans",
    order: 8,
    title: "Comparisons & Future Plans",
    level: "A2",
    skill: "grammar",
    estimatedMinutes: 15,
    description:
      "Membandingkan dua pilihan (cheaper, more convenient) dan menyatakan rencana masa depan dengan 'going to'.",
    learningObjective:
      "Mampu membandingkan pilihan sehari-hari dan menyampaikan rencana yang sudah diputuskan.",
    prerequisiteIds: ["a2-past-experiences"],
    relatedVocabularyCategory: "Travel & Everyday Life",
    sections: [
      {
        title: "1. Membandingkan Dua Hal (Comparatives)",
        explanation:
          "Untuk kata sifat pendek (1 suku kata), tambahkan '-er' (cheaper, faster). Untuk kata sifat panjang (2+ suku kata), gunakan 'more + adjective' (more convenient, more affordable).",
        formula: "Adj-er + than | more + Adj + than",
        examples: [
          {
            english: "Taking the train is faster than driving.",
            indonesian: "Naik kereta lebih cepat daripada menyetir.",
          },
          {
            english: "This cafe is more affordable than the hotel restaurant.",
            indonesian: "Kafe ini lebih terjangkau daripada restoran hotel.",
          },
        ],
        commonMistake: {
          wrong: "This route is more cheaper than the highway.",
          correct: "This route is cheaper than the highway.",
          reason: "Jangan menggabungkan 'more' dan akhiran '-er' bersamaan.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-a2-comp-1",
        question: "Manakah bentuk perbandingan yang benar untuk 'convenient'?",
        options: ["convenienter", "more convenient", "most convenienter"],
        correctIndex: 1,
        explanation:
          "Karena 'convenient' memiliki lebih dari dua suku kata, gunakan 'more convenient'.",
      },
      {
        id: "qc-a2-comp-2",
        question: "Kalimat mana yang menyatakan rencana yang sudah diputuskan?",
        options: [
          "I am going to improve my schedule next week.",
          "I going improve my schedule next week.",
          "I went to improve my schedule next week.",
        ],
        correctIndex: 0,
        explanation: "Pola rencana terencana adalah 'am/is/are + going to + V1'.",
      },
    ],
  },
  {
    id: "b1-present-perfect",
    order: 9,
    title: "Present Perfect & Life Experiences",
    level: "B1",
    skill: "grammar",
    estimatedMinutes: 16,
    description:
      "Menghubungkan pengalaman masa lalu dengan kondisi saat ini menggunakan have/has + V3.",
    learningObjective:
      "Membedakan kapan menggunakan Present Perfect (pengalaman tanpa waktu spesifik) dan Simple Past (waktu spesifik).",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Pengalaman yang Relevan Hingga Sekarang",
        explanation:
          "Gunakan 'have/has + Verb 3 (past participle)' ketika membicarakan pengalaman hidup ('ever', 'never', 'already', 'yet') atau hasil yang masih terasa sampai sekarang.",
        formula: "Subject + have / has + Verb 3",
        examples: [
          {
            english: "I have worked on several international projects.",
            indonesian: "Saya pernah mengerjakan beberapa proyek internasional.",
          },
          {
            english: "She has already finished the report.",
            indonesian: "Dia sudah menyelesaikan laporannya.",
          },
        ],
        commonMistake: {
          wrong: "I have visited Bali last year.",
          correct: "I visited Bali last year. / I have visited Bali twice.",
          reason:
            "Jika menyebutkan waktu lampau yang sudah selesai dan spesifik ('last year'), gunakan Simple Past, bukan Present Perfect.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-b1-1",
        question: "Pilih kalimat yang benar:",
        options: [
          "Have you ever collaborate with a remote team?",
          "Have you ever collaborated with a remote team?",
          "Did you ever collaborated with a remote team?",
        ],
        correctIndex: 1,
        explanation: "Setelah 'have + subject', kata kerja harus dalam bentuk V3 ('collaborated').",
      },
      {
        id: "qc-b1-2",
        question: "Manakah yang paling tepat jika waktu kejadiannya spesifik ('yesterday')?",
        options: [
          "We have met the deadline yesterday.",
          "We met the deadline yesterday.",
          "We are meet the deadline yesterday.",
        ],
        correctIndex: 1,
        explanation: "Penanda waktu lampau spesifik ('yesterday') selalu memakai Simple Past ('met').",
      },
    ],
  },
  {
    id: "b1-workplace-opinions",
    order: 10,
    title: "Workplace Communication & Opinions",
    level: "B1",
    skill: "speaking",
    estimatedMinutes: 15,
    description:
      "Menyampaikan ide, meminta feedback, serta menyetujui atau menolak pendapat secara profesional.",
    learningObjective:
      "Mampu mengutarakan pendapat dan ketidaksetujuan secara sopan dalam diskusi kerja atau studi.",
    prerequisiteIds: ["b1-present-perfect"],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Menyampaikan Pendapat dengan Sopan",
        explanation:
          "Di tingkat B1, penting untuk melunakkan pendapat agar terdengar profesional, misalnya memakai 'In my opinion', 'From my perspective', atau 'I see your point, however...'.",
        examples: [
          {
            english: "From my perspective, we should clarify the deadline first.",
            indonesian: "Dari sudut pandang saya, kita sebaiknya memperjelas tenggat waktu dulu.",
          },
          {
            english: "I see your point, however, that option might be less efficient.",
            indonesian: "Saya mengerti maksud Anda, namun opsi itu mungkin kurang efisien.",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-b1-work-1",
        question: "Ungkapan mana yang paling sopan untuk menyatakan ketidaksetujuan dalam rapat?",
        options: [
          "You are completely wrong.",
          "I see your point, however I think we need another approach.",
          "No, that is impossible.",
        ],
        correctIndex: 1,
        explanation:
          "Mengakui sudut pandang lawan bicara terlebih dahulu ('I see your point, however...') terdengar jauh lebih profesional.",
      },
      {
        id: "qc-b1-work-2",
        question: "Apa arti phrasal verb 'bring up' dalam diskusi?",
        options: ["Menunda rapat", "Mengangkat/membahas sebuah topik", "Menolak tawaran"],
        correctIndex: 1,
        explanation: "'Bring up' berarti mengangkat topik atau isu ke dalam pembicaraan.",
      },
    ],
  },
  {
    id: "b2-idioms-phrasal-verbs",
    order: 11,
    title: "Idioms & Phrasal Verbs in Context",
    level: "B2",
    skill: "vocabulary",
    estimatedMinutes: 18,
    description:
      "Memahami makna figuratif idiom populer dan phrasal verbs yang sering muncul di dunia kerja serta media berbahasa Inggris.",
    learningObjective:
      "Menggunakan idiom dan phrasal verbs secara tepat tanpa menerjemahkannya secara harfiah.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Idioms & Expressions",
    sections: [
      {
        title: "1. Mengapa Idiom Tidak Bisa Diterjemahkan Kata per Kata",
        explanation:
          "Idiom adalah gabungan kata yang memiliki makna kiasan baru. Misalnya, 'break the ice' tidak berarti memecahkan es secara fisik, melainkan mencairkan suasana yang kaku.",
        examples: [
          {
            english: "A quick warm-up game helped break the ice.",
            indonesian: "Permainan pemanasan singkat membantu mencairkan suasana.",
          },
          {
            english: "Your suggestion really hit the nail on the head.",
            indonesian: "Saranmu benar-benar tepat mengenai sasaran.",
          },
          {
            english: "Let's review the scope so we are all on the same page.",
            indonesian: "Mari tinjau ruang lingkupnya agar kita semua sepemahaman.",
          },
        ],
        commonMistake: {
          wrong: "Let's break an ice before the meeting.",
          correct: "Let's break the ice before the meeting.",
          reason:
            "Bentuk idiom bersifat tetap ('break the ice'), jangan mengganti artikel 'the' menjadi 'a/an'.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-b2-1",
        question: "Jika seseorang berkata 'I am feeling a bit under the weather', apa maksudnya?",
        options: [
          "Ia sedang kehujanan di luar.",
          "Ia merasa kurang enak badan.",
          "Ia sedang meramal cuaca.",
        ],
        correctIndex: 1,
        explanation: "'Under the weather' adalah idiom yang berarti merasa kurang sehat / agak sakit.",
      },
      {
        id: "qc-b2-2",
        question: "Idiom mana yang tepat untuk menyatakan 'berusaha menghadapi tugas sulit tanpa menunda lagi'?",
        options: ["Cut corners", "Bite the bullet", "Call it a day"],
        correctIndex: 1,
        explanation: "'Bite the bullet' berarti memberanikan diri menghadapi situasi sulit.",
      },
    ],
  },
  {
    id: "b2-persuasive-arguments",
    order: 12,
    title: "Structuring Persuasive Arguments",
    level: "B2",
    skill: "writing",
    estimatedMinutes: 18,
    description:
      "Membangun argumen yang kuat dengan klaim, bukti, sanggahan (counterargument), dan kata hubung kontras.",
    learningObjective:
      "Menyusun argumen seimbang menggunakan perangkat kohesi seperti 'nevertheless', 'whereas', dan 'consequently'.",
    prerequisiteIds: ["b2-idioms-phrasal-verbs"],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Menyeimbangkan Klaim dan Sanggahan",
        explanation:
          "Tulisan dan presentasi tingkat B2 tidak hanya menyampaikan pendapat sepihak, tetapi juga mengakui sudut pandang berlawanan sebelum memperkuat argumen utama.",
        formula: "Although [Sanggahan], [Argumen Utama] because [Bukti].",
        examples: [
          {
            english:
              "Although remote work poses communication challenges, it can foster higher autonomy when clear guidelines exist.",
            indonesian:
              "Meskipun kerja jarak jauh menghadirkan tantangan komunikasi, ia dapat menumbuhkan kemandirian lebih tinggi bila pedoman jelas tersedia.",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-b2-arg-1",
        question: "Kata penghubung mana yang menunjukkan hubungan sebab-akibat formal?",
        options: ["Nevertheless", "Consequently", "Whereas"],
        correctIndex: 1,
        explanation: "'Consequently' berarti 'oleh karena itu / akibatnya'.",
      },
      {
        id: "qc-b2-arg-2",
        question: "Pilih struktur kalimat yang tepat dengan 'Although':",
        options: [
          "Although it is controversial, but many support the reform.",
          "Although it is controversial, many support the reform.",
          "Although of the controversy, many support the reform.",
        ],
        correctIndex: 1,
        explanation:
          "Setelah klausa 'Although...', jangan menambahkan 'but' lagi pada klausa utama.",
      },
    ],
  },
  {
    id: "c1-nuanced-discourse",
    order: 13,
    title: "Nuanced Tone, Hedging & Academic Discourse",
    level: "C1",
    skill: "reading",
    estimatedMinutes: 20,
    description:
      "Menguasai strategi hedging ('tends to', 'ostensibly', 'may mitigate') dan kosakata akademik presisi.",
    learningObjective:
      "Mampu membedakan pernyataan absolut dari pernyataan bernuansa hati-hati dalam teks C1.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Academic & Formal",
    sections: [
      {
        title: "1. Hedging dalam Komunikasi Akademik & Eksekutif",
        explanation:
          "Penutur mahir jarang membuat klaim mutlak tanpa bukti penuh. Hedging ('appears to', 'to a certain extent', 'may mitigate') menunjukkan ketelitian berpikir dan objektivitas.",
        examples: [
          {
            english:
              "Structured feedback appears to mitigate anxiety among novice speakers.",
            indonesian:
              "Umpan balik terstruktur tampaknya dapat mengurangi kecemasan di kalangan pembicara pemula.",
          },
          {
            english:
              "Independent data corroborate the preliminary ramifications of this shift.",
            indonesian:
              "Data independen menguatkan dampak awal dari pergeseran ini.",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-c1-1",
        question: "Mengapa penulis C1 menggunakan ungkapan hedging seperti 'appears to indicate'?",
        options: [
          "Karena penulis tidak menguasai tata bahasa.",
          "Untuk menjaga ketepatan klaim agar tidak berlebihan di luar bukti.",
          "Agar kalimat menjadi lebih pendek.",
        ],
        correctIndex: 1,
        explanation:
          "Hedging menjaga objektivitas ilmiah dan menghindari generalisasi yang terlalu absolut.",
      },
      {
        id: "qc-c1-2",
        question: "Apa arti paling tepat dari kata 'mitigate'?",
        options: [
          "Memperparah masalah",
          "Mengurangi tingkat keparahan atau dampak negatif",
          "Menghindari diskusi",
        ],
        correctIndex: 1,
        explanation: "'Mitigate' berarti meringankan atau mengurangi dampak buruk.",
      },
    ],
  },
  {
    id: "c1-inversion-emphasis",
    order: 14,
    title: "Inversion, Emphasis & Complex Clauses",
    level: "C1",
    skill: "grammar",
    estimatedMinutes: 20,
    description:
      "Menggunakan inversi negatif ('Not only did...', 'Seldom have...') dan cleft sentences untuk memberi penekanan retoris.",
    learningObjective:
      "Menyusun kalimat inversi formal dengan urutan kata kerja bantu yang tepat.",
    prerequisiteIds: ["c1-nuanced-discourse"],
    relatedVocabularyCategory: "Academic & Formal",
    sections: [
      {
        title: "1. Inversi Setelah Frasa Negatif/Pembatas",
        explanation:
          "Ketika kalimat diawali adverbia negatif atau pembatas seperti 'Not only', 'Never', 'Rarely', atau 'Under no circumstances', urutan subjek dan kata kerja bantu dibalik seperti kalimat tanya.",
        formula: "Negative Adverbial + Auxiliary + Subject + Main Verb",
        examples: [
          {
            english: "Not only did she master the syntax, but she also spoke eloquently.",
            indonesian: "Ia tidak hanya menguasai sintaksisnya, tetapi juga berbicara dengan fasih.",
          },
          {
            english: "Rarely have we encountered such unprecedented results.",
            indonesian: "Jarang sekali kami menjumpai hasil yang belum pernah terjadi sebelumnya seperti ini.",
          },
        ],
        commonMistake: {
          wrong: "Not only she finished early, she also helped others.",
          correct: "Not only did she finish early, she also helped others.",
          reason:
            "Setelah 'Not only' di awal kalimat, kata kerja bantu 'did' wajib mendahului subjek 'she'.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-c1-inv-1",
        question: "Pilih kalimat inversi yang gramatikal:",
        options: [
          "Never I have seen such equanimity.",
          "Never have I seen such equanimity.",
          "Never did I saw such equanimity.",
        ],
        correctIndex: 1,
        explanation: "Setelah 'Never' di awal kalimat, gunakan 'have + I + seen'.",
      },
      {
        id: "qc-c1-inv-2",
        question: "Lengkapi: 'Seldom ___ such pragmatic policies implemented swiftly.'",
        options: ["are", "is", "does"],
        correctIndex: 0,
        explanation: "'Policies' jamak dan kalimat pasif, sehingga memakai 'are' sebelum subjek.",
      },
    ],
  },
  {
    id: "c2-rhetorical-precision",
    order: 15,
    title: "Lexical Precision & Rhetorical Mastery",
    level: "C2",
    skill: "vocabulary",
    estimatedMinutes: 20,
    description:
      "Memilih diksi C2 yang tepat nuansa (ephemeral, quintessential, obfuscate, equanimity) serta menghindari ambiguitas yang tidak disengaja.",
    learningObjective:
      "Membedakan nuansa register, konotasi, dan ketepatan pilihan kata pada level mahir (C2).",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Advanced & Nuanced",
    sections: [
      {
        title: "1. Ketepatan Nuansa Kata (Connotation & Register)",
        explanation:
          "Pada tingkat C2, dua kata yang tampak bersinonim memiliki nuansa berbeda. Misalnya, 'ephemeral' menekankan sifat singkat yang puitis atau rapuh, sementara 'temporary' bersifat netral.",
        examples: [
          {
            english: "Ostensibly benign reforms can obfuscate deeper structural flaws.",
            indonesian:
              "Reformasi yang tampaknya tidak berbahaya dapat mengaburkan kelemahan struktural yang lebih dalam.",
          },
          {
            english: "A perspicacious critic juxtaposes intent against measurable outcome.",
            indonesian:
              "Kritikus yang tajam pengamatannya menjajarkan niat dengan hasil yang terukur.",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-c2-1",
        question: "Kata mana yang paling tepat untuk menggambarkan informasi yang sengaja dibuat berbelit agar sulit dipahami?",
        options: ["Corroborate", "Obfuscate", "Disseminate"],
        correctIndex: 1,
        explanation: "'Obfuscate' berarti mengaburkan atau membuat sesuatu sengaja tidak jelas.",
      },
      {
        id: "qc-c2-2",
        question: "Apa arti idiom 'take it with a grain of salt'?",
        options: [
          "Menerima informasi dengan sikap kritis/hati-hati",
          "Menolak seluruh fakta secara mutlak",
          "Mencampur masakan dengan garam",
        ],
        correctIndex: 0,
        explanation: "Idiom ini berarti menyikapi klaim dengan skeptisisme sehat sebelum memverifikasinya.",
      },
    ],
  },
  {
    id: "c2-synthesis-mastery",
    order: 16,
    title: "Synthesis, Subtle Irony & High-Register Style",
    level: "C2",
    skill: "writing",
    estimatedMinutes: 22,
    description:
      "Menyintesis berbagai sudut pandang kompleks, menggunakan ellipsis/nominalisation, serta menyampaikan kritik halus secara elegan.",
    learningObjective:
      "Mampu menulis dan menilai teks bernuansa tinggi dengan kohesi, variasi ritme kalimat, dan kontrol register penuh.",
    prerequisiteIds: ["c2-rhetorical-precision"],
    relatedVocabularyCategory: "Advanced & Nuanced",
    sections: [
      {
        title: "1. Sintesis & Nominalisasi Tingkat C2",
        explanation:
          "Nominalisasi mengubah klausa kerja menjadi frasa benda padat untuk gaya editorial atau akademik tingkat tinggi, sambil menjaga kejelasan agar tidak jatuh ke jargon berlebihan.",
        examples: [
          {
            english:
              "The rapid proliferation of ephemeral trends warrants measured scrutiny rather than uncritical adoption.",
            indonesian:
              "Pesatnya penyebaran tren sesaat menuntut kajian terukur alih-alih adopsi tanpa sikap kritis.",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-c2-syn-1",
        question: "Manakah definisi paling tepat dari 'double-edged sword'?",
        options: [
          "Keuntungan murni tanpa risiko",
          "Sesuatu yang memberi manfaat besar sekaligus membawa risiko serius",
          "Kesepakatan resmi tanpa syarat",
        ],
        correctIndex: 1,
        explanation: "'Double-edged sword' menggambarkan situasi atau alat yang memiliki sisi positif dan negatif sekaligus.",
      },
      {
        id: "qc-c2-syn-2",
        question: "Apa makna 'equanimity' dalam konteks menghadapi krisis?",
        options: [
          "Kepanikan mendadak",
          "Ketenangan batin dan kendali diri yang stabil",
          "Sikap masa bodoh tanpa tanggung jawab",
        ],
        correctIndex: 1,
        explanation: "'Equanimity' merujuk pada kestabilan mental dan ketenangan di bawah tekanan.",
      },
    ],
  },
];
