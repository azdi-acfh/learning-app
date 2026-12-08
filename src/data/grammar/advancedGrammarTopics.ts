import type { GrammarTopic } from "@/types/learning";

export const ADVANCED_GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "past-continuous-comparisons",
    order: 13,
    title: "Past Continuous & Comparisons",
    level: "A2",
    estimatedMinutes: 14,
    summary:
      "Menggambarkan aksi yang sedang berlangsung di masa lalu (was/were + V-ing) serta membandingkan dua hal.",
    learningObjective:
      "Membedakan aksi yang sedang berlangsung saat kejadian lain terjadi dan menyusun kalimat perbandingan.",
    explanation:
      "Gunakan 'was/were + Verb-ing' untuk kejadian yang sedang berlangsung di masa lalu ketika kejadian singkat lain menyela (Simple Past). Untuk perbandingan, gunakan '-er + than' (kata pendek) atau 'more + adjective + than' (kata panjang).",
    formula: "was/were + V-ing + when + V2 | Adj-er / more + Adj + than",
    correctExamples: [
      { english: "I was reading when the phone rang.", indonesian: "Saya sedang membaca ketika telepon berdering." },
      { english: "This route is shorter than the main road.", indonesian: "Rute ini lebih pendek daripada jalan utama." },
      { english: "Trains are more comfortable than buses.", indonesian: "Kereta lebih nyaman daripada bus." },
    ],
    commonMistake: {
      wrong: "I was read when he arrived.",
      correct: "I was reading when he arrived.",
      reason: "Setelah 'was/were' untuk aksi berlangsung, kata kerja wajib memakai bentuk '-ing'.",
    },
    exercises: [
      {
        id: "g13-q1",
        type: "multiple_choice",
        prompt: "Lengkapi: 'They ___ having dinner when the power went out.'",
        options: ["was", "were", "are"],
        acceptedAnswers: ["were"],
        explanation: "Subjek jamak 'They' di masa lalu menggunakan 'were'.",
      },
      {
        id: "g13-q2",
        type: "multiple_choice",
        prompt: "Pilih perbandingan yang benar untuk 'affordable':",
        options: ["affordabler", "more affordable", "most affordable than"],
        acceptedAnswers: ["more affordable"],
        explanation: "Kata sifat panjang menggunakan 'more + adjective'.",
      },
      {
        id: "g13-q3",
        type: "fill_blank",
        prompt: "Isi bentuk lampau berlangsung: 'She was ___ (walk) to the station.'",
        acceptedAnswers: ["walking"],
        hint: "Tambahkan -ing pada 'walk'.",
        explanation: "'Was walking' menunjukkan proses berjalan yang sedang terjadi di masa lalu.",
      },
    ],
  },
  {
    id: "future-will-going-to",
    order: 14,
    title: "Future Forms: will vs going to",
    level: "A2",
    estimatedMinutes: 14,
    summary:
      "Membedakan keputusan spontan ('will') dengan rencana yang sudah diputuskan sebelumnya ('going to').",
    learningObjective:
      "Memilih 'will' atau 'be going to' secara tepat berdasarkan konteks rencana atau keputusan spontan.",
    explanation:
      "Gunakan 'will + V1' untuk keputusan spontan saat berbicara, janji, atau prediksi umum. Gunakan 'am/is/are + going to + V1' untuk rencana atau niat yang sudah dipersiapkan sebelum berbicara.",
    formula: "Spontan/Janji: Subject + will + V1 | Rencana Matang: Subject + am/is/are + going to + V1",
    correctExamples: [
      { english: "Wait, I will help you carry that luggage.", indonesian: "Tunggu, saya akan bantu membawakan kopermu." },
      { english: "We are going to visit Bandung next month.", indonesian: "Kami berencana mengunjungi Bandung bulan depan." },
      { english: "I think it will rain soon.", indonesian: "Saya rasa sebentar lagi akan hujan." },
    ],
    commonMistake: {
      wrong: "She will going to travel tomorrow.",
      correct: "She is going to travel tomorrow.",
      reason: "Jangan mencampurkan 'will' dengan 'going to'; gunakan 'is going to' untuk rencana.",
    },
    exercises: [
      {
        id: "g14-q1",
        type: "multiple_choice",
        prompt: "Situasi spontan: Temanmu menjatuhkan bukunya. Respon terbaik:",
        options: ["I will pick it up for you.", "I picked it up.", "I am pick it up."],
        acceptedAnswers: ["I will pick it up for you."],
        explanation: "Tawaran bantuan spontan saat itu juga menggunakan 'will'.",
      },
      {
        id: "g14-q2",
        type: "fill_blank",
        prompt: "Lengkapi rencana matang: 'I am ___ to practice English for 30 minutes tonight.'",
        acceptedAnswers: ["going"],
        hint: "Pola 'am ___ to'.",
        explanation: "Rencana yang sudah diniatkan memakai 'am going to'.",
      },
      {
        id: "g14-q3",
        type: "multiple_choice",
        prompt: "Pilih kalimat yang benar:",
        options: ["Will you joins us?", "Will you join us?", "Do you will join us?"],
        acceptedAnswers: ["Will you join us?"],
        explanation: "Setelah modal 'will', kata kerja selalu kembali ke bentuk dasar ('join').",
      },
    ],
  },
  {
    id: "present-perfect",
    order: 15,
    title: "Present Perfect (have/has + V3)",
    level: "B1",
    estimatedMinutes: 16,
    summary:
      "Menyatakan pengalaman hidup dan aksi yang hasilnya masih berhubungan dengan masa kini.",
    learningObjective:
      "Menyusun kalimat positif, negatif, dan tanya dalam Present Perfect dengan 'ever', 'never', 'since', dan 'for'.",
    explanation:
      "Present Perfect menghubungkan masa lalu dengan masa kini tanpa menyebutkan waktu lampau spesifik. Gunakan 'for' untuk durasi waktu (for two years) dan 'since' untuk titik awal waktu (since 2024).",
    formula: "Subject + have/has + Verb 3 | for + durasi | since + titik waktu",
    correctExamples: [
      { english: "I have lived here for five years.", indonesian: "Saya sudah tinggal di sini selama lima tahun." },
      { english: "She has worked here since 2023.", indonesian: "Dia sudah bekerja di sini sejak 2023." },
      { english: "Have you ever tried public speaking?", indonesian: "Apakah kamu pernah mencoba berbicara di depan umum?" },
    ],
    commonMistake: {
      wrong: "I am living here since 2022.",
      correct: "I have lived here since 2022.",
      reason: "Untuk kegiatan yang dimulai di masa lalu dan masih berlanjut hingga sekarang dengan 'since/for', gunakan Present Perfect.",
    },
    exercises: [
      {
        id: "g15-q1",
        type: "multiple_choice",
        prompt: "Pilih kata yang tepat: 'We have collaborated ___ six months.'",
        options: ["since", "for", "during"],
        acceptedAnswers: ["for"],
        explanation: "'Six months' adalah durasi waktu, sehingga menggunakan 'for'.",
      },
      {
        id: "g15-q2",
        type: "fill_blank",
        prompt: "Lengkapi: 'She ___ never missed a deadline.' (kata bantu untuk She)",
        acceptedAnswers: ["has"],
        hint: "Pilih 'have' atau 'has'.",
        explanation: "Subjek tunggal 'She' menggunakan 'has'.",
      },
      {
        id: "g15-q3",
        type: "multiple_choice",
        prompt: "Pilih bentuk V3 yang benar dari 'write':",
        options: ["wrote", "written", "writed"],
        acceptedAnswers: ["written"],
        explanation: "Tiga bentuk kata kerja 'write': write (V1) - wrote (V2) - written (V3).",
      },
    ],
  },
  {
    id: "conditionals-1-2",
    order: 16,
    title: "Conditionals Type 1 & Type 2",
    level: "B1",
    estimatedMinutes: 16,
    summary:
      "Membuat kalimat pengandaian nyata di masa depan (Type 1) dan situasi imajiner saat ini (Type 2).",
    learningObjective:
      "Membedakan struktur pengandaian realistis dan pengandaian hipotetis dalam bahasa Inggris.",
    explanation:
      "Conditional Type 1 dipakai untuk hal yang masih sangat mungkin terjadi (If + Present Simple, will + V1). Conditional Type 2 dipakai untuk membayangkan situasi yang tidak nyata atau kecil kemungkinannya saat ini (If + Past Simple, would + V1).",
    formula: "Type 1: If + V1, will + V1 | Type 2: If + V2/were, would + V1",
    correctExamples: [
      { english: "If you practice daily, your fluency will improve.", indonesian: "Jika kamu berlatih setiap hari, kefasihanmu akan meningkat." },
      { english: "If I had more free time, I would learn a third language.", indonesian: "Seandainya saya punya lebih banyak waktu luang, saya akan belajar bahasa ketiga." },
    ],
    commonMistake: {
      wrong: "If I will have time, I will call you.",
      correct: "If I have time, I will call you.",
      reason: "Di dalam klausa 'If' (anak kalimat syarat), jangan memakai 'will'; gunakan Present Simple.",
    },
    exercises: [
      {
        id: "g16-q1",
        type: "multiple_choice",
        prompt: "Lengkapi Type 1: 'If the report ___ ready, we will send it today.'",
        options: ["is", "will be", "was"],
        acceptedAnswers: ["is"],
        explanation: "Klausa 'If' pada Type 1 menggunakan Present Simple ('is').",
      },
      {
        id: "g16-q2",
        type: "multiple_choice",
        prompt: "Lengkapi Type 2 (imajiner): 'If I were the manager, I ___ give clearer feedback.'",
        options: ["will", "would", "can"],
        acceptedAnswers: ["would"],
        explanation: "Type 2 memasangkan klausa lampau/were dengan 'would + V1'.",
      },
      {
        id: "g16-q3",
        type: "fill_blank",
        prompt: "Lengkapi Type 2: 'If she ___ (know) the answer, she would tell us.'",
        acceptedAnswers: ["knew"],
        hint: "Bentuk V2 dari 'know'.",
        explanation: "Klausa 'If' pada Type 2 memakai V2 ('knew').",
      },
    ],
  },
  {
    id: "passive-voice",
    order: 17,
    title: "Passive Voice (Kalimat Pasif)",
    level: "B2",
    estimatedMinutes: 16,
    summary:
      "Menekankan objek atau tindakan yang dilakukan dibandingkan pelakunya dalam laporan dan tulisan formal.",
    learningObjective:
      "Mengubah kalimat aktif menjadi pasif di berbagai tense dengan pola be + Verb 3.",
    explanation:
      "Dalam kalimat pasif, fokus berpindah kepada penerima tindakan. Polanya selalu menggunakan 'to be' (sesuai waktu: is/are, was/were, has been, will be) diikuti kata kerja bentuk ketiga (V3).",
    formula: "Subject (Penerima) + be (am/is/are/was/were/been) + Verb 3 (+ by Pelaku)",
    correctExamples: [
      { english: "English is spoken in many international conferences.", indonesian: "Bahasa Inggris digunakan di banyak konferensi internasional." },
      { english: "The proposal was approved yesterday.", indonesian: "Proposal tersebut disetujui kemarin." },
      { english: "All drafts have been saved locally.", indonesian: "Semua draf telah disimpan secara lokal." },
    ],
    commonMistake: {
      wrong: "The email was send this morning.",
      correct: "The email was sent this morning.",
      reason: "Kalimat pasif selalu memakai V3 ('sent'), bukan bentuk dasar ('send').",
    },
    exercises: [
      {
        id: "g17-q1",
        type: "multiple_choice",
        prompt: "Pilih bentuk pasif yang tepat: 'The bridge ___ built in 2019.'",
        options: ["is", "was", "were"],
        acceptedAnswers: ["was"],
        explanation: "Subjek tunggal ('The bridge') pada masa lampau ('in 2019') memakai 'was'.",
      },
      {
        id: "g17-q2",
        type: "fill_blank",
        prompt: "Lengkapi kalimat pasif: 'The final report will be ___ (publish) tomorrow.'",
        acceptedAnswers: ["published"],
        hint: "Bentuk V3 dari 'publish'.",
        explanation: "Setelah 'will be', gunakan V3 'published'.",
      },
      {
        id: "g17-q3",
        type: "multiple_choice",
        prompt: "Kalimat pasif mana yang benar?",
        options: [
          "The problem has solved.",
          "The problem has been solved.",
          "The problem has solving.",
        ],
        acceptedAnswers: ["The problem has been solved."],
        explanation: "Present Perfect Passive memakai 'has/have + been + V3'.",
      },
    ],
  },
  {
    id: "relative-clauses-modals",
    order: 18,
    title: "Relative Clauses & Modals of Deduction",
    level: "B2",
    estimatedMinutes: 16,
    summary:
      "Menggabungkan informasi dengan who/which/that/whose dan menarik kesimpulan logis (must have, might have).",
    learningObjective:
      "Membuat kalimat majemuk yang ringkas dengan relative clauses serta mengekspresikan tingkat kepastian.",
    explanation:
      "Relative clauses memperkaya kalimat dengan 'who' (orang), 'which' (benda), 'that' (orang/benda), dan 'where' (tempat). Modal deduksi ('must be', 'might have + V3', 'can't be') menyatakan seberapa yakin kita terhadap suatu dugaan.",
    formula: "Noun + who/which/that + Clause | Modal (must/might/can't) + have + V3",
    correctExamples: [
      { english: "The colleague who led the workshop is from Surabaya.", indonesian: "Rekan kerja yang memimpin lokakarya itu berasal dari Surabaya." },
      { english: "She isn't answering; she must have left the office.", indonesian: "Dia tidak menjawab; dia pasti sudah meninggalkan kantor." },
    ],
    commonMistake: {
      wrong: "The book who I borrowed is helpful.",
      correct: "The book which/that I borrowed is helpful.",
      reason: "Gunakan 'which' atau 'that' untuk benda ('book'), sedangkan 'who' khusus untuk manusia.",
    },
    exercises: [
      {
        id: "g18-q1",
        type: "multiple_choice",
        prompt: "Pilih kata penghubung yang tepat: 'The mentor ___ feedback helped me most is retiring.'",
        options: ["who", "whose", "which"],
        acceptedAnswers: ["whose"],
        explanation: "'Whose' menyatakan kepemilikan ('mentor yang umpan baliknya...').",
      },
      {
        id: "g18-q2",
        type: "multiple_choice",
        prompt: "Anda yakin hampir 99% ia lupa membawa kunci. Kalimat deduksi tepat:",
        options: [
          "He must have forgotten his key.",
          "He must forgot his key.",
          "He should have forgotten his key.",
        ],
        acceptedAnswers: ["He must have forgotten his key."],
        explanation: "Dugaan kuat tentang kejadian masa lalu memakai 'must have + V3'.",
      },
      {
        id: "g18-q3",
        type: "fill_blank",
        prompt: "Lengkapi: 'That is the quiet cafe ___ we practiced speaking.'",
        acceptedAnswers: ["where"],
        hint: "Relative adverb untuk menyatakan tempat.",
        explanation: "'Where' merujuk pada tempat berlangsungnya aktivitas ('cafe').",
      },
    ],
  },
  {
    id: "inversion-cleft-sentences",
    order: 19,
    title: "Inversion & Cleft Sentences",
    level: "C1",
    estimatedMinutes: 18,
    summary:
      "Struktur penekanan tingkat lanjut: inversi negatif ('Not only did...') dan kalimat belah ('What matters is...').",
    learningObjective:
      "Mengontrol fokus dan penekanan informasi dalam tulisan persuasif atau pidato tingkat C1.",
    explanation:
      "Inversi menempatkan adverbia negatif/pembatas di awal kalimat diikuti kata kerja bantu sebelum subjek. Cleft sentences ('It is ... that...', 'What ... is ...') memusatkan perhatian pendengar pada satu bagian kalimat tertentu.",
    formula: "Not only / Rarely + Aux + Subject + Verb | What + Subject + Verb + is...",
    correctExamples: [
      { english: "Not only did the strategy mitigate risk, but it also saved costs.", indonesian: "Strategi tersebut tidak hanya mengurangi risiko, tetapi juga menghemat biaya." },
      { english: "What differentiates proficient speakers is lexical precision.", indonesian: "Yang membedakan penutur mahir adalah ketepatan kosakata." },
    ],
    commonMistake: {
      wrong: "Under no circumstances you should cut corners.",
      correct: "Under no circumstances should you cut corners.",
      reason: "Frasa pembatas 'Under no circumstances' memicu inversi: 'should' diletakkan sebelum 'you'.",
    },
    exercises: [
      {
        id: "g19-q1",
        type: "multiple_choice",
        prompt: "Pilih kalimat inversi yang benar:",
        options: [
          "Little did we realize the ramifications of that choice.",
          "Little we did realize the ramifications of that choice.",
          "Little realized we the ramifications of that choice.",
        ],
        acceptedAnswers: ["Little did we realize the ramifications of that choice."],
        explanation: "Kata pembatas 'Little' di awal kalimat diikuti 'did + subjek + V1'.",
      },
      {
        id: "g19-q2",
        type: "fill_blank",
        prompt: "Lengkapi cleft sentence: '___ we need right now is a pragmatic solution.'",
        acceptedAnswers: ["what"],
        hint: "Kata tanya yang berfungsi sebagai subjek nominal ('Apa yang...').",
        explanation: "'What we need right now is...' memberi penekanan kuat pada 'a pragmatic solution'.",
      },
      {
        id: "g19-q3",
        type: "multiple_choice",
        prompt: "Pilih kalimat yang benar setelah 'Hardly':",
        options: [
          "Hardly had the session begun when the alarm rang.",
          "Hardly the session had begun when the alarm rang.",
          "Hardly had the session begun than the alarm rang.",
        ],
        acceptedAnswers: ["Hardly had the session begun when the alarm rang."],
        explanation: "'Hardly' berpasangan dengan 'when' (bukan 'than') serta memakai inversi 'had + subject'.",
      },
    ],
  },
  {
    id: "mixed-conditionals-participle",
    order: 20,
    title: "Mixed Conditionals & Participle Clauses",
    level: "C1",
    estimatedMinutes: 18,
    summary:
      "Menghubungkan syarat masa lalu dengan dampak masa kini serta meringkas klausa menggunakan V-ing / V3.",
    learningObjective:
      "Menulis kalimat kompleks yang padat dan alami melalui mixed conditionals dan participle clauses.",
    explanation:
      "Mixed conditional menggabungkan pengandaian masa lalu ('If + had + V3') dengan akibat di masa sekarang ('would + V1'). Participle clauses menyingkat anak kalimat menjadi V-ing (makna aktif) atau V3 (makna pasif).",
    formula: "If + had + V3, would + V1 (now) | V-ing / V3..., Main Clause",
    correctExamples: [
      { english: "If I had started earlier, I would feel far more confident today.", indonesian: "Seandainya saya mulai lebih awal dulu, saya akan merasa jauh lebih percaya diri hari ini." },
      { english: "Having corroborated the data, the team published the findings.", indonesian: "Setelah menguatkan datanya, tim memublikasikan temuan tersebut." },
    ],
    commonMistake: {
      wrong: "Walking down the street, the library caught my eye.",
      correct: "Walking down the street, I noticed the library.",
      reason: "Subjek klausa utama harus sama dengan pelaku 'Walking'; perpustakaan tidak bisa berjalan (dangling participle).",
    },
    exercises: [
      {
        id: "g20-q1",
        type: "multiple_choice",
        prompt: "Lengkapi mixed conditional: 'If she had taken that job, she ___ in London now.'",
        options: ["would have lived", "would be living", "will live"],
        acceptedAnswers: ["would be living"],
        explanation: "Penanda waktu 'now' menunjukkan akibat di masa kini ('would be living').",
      },
      {
        id: "g20-q2",
        type: "multiple_choice",
        prompt: "Pilih participle clause pasif yang benar:",
        options: [
          "Writing in plain Indonesian, the guide helps beginners.",
          "Written in plain Indonesian, the guide helps beginners.",
          "Having write in plain Indonesian, the guide helps beginners.",
        ],
        acceptedAnswers: ["Written in plain Indonesian, the guide helps beginners."],
        explanation: "Karena 'the guide' ditulis (pasif), gunakan V3 'Written'.",
      },
      {
        id: "g20-q3",
        type: "fill_blank",
        prompt: "Lengkapi: '___ (exhaust) by the long flight, he still answered politely.'",
        acceptedAnswers: ["exhausted"],
        hint: "Gunakan bentuk pasif V3 dari 'exhaust'.",
        explanation: "'Exhausted' (merasa lelah) menjadi participle clause pasif yang ringkas.",
      },
    ],
  },
  {
    id: "subjunctive-nominalisation",
    order: 21,
    title: "Subjunctive Mood & Nominalisation",
    level: "C2",
    estimatedMinutes: 20,
    summary:
      "Penggunaan mandative subjunctive dalam kebijakan formal serta pemadatan klausa lewat nominalisation.",
    learningObjective:
      "Menguasai bentuk subjunctive baku dan teknik nominalisation untuk tulisan tingkat eksekutif/akademik C2.",
    explanation:
      "Mandative subjunctive muncul setelah kata kerja atau sifat bermakna tuntutan/saran (recommend, insist, essential, vital) dengan memakai bentuk kata kerja dasar tanpa '-s' atau 'be' untuk semua subjek. Nominalisation mengubah kata kerja/sifat menjadi kata benda agar wacana lebih ringkas dan objektif.",
    formula: "It is essential that + Subject + (should) + V1 base / be",
    correctExamples: [
      { english: "The board insisted that every candidate submit a portfolio.", indonesian: "Dewan menekankan agar setiap kandidat menyerahkan portofolio." },
      { english: "It is imperative that the system remain transparent.", indonesian: "Sangat penting agar sistem tetap transparan." },
    ],
    commonMistake: {
      wrong: "They recommended that he attends the briefing.",
      correct: "They recommended that he attend the briefing.",
      reason: "Dalam mandative subjunctive formal, gunakan bentuk dasar 'attend' (tanpa -s) meski subjeknya 'he'.",
    },
    exercises: [
      {
        id: "g21-q1",
        type: "multiple_choice",
        prompt: "Pilih kalimat mandative subjunctive formal yang benar:",
        options: [
          "It is vital that she is informed immediately.",
          "It is vital that she be informed immediately.",
          "It is vital that she was informed immediately.",
        ],
        acceptedAnswers: ["It is vital that she be informed immediately."],
        explanation: "Subjunctive pasif formal menggunakan 'be + V3' tanpa konjugasi 'is'.",
      },
      {
        id: "g21-q2",
        type: "fill_blank",
        prompt: "Lengkapi subjunctive: 'The guidelines demand that the author ___ (avoid) jargon.'",
        acceptedAnswers: ["avoid"],
        hint: "Gunakan bentuk dasar tanpa -s.",
        explanation: "Setelah 'demand that', gunakan bentuk dasar 'avoid'.",
      },
      {
        id: "g21-q3",
        type: "multiple_choice",
        prompt: "Manakah hasil nominalisation dari 'People are increasingly relying on digital tools'?",
        options: [
          "People rely more on digital tools.",
          "The increasing reliance on digital tools...",
          "Relying digitally by people...",
        ],
        acceptedAnswers: ["The increasing reliance on digital tools..."],
        explanation: "Kata kerja 'rely' dipadatkan menjadi frasa benda 'the increasing reliance'.",
      },
    ],
  },
  {
    id: "ellipsis-discourse-nuance",
    order: 22,
    title: "Ellipsis, Substitution & Discourse Nuance",
    level: "C2",
    estimatedMinutes: 20,
    summary:
      "Menghindari pengulangan kaku melalui ellipsis, substitution ('so', 'not', 'one'), dan struktur konsesi tingkat lanjut ('Be that as it may').",
    learningObjective:
      "Menghasilkan kalimat bahasa Inggris tingkat C2 yang ringkas, idiomatis, dan bernuansa alami.",
    explanation:
      "Penutur C2 menjaga keringkasan dan alur wacana dengan ellipsis (menghilangkan kata yang sudah jelas dari konteks) serta substitution ('I think so', 'if not'). Struktur konsesi seperti 'Much as I admire...' atau 'Were we to overlook...' memberikan keluwesan retoris tinggi.",
    formula: "Were + Subject + to + V1... | Adj/Adv + as/though + Subject + Verb",
    correctExamples: [
      { english: "Persuasive though his speech was, it lacked empirical backing.", indonesian: "Betapapun meyakinkannya pidatonya, pidato itu kurang dukungan empiris." },
      { english: "Were we to obfuscate the metric, trust would erode.", indonesian: "Seandainya kita mengaburkan metriknya, kepercayaan akan terkikis." },
    ],
    commonMistake: {
      wrong: "Although persuasive his speech was, it lacked data.",
      correct: "Persuasive though his speech was, it lacked data.",
      reason: "Untuk memindahkan kata sifat ke paling depan sebagai penekanan konsesif, gunakan 'though' atau 'as', bukan 'although'.",
    },
    exercises: [
      {
        id: "g22-q1",
        type: "multiple_choice",
        prompt: "Pilih struktur konsesi C2 yang gramatikal:",
        options: [
          "Ephemeral though trends may be, their impact lingers.",
          "Although ephemeral trends may be, their impact lingers.",
          "Ephemeral however trends may be, their impact lingers.",
        ],
        acceptedAnswers: ["Ephemeral though trends may be, their impact lingers."],
        explanation: "Pola 'Adjective + though/as + Subject + Verb' tepat untuk konsesi berpenekanan.",
      },
      {
        id: "g22-q2",
        type: "fill_blank",
        prompt: "Lengkapi inversi pengandaian formal: '___ she to accept the role, reforms would accelerate.'",
        acceptedAnswers: ["were"],
        hint: "Inversi dari 'If she were to accept...'.",
        explanation: "'Were + Subject + to + V1' adalah inversi elegan untuk pengandaian Type 2 formal.",
      },
      {
        id: "g22-q3",
        type: "multiple_choice",
        prompt: "Pilih ellipsis/substitution yang alami: 'Will the deadline be extended? I hope ___.'",
        options: ["it", "so", "yes"],
        acceptedAnswers: ["so"],
        explanation: "'I hope so' / 'I hope not' menggantikan seluruh klausa sebelumnya secara alami.",
      },
    ],
  },
];
