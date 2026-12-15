import type { LessonItem } from "@/types/learning";

export const PROGRAM2_FLUENCY_LESSONS: LessonItem[] = [
  {
    id: "a2-past-experiences",
    order: 11,
    title: "Past Experiences, Past Continuous & Storytelling",
    level: "A2",
    programTrack: "fluency_applied",
    skill: "speaking",
    estimatedMinutes: 18,
    description:
      "Menceritakan pengalaman perjalanan dan kejadian akhir pekan secara runtut dengan kata hubung waktu serta kombinasi Simple Past dan Past Continuous.",
    learningObjective:
      "Mampu merangkai cerita masa lalu yang mengalir memakai sequence connectors (first, then, after that, finally) dan pola 'was/were + V-ing when V2'.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Travel & Everyday Life",
    sections: [
      {
        title: "1. Merangkai Cerita Runtut (Storytelling Sequence Connectors)",
        explanation:
          "Agar cerita masa lalu tidak terdengar seperti daftar kalimat terpisah, gunakan kata hubung urutan di awal kalimat untuk memandu pendengar dari awal kejadian hingga penutup. Pastikan seluruh kata kerja utama dalam cerita tetap memakai bentuk lampau (V2 / was-were).",
        formula: "Time Marker (Last month) + First, S + V2... → Then, ... → After that, ... → Finally, ...",
        examples: [
          {
            english: "First, we checked in at a cozy hotel near the station.",
            indonesian: "Pertama, kami check-in di hotel yang nyaman dekat stasiun.",
          },
          {
            english: "After that, we explored the local street market on foot.",
            indonesian: "Setelah itu, kami menjelajahi pasar malam setempat dengan berjalan kaki.",
          },
          {
            english: "Finally, we returned home with wonderful memories.",
            indonesian: "Akhirnya, kami pulang membawa kenangan yang indah.",
          },
        ],
        commonMistake: {
          wrong: "Last weekend, I went to Bali. First, I visit the beach and eat seafood.",
          correct: "Last weekend, I went to Bali. First, I visited the beach and ate seafood.",
          reason:
            "Jangan kembali ke V1 di tengah cerita masa lalu; pertahankan konsistensi bentuk lampau (V2) hingga cerita selesai.",
        },
      },
      {
        title: "2. Kejadian Sedang Berlangsung yang Disela (Past Continuous + Simple Past)",
        explanation:
          "Dalam cerita nyata, sering ada satu aktivitas yang sedang berlangsung di masa lalu (Past Continuous: was/were + V-ing), lalu tiba-tiba disela oleh kejadian singkat (Simple Past: V2). Gunakan 'when' sebelum kejadian singkat, atau 'while' sebelum aktivitas yang sedang berlangsung.",
        comparisonTable: {
          title: "Memadukan Simple Past vs Past Continuous dalam Cerita",
          columns: ["Simple Past (Kejadian Singkat / Penyelanya)", "Past Continuous (Aktivitas Latar yang Sedang Terjadi)"],
          rows: [
            {
              left: "The phone suddenly rang.",
              right: "I was cooking dinner when the phone rang.",
            },
            {
              left: "It started to rain heavily.",
              right: "While we were walking to the museum, it started to rain.",
            },
            {
              left: "He arrived at the cafe.",
              right: "I was reading an article when he arrived.",
            },
          ],
          note: "Dua aktivitas berlangsung bersamaan di masa lalu memakai 'while' + Past Continuous di kedua sisi.",
        },
        examples: [
          {
            english: "I was waiting for the bus when I met my former classmate.",
            indonesian: "Saya sedang menunggu bus ketika bertemu mantan teman sekelas saya.",
          },
          {
            english: "While she was driving to work, she listened to an English podcast.",
            indonesian: "Selagi menyetir ke kantor, dia mendengarkan podcast bahasa Inggris.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan sequence markers (First, Then, After that, Finally) agar alur cerita mudah diikuti pendengar.",
      "Gunakan pola 'was/were + V-ing when V2' untuk menggambarkan aktivitas yang disela kejadian tiba-tiba.",
      "Pastikan konsistensi tenses lampau (V2 / was-were) dari awal hingga akhir cerita.",
    ],
    quickChecks: [
      {
        id: "qc-u11-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat yang menggambarkan aktivitas sedang berlangsung lalu disela kejadian singkat:",
        options: [
          "We slept when the alarm rings.",
          "We were sleeping when the alarm rang.",
          "We are sleeping when the alarm rang.",
        ],
        correctIndex: 1,
        explanation:
          "Aktivitas latar memakai Past Continuous ('were sleeping') dan kejadian singkat penyela memakai Simple Past ('rang').",
      },
      {
        id: "qc-u11-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Urutan kata hubung cerita yang paling logis untuk pembuka dan penutup adalah...",
        options: [
          "Finally ... First",
          "First ... Finally",
          "After that ... First",
        ],
        correctIndex: 1,
        explanation:
          "'First' digunakan untuk membuka rangkaian kejadian dan 'Finally' untuk menutup cerita.",
      },
      {
        id: "qc-u11-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Kata hubung mana yang paling tepat mendahului klausa 'they were studying at the library'?",
        options: ["While", "Finally", "Ago"],
        correctIndex: 0,
        explanation:
          "'While' biasa diikuti klausa berpola Continuous (sedang berlangsung).",
      },
      {
        id: "qc-u11-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi bentuk Past Continuous (2 kata): At 8 PM last night, Dina ___ ___ her presentation slides.",
        acceptedAnswers: ["was preparing", "was making"],
        hint: "Gunakan 'was' + V-ing dari 'prepare'.",
        explanation:
          "Subjek tunggal 'Dina' pada titik waktu lampau spesifik memakai 'was preparing'.",
      },
      {
        id: "qc-u11-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata kerja V2 penyela (1 kata): I was having lunch when my manager ___ (call) me.",
        acceptedAnswers: ["called"],
        hint: "Bentuk V2 beraturan dari 'call'.",
        explanation:
          "Kejadian singkat setelah 'when' memakai Simple Past: 'called'.",
      },
      {
        id: "qc-u11-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata hubung penutup cerita (1 kata): ___, we reached the summit before sunrise!",
        acceptedAnswers: ["finally"],
        hint: "Berarti 'akhirnya'.",
        explanation:
          "'Finally' menandai tahap penutup dalam cerita berurutan.",
      },
      {
        id: "qc-u11-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat berikut: 'While I walked to the station, I was seeing an old friend.'",
        options: [
          "While I was walking to the station, I saw an old friend.",
          "While I walking to the station, I saw an old friend.",
          "While I was walking to the station, I seen an old friend.",
        ],
        correctIndex: 0,
        explanation:
          "Aktivitas latar setelah 'While' memakai 'was walking', dan pertemuan tiba-tiba memakai V2 'saw'.",
      },
      {
        id: "qc-u11-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kalimat cerita yang tenses-nya konsisten di masa lalu:",
        options: [
          "Yesterday we arrive early and take many photos.",
          "Yesterday we arrived early and took many photos.",
          "Yesterday we arrived early and taking many photos.",
        ],
        correctIndex: 1,
        explanation:
          "Karena ada penanda 'Yesterday', kedua kata kerja wajib memakai V2: 'arrived' dan 'took'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 11: Cerita Pengalaman 4 Kalimat",
      instructions: [
        "Latih soal Past Continuous & Comparisons di modul Grammar.",
        "Ceritakan satu pengalaman perjalanan atau kejadian unik Anda di Speaking Room memakai 'First, While I was..., Finally'.",
      ],
      linkedModules: [
        {
          label: "Drill Past Continuous di Grammar",
          href: "/grammar/past-continuous-comparisons",
          description: "Mantapkan pola kejadian sedang berlangsung di masa lalu.",
        },
        {
          label: "Ceritakan Pengalaman di Speaking Room",
          href: "/speaking",
          description: "Latih storytelling dengan alur waktu yang jelas.",
        },
      ],
    },
  },
  {
    id: "a2-comparisons-plans",
    order: 12,
    title: "Comparisons, Superlatives & Future Plans (will vs going to)",
    level: "A2",
    programTrack: "fluency_applied",
    skill: "grammar",
    estimatedMinutes: 18,
    description:
      "Membandingkan dua hal atau lebih secara akurat (comparative & superlative) dan membedakan rencana terstruktur (going to) dengan keputusan spontan (will).",
    learningObjective:
      "Mampu memilih imbuhan -er/-est vs more/most serta membedakan kapan memakai 'will' dan 'be going to' untuk membicarakan masa depan.",
    prerequisiteIds: ["a2-past-experiences"],
    relatedVocabularyCategory: "Travel & Everyday Life",
    sections: [
      {
        title: "1. Aturan Comparative (-er / more) & Superlative (-est / the most)",
        explanation:
          "Untuk membandingkan 2 hal (Comparative), tambahkan '-er + than' pada kata sifat pendek (1 suku kata) dan 'more + adjective + than' pada kata sifat panjang (2+ suku kata). Untuk menyatakan paling unggul di antara 3+ hal (Superlative), gunakan 'the + -est' atau 'the most + adjective'. Jangan pernah menggabungkan keduanya ('more faster').",
        comparisonTable: {
          title: "Pola Perbandingan Penting & Bentuk Tak Beraturan",
          columns: ["Comparative (Bandingkan 2)", "Superlative (Paling dari 3+)"],
          rows: [
            { left: "faster than / cheaper than", right: "the fastest / the cheapest" },
            { left: "easier than (akhiran -y → -ier)", right: "the easiest" },
            { left: "more expensive than", right: "the most expensive" },
            { left: "better than / worse than (Irregular)", right: "the best / the worst" },
          ],
          note: "Untuk membandingkan kesetaraan, gunakan 'as + adjective + as' (contoh: 'Today is as busy as yesterday').",
        },
        examples: [
          {
            english: "Taking the train is faster and more comfortable than driving.",
            indonesian: "Naik kereta lebih cepat dan lebih nyaman daripada menyetir.",
          },
          {
            english: "This is the most useful dictionary I have ever used.",
            indonesian: "Ini adalah kamus paling bermanfaat yang pernah saya gunakan.",
          },
        ],
        commonMistake: {
          wrong: "My new phone is more better and more cheaper than the old one.",
          correct: "My new phone is better and cheaper than the old one.",
          reason:
            "'Better' dan 'cheaper' sudah bermakna 'lebih', sehingga dilarang keras menambahkan kata 'more' di depannya.",
        },
      },
      {
        title: "2. Masa Depan: 'will' vs 'be going to'",
        explanation:
          "Keduanya merujuk ke masa depan, tetapi memiliki nuansa berbeda di telinga penutur asli. Gunakan 'will' saat keputusan dibuat spontan detik itu juga, atau saat berjanji. Gunakan 'be going to' untuk niat/rencana yang sudah dipikirkan sebelum percakapan berlangsung, atau prediksi dengan bukti nyata di depan mata.",
        comparisonTable: {
          title: "Memilih 'will' vs 'be going to'",
          columns: ["will + V1", "am/is/are + going to + V1"],
          rows: [
            {
              left: "Spontan: 'Wait, I will help you carry that box.'",
              right: "Terencana: 'I am going to visit Semarang next weekend.'",
            },
            {
              left: "Janji: 'I won't forget your advice.'",
              right: "Bukti nyata: 'Look at those dark clouds! It's going to rain.'",
            },
          ],
        },
        examples: [
          {
            english: "I'm going to practice speaking for 20 minutes tonight.",
            indonesian: "Saya berencana berlatih speaking selama 20 menit malam ini.",
          },
          {
            english: "Are you thirsty? I'll get you a glass of water.",
            indonesian: "Kamu haus? Saya ambilkan segelas air ya.",
            note: "Keputusan spontan langsung memakai 'will' ('ll).",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Kata sifat pendek memakai -er/-est, kata sifat panjang memakai more/the most — jangan pernah menulis 'more better'.",
      "Gunakan 'good → better → the best' dan 'bad → worse → the worst'.",
      "Pakai 'be going to' untuk rencana yang sudah disiapkan, dan 'will' untuk keputusan spontan atau janji.",
    ],
    quickChecks: [
      {
        id: "qc-u12-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih bentuk perbandingan yang benar: 'Learning consistently every day is ___ than cramming before a test.'",
        options: ["gooder", "more better", "better"],
        correctIndex: 2,
        explanation:
          "Bentuk komparatif dari 'good' adalah 'better', tanpa tambahan 'more'.",
      },
      {
        id: "qc-u12-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Langit sangat gelap dan petir mulai terlihat. Kalimat yang paling tepat untuk prediksi berdasarkan bukti tersebut adalah...",
        options: [
          "It is going to rain soon.",
          "It rains soon.",
          "It is rain soon.",
        ],
        correctIndex: 0,
        explanation:
          "Prediksi yang didukung bukti nyata di depan mata menggunakan 'be going to'.",
      },
      {
        id: "qc-u12-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Bentuk superlative yang benar untuk kata sifat panjang 'important' adalah...",
        options: [
          "the importantest",
          "the most important",
          "most important than",
        ],
        correctIndex: 1,
        explanation:
          "Kata sifat 3 suku kata menggunakan 'the most important' untuk menyatakan paling penting.",
      },
      {
        id: "qc-u12-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi komparatif kata 'easy' (1 kata): This unit is ___ than the previous one.",
        acceptedAnswers: ["easier"],
        hint: "Akhiran '-y' berubah menjadi '-ier'.",
        explanation:
          "'Easy' berubah menjadi 'easier' sebelum 'than'.",
      },
      {
        id: "qc-u12-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi rencana terstruktur (2 kata): We have booked the tickets; we ___ ___ to travel next week.",
        acceptedAnswers: ["are going"],
        hint: "Subjek 'we' + 'going' dalam pola 'be going to'.",
        explanation:
          "Karena tiket sudah dipesan (rencana matang), gunakan 'are going'.",
      },
      {
        id: "qc-u12-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi superlatif tak beraturan dari 'bad' (1 kata): Monday traffic is the ___ part of my week.",
        acceptedAnswers: ["worst"],
        hint: "bad → worse → the ...",
        explanation:
          "Superlative dari 'bad' adalah 'the worst'.",
      },
      {
        id: "qc-u12-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat berikut: 'Jakarta is more crowded that Bandung, and it is most busy city.'",
        options: [
          "Jakarta is more crowded than Bandung, and it is the busiest city.",
          "Jakarta is crowdeder than Bandung, and it is the most busy city.",
          "Jakarta is more crowded than Bandung, and it is busiest city.",
        ],
        correctIndex: 0,
        explanation:
          "Perbandingan dua kota memakai 'than' (bukan 'that'), dan superlative wajib disertai 'the': 'the busiest city'.",
      },
      {
        id: "qc-u12-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Teman Anda kesulitan mengangkat tas berat di depan Anda. Respons paling alami adalah...",
        options: [
          "Wait, I will help you carry that bag.",
          "Wait, I going to help you carry that bag.",
          "Wait, I will helping you carry that bag.",
        ],
        correctIndex: 0,
        explanation:
          "Tawaran bantuan spontan memakai 'will + V1' ('will help').",
      },
    ],
    practiceMission: {
      title: "Misi Unit 12: Bandingkan Pilihan & Susun Rencana",
      instructions: [
        "Drill topik Future Forms (will vs going to) di modul Grammar.",
        "Buat 2 kalimat perbandingan (kota/hobi/makanan) dan 2 rencana akhir pekan Anda di Writing Studio.",
      ],
      linkedModules: [
        {
          label: "Drill Future Forms: will vs going to",
          href: "/grammar/future-will-going-to",
          description: "Latih pembedaan keputusan spontan dan rencana terstruktur.",
        },
        {
          label: "Bandingkan Benda di Past Continuous & Comparisons",
          href: "/grammar/past-continuous-comparisons",
          description: "Perkuat penguasaan comparative dan superlative.",
        },
      ],
    },
  },
  {
    id: "a2-modals-daily-life",
    order: 13,
    title: "Essential Modals: Can, Could, Must, Have to & Should",
    level: "A2",
    programTrack: "fluency_applied",
    skill: "grammar",
    estimatedMinutes: 18,
    description:
      "Menguasai kata kerja bantu modal untuk kemampuan, permintaan sopan, saran, kewajiban, dan larangan tanpa terjebak menambahkan 'to' atau '-s'.",
    learningObjective:
      "Mampu menggunakan aturan emas Modal + V1 murni serta membedakan 'mustn't' (larangan) dengan 'don't have to' (tidak wajib).",
    prerequisiteIds: ["a2-comparisons-plans"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Aturan Emas Modal: Selalu Diikuti V1 Murni (Tanpa 'to' & Tanpa '-s')",
        explanation:
          "Modal verbs (can, could, should, must, may, might) adalah kata kerja bantu sakti: bentuknya TIDAK pernah berubah meskipun subjeknya He/She/It, dan kata kerja di belakangnya WAJIB bentuk dasar murni (bare infinitive) tanpa 'to', '-s', atau '-ing'.",
        formulaTable: {
          positive: "(+) Subjek + modal (can/should/must) + V1 murni",
          negative: "(-) Subjek + modal + not + V1  (can't / shouldn't / mustn't)",
          interrogative: "(?) Modal + Subjek + V1? (Contoh: Could you speak slower?)",
          note: "Pengecualian struktur: 'have to / has to' bermakna wajib seperti must, tetapi memakai 'don't/doesn't have to' untuk menyangkal.",
        },
        examples: [
          {
            english: "She can speak two foreign languages fluently.",
            indonesian: "Dia bisa berbicara dua bahasa asing dengan lancar.",
            note: "Tetap 'can speak' (bukan 'cans speak' atau 'can to speak').",
          },
          {
            english: "Could you repeat that sentence, please?",
            indonesian: "Bisakah Anda mengulangi kalimat itu, tolong?",
            note: "'Could you...' jauh lebih sopan daripada 'Can you...' dalam situasi kerja atau belajar.",
          },
          {
            english: "You should practice listening every evening.",
            indonesian: "Kamu sebaiknya berlatih mendengarkan setiap malam.",
          },
        ],
        commonMistake: {
          wrong: "He musts to submit the form today, and she cans drive.",
          correct: "He must submit the form today, and she can drive.",
          reason:
            "Modal tidak pernah mendapat akhiran '-s' dan tidak boleh disisipi kata 'to' sebelum kata kerja utama.",
        },
      },
      {
        title: "2. Perbedaan Kritis: 'mustn't' vs 'don't have to'",
        explanation:
          "Di level A2 ke atas, banyak pemula mengira 'mustn't' dan 'don't have to' sama artinya. Padahal maknanya bertolak belakang: 'mustn't' berarti DILARANG KERAS dilakukan, sedangkan 'don't have to' berarti TIDAK WAJIB (boleh dilakukan kalau mau, tapi tidak diharuskan).",
        comparisonTable: {
          title: "Larangan (mustn't) vs Tidak Wajib (don't have to)",
          columns: ["must not / mustn't (DILARANG)", "don't / doesn't have to (TIDAK PERLU / OPSIONAL)"],
          rows: [
            {
              left: "You mustn't share your password with anyone.",
              right: "You don't have to print the ticket; digital copy is fine.",
            },
            {
              left: "Visitors mustn't smoke inside the clinic.",
              right: "Tomorrow is a holiday, so she doesn't have to wake up early.",
            },
          ],
        },
        examples: [
          {
            english: "You don't have to memorize every word; focus on context first.",
            indonesian: "Kamu tidak harus menghafal setiap kata; fokus pada konteks dulu.",
          },
          {
            english: "Drivers mustn't use their phones while driving.",
            indonesian: "Pengemudi dilarang menggunakan ponsel saat menyetir.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Setelah can, could, should, dan must, selalu gunakan V1 murni tanpa 'to', '-s', atau '-ing'.",
      "Gunakan 'Could you...' untuk permintaan yang sopan dan 'should' untuk memberi saran.",
      "Ingat bedanya: 'mustn't' = dilarang dilakukan, sedangkan 'don't have to' = tidak wajib dilakukan.",
    ],
    quickChecks: [
      {
        id: "qc-u13-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat dengan pola modal yang benar secara tata bahasa:",
        options: [
          "He can to swim across the pool.",
          "He cans swim across the pool.",
          "He can swim across the pool.",
        ],
        correctIndex: 2,
        explanation:
          "Modal 'can' tidak menerima akhiran '-s' dan langsung diikuti V1 murni 'swim' tanpa 'to'.",
      },
      {
        id: "qc-u13-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Di perpustakaan yang tenang, mana kalimat yang menyatakan larangan?",
        options: [
          "You don't have to talk loudly here.",
          "You mustn't talk loudly here.",
          "You could talk loudly here.",
        ],
        correctIndex: 1,
        explanation:
          "'Mustn't' menyatakan larangan keras, sedangkan 'don't have to' hanya berarti tidak wajib.",
      },
      {
        id: "qc-u13-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Ungkapan mana yang paling sopan saat meminta bantuan rekan kerja?",
        options: [
          "You must send me the file now.",
          "Could you please send me the file when you have a moment?",
          "Do you can send me the file?",
        ],
        correctIndex: 1,
        explanation:
          "'Could you please...' adalah permintaan sopan standar di lingkungan profesional.",
      },
      {
        id: "qc-u13-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi saran yang tepat (1 kata): You look exhausted; you ___ take a short break.",
        acceptedAnswers: ["should"],
        hint: "Modal yang berarti 'sebaiknya'.",
        explanation:
          "'Should' dipakai untuk memberikan saran atau anjuran.",
      },
      {
        id: "qc-u13-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat larangan (1–2 kata): Patients ___ eat anything for eight hours before the blood test.",
        acceptedAnswers: ["mustn't", "must not"],
        hint: "Larangan keras menggunakan 'must' + 'not'.",
        explanation:
          "Karena merupakan aturan medis yang dilarang dilanggar, gunakan 'must not' / 'mustn't'.",
      },
      {
        id: "qc-u13-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kalimat kemampuan masa lalu (1 kata): When I was ten, I ___ ride a bicycle without training wheels.",
        acceptedAnswers: ["could"],
        hint: "Bentuk lampau dari 'can'.",
        explanation:
          "Kemampuan di masa lalu menggunakan 'could'.",
      },
      {
        id: "qc-u13-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'Do you can speak English? Yes, I must to practice more.'",
        options: [
          "Can you speak English? Yes, I must practice more.",
          "Can you speaking English? Yes, I must practice more.",
          "Are you can speak English? Yes, I have practice more.",
        ],
        correctIndex: 0,
        explanation:
          "Pertanyaan modal memindahkan 'Can' ke depan tanpa 'Do', dan 'must' langsung diikuti 'practice' tanpa 'to'.",
      },
      {
        id: "qc-u13-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih respons yang paling tepat untuk pesan: 'Entrance is free for students today!'",
        options: [
          "Great! So students mustn't buy a ticket.",
          "Great! So students don't have to buy a ticket.",
          "Great! So students shouldn't to buy a ticket.",
        ],
        correctIndex: 1,
        explanation:
          "Gratis artinya tidak wajib/tidak perlu membayar ('don't have to'), bukan dilarang membeli.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 13: Permintaan Sopan & Saran Nyata",
      instructions: [
        "Praktikkan dialog meminta bantuan sopan memakai 'Could you...' dan memberi saran memakai 'should' di Speaking Room.",
        "Latih menangkap modal verbs dalam percakapan di Listening Lab.",
      ],
      linkedModules: [
        {
          label: "Latih Permintaan Sopan di Speaking Room",
          href: "/speaking",
          description: "Biasakan nada ramah menggunakan Could you dan Should.",
        },
        {
          label: "Uji Pendengaran di Listening Lab",
          href: "/listening",
          description: "Tangkap nuansa kewajiban vs saran dalam audio.",
        },
      ],
    },
  },
  {
    id: "b1-present-perfect",
    order: 14,
    title: "Present Perfect vs Simple Past (since, for, already, yet)",
    level: "B1",
    programTrack: "fluency_applied",
    skill: "grammar",
    estimatedMinutes: 20,
    description:
      "Menguasai penggunaan Present Perfect (have/has + V3) untuk pengalaman hidup dan aktivitas berkesinambungan, serta membedakannya dari Simple Past.",
    learningObjective:
      "Mampu memilih have/has + V3 secara tepat dengan penanda waktu since, for, already, dan yet tanpa mencampurnya dengan penanda lampau spesifik.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Rumus Present Perfect & Perbedaan Kritis dari Simple Past",
        explanation:
          "Kunci memahami Present Perfect di Kampung Inggris: kalau Simple Past fokus pada KAPAN kejadian selesai di masa lalu ('yesterday', 'in 2020'), maka Present Perfect fokus pada PENGALAMAN atau DAMPAKNYA hingga sekarang tanpa menyebut waktu spesifik yang sudah tutup.",
        formulaTable: {
          positive: "(+) I/You/We/They + have + V3  |  He/She/It + has + V3",
          negative: "(-) S + haven't / hasn't + V3  (atau S + have/has + never + V3)",
          interrogative: "(?) Have / Has + S + V3?  (Contoh: Have you ever visited Bali?)",
          note: "Ingat: selalu pakai V3 (gone, seen, written, done), BUKAN V2 (went, saw, wrote, did)!",
        },
        comparisonTable: {
          title: "Present Perfect vs Simple Past",
          columns: ["Present Perfect (Terhubung ke Sekarang)", "Simple Past (Waktu Lampau Sudah Tutup)"],
          rows: [
            {
              left: "I have lived in Bogor since 2022. (masih tinggal di sini)",
              right: "I lived in Bogor in 2018. (sekarang sudah tidak)",
            },
            {
              left: "She has lost her keys. (kuncinya masih hilang sekarang)",
              right: "She lost her keys yesterday afternoon.",
            },
            {
              left: "Have you finished the report yet?",
              right: "Did you finish the report last Friday?",
            },
          ],
        },
        examples: [
          {
            english: "I have worked in customer support for three years.",
            indonesian: "Saya telah bekerja di layanan pelanggan selama tiga tahun.",
            note: "Masih bekerja di bidang tersebut hingga hari ini.",
          },
          {
            english: "Have you ever tried speaking with a native speaker?",
            indonesian: "Pernahkah kamu mencoba berbicara dengan penutur asli?",
          },
        ],
        commonMistake: {
          wrong: "I have graduated from university in 2022.",
          correct: "I graduated from university in 2022.",
          reason:
            "Begitu menyebut waktu lampau spesifik yang sudah selesai ('in 2022', 'yesterday', 'last month'), Anda WAJIB memakai Simple Past (V2), bukan Present Perfect.",
        },
      },
      {
        title: "2. Penanda Waktu Wajib: since vs for, already vs yet, been vs gone",
        explanation:
          "Empat kata ini menjadi kunci akurasi B1: gunakan 'since' untuk titik awal waktu ('since 2020', 'since Monday'), dan 'for' untuk lama durasi ('for five years', 'for two hours'). Gunakan 'already' pada kalimat positif/sudah selesai, dan 'yet' di akhir kalimat negatif/tanya ('belum' / 'sudahkah?').",
        examples: [
          {
            english: "We have already sent the proposal, but they haven't replied yet.",
            indonesian: "Kami sudah mengirim proposalnya, tetapi mereka belum membalas.",
          },
          {
            english: "Rani has been to Singapore twice. (sudah pergi dan sudah kembali)",
            indonesian: "Rani pernah berkunjung ke Singapura dua kali.",
            note: "Bandingkan dengan 'She has gone to Singapore' = dia masih di sana / sedang dalam perjalanan ke sana.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Present Perfect memakai 'have/has + V3' untuk pengalaman tanpa waktu spesifik atau durasi hingga sekarang.",
      "Jangan gabungkan 'have/has + V3' dengan 'yesterday', 'last week', atau 'in 2021' (pakai Simple Past V2).",
      "'Since' + titik awal waktu (since 2021); 'for' + durasi waktu (for 3 years).",
    ],
    quickChecks: [
      {
        id: "qc-u14-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat yang benar untuk situasi: saya mulai belajar di sini tahun 2023 dan masih berlanjut sampai sekarang.",
        options: [
          "I study here since 2023.",
          "I have studied here since 2023.",
          "I studied here since 2023.",
        ],
        correctIndex: 1,
        explanation:
          "Kejadian dari masa lalu yang berlanjut hingga sekarang dengan 'since' memakai Present Perfect ('have studied').",
      },
      {
        id: "qc-u14-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat yang salah karena mencampur Present Perfect dengan penanda waktu lampau tertutup?",
        options: [
          "I have seen that film three times.",
          "I have seen that film last night.",
          "I saw that film last night.",
        ],
        correctIndex: 1,
        explanation:
          "'Last night' adalah waktu spesifik yang sudah tutup, sehingga tidak boleh memakai 'have seen' — harus 'saw'.",
      },
      {
        id: "qc-u14-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pasangan 'since' atau 'for' yang tepat: 'Mr. Dani has managed this team ___ six months, ___ June.'",
        options: ["since / for", "for / since", "for / for"],
        correctIndex: 1,
        explanation:
          "'Six months' adalah durasi (for), sedangkan 'June' adalah titik awal waktu (since).",
      },
      {
        id: "qc-u14-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi V3 dari kata 'write' (1 kata): Have you ___ the weekly summary yet?",
        acceptedAnswers: ["written"],
        hint: "write → wrote → ...",
        explanation:
          "Bentuk V3 (Past Participle) dari 'write' adalah 'written'.",
      },
      {
        id: "qc-u14-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata di akhir kalimat negatif ini (1 kata): Sorry, I haven't checked my email ___.",
        acceptedAnswers: ["yet"],
        hint: "Penanda waktu yang berarti 'belum' di akhir kalimat negatif Present Perfect.",
        explanation:
          "'Yet' diletakkan di akhir kalimat negatif/tanya Present Perfect.",
      },
      {
        id: "qc-u14-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata bantu Present Perfect (1 kata): Our office ___ already upgraded the software.",
        acceptedAnswers: ["has"],
        hint: "'Our office' adalah subjek tunggal (= It).",
        explanation:
          "Subjek tunggal 'Our office' berpasangan dengan 'has'.",
      },
      {
        id: "qc-u14-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'She has went to the bank and didn't came back yet.'",
        options: [
          "She has gone to the bank and hasn't come back yet.",
          "She has went to the bank and hasn't came back yet.",
          "She went to the bank and hasn't came back yet.",
        ],
        correctIndex: 0,
        explanation:
          "Present Perfect memakai V3 ('gone' dan 'come'), bukan V2 ('went' dan 'came').",
      },
      {
        id: "qc-u14-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih kalimat yang benar tentang pengalaman hidup seseorang:",
        options: [
          "Have you ever been to Makassar?",
          "Have you ever gone to Makassar? (bertanya pada orang di depan Anda sekarang)",
          "Did you ever been to Makassar?",
        ],
        correctIndex: 0,
        explanation:
          "Untuk menanyakan pengalaman pernah mengunjungi suatu tempat lalu kembali lagi, gunakan 'been to'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 14: Wawancara Pengalaman",
      instructions: [
        "Kerjakan bank soal Present Perfect di modul Grammar untuk mengasah V3.",
        "Baca artikel B1 di Reading Corner dan tandai penggunaan Present Perfect vs Simple Past.",
      ],
      linkedModules: [
        {
          label: "Drill Present Perfect (have/has + V3)",
          href: "/grammar/present-perfect",
          description: "Latih bentuk V3 dan perbedaan since/for.",
        },
        {
          label: "Latihan Membaca di Reading Corner",
          href: "/reading",
          description: "Amati bagaimana penutur asli berpindah antara Simple Past dan Present Perfect.",
        },
      ],
    },
  },
  {
    id: "b1-conditionals-passive",
    order: 15,
    title: "Conditionals (Type 1 & 2) & Everyday Passive Voice",
    level: "B1",
    programTrack: "fluency_applied",
    skill: "grammar",
    estimatedMinutes: 20,
    description:
      "Menyusun kalimat pengandaian realistis (Type 1) vs imajinatif (Type 2) serta mengubah fokus kalimat ke objek menggunakan Passive Voice (be + V3).",
    learningObjective:
      "Mampu membedakan Conditional Type 1 vs Type 2 dan membentuk Passive Voice di Present, Past, maupun setelah Modal verbs.",
    prerequisiteIds: ["b1-present-perfect"],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Kalimat Pengandaian: Conditional Type 1 vs Type 2",
        explanation:
          "Di level B1, dua pengandaian terpenting adalah Type 1 (syarat yang masih sangat mungkin terjadi di masa depan) dan Type 2 (khayalan/situasi berlawanan dengan kenyataan sekarang). Perhatikan bahwa pada Type 2, 'if' berpasangan dengan bentuk lampau (V2 / 'were'), sedangkan klausa hasil memakai 'would + V1'.",
        comparisonTable: {
          title: "Perbandingan Conditional Type 1 vs Type 2",
          columns: ["Type 1: Nyata / Mungkin Terjadi", "Type 2: Imajinatif / Berlawanan Fakta Kini"],
          rows: [
            {
              left: "If + S + V1, S + will + V1",
              right: "If + S + V2 / were, S + would + V1",
            },
            {
              left: "If it rains later, I will take a taxi.",
              right: "If I had more free time, I would learn Japanese.",
            },
            {
              left: "If she studies hard, she will pass the test.",
              right: "If I were you, I would accept that job offer.",
            },
          ],
          note: "Pada klausa 'If', JANGAN menaruh 'will' atau 'would' langsung (salah: 'If it will rain...').",
        },
        examples: [
          {
            english: "If we leave now, we will arrive before the meeting starts.",
            indonesian: "Jika kita berangkat sekarang, kita akan tiba sebelum rapat dimulai.",
          },
          {
            english: "If I knew her email address, I would send the file right away.",
            indonesian: "Seandainya saya tahu alamat emailnya, saya akan langsung mengirim berkasnya.",
            note: "Faktanya saat ini saya tidak tahu alamat emailnya (Type 2).",
          },
        ],
        commonMistake: {
          wrong: "If I will have enough money next month, I buy a new laptop.",
          correct: "If I have enough money next month, I will buy a new laptop.",
          reason:
            "'Will' hanya diletakkan pada klausa hasil ('I will buy'), bukan di dalam klausa syarat ('If I have').",
        },
      },
      {
        title: "2. Passive Voice Sehari-hari (be + V3)",
        explanation:
          "Gunakan kalimat pasif saat objek atau hasil tindakan lebih penting daripada pelakunya, atau saat pelakunya tidak diketahui. Rumus inti semua kalimat pasif hanya satu: BE (sesuai tenses) + V3!",
        formulaTable: {
          positive: "Present Passive: S + am/is/are + V3  |  Past Passive: S + was/were + V3",
          negative: "Negatif: S + am/is/are/was/were + not + V3",
          interrogative: "Modal Passive: S + can/must/should/will + be + V3",
          note: "Pelaku (jika ingin disebut) ditambahkan di belakang menggunakan 'by ...' (contoh: 'designed by our team').",
        },
        examples: [
          {
            english: "English is spoken in many international workplaces.",
            indonesian: "Bahasa Inggris dituturkan di banyak tempat kerja internasional.",
          },
          {
            english: "The bridge was built in 1998 and renovated last year.",
            indonesian: "Jembatan itu dibangun pada tahun 1998 dan direnovasi tahun lalu.",
          },
          {
            english: "All questions must be answered carefully.",
            indonesian: "Semua pertanyaan harus dijawab dengan cermat.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Jangan letakkan 'will/would' di dalam klausa 'If...' pada Conditional Type 1 maupun Type 2.",
      "Pada Conditional Type 2, gunakan 'were' untuk situasi pengandaian seperti 'If I were you'.",
      "Rumus wajib Passive Voice adalah 'be + V3' — sesuaikan 'be' dengan waktunya (am/is/are, was/were, atau modal + be).",
    ],
    quickChecks: [
      {
        id: "qc-u15-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat Conditional Type 1 yang tepat:",
        options: [
          "If the package will arrive today, I call you.",
          "If the package arrives today, I will call you.",
          "If the package arrived today, I will call you.",
        ],
        correctIndex: 1,
        explanation:
          "Conditional Type 1 memakai Present Simple ('arrives') di klausa If dan 'will + V1' di klausa hasil.",
      },
      {
        id: "qc-u15-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat Passive Voice masa lalu (Past Passive) yang benar?",
        options: [
          "The email was send this morning.",
          "The email sent this morning.",
          "The email was sent this morning.",
        ],
        correctIndex: 2,
        explanation:
          "'The email' menerima tindakan dikirim, sehingga memakai Past Passive 'was + V3' ('was sent').",
      },
      {
        id: "qc-u15-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pengandaian Type 2 untuk nasihat: '___, I would review the notes again.'",
        options: ["If I am you", "If I were you", "If I would be you"],
        correctIndex: 1,
        explanation:
          "Ungkapan baku nasihat Conditional Type 2 adalah 'If I were you'.",
      },
      {
        id: "qc-u15-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Conditional Type 2 (1 kata): If she ___ (live) closer to the office, she wouldn't wake up at 5 AM.",
        acceptedAnswers: ["lived"],
        hint: "Bentuk V2 dari 'live'.",
        explanation:
          "Karena klausa hasil memakai 'wouldn't wake up' (Type 2), klausa If memakai V2 'lived'.",
      },
      {
        id: "qc-u15-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Modal Passive (2 kata): This sensitive document should ___ ___ (keep) in a safe folder.",
        acceptedAnswers: ["be kept"],
        hint: "Modal 'should' + 'be' + V3 dari 'keep'.",
        explanation:
          "Rumus pasif setelah modal adalah 'be + V3': 'be kept'.",
      },
      {
        id: "qc-u15-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Present Passive (2 kata): High-quality coffee beans ___ ___ (grow) in Aceh and Toraja.",
        acceptedAnswers: ["are grown"],
        hint: "'Beans' berbentuk jamak + V3 dari 'grow'.",
        explanation:
          "'Coffee beans' jamak (are) + V3 dari grow ('grown').",
      },
      {
        id: "qc-u15-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'If I would have a car, I will drive you to the airport.'",
        options: [
          "If I had a car, I would drive you to the airport.",
          "If I have a car, I would drive you to the airport.",
          "If I had a car, I will drive you to the airport.",
        ],
        correctIndex: 0,
        explanation:
          "Jaga pasangan pola Type 2 secara konsisten: 'If + S + V2 (had), S + would + V1 (would drive)'.",
      },
      {
        id: "qc-u15-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat pasif: 'The broken printer already repaired by the technician yesterday.'",
        options: [
          "The broken printer was already repaired by the technician yesterday.",
          "The broken printer is already repair by the technician yesterday.",
          "The broken printer already was repair by the technician yesterday.",
        ],
        correctIndex: 0,
        explanation:
          "Printer menerima tindakan perbaikan di waktu lampau ('yesterday'), jadi wajib memakai 'was + ... + V3'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 15: Latih Conditionals & Passive",
      instructions: [
        "Kerjakan soal Conditionals Type 1 & 2 dan Passive Voice di Grammar Lab.",
        "Ubah 3 kalimat aktif harian menjadi kalimat pasif di catatan Anda.",
      ],
      linkedModules: [
        {
          label: "Drill Conditionals Type 1 & 2",
          href: "/grammar/conditionals-1-2",
          description: "Uji ketepatan pola If-clause dan klausa hasil.",
        },
        {
          label: "Drill Passive Voice",
          href: "/grammar/passive-voice",
          description: "Latih pembentukan be + V3 di berbagai tenses.",
        },
      ],
    },
  },
  {
    id: "b1-workplace-opinions",
    order: 16,
    title: "Workplace Communication, Polite Opinions & Relative Clauses",
    level: "B1",
    programTrack: "fluency_applied",
    skill: "speaking",
    estimatedMinutes: 20,
    description:
      "Menyampaikan pendapat, setuju/tidak setuju secara profesional di lingkungan kerja, serta menggabungkan ide dengan Relative Clauses (who, which, that, where, whose).",
    learningObjective:
      "Mampu memakai frasa pendapat yang sopan dan menyusun kalimat majemuk yang halus menggunakan Relative Clauses tanpa mengulang kata ganti.",
    prerequisiteIds: ["b1-conditionals-passive"],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Menyampaikan Pendapat & Ketidaksetujuan Secara Profesional",
        explanation:
          "Dalam diskusi tim atau wawancara kerja berbahasa Inggris, mengatakan langsung 'I disagree with you' atau 'Your idea is wrong' sering terdengar terlalu keras. Gunakan kerangka 2 bagian: akui dulu sudut pandang lawan bicara, baru sampaikan alternatif Anda secara konstruktif.",
        formula: "Acknowledgment (I see your point / That's a fair point) + Transition (however / on the other hand) + Your View",
        examples: [
          {
            english: "From my perspective, prioritizing daily practice builds stronger habits.",
            indonesian: "Dari sudut pandang saya, memprioritaskan latihan harian membangun kebiasaan yang lebih kuat.",
          },
          {
            english: "I see your point; however, we may need a more flexible deadline.",
            indonesian: "Saya memahami maksud Anda; namun, kita mungkin membutuhkan tenggat waktu yang lebih fleksibel.",
          },
          {
            english: "Could we clarify the main objective before moving forward?",
            indonesian: "Bisakah kita memperjelas tujuan utamanya sebelum melangkah lebih jauh?",
          },
        ],
        commonMistake: {
          wrong: "I am agree with your opinion, and I disagree you.",
          correct: "I agree with your opinion, and I respectfully disagree with that point.",
          reason:
            "'Agree' dan 'disagree' adalah kata kerja aksi (Verb), bukan kata sifat — jadi jangan memasang 'am' sebelum 'agree', dan pakai 'disagree with ...'.",
        },
      },
      {
        title: "2. Relative Clauses (who, which, that, where, whose)",
        explanation:
          "Relative Clause menghubungkan dua kalimat pendek menjadi satu kalimat B1 yang jauh lebih alami dan profesional. Pilih kata penghubungnya berdasarkan kata benda yang dijelaskan sebelumnya, dan JANGAN mengulang kata ganti ('he/it/they') di dalam klausa tersebut.",
        comparisonTable: {
          title: "Panduan Memilih Relative Pronoun",
          columns: ["Penghubung & Fungsi", "Contoh Kalimat"],
          rows: [
            {
              left: "who (untuk orang)",
              right: "The colleague who helped me yesterday is from Medan.",
            },
            {
              left: "which / that (untuk benda/ide)",
              right: "The report that we submitted won positive feedback.",
            },
            {
              left: "where (untuk tempat aktivitas)",
              right: "This is the studio where we record our speaking drills.",
            },
            {
              left: "whose (untuk kepemilikan)",
              right: "I met an engineer whose project won an award.",
            },
          ],
          note: "Hindari memakai 'which' untuk orang ('the person which...') dan jangan mengulang objek ('the book that I bought it').",
        },
        examples: [
          {
            english: "Do you know the mentor who led the morning workshop?",
            indonesian: "Apakah kamu mengenal mentor yang memimpin lokakarya pagi itu?",
          },
          {
            english: "The strategy which they proposed saved two hours a week.",
            indonesian: "Strategi yang mereka usulkan menghemat dua jam setiap minggu.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan 'I agree / I disagree with...' — bukan 'I am agree'!",
      "Sampaikan perbedaan pendapat secara diplomatis dengan pola 'I see your point; however...'.",
      "Pakai 'who' untuk orang, 'which/that' untuk benda, 'where' untuk lokasi, dan 'whose' untuk kepemilikan tanpa mengulang pronoun di dalamnya.",
    ],
    quickChecks: [
      {
        id: "qc-u16-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih cara paling profesional untuk menyampaikan pendapat berbeda dalam rapat:",
        options: [
          "You are wrong about the budget.",
          "I understand your concern; however, I think we should test the smaller version first.",
          "I am disagree with all of that.",
        ],
        correctIndex: 1,
        explanation:
          "Mengakui poin lawan bicara lalu masuk dengan 'however' terdengar diplomatis dan dewasa.",
      },
      {
        id: "qc-u16-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih Relative Pronoun yang tepat: 'The supervisor ___ manages the Bandung branch is very supportive.'",
        options: ["which", "who", "where"],
        correctIndex: 1,
        explanation:
          "'The supervisor' adalah orang, sehingga memakai 'who' (atau 'that').",
      },
      {
        id: "qc-u16-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Kapan kita menggunakan kata hubung 'whose' dalam Relative Clause?",
        options: [
          "Saat menggantikan lokasi ruangan",
          "Saat menunjukkan hubungan kepemilikan sebelum kata benda",
          "Saat bertanya tentang harga barang",
        ],
        correctIndex: 1,
        explanation:
          "'Whose' menyatakan kepemilikan (misal: 'a colleague whose laptop broke').",
      },
      {
        id: "qc-u16-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Relative Pronoun kepemilikan (1 kata): She is the designer ___ portfolio impressed the client.",
        acceptedAnswers: ["whose"],
        hint: "Portofolio milik desainer tersebut.",
        explanation:
          "'Whose portfolio' berarti 'yang portofolionya...'.",
      },
      {
        id: "qc-u16-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata kerja persetujuan yang benar (1 kata): I completely ___ with your suggestion.",
        acceptedAnswers: ["agree"],
        hint: "Kata kerja yang berarti 'setuju' (tanpa 'am').",
        explanation:
          "Langsung gunakan kata kerja 'agree' setelah subjek 'I'.",
      },
      {
        id: "qc-u16-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Relative Pronoun tempat (1 kata): That is the cafe ___ we practiced our first presentation.",
        acceptedAnswers: ["where"],
        hint: "Di tempat itulah kami berlatih.",
        explanation:
          "'Where' menggantikan keterangan tempat ('at the cafe').",
      },
      {
        id: "qc-u16-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat salah berikut: 'The laptop which I bought it yesterday works smoothly.'",
        options: [
          "The laptop which I bought yesterday works smoothly.",
          "The laptop who I bought yesterday works smoothly.",
          "The laptop what I bought it yesterday works smoothly.",
        ],
        correctIndex: 0,
        explanation:
          "Kata 'it' tidak boleh ditulis lagi karena fungsinya sudah diwakili oleh 'which'.",
      },
      {
        id: "qc-u16-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat diskusi berikut: 'I am agree with you, because the team which worked late deserves credit.'",
        options: [
          "I agree with you, because the team that worked late deserves credit.",
          "I am agree with you, because the team who worked late deserves credit.",
          "I agreeing with you, because the team which worked late deserves credit.",
        ],
        correctIndex: 0,
        explanation:
          "Hapus 'am' sebelum 'agree' dan gunakan 'that/who' untuk merujuk ke kelompok orang ('the team').",
      },
    ],
    practiceMission: {
      title: "Misi Unit 16: Lulus Program 2 & Uji Diskusi Kerja!",
      instructions: [
        "Selesaikan latihan Relative Clauses & Modals di Grammar Lab.",
        "Tulis paragraf pendapat sopan berisi minimal 1 Relative Clause di Writing Studio sebelum naik ke Program 3 (B2–C2).",
      ],
      linkedModules: [
        {
          label: "Drill Relative Clauses & Modals",
          href: "/grammar/relative-clauses-modals",
          description: "Uji ketelitian menyambung klausa B1–B2.",
        },
        {
          label: "Tulis Pendapat di Writing Studio",
          href: "/writing",
          description: "Praktikkan struktur pendapat profesional secara tertulis.",
        },
      ],
    },
  },
];
