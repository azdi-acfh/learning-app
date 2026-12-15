import type { LessonItem } from "@/types/learning";

export const PROGRAM3_MASTERY_LESSONS: LessonItem[] = [
  {
    id: "b2-idioms-phrasal-verbs",
    order: 17,
    title: "Phrasal Verbs, Idioms & Modals of Past Deduction",
    level: "B2",
    programTrack: "mastery_academic",
    skill: "vocabulary",
    estimatedMinutes: 20,
    description:
      "Menguasai idiom percakapan & kerja, tata letak Phrasal Verbs (separable vs inseparable), serta menyimpulkan kejadian masa lalu memakai 'must/might/can't have + V3'.",
    learningObjective:
      "Mampu memahami makna idiomatis frasa sehari-hari, menempatkan objek phrasal verb dengan benar, dan menarik kesimpulan logis atas kejadian lampau.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Idioms & Expressions",
    sections: [
      {
        title: "1. Phrasal Verbs & Idioms Kontekstual (Jangan Diterjemahkan Harfiah)",
        explanation:
          "Pada level B2, banyak makna tidak datang dari satu kata kerja saja, melainkan gabungan Verb + Particle (Phrasal Verb) dan Idiom. Perhatikan pula aturan posisi objek pronoun: pada Phrasal Verb yang dapat dipisah (turn down, figure out, put off), pronoun objek ('it', 'them') WAJIB masuk di tengah!",
        formulaTable: {
          positive: "Separable + Noun: put off the meeting  ATAU  put the meeting off",
          negative: "Separable + Pronoun (WAJIB di tengah): put it off  (SALAH: 'put off it')",
          interrogative: "Inseparable (selalu menempel): look into the issue / look into it",
          note: "Idiom populer kerja: 'on the same page' (sepaham), 'break the ice' (mencairkan suasana), 'call it a day' (sudahi dulu hari ini).",
        },
        examples: [
          {
            english: "Let's figure out the solution together so we stay on the same page.",
            indonesian: "Mari kita cari solusinya bersama agar pemahaman kita selaras.",
          },
          {
            english: "The report was incomplete, so the manager turned it down.",
            indonesian: "Laporannya belum lengkap, jadi manajer menolaknya.",
            note: "Pronoun 'it' diletakkan di antara 'turned' dan 'down'.",
          },
          {
            english: "We had to put off the outdoor event because of heavy rain.",
            indonesian: "Kami harus menunda acara luar ruangan itu karena hujan deras.",
          },
        ],
        commonMistake: {
          wrong: "The deadline was too tight, so we decided to put off it.",
          correct: "The deadline was too tight, so we decided to put it off.",
          reason:
            "Untuk phrasal verb yang dapat dipisah seperti 'put off', kata ganti objek ('it/them/him/her') harus ditempatkan di antara kata kerja dan partikel.",
        },
      },
      {
        title: "2. Modals of Past Deduction (Kesimpulan Logis Kejadian Lampau)",
        explanation:
          "Untuk menebak atau menyimpulkan penyebab suatu peristiwa yang sudah terjadi berdasarkan bukti saat ini, penutur tingkat mahir menggunakan pola 'Modal + have + V3' sesuai tingkat keyakinannya.",
        comparisonTable: {
          title: "Skala Keyakinan Kesimpulan Lampau",
          columns: ["Pola & Tingkat Keyakinan", "Contoh Nyata"],
          rows: [
            {
              left: "must have + V3 (~95% yakin terjadi)",
              right: "The streets are wet; it must have rained overnight.",
            },
            {
              left: "might / could have + V3 (kemungkinan ~50%)",
              right: "He isn't here yet; he might have missed the early train.",
            },
            {
              left: "can't / couldn't have + V3 (~95% yakin mustahil)",
              right: "She can't have forgotten — I reminded her ten minutes ago!",
            },
          ],
        },
        examples: [
          {
            english: "You must have worked hard to finish that complex draft so quickly.",
            indonesian: "Kamu pasti sudah bekerja keras hingga bisa menyelesaikan draft rumit itu secepat ini.",
          },
          {
            english: "They might have taken a different route to avoid the traffic.",
            indonesian: "Mereka mungkin saja mengambil rute berbeda untuk menghindari macet.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Pahami idiom dan phrasal verbs dari konteks keseluruhan, bukan arti harfiah kata per kata.",
      "Untuk separable phrasal verb, wajib letakkan pronoun ('it/them') di tengah: 'figure it out', 'turn it down'.",
      "Gunakan 'must have + V3' (yakin benar), 'might/could have + V3' (kemungkinan), dan 'can't have + V3' (mustahil terjadi).",
    ],
    quickChecks: [
      {
        id: "qc-u17-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Apa arti idiom 'Let's make sure everyone is on the same page before we launch'?",
        options: [
          "Membaca halaman buku yang sama secara fisik",
          "Memastikan semua anggota tim memiliki pemahaman dan kesepakatan yang sama",
          "Mencetak seluruh dokumen di satu lembar kertas",
        ],
        correctIndex: 1,
        explanation:
          "'On the same page' bermakna idiomatis sepaham atau memiliki persepsi yang seragam.",
      },
      {
        id: "qc-u17-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Lampu kantor mati semua dan pintunya sudah terkunci rapat. Kesimpulan paling logis:",
        options: [
          "Everyone must have left for the day.",
          "Everyone must leave yesterday.",
          "Everyone can't have left yet.",
        ],
        correctIndex: 0,
        explanation:
          "Bukti kuat menunjukkan semua orang pasti sudah pulang: gunakan 'must have + V3' ('must have left').",
      },
      {
        id: "qc-u17-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah penempatan kata ganti objek 'it' yang benar bersama phrasal verb 'figure out'?",
        options: [
          "Don't worry, we will figure out it soon.",
          "Don't worry, we will figure it out soon.",
          "Don't worry, we will it figure out soon.",
        ],
        correctIndex: 1,
        explanation:
          "'Figure out' bersifat separable, jadi pronoun 'it' wajib diletakkan di tengah ('figure it out').",
      },
      {
        id: "qc-u17-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kesimpulan keyakinan tinggi lampau (3 kata): Budi didn't answer his phone; he ___ ___ ___ (leave) it at home.",
        acceptedAnswers: ["must have left", "might have left", "could have left"],
        hint: "Pola: modal + have + V3 dari 'leave'.",
        explanation:
          "Gunakan 'must have left' (atau 'might/could have left') untuk deduksi kejadian masa lalu.",
      },
      {
        id: "qc-u17-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi idiom 'break the ___' (1 kata) yang berarti mencairkan suasana canggung di awal pertemuan: ___",
        acceptedAnswers: ["ice"],
        hint: "Benda dingin yang 'dipecahkan' secara kiasan.",
        explanation:
          "'Break the ice' adalah idiom klasik untuk mencairkan suasana canggung.",
      },
      {
        id: "qc-u17-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi frasa phrasal verb yang berarti 'menyelidiki' (2 kata): The team promised to ___ ___ the technical error immediately.",
        acceptedAnswers: ["look into"],
        hint: "look + preposisi yang berarti 'ke dalam'.",
        explanation:
          "'Look into' berarti menginvestigasi atau meneliti suatu masalah.",
      },
      {
        id: "qc-u17-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat berikut: 'That answer was wrong; he mustn't have read the instructions carefully.'",
        options: [
          "That answer was wrong; he can't have read the instructions carefully.",
          "That answer was wrong; he couldn't read have the instructions carefully.",
          "That answer was wrong; he must not read have the instructions.",
        ],
        correctIndex: 0,
        explanation:
          "Untuk deduksi negatif masa lalu (mustahil sudah membaca dengan teliti), gunakan 'can't have + V3', bukan 'mustn't have'.",
      },
      {
        id: "qc-u17-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat phrasal verb: 'Because the files were messy, she decided to throw away them.'",
        options: [
          "Because the files were messy, she decided to throw them away.",
          "Because the files were messy, she decided to throw away it.",
          "Because the files were messy, she decided them to throw away.",
        ],
        correctIndex: 0,
        explanation:
          "Pronoun jamak 'them' wajib disisipkan di antara 'throw' dan 'away' ('throw them away').",
      },
    ],
    practiceMission: {
      title: "Misi Unit 17: Kuasai Phrasal Verbs & Idiom",
      instructions: [
        "Buka daftar Phrasal Verbs dan Idioms di modul Vocabulary lalu cari idiom baru lewat Kamus Hibrida.",
        "Uji penggunaan Modals of Deduction di kuis Relative Clauses & Modals.",
      ],
      linkedModules: [
        {
          label: "Eksplorasi Phrasal Verbs di Vocabulary",
          href: "/vocabulary?category=Phrasal%20Verbs",
          description: "Pelajari phrasal verbs penting beserta contoh pemakaiannya.",
        },
        {
          label: "Drill Relative Clauses & Modals",
          href: "/grammar/relative-clauses-modals",
          description: "Latih deduksi lampau must/might/can't have V3.",
        },
      ],
    },
  },
  {
    id: "b2-persuasive-arguments",
    order: 18,
    title: "Persuasive Arguments & Concession Clauses (Although vs Despite)",
    level: "B2",
    programTrack: "mastery_academic",
    skill: "writing",
    estimatedMinutes: 22,
    description:
      "Membangun argumen persuasif yang berimbang (Klaim → Bukti → Sanggahan → Bantahan) dan menguasai pola konsesi 'Although/Even though' vs 'Despite/In spite of'.",
    learningObjective:
      "Mampu menyusun paragraf argumentasi B2 yang logis serta membedakan klausa konsesi (S + V) dengan frasa benda (Noun / V-ing) tanpa terjebak 'Although..., but...'.",
    prerequisiteIds: ["b2-idioms-phrasal-verbs"],
    relatedVocabularyCategory: "Work & Business",
    sections: [
      {
        title: "1. Struktur Argumen Persuasif: Claim → Evidence → Counter → Rebuttal",
        explanation:
          "Tulisan atau pidato yang persuasif tidak sekadar memaksakan satu sudut pandang. Penulis tingkat B2 mengakui keberatan yang mungkin muncul (concession), lalu membantahnya dengan bukti atau logika yang lebih kuat.",
        formula: "While/Admittedly [Sanggahan Lawan], [Argumen Utama Anda] + Evidence (because/for instance)",
        examples: [
          {
            english: "Admittedly, daily English practice takes discipline; nevertheless, short sessions yield lasting fluency.",
            indonesian: "Memang benar latihan harian butuh disiplin; namun demikian, sesi singkat menghasilkan kefasihan jangka panjang.",
          },
          {
            english: "Remote work can blur work-life boundaries; however, structured routines mitigate that risk.",
            indonesian: "Kerja jarak jauh dapat mengaburkan batas kerja-pribadi; namun, rutinitas terstruktur meredam risiko tersebut.",
          },
        ],
        commonMistake: {
          wrong: "Although remote work saves commuting time, but it reduces casual collaboration.",
          correct: "Although remote work saves commuting time, it reduces casual collaboration.",
          reason:
            "Dalam bahasa Inggris, 'Although' dan 'but' TIDAK boleh dipakai bersamaan dalam satu kalimat (pilih salah satu!).",
        },
      },
      {
        title: "2. Jebakan Klasik TOEFL & Esai: 'Although / Even though' vs 'Despite / In spite of'",
        explanation:
          "Keduanya bermakna sama ('meskipun / walaupun'), tetapi jenis struktur kata yang boleh mengikutinya berbeda total. Ini salah satu soal favorit di tes Structure TOEFL dan IELTS Writing.",
        comparisonTable: {
          title: "Klausa Utuh vs Frasa Benda (Concession)",
          columns: ["Although / Even though + Klausa (Subjek + Kata Kerja)", "Despite / In spite of + Noun / V-ing (Tanpa S+V)"],
          rows: [
            {
              left: "Although the test was challenging, she passed easily.",
              right: "Despite the challenging test, she passed easily.",
            },
            {
              left: "Even though it rained heavily, they continued the match.",
              right: "In spite of raining heavily, they continued the match.",
            },
            {
              left: "Although she felt nervous, she spoke clearly.",
              right: "Despite feeling nervous, she spoke clearly.",
            },
          ],
          note: "Jebakan maut: 'Despite of ...' adalah SALAH ('despite' tidak memakai 'of'; yang pakai 'of' adalah 'in spite of').",
        },
        examples: [
          {
            english: "Despite the tight schedule, the team delivered every milestone on time.",
            indonesian: "Meskipun jadwalnya ketat, tim menyelesaikan setiap target tepat waktu.",
          },
          {
            english: "Even though the budget was limited, the campaign outperformed expectations.",
            indonesian: "Walaupun anggarannya terbatas, kampanye tersebut melampaui ekspektasi.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Bangun argumen matang dengan mengakui sisi lain ('Admittedly / While...') sebelum menguatkan klaim Anda.",
      "Jangan pernah menggabungkan 'Although' dan 'but' dalam kalimat yang sama.",
      "'Although/Even though' diikuti Subjek + Kata Kerja, sedangkan 'Despite/In spite of' diikuti Noun atau V-ing (dan ingat: JANGAN tulis 'despite of').",
    ],
    quickChecks: [
      {
        id: "qc-u18-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih struktur kalimat konsesi yang benar secara tata bahasa:",
        options: [
          "Despite of the noise, he stayed focused.",
          "Despite the noise, he stayed focused.",
          "Although the noise, he stayed focused.",
        ],
        correctIndex: 1,
        explanation:
          "'Despite' langsung diikuti frasa kata benda ('the noise') tanpa kata 'of'.",
      },
      {
        id: "qc-u18-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Mengapa menambahkan kalimat sanggahan/konsesi membuat argumen esai B2 lebih kuat?",
        options: [
          "Karena menunjukkan penulis objektif dan siap menjawab keberatan pembaca",
          "Karena memperpanjang jumlah kata tanpa perlu bukti",
          "Karena menggantikan kesimpulan akhir",
        ],
        correctIndex: 0,
        explanation:
          "Menyeimbangkan klaim dengan counter-argument membuktikan kedalaman berpikir kritis.",
      },
      {
        id: "qc-u18-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Lengkapi kalimat berikut: '___ she had little experience, she adapted quickly.'",
        options: ["Despite", "Even though", "In spite of"],
        correctIndex: 1,
        explanation:
          "Karena diikuti klausa lengkap ('she had little experience'), gunakan 'Even though' (atau 'Although').",
      },
      {
        id: "qc-u18-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata depan konsesi (1 kata): ___ feeling exhausted, Andi finished his speaking practice.",
        acceptedAnswers: ["despite"],
        hint: "Diikuti langsung oleh V-ing ('feeling') tanpa 'of'.",
        explanation:
          "'Despite + V-ing' ('Despite feeling...') menyatakan makna 'meskipun merasa'.",
      },
      {
        id: "qc-u18-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi frasa tiga kata yang setara dengan 'Despite' (3 kata): ___ ___ ___ the delay, all participants remained patient.",
        acceptedAnswers: ["in spite of"],
        hint: "in + ... + of",
        explanation:
          "'In spite of' selalu berangkai 3 kata dan diikuti Noun phrase ('the delay').",
      },
      {
        id: "qc-u18-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata penghubung pertentangan formal (1 kata): Studying longer hours helps; ___, quality of focus matters more.",
        acceptedAnswers: ["however", "nevertheless"],
        hint: "Kata transisi pertentangan yang sering diikuti tanda koma.",
        explanation:
          "'However' (atau 'nevertheless') menyambungkan dua kalimat independen secara formal.",
      },
      {
        id: "qc-u18-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat khas esai pemula: 'Although the article was long, but it was very informative.'",
        options: [
          "Although the article was long, it was very informative.",
          "Despite the article was long, but it was very informative.",
          "Although of the article was long, it was informative.",
        ],
        correctIndex: 0,
        explanation:
          "Buang 'but' ketika klausa pembuka sudah menggunakan 'Although'.",
      },
      {
        id: "qc-u18-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat: 'In spite of the weather was unpredictable, the workshop ran smoothly.'",
        options: [
          "Although the weather was unpredictable, the workshop ran smoothly.",
          "Despite the weather was unpredictable, the workshop ran smoothly.",
          "In spite of the weather unpredictable was, the workshop ran smoothly.",
        ],
        correctIndex: 0,
        explanation:
          "'The weather was unpredictable' adalah klausa utuh (S + V), sehingga harus diawali 'Although' atau 'Even though'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 18: Susun Paragraf Persuasif + Uji TOEFL",
      instructions: [
        "Tulis paragraf opini di Writing Studio yang memadukan 'Although' dan 'Despite'.",
        "Uji kepekaan struktur konsesi Anda di Simulasi TOEFL Grammar.",
      ],
      linkedModules: [
        {
          label: "Tulis Esai Mini di Writing Studio",
          href: "/writing",
          description: "Terapkan pola argumen berimbang secara tertulis.",
        },
        {
          label: "Uji Ketelitian di Simulasi TOEFL",
          href: "/toefl?section=structure",
          description: "Latih soal Structure & Written Expression ber-timer.",
        },
      ],
    },
  },
  {
    id: "c1-nuanced-discourse",
    order: 19,
    title: "Academic Hedging, Cleft Sentences & Participle Clauses",
    level: "C1",
    programTrack: "mastery_academic",
    skill: "reading",
    estimatedMinutes: 22,
    description:
      "Menguasai gaya bahasa akademik C1: teknik hedging agar klaim tidak terdengar absolut, penekanan dengan Cleft Sentences, dan peringkasan kalimat lewat Participle Clauses.",
    learningObjective:
      "Mampu mengenali hedging di bacaan ilmiah, menekankan poin penting memakai It-cleft/What-cleft, serta mencegah dangling participle.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Academic & Formal",
    sections: [
      {
        title: "1. Hedging dalam Wacana Akademik & Eksekutif",
        explanation:
          "Penulisan dan presentasi C1 menghindari generalisasi mutlak seperti 'Everyone knows...' atau 'Technology always ruins...'. Penulis berpengalaman memakai bahasa kehati-hatian (Hedging) agar pernyataan terdengar terukur, berbasis bukti, dan sulit dibantah secara mentah.",
        comparisonTable: {
          title: "Klaim Mutlak vs Kalimat Terukur (Hedging)",
          columns: ["Terlalu Mutlak (Hindari di Level C1)", "Bernuansa Akademik (Hedging)"],
          rows: [
            {
              left: "Remote work always reduces productivity.",
              right: "Remote work tends to affect productivity depending on team structure.",
            },
            {
              left: "This survey proves that learners hate theory.",
              right: "The findings appear to indicate a preference for practical drills.",
            },
            {
              left: "Listening is definitely the hardest skill.",
              right: "Listening is arguably among the most demanding skills to master.",
            },
          ],
        },
        examples: [
          {
            english: "The evidence suggests that spaced repetition significantly improves recall.",
            indonesian: "Bukti menunjukkan bahwa pengulangan berjeda secara signifikan meningkatkan daya ingat.",
          },
          {
            english: "This policy may mitigate short-term costs, though long-term effects remain unclear.",
            indonesian: "Kebijakan ini dapat meredam biaya jangka pendek, meski dampak jangka panjangnya belum pasti.",
          },
        ],
        commonMistake: {
          wrong: "This study proves 100% that grammar drills never work for everyone.",
          correct: "This study suggests that isolated grammar drills may be less effective without contextual practice.",
          reason:
            "Dalam penulisan C1, ungkapan absolut ('100%', 'never', 'everyone') melemahkan kredibilitas ilmiah argumen.",
        },
      },
      {
        title: "2. Cleft Sentences & Participle Clauses (Ringkas namun Tajam)",
        explanation:
          "Gunakan Cleft Sentences ('It is X that...', 'What matters most is...') untuk menyorot bagian terpenting dalam kalimat. Sementara Participle Clauses (V-ing / V3 / Having + V3) meringkas anak kalimat — tetapi subjek di klausa utama WAJIB sama dengan pelaku Participle agar tidak terjadi 'Dangling Participle'.",
        comparisonTable: {
          title: "Cleft Sentences & Participle Clauses",
          columns: ["Pola C1", "Contoh & Syarat Ketat"],
          rows: [
            {
              left: "It-cleft (Menyorot unsur spesifik)",
              right: "It was daily consistency that transformed her speaking fluency.",
            },
            {
              left: "What-cleft (Menyorot fokus utama)",
              right: "What beginners truly need is immediate feedback on real mistakes.",
            },
            {
              left: "Active / Perfect Participle",
              right: "Having reviewed the feedback, the team revised the draft.",
            },
            {
              left: "Passive Participle (V3 di awal)",
              right: "Written in plain Indonesian, the guide helps self-learners progress.",
            },
          ],
          note: "Dangling Participle (SALAH): 'Walking down the street, the building looked tall' (bangunan tidak bisa berjalan!).",
        },
        examples: [
          {
            english: "What sets this curriculum apart is its progression from sound to discourse.",
            indonesian: "Yang membedakan kurikulum ini adalah peningkatannya dari bunyi huruf ke wacana utuh.",
          },
          {
            english: "Having completed all ten basic units, she felt confident tackling A2 materials.",
            indonesian: "Setelah menyelesaikan kesepuluh unit dasar, dia merasa percaya diri menghadapi materi A2.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Gunakan hedging ('tends to', 'appears to indicate', 'arguably', 'suggests that') agar klaim terdengar terukur dan profesional.",
      "Pakai It-cleft ('It was X that...') atau What-cleft ('What matters is...') untuk menegaskan poin sentral.",
      "Pastikan subjek setelah tanda koma pada Participle Clause adalah pelaku sebenarnya agar bebas dari dangling participle.",
    ],
    quickChecks: [
      {
        id: "qc-u19-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat akademik yang menggunakan hedging paling efektif?",
        options: [
          "This experiment proves beyond any doubt that every student prefers videos.",
          "The data appears to suggest that visual examples may enhance comprehension.",
          "All learners always learn faster only with video lessons.",
        ],
        correctIndex: 1,
        explanation:
          "'Appears to suggest' dan 'may enhance' memberi ruang kehati-hatian ilmiah sesuai standar C1.",
      },
      {
        id: "qc-u19-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kalimat Participle Clause yang bebas dari 'dangling participle':",
        options: [
          "Having finished the report, the printer jammed.",
          "Having finished the report, Rina sent it to her director.",
          "Finishing the report, the coffee cup fell off the desk.",
        ],
        correctIndex: 1,
        explanation:
          "Pelaku 'Having finished the report' adalah 'Rina', sehingga 'Rina' wajib menjadi subjek tepat setelah tanda koma.",
      },
      {
        id: "qc-u19-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Fungsi utama dari What-cleft seperti 'What matters most is clarity' adalah...",
        options: [
          "Mengubah kalimat aktif menjadi pasif",
          "Memberi penekanan kuat pada ide inti di dalam kalimat",
          "Menggantikan tanda tanya langsung",
        ],
        correctIndex: 1,
        explanation:
          "Cleft sentence membelah kalimat untuk menonjolkan unsur yang paling ingin ditekankan pembicara.",
      },
      {
        id: "qc-u19-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Perfect Participle (2 kata): ___ ___ (analyze) the survey results, the committee updated the syllabus.",
        acceptedAnswers: ["having analyzed"],
        hint: "Pola 'Having + V3' untuk aksi yang selesai lebih dulu.",
        explanation:
          "'Having analyzed' menunjukkan proses analisis selesai sebelum komite memperbarui silabus.",
      },
      {
        id: "qc-u19-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi It-cleft berikut (1 kata): It was his calm tone ___ convinced the skeptical audience.",
        acceptedAnswers: ["that"],
        hint: "Penghubung standar dalam pola 'It is/was X ... Y'.",
        explanation:
          "Pola baku It-cleft adalah 'It is/was + [unsur penekanan] + that + ...'.",
      },
      {
        id: "qc-u19-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata kerja hedging (1 kata): Early indicators ___ (suggest/suggests) a steady upward trend.",
        acceptedAnswers: ["suggest"],
        hint: "'Indicators' berbentuk jamak.",
        explanation:
          "Subjek jamak 'Early indicators' menggunakan bentuk kata kerja 'suggest'.",
      },
      {
        id: "qc-u19-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat participle yang rancu: 'Built in 1925, visitors still admire the main library hall.'",
        options: [
          "Built in 1925, the main library hall is still admired by visitors.",
          "Building in 1925, visitors still admire the main library hall.",
          "Having built in 1925, visitors admire the main library hall.",
        ],
        correctIndex: 0,
        explanation:
          "Yang dibangun tahun 1925 adalah 'the main library hall' (bukan visitors), sehingga subjek utama setelah koma haruslah gedungnya.",
      },
      {
        id: "qc-u19-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih revisi What-cleft yang tepat untuk: 'What we need are a clear timeline.'",
        options: [
          "What we need is a clear timeline.",
          "What do we need is a clear timeline.",
          "That we need is a clear timeline.",
        ],
        correctIndex: 0,
        explanation:
          "Subjek klausa 'What we need' berpasangan dengan kata kerja tunggal 'is' untuk komplemen tunggal 'a clear timeline'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 19: Bedah Artikel & Cleft Sentences",
      instructions: [
        "Baca teks level lanjut di Reading Corner dan identifikasi kata-kata hedging penulis.",
        "Latih soal Inversion & Cleft Sentences di Grammar Lab.",
      ],
      linkedModules: [
        {
          label: "Drill Inversion & Cleft Sentences",
          href: "/grammar/inversion-cleft-sentences",
          description: "Uji kepekaan penekanan kalimat tingkat C1.",
        },
        {
          label: "Baca Wacana di Reading Corner",
          href: "/reading",
          description: "Amati penggunaan hedging dalam bacaan panjang.",
        },
      ],
    },
  },
  {
    id: "c1-inversion-emphasis",
    order: 20,
    title: "Negative Inversion & Mixed Conditionals (TOEFL/IELTS Focus)",
    level: "C1",
    programTrack: "mastery_academic",
    skill: "grammar",
    estimatedMinutes: 22,
    description:
      "Menguasai inversi formal setelah frasa negatif/pembatas (Not only, Never, Seldom, Had I known...) serta pengandaian campuran lintas waktu (Mixed Conditionals).",
    learningObjective:
      "Mampu menerapkan urutan terbalik Auxiliary + Subjek pada kalimat inversi serta memadukan sebab lampau dengan akibat masa kini pada Mixed Conditionals.",
    prerequisiteIds: ["c1-nuanced-discourse"],
    relatedVocabularyCategory: "Academic & Formal",
    sections: [
      {
        title: "1. Inversi Negatif & Conditional Inversion",
        explanation:
          "Ketika kalimat diawali frasa negatif atau pembatas untuk efek penekanan formal ('Not only', 'Never', 'Rarely', 'Seldom', 'Little', 'Under no circumstances'), susunan setelahnya WAJIB dibalik seperti kalimat tanya (Auxiliary + Subjek + Kata Kerja). Teknik ini juga dipakai untuk menghapus kata 'If' dalam pengandaian formal ('Had I known...').",
        formulaTable: {
          positive: "Frasa Negatif + Auxiliary (do/does/did/have/had/modal) + Subjek + V",
          negative: "No sooner + had + S + V3 + than ...  |  Hardly + had + S + V3 + when ...",
          interrogative: "Conditional Inversion: Had + S + V3...  |  Were + S + to V1...  |  Should + S + V1...",
          note: "Jika kalimat asal tidak punya auxiliary ('She finished early'), munculkan 'do/does/did': 'Not only did she finish early...'",
        },
        examples: [
          {
            english: "Not only did the workshop clarify grammar, but it also boosted confidence.",
            indonesian: "Lokakarya itu tidak hanya memperjelas tata bahasa, tetapi juga meningkatkan rasa percaya diri.",
          },
          {
            english: "Rarely have we encountered such a thorough analysis.",
            indonesian: "Jarang sekali kami menjumpai analisis yang semendalam itu.",
          },
          {
            english: "Had we known about the schedule change, we would have arrived earlier.",
            indonesian: "Seandainya kami tahu tentang perubahan jadwalnya (= If we had known), kami pasti datang lebih awal.",
          },
        ],
        commonMistake: {
          wrong: "Never I have seen such a well-structured presentation.",
          correct: "Never have I seen such a well-structured presentation.",
          reason:
            "Setelah adverbia negatif 'Never' di awal kalimat, kata bantu 'have' wajib mendahului subjek 'I'.",
        },
      },
      {
        title: "2. Mixed Conditionals (Sebab Lampau → Dampak Masa Kini)",
        explanation:
          "Berbeda dari Type 3 murni (masa lalu → masa lalu), Mixed Conditional menggabungkan keputusan di masa lalu ('If + had + V3') dengan dampaknya yang terasa SEKARANG ('would + V1 / would be + V-ing + now').",
        comparisonTable: {
          title: "Conditional Type 3 vs Mixed Conditional",
          columns: ["Type 3 (Murni Masa Lalu)", "Mixed Conditional (Lampau → Sekarang)"],
          rows: [
            {
              left: "If he had accepted the offer, he would have moved last year.",
              right: "If he had accepted the offer, he would be living in Tokyo now.",
            },
            {
              left: "If I had studied harder, I would have passed last month's exam.",
              right: "If I had studied medicine, I would be a doctor today.",
            },
          ],
        },
        examples: [
          {
            english: "If she hadn't practiced consistently last year, she wouldn't speak this fluently today.",
            indonesian: "Seandainya tahun lalu dia tidak berlatih konsisten, dia tidak akan berbicara selancar ini sekarang.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Frasa negatif/pembatas di awal kalimat (Not only, Never, Rarely, Seldom) wajib diikuti pola inversi: Aux + S + V.",
      "Munculkan 'do/does/did' pada inversi jika kalimat asalnya tidak memakai auxiliary.",
      "Mixed Conditional menghubungkan syarat lampau ('had + V3') dengan dampak saat ini ('would + V1 ... now/today').",
    ],
    quickChecks: [
      {
        id: "qc-u20-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kelanjutan kalimat inversi yang benar: 'Seldom ___ a more persuasive speaker.'",
        options: ["I have heard", "have I heard", "did I heard"],
        correctIndex: 1,
        explanation:
          "Setelah 'Seldom' di posisi pembuka, auxiliary 'have' wajib mendahului subjek 'I' ('have I heard').",
      },
      {
        id: "qc-u20-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pola 'Had I listened to your advice, I would be calmer today' merupakan contoh...",
        options: [
          "Conditional Type 1",
          "Mixed Conditional (Lampau → Sekarang)",
          "Simple Past Future",
        ],
        correctIndex: 1,
        explanation:
          "Syarat masa lalu ('Had I listened') menghasilkan keadaan saat ini ('would be calmer today').",
      },
      {
        id: "qc-u20-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pasangan konjungsi baku untuk inversi: 'No sooner had the lecture ended ___ students began asking questions.'",
        options: ["when", "than", "that"],
        correctIndex: 1,
        explanation:
          "Pasangan wajib untuk 'No sooner' adalah 'than', sedangkan 'Hardly/Scarcely' berpasangan dengan 'when'.",
      },
      {
        id: "qc-u20-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi auxiliary inversi (1 kata): Not only ___ she finish the project early, but she also documented every step.",
        acceptedAnswers: ["did"],
        hint: "Kalimat asal berada di waktu lampau (finished) tanpa auxiliary.",
        explanation:
          "Untuk Simple Past tanpa auxiliary, inversi memunculkan 'did' sebelum subjek 'she' dan mengembalikan kata kerja ke V1 'finish'.",
      },
      {
        id: "qc-u20-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi bentuk inversi pengganti 'If I had' (1 kata): ___ I known the traffic would be this bad, I would have left at six.",
        acceptedAnswers: ["had"],
        hint: "Hilangkan 'If' dan majukan auxiliary lampau sempurna ke depan.",
        explanation:
          "'Had I known...' adalah bentuk inversi formal yang setara dengan 'If I had known...'.",
      },
      {
        id: "qc-u20-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi hasil Mixed Conditional (2 kata): If they had saved regularly ten years ago, they ___ ___ debt-free today.",
        acceptedAnswers: ["would be"],
        hint: "'Today' menunjukkan dampak masa sekarang (tanpa 'have been').",
        explanation:
          "Dampak di masa kini dalam Mixed Conditional memakai 'would be' + Adjective.",
      },
      {
        id: "qc-u20-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat TOEFL berikut: 'Under no circumstances you should share confidential client records.'",
        options: [
          "Under no circumstances should you share confidential client records.",
          "Under no circumstances did you share confidential client records.",
          "Under no circumstances you must share confidential client records.",
        ],
        correctIndex: 0,
        explanation:
          "Setelah frasa larangan di awal kalimat ('Under no circumstances'), modal 'should' dibalik sebelum subjek 'you'.",
      },
      {
        id: "qc-u20-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat: 'Only after the audit had finished did the managers realized the true cost.'",
        options: [
          "Only after the audit had finished did the managers realize the true cost.",
          "Only after the audit had finished the managers realized the true cost.",
          "Only after the audit finished did the managers realizing the true cost.",
        ],
        correctIndex: 0,
        explanation:
          "Setelah auxiliary inversi 'did', kata kerja utama wajib kembali ke V1 murni ('realize', bukan 'realized').",
      },
    ],
    practiceMission: {
      title: "Misi Unit 20: Uji Inversi di Lab TOEFL",
      instructions: [
        "Kerjakan kuis Mixed Conditionals & Participle Clauses di Grammar Lab.",
        "Uji ketelitian struktur C1 Anda lewat Simulasi TOEFL 10 soal dengan timer.",
      ],
      linkedModules: [
        {
          label: "Drill Mixed Conditionals & Participles",
          href: "/grammar/mixed-conditionals-participle",
          description: "Latih pengandaian lintas waktu tingkat C1.",
        },
        {
          label: "Simulasi TOEFL (Structure & Written Expression)",
          href: "/toefl?section=structure",
          description: "Tantang diri Anda di simulasi lintas topik.",
        },
      ],
    },
  },
  {
    id: "c2-rhetorical-precision",
    order: 21,
    title: "Lexical Precision, Subjunctive Mood & Register Control",
    level: "C2",
    programTrack: "mastery_academic",
    skill: "vocabulary",
    estimatedMinutes: 24,
    description:
      "Mengasah ketepatan pemilihan diksi berdasarkan konotasi & register eksekutif/akademik serta menguasai Mandative Subjunctive tingkat C2.",
    learningObjective:
      "Mampu memilih kolokasi & register yang presisi sesuai audiens serta membentuk kalimat tuntutan/saran formal memakai Subjunctive Mood.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Advanced & Nuanced",
    sections: [
      {
        title: "1. Presisi Leksikal: Konotasi, Kolokasi & Kontrol Register",
        explanation:
          "Dua kata yang artinya hampir sama di kamus sering membawa muatan emosi (connotation) dan tingkat formalitas (register) yang berlawanan. Mengatakan seorang negosiator 'stubborn' (keras kepala — negatif) berbeda jauh dari 'resolute' atau 'tenacious' (teguh pendirian — positif).",
        comparisonTable: {
          title: "Kontrol Register: Gaya Kasual vs Gaya Eksekutif/Akademik C2",
          columns: ["Bahasa Sehari-hari / Kasual", "Bahasa Presisi Tinggi (C2 Register)"],
          rows: [
            {
              left: "make the problem less bad",
              right: "alleviate / mitigate the issue",
            },
            {
              left: "make the problem much worse",
              right: "exacerbate the situation",
            },
            {
              left: "look closely at the details",
              right: "scrutinize the underlying data",
            },
            {
              left: "a big difference",
              right: "a pronounced / stark discrepancy",
            },
          ],
        },
        examples: [
          {
            english: "Rather than mitigating the bottleneck, the rushed policy inadvertently exacerbated it.",
            indonesian: "Alih-alih meringankan hambatan, kebijakan yang tergesa-gesa itu justru tanpa sengaja memperburuknya.",
          },
          {
            english: "Auditors scrutinized every transaction to ensure strict compliance.",
            indonesian: "Para auditor meneliti dengan cermat setiap transaksi demi memastikan kepatuhan ketat.",
          },
        ],
        commonMistake: {
          wrong: "In an official executive summary, using 'a bunch of guys think it's super messy'.",
          correct: "In an executive summary: 'Several stakeholders consider the current workflow fragmented.'",
          reason:
            "Penguasaan C2 menuntut kesesuaian register: jangan mencampur slang kasual ke dalam laporan eksekutif atau jurnal akademik.",
        },
      },
      {
        title: "2. Mandative Subjunctive Mood (Kalimat Tuntutan & Urgensi Formal)",
        explanation:
          "Setelah kata kerja atau kata sifat yang menyatakan keharusan, usulan, atau tuntutan formal (insist, demand, recommend, propose, urge, essential, imperative + that), klausa setelah 'that' menggunakan bentuk dasar murni (bare infinitive: 'be', 'submit', 'not delay') tanpa memperhatikan apakah subjeknya tunggal atau jamak dan tanpa memakai 'should'.",
        formulaTable: {
          positive: "S1 + recommend/insist + that + S2 + V1 murni (atau 'be')",
          negative: "S1 + demand/propose + that + S2 + NOT + V1 murni (tanpa don't/doesn't!)",
          interrogative: "It is essential/imperative + that + S + V1 murni / be + V3",
          note: "Contoh khas: 'The board insisted that the director resign' (bukan 'resigns' atau 'resigned').",
        },
        examples: [
          {
            english: "The committee recommended that every applicant submit an original portfolio.",
            indonesian: "Komite merekomendasikan agar setiap pelamar menyerahkan portofolio asli.",
            note: "Tetap 'submit' (tanpa -s) meskipun subjeknya 'every applicant' (tunggal).",
          },
          {
            english: "It is imperative that the report be verified before publication.",
            indonesian: "Sangat penting bahwa laporan tersebut diverifikasi sebelum diterbitkan.",
          },
          {
            english: "Policy guidelines dictate that staff not disclose internal projections.",
            indonesian: "Pedoman kebijakan mengatur agar staf tidak mengungkapkan proyeksi internal.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Pilih kata kerja berpresisi tinggi sesuai kolokasi dan register audiens (alleviate, mitigate, exacerbate, scrutinize).",
      "Pada Mandative Subjunctive ('insist/recommend/essential that...'), selalu pakai V1 murni atau 'be', tanpa '-s' atau 'was/is'.",
      "Untuk Subjunctive negatif, langsung gunakan 'not + V1' ('that he not leave') tanpa 'doesn't/didn't'.",
    ],
    quickChecks: [
      {
        id: "qc-u21-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih kata yang paling presisi untuk 'memperburuk krisis yang sudah ada':",
        options: ["alleviate", "exacerbate", "scrutinize"],
        correctIndex: 1,
        explanation:
          "'Exacerbate' berarti memperburuk masalah atau situasi yang sudah bermasalah.",
      },
      {
        id: "qc-u21-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih bentuk Mandative Subjunctive yang benar: 'The panel insisted that the spokesperson ___ the statement immediately.'",
        options: ["clarifies", "clarify", "clarified"],
        correctIndex: 1,
        explanation:
          "Setelah 'insisted that...', Subjunctive mewajibkan bare infinitive 'clarify' tanpa '-s' maupun '-ed'.",
      },
      {
        id: "qc-u21-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah kalimat negatif Subjunctive formal yang benar?",
        options: [
          "The advisor suggested that the team doesn't rush the launch.",
          "The advisor suggested that the team not rush the launch.",
          "The advisor suggested that the team not rushes the launch.",
        ],
        correctIndex: 1,
        explanation:
          "Bentuk negatif Subjunctive langsung menggunakan 'not + V1 murni' ('not rush') tanpa 'doesn't'.",
      },
      {
        id: "qc-u21-4",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Subjunctive Pasif (1 kata): It is essential that all emergency exits ___ kept clear at all times.",
        acceptedAnswers: ["be"],
        hint: "Bentuk bare infinitive dari 'to be'.",
        explanation:
          "Dalam pola 'It is essential that...', kata kerja bantu pasifnya adalah bare infinitive 'be'.",
      },
      {
        id: "qc-u21-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi kata kerja presisi C2 yang berarti 'meringankan beban/masalah' (1 kata): Targeted subsidies can ___ the financial strain on small businesses.",
        acceptedAnswers: ["alleviate", "mitigate", "ease"],
        hint: "Bisa memakai 'alleviate' atau 'mitigate'.",
        explanation:
          "'Alleviate' atau 'mitigate' sangat tepat secara kolokasi dengan 'financial strain'.",
      },
      {
        id: "qc-u21-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi Subjunctive aktif (1 kata): The contract stipulates that the vendor ___ (provide) weekly updates.",
        acceptedAnswers: ["provide"],
        hint: "Gunakan V1 murni tanpa '-s' meskipun subjeknya 'the vendor'.",
        explanation:
          "Subjunctive mood selalu mempertahankan bare infinitive 'provide'.",
      },
      {
        id: "qc-u21-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat berikut: 'It is vital that each member receives equal access before the vote begins.'",
        options: [
          "It is vital that each member receive equal access before the vote begins.",
          "It is vital that each member is receiving equal access before the vote begins.",
          "It is vital that each member received equal access before the vote begins.",
        ],
        correctIndex: 0,
        explanation:
          "Setelah 'It is vital that...', gunakan bare infinitive 'receive' (tanpa '-s').",
      },
      {
        id: "qc-u21-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Pilih revisi yang paling konsisten secara register untuk kalimat laporan formal: 'Management checked out the data because costs got super high.'",
        options: [
          "Management scrutinized the data as operational costs escalated sharply.",
          "Management looked at the stuff because costs got way too high.",
          "Management scrutinized the stuff because costs were super high.",
        ],
        correctIndex: 0,
        explanation:
          "'Scrutinized', 'operational costs', dan 'escalated sharply' menjaga konsistensi register formal tingkat C2.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 21: Presisi Leksikal & Subjunctive",
      instructions: [
        "Kuasai kosakata bernuansa tinggi di kategori Advanced & Nuanced pada modul Vocabulary.",
        "Latih Subjunctive & Nominalisation di Grammar Lab.",
      ],
      linkedModules: [
        {
          label: "Eksplorasi Advanced & Nuanced Vocabulary",
          href: "/vocabulary?category=Advanced%20%26%20Nuanced",
          description: "Perkaya kosakata presisi tinggi dan nuansa makna.",
        },
        {
          label: "Drill Subjunctive & Nominalisation",
          href: "/grammar/subjunctive-nominalisation",
          description: "Uji ketepatan bare infinitive pada konstruksi formal C2.",
        },
      ],
    },
  },
  {
    id: "c2-synthesis-mastery",
    order: 22,
    title: "Nominalisation, Ellipsis & High-Register Synthesis",
    level: "C2",
    programTrack: "mastery_academic",
    skill: "writing",
    estimatedMinutes: 24,
    description:
      "Puncak kurikulum LingoPath: meringkas klausa bertele-tele memakai Nominalisation, menghindari pengulangan dengan Ellipsis & Substitution, dan mensintesis argumen kompleks.",
    learningObjective:
      "Mampu mengubah klausa berbasis kata kerja menjadi frasa nomina yang ringkas (Nominalisation) serta memakai do so / neither / ones untuk kohesi wacana C2.",
    prerequisiteIds: ["c2-rhetorical-precision"],
    relatedVocabularyCategory: "Advanced & Nuanced",
    sections: [
      {
        title: "1. Nominalisation: Memadatkan Kalimat Akademik & Eksekutif",
        explanation:
          "Nominalisation adalah teknik mengubah kata kerja atau kata sifat menjadi frasa kata benda (Noun Phrase). Di tulisan C2, nominalisation memungkinkan Anda memadatkan satu kalimat sebab-akibat penuh ke dalam posisi subjek atau objek sehingga tulisan terasa padat, objektif, dan berwibawa.",
        comparisonTable: {
          title: "Klausa Panjang vs Nominalisation Ringkas (C2)",
          columns: ["Gaya Klausa Biasa", "Gaya Nominalisation Ringkas"],
          rows: [
            {
              left: "Because the team implemented the plan quickly, revenue grew.",
              right: "The rapid implementation of the plan drove revenue growth.",
            },
            {
              left: "People are reluctant to adopt new habits, which slows progress.",
              right: "Reluctance to adopt new habits impedes progress.",
            },
            {
              left: "We analyzed how reliable the source was.",
              right: "We evaluated the reliability of the source.",
            },
          ],
          note: "Seimbangkan penggunaan nominalisation: jangan menumpuk terlalu banyak kata benda abstrak dalam satu kalimat hingga kehilangan kejelasan.",
        },
        examples: [
          {
            english: "The proliferation of short-form media has reshaped how learners sustain attention.",
            indonesian: "Pesatnya perkembangan media berdurasi singkat telah membentuk ulang cara pembelajar mempertahankan fokus.",
          },
          {
            english: "A thorough assessment of these trade-offs is indispensable before scaling.",
            indonesian: "Penilaian menyeluruh atas pertukaran risiko tersebut sangat diperlukan sebelum ekspansi.",
          },
        ],
        commonMistake: {
          wrong: "The implement of the policy caused people confuse.",
          correct: "The implementation of the policy caused widespread confusion.",
          reason:
            "Pastikan Anda menggunakan akhiran kata benda yang benar (-tion, -ment, -ance, -ity): 'implementation' (bukan 'implement') dan 'confusion' (bukan 'confuse').",
        },
      },
      {
        title: "2. Ellipsis & Substitution: Kohesi Tanpa Pengulangan Kaku",
        explanation:
          "Penulis dan pembicara tingkat C2 tidak mengulang seluruh kata kerja atau frasa benda yang baru saja disebut. Mereka menggunakan Substitution ('do so', 'one/ones', 'so/not') dan Ellipsis (penghilangan kata yang sudah jelas dari konteks) agar wacana mengalir ringkas.",
        comparisonTable: {
          title: "Alat Penghematan Kalimat (Substitution & Ellipsis)",
          columns: ["Teknik & Fungsi", "Contoh Nyata"],
          rows: [
            {
              left: "'do so' (menggantikan frasa aksi)",
              right: "Analysts urged investors to diversify, and most chose to do so.",
            },
            {
              left: "'one / ones' (menggantikan noun)",
              right: "Older frameworks struggled, whereas newer ones adapted swiftly.",
            },
            {
              left: "'So / Neither + Aux + S' (kesamaan)",
              right: "The first draft lacked precision, and so did the revision.",
            },
            {
              left: "Ellipsis setelah auxiliary / 'to'",
              right: "She could have postponed the briefing, though she chose not to.",
            },
          ],
        },
        examples: [
          {
            english: "Several delegates opposed the amendment, yet few explained why they had done so.",
            indonesian: "Beberapa delegasi menolak amandemen itu, namun sedikit yang menjelaskan mengapa mereka berbuat demikian.",
          },
          {
            english: "While early prototypes proved fragile, subsequent ones demonstrated remarkable resilience.",
            indonesian: "Sementara prototipe awal terbukti rapuh, versi-versi berikutnya menunjukkan ketahanan yang luar biasa.",
          },
        ],
      },
    ],
    keyTakeaways: [
      "Ubah kata kerja/sifat menjadi bentuk nomina yang tepat (implement → implementation, reliable → reliability) untuk memadatkan argumen.",
      "Gunakan 'do so' / 'did so' / 'done so' untuk merujuk kembali ke aksi sebelumnya tanpa mengulang kata kerja panjang.",
      "Gunakan Ellipsis (seperti 'she chose not to') dan 'one/ones' agar tulisan C2 ringkas namun tetap jelas.",
    ],
    quickChecks: [
      {
        id: "qc-u22-1",
        type: "multiple_choice",
        stage: "concept",
        question: "Manakah versi Nominalisation yang paling tepat untuk: 'Because the company expanded rapidly, costs rose'?",
        options: [
          "The rapid expansion of the company led to rising costs.",
          "The rapidly expand of the company led to rising costs.",
          "The expansion rapid company led to costs.",
        ],
        correctIndex: 0,
        explanation:
          "Kata kerja 'expanded' dinominalisasikan menjadi 'the rapid expansion of the company'.",
      },
      {
        id: "qc-u22-2",
        type: "multiple_choice",
        stage: "concept",
        question: "Fungsi frasa 'do so' dalam 'Applicants may resubmit forms, provided they do so before noon' adalah...",
        options: [
          "Menggantikan aksi 'resubmit forms' agar tidak berulang",
          "Mengubah kalimat menjadi kalimat tanya",
          "Menunjukkan penyesalan di masa lalu",
        ],
        correctIndex: 0,
        explanation:
          "'Do so' adalah bentuk substitusi formal untuk menggantikan kata kerja dan objek sebelumnya.",
      },
      {
        id: "qc-u22-3",
        type: "multiple_choice",
        stage: "concept",
        question: "Pilih pola kesamaan negatif yang benar: 'The preliminary report did not address pricing, and ___.'",
        options: [
          "so did the final draft",
          "neither did the final draft",
          "neither the final draft did",
        ],
        correctIndex: 1,
        explanation:
          "Untuk menyamakan pernyataan negatif sebelumnya, gunakan inversi 'neither + did + subjek'.",
      },
      {
        id: "qc-u22-4",
        type: "fill_blank",
        stage: "production",
        question: "Ubah kata sifat 'reluctant' menjadi kata benda (Nominalisation, 1 kata): Their ___ to compromise stalled the negotiation.",
        acceptedAnswers: ["reluctance"],
        hint: "Akhiran '-ant' berubah menjadi '-ance'.",
        explanation:
          "Bentuk nominal dari 'reluctant' adalah 'reluctance'.",
      },
      {
        id: "qc-u22-5",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi substitusi aksi bentuk sempurna (2 kata): He promised to apologize publicly, and having ___ ___, he regained public trust.",
        acceptedAnswers: ["done so"],
        hint: "Bentuk V3 dari 'do' + 'so'.",
        explanation:
          "Setelah 'having', gunakan V3 'done so' ('having done so').",
      },
      {
        id: "qc-u22-6",
        type: "fill_blank",
        stage: "production",
        question: "Lengkapi substitusi kata benda jamak (1 kata): Traditional methods work well, yet adaptive ___ often yield faster retention.",
        acceptedAnswers: ["ones"],
        hint: "Kata ganti untuk kata benda jamak 'methods'.",
        explanation:
          "Karena merujuk kembali ke 'methods' (jamak), gunakan 'ones'.",
      },
      {
        id: "qc-u22-7",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat berikut: 'They could have challenged the ruling, though they chose not.'",
        options: [
          "They could have challenged the ruling, though they chose not to.",
          "They could have challenged the ruling, though they chose not doing.",
          "They could have challenged the ruling, though they didn't chose to.",
        ],
        correctIndex: 0,
        explanation:
          "Dalam ellipsis setelah kata kerja seperti 'choose', partikel infinitive 'to' wajib dipertahankan: 'chose not to'.",
      },
      {
        id: "qc-u22-8",
        type: "error_correction",
        stage: "error_spotting",
        question: "Perbaiki kalimat nominalisation berikut: 'The fail of the pilot program prompted a complete redesign.'",
        options: [
          "The failure of the pilot program prompted a complete redesign.",
          "The failing of the pilot program prompted a complete redesign.",
          "The failed of the pilot program prompted a complete redesign.",
        ],
        correctIndex: 0,
        explanation:
          "Bentuk kata benda baku dari kata kerja 'fail' adalah 'failure'.",
      },
    ],
    practiceMission: {
      title: "Misi Unit 22: Lulus Kurikulum Lengkap LingoPath (Pre-A1 — C2)!",
      instructions: [
        "Uji penguasaan Ellipsis & Discourse Nuance di Grammar Lab.",
        "Susun ringkasan eksekutif 1 paragraf di Writing Studio menggunakan minimal 1 Nominalisation dan 1 Ellipsis/Substitution.",
      ],
      linkedModules: [
        {
          label: "Drill Ellipsis & Discourse Nuance",
          href: "/grammar/ellipsis-discourse-nuance",
          description: "Uji kepekaan kohesi tingkat C2.",
        },
        {
          label: "Tulis Sintesis C2 di Writing Studio",
          href: "/writing",
          description: "Praktikkan tulisan padat bernuansa eksekutif/akademik.",
        },
      ],
    },
  },
];
