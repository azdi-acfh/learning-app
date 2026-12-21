import type { PlacementQuestion } from "../../types/learning";

export const PLACEMENT_BANK_ADVANCED: readonly PlacementQuestion[] = [
  // =========================================================================
  // C1 (20 questions)
  // =========================================================================
  {
    id: "pt-c1-1",
    level: "C1",
    skillFocus: "Negative Inversion",
    prompt:
      "Not only ___ the presentation early, but she also answered every technical question clearly.",
    options: [
      "she finished",
      "did she finish",
      "finished she",
      "had she finishing",
    ],
    correctIndex: 1,
    explanation:
      "Ketika kalimat diawali ungkapan negatif atau pembatas seperti 'Not only', urutan subjek dan kata kerja bantu pada klausa pertama wajib dibalik (inversi) menyerupai kalimat tanya. Karena konteksnya lampau sederhana ('answered'), auxiliary yang dipakai adalah 'did' diikuti subjek dan V1: 'did she finish'.",
    keyRule: "Not only + auxiliary (did/do/does/have/had) + S + V",
    distractorNote:
      "'she finished' tidak memakai inversi; 'finished she' salah karena inversi Simple Past butuh auxiliary 'did', bukan memajukan main verb; 'had she finishing' keliru karena setelah 'had' harus V3 ('finished').",
    translation:
      "Tidak hanya ia menyelesaikan presentasi lebih awal, tetapi ia juga menjawab setiap pertanyaan teknis dengan jelas.",
  },
  {
    id: "pt-c1-2",
    level: "C1",
    skillFocus: "Mixed Conditionals",
    prompt:
      "If he had accepted the scholarship two years ago, he ___ in Melbourne now.",
    options: [
      "would study",
      "would have studied",
      "would be studying",
      "will be studying",
    ],
    correctIndex: 2,
    explanation:
      "Ini adalah Mixed Conditional (pengandaian campuran): syaratnya terjadi di masa lalu ('had accepted two years ago'), tetapi dampaknya dibayangkan sedang berlangsung saat ini ('now'). Oleh karena itu klausa akibat menggunakan bentuk sedang masa kini 'would be studying'.",
    keyRule: "If + had + V3 (lampau), S + would be + V-ing / would + V1 (kini)",
    distractorNote:
      "'would have studied' merujuk hasil yang sudah selesai di masa lalu (tidak cocok dengan 'now'); 'will be studying' dipakai untuk Type 1 nyata, bukan pengandaian; 'would study' kurang natural untuk aktivitas yang sedang berlangsung di Melbourne sekarang.",
    translation:
      "Seandainya ia menerima beasiswa itu dua tahun lalu, ia pasti sedang belajar di Melbourne sekarang.",
  },
  {
    id: "pt-c1-3",
    level: "C1",
    skillFocus: "Inversion (Seldom / Rarely)",
    prompt:
      "Seldom ___ such unanimous agreement among competing stakeholders.",
    options: [
      "we have witnessed",
      "have we witnessed",
      "we witnessed",
      "did we witnessed",
    ],
    correctIndex: 1,
    explanation:
      "Kata keterangan frekuensi negatif seperti 'Seldom', 'Rarely', atau 'Never' yang diletakkan di awal kalimat memicu inversi auxiliary + subjek untuk memberi penekanan formal. Dalam bentuk Present Perfect, 'have' dimajukan sebelum subjek 'we' sehingga menjadi 'have we witnessed'.",
    keyRule: "Seldom / Rarely / Never + have/do/did + S + V",
    distractorNote:
      "'we have witnessed' dan 'we witnessed' tidak mengalami inversi; 'did we witnessed' salah bentuk karena setelah 'did' wajib menggunakan V1 ('witness'), bukan V2/V3.",
    translation:
      "Jarang sekali kami menyaksikan kesepakatan sebulat itu di antara para pemangku kepentingan yang bersaing.",
  },
  {
    id: "pt-c1-4",
    level: "C1",
    skillFocus: "Inverted Third Conditional (Had)",
    prompt:
      "___ the safety audit more thoroughly, the outage could have been prevented.",
    options: [
      "If had we conducted",
      "Had we conducted",
      "Were we conducted",
      "Should we conduct",
    ],
    correctIndex: 1,
    explanation:
      "Klausa akibat 'could have been prevented' menandakan pengandaian masa lalu (Type 3). Dalam ragam formal, 'If we had conducted...' dapat diinversi dengan menghapus 'If' dan memajukan 'Had' ke awal kalimat menjadi 'Had we conducted'.",
    keyRule: "Had + S + V3, S + would/could/might + have + V3",
    distractorNote:
      "'If had we conducted' mencampur 'If' dengan inversi (tidak gramatikal); 'Were we conducted' salah makna (pasif Type 2); 'Should we conduct' adalah inversi Type 1 untuk kemungkinan masa depan.",
    translation:
      "Seandainya kami melakukan audit keselamatan secara lebih menyeluruh, pemadaman tersebut dapat dicegah.",
  },
  {
    id: "pt-c1-5",
    level: "C1",
    skillFocus: "Inverted Second Conditional (Were)",
    prompt:
      "___ the board to approve the merger tomorrow, share prices would likely surge.",
    options: ["If", "Were", "Should", "Was"],
    correctIndex: 1,
    explanation:
      "Klausa hasil 'would likely surge' menunjukkan pengandaian hipotetis Type 2. Ketika menggunakan pola inversi formal dengan 'to + V1' ('the board to approve'), kata pembuka yang benar di awal kalimat adalah 'Were' (setara 'If the board approved / were to approve').",
    keyRule: "Were + S + to + V1, S + would + V1 (inversi Type 2)",
    distractorNote:
      "'If' membutuhkan struktur 'If the board were to approve' (tidak bisa langsung 'the board to approve'); 'Should' tidak dipakai bersama 'to V1' maupun 'would' dalam pola Type 2; 'Was' tidak dipakai untuk inversi kondisional formal.",
    translation:
      "Seandainya dewan direksi menyetujui merger besok, harga saham kemungkinan akan melonjak.",
  },
  {
    id: "pt-c1-6",
    level: "C1",
    skillFocus: "Cleft Sentences (What-Cleft)",
    prompt:
      "___ most during a crisis is transparent communication from leadership.",
    options: [
      "That matters",
      "What matters",
      "Which matters",
      "What does matter",
    ],
    correctIndex: 1,
    explanation:
      "Konstruksi What-cleft dipakai untuk menyoroti satu gagasan utama sebagai fokus kalimat ('Hal yang paling penting adalah...'). Seluruh frasa 'What matters most during a crisis' berfungsi sebagai subjek tunggal bagi kata kerja 'is'.",
    keyRule: "What + S/V + ... + is/was + fokus penekanan",
    distractorNote:
      "'That matters' tidak bisa bermakna 'hal yang'; 'Which matters' adalah relative clause yang memerlukan kata benda pendahulu; 'What does matter' tidak natural dipakai di posisi klausa subjek netral seperti ini.",
    translation:
      "Hal yang paling penting selama masa krisis adalah komunikasi yang transparan dari jajaran pimpinan.",
  },
  {
    id: "pt-c1-7",
    level: "C1",
    skillFocus: "Perfect Participle Clause",
    prompt:
      "___ the data from all five regional clinics, the researchers drafted their conclusions.",
    options: [
      "Having analyzed",
      "To analyze",
      "Analyzed",
      "Being analyze",
    ],
    correctIndex: 0,
    explanation:
      "Perfect Participle 'Having + V3' ('Having analyzed') menunjukkan tindakan aktif yang telah tuntas dilakukan oleh subjek utama ('the researchers') sebelum tindakan berikutnya ('drafted') dimulai.",
    keyRule: "Having + V3 (aksi selesai duluan), S + V2 (aksi berikutnya)",
    distractorNote:
      "'To analyze' menyatakan tujuan masa depan, bukan urutan lampau; 'Analyzed' bermakna pasif sehingga tidak logis jika subjeknya 'the researchers'; 'Being analyze' salah struktur tata bahasa.",
    translation:
      "Setelah selesai menganalisis data dari kelima klinik regional tersebut, para peneliti menyusun kesimpulan mereka.",
  },
  {
    id: "pt-c1-8",
    level: "C1",
    skillFocus: "Avoiding Dangling Participles",
    prompt: "Walking through the botanical garden at dawn, ___.",
    options: [
      "the rare orchids immediately caught our eye",
      "we spotted several rare orchids in full bloom",
      "our cameras were ready to capture the flowers",
      "the morning mist surrounded every pathway",
    ],
    correctIndex: 1,
    explanation:
      "Pada participle clause di awal kalimat ('Walking through the botanical garden at dawn'), subjek klausa utama WAJIB merupakan pelaku yang melakukan aksi 'walking'. Satu-satunya opsi dengan subjek manusia yang masuk akal berjalan adalah 'we spotted several rare orchids in full bloom'.",
    keyRule: "V-ing ..., S (wajib pelaku aksi V-ing) + V",
    distractorNote:
      "Tiga opsi lain memicu dangling participle karena 'the rare orchids', 'our cameras', maupun 'the morning mist' tidak mungkin berjalan menyusuri kebun raya.",
    translation:
      "Saat berjalan menyusuri kebun raya pada waktu fajar, kami melihat beberapa anggrek langka yang sedang mekar penuh.",
  },
  {
    id: "pt-c1-9",
    level: "C1",
    skillFocus: "Little did... Inversion",
    prompt:
      "Little ___ that a simple prototype would evolve into an international platform.",
    options: [
      "the founders knew",
      "did the founders know",
      "knew the founders",
      "had the founders know",
    ],
    correctIndex: 1,
    explanation:
      "Ungkapan bernuansa negatif 'Little' di awal kalimat (bermakna 'sama sekali tidak tahu/menyangka') wajib memicu inversi auxiliary + subjek. Untuk Simple Past, gunakan 'did + S + V1': 'did the founders know'.",
    keyRule: "Little + did/do/does + S + V1 (makna: tidak menyangka)",
    distractorNote:
      "'the founders knew' tidak memakai inversi; 'knew the founders' tidak gramatikal dalam bahasa Inggris modern; 'had the founders know' salah karena setelah 'had' harus V3 ('known').",
    translation:
      "Para pendiri sama sekali tidak menyangka bahwa sebuah purwarupa sederhana akan berkembang menjadi platform internasional.",
  },
  {
    id: "pt-c1-10",
    level: "C1",
    skillFocus: "Subject-Verb Agreement (Neither ... nor)",
    prompt:
      "Neither the regional directors nor the CEO ___ willing to compromise on data privacy.",
    options: ["are", "were", "is", "have been"],
    correctIndex: 2,
    explanation:
      "Pada subjek majemuk yang dihubungkan 'Neither ... nor ...' (atau 'Either ... or ...'), kata kerja selalu menyesuaikan dengan subjek yang letaknya paling dekat dengannya (aturan proximity). Karena subjek terdekat adalah 'the CEO' (tunggal), kata kerja yang tepat adalah 'is'.",
    keyRule: "Neither A nor B + verb mengikuti subjek B (terdekat)",
    distractorNote:
      "'are', 'were', dan 'have been' semuanya berbentuk jamak (terkecoh oleh 'regional directors' yang terletak lebih jauh dari verb).",
    translation:
      "Baik para direktur regional maupun CEO tidak bersedia berkompromi soal privasi data.",
  },
  {
    id: "pt-c1-11",
    level: "C1",
    skillFocus: "Preposition + Whom / Which (Formal)",
    prompt:
      "The rubric according to ___ the essays were graded has been published online.",
    options: ["that", "which", "who", "what"],
    correctIndex: 1,
    explanation:
      "Dalam klausa relatif formal yang langsung didahului preposisi ('according to'), kata ganti yang sah untuk merujuk benda ('the rubric') adalah 'which'. Kata 'that' tidak boleh langsung mengikuti preposisi.",
    keyRule: "preposisi + which (benda) / whom (orang)",
    distractorNote:
      "'that' tidak gramatikal tepat setelah preposisi ('according to that' salah); 'who' hanya untuk orang; 'what' tidak merujuk antecedent 'the rubric'.",
    translation:
      "Rubrik yang menjadi acuan penilaian esai-esai tersebut telah dipublikasikan secara daring.",
  },
  {
    id: "pt-c1-12",
    level: "C1",
    skillFocus: "Formal Hedging & Modifiers",
    prompt:
      "While the sample size is modest, the preliminary findings ___ a clear correlation.",
    options: [
      "undeniably prove beyond doubt",
      "appear to indicate",
      "always guarantee",
      "blindly force",
    ],
    correctIndex: 1,
    explanation:
      "Dalam penulisan akademik level C1, ketika ukuran sampel masih terbatas ('sample size is modest') dan hasil bersifat awal ('preliminary findings'), klaim harus disampaikan secara terukur (hedging). Frasa 'appear to indicate' memberikan nuansa kehati-hatian ilmiah yang tepat.",
    keyRule: "Hedging akademik: appear to indicate / suggest / seem to show",
    distractorNote:
      "'undeniably prove beyond doubt' dan 'always guarantee' terlalu absolut untuk temuan awal bersampel kecil; 'blindly force' tidak cocok secara makna maupun register akademik.",
    translation:
      "Meskipun ukuran sampelnya terbatas, temuan awal tersebut tampaknya mengindikasikan adanya korelasi yang jelas.",
  },
  {
    id: "pt-c1-13",
    level: "C1",
    skillFocus: "Had better vs Would rather (Unreal Past)",
    prompt:
      "I'd rather you ___ the client before making any public announcement.",
    options: ["consult", "consulted", "will consult", "to consult"],
    correctIndex: 1,
    explanation:
      "Ketika 'would rather' diikuti oleh subjek yang berbeda dari pembicara ('I'd rather you...'), kata kerja setelah subjek kedua wajib memakai bentuk Past Simple (unreal past/subjunctive) untuk merujuk preferensi saat ini atau masa depan: 'consulted'.",
    keyRule: "S1 + would rather + S2 + V2 (preferensi kini/nanti)",
    distractorNote:
      "'consult' (V1) hanya dipakai jika tidak ada subjek kedua ('I'd rather consult...') atau secara informal; 'will consult' dan 'to consult' tidak sesuai struktur 'would rather + S2'.",
    translation:
      "Saya lebih suka Anda berkonsultasi dengan klien terlebih dahulu sebelum membuat pengumuman publik apa pun.",
  },
  {
    id: "pt-c1-14",
    level: "C1",
    skillFocus: "Word Form & Suffix Precision",
    prompt:
      "Without clear regulatory ___, emerging fintech platforms may face compliance gaps.",
    options: ["oversight", "overlook", "overseeing", "overtook"],
    correctIndex: 0,
    explanation:
      "Setelah frasa sifat 'clear regulatory', kalimat membutuhkan kata benda (noun). 'Oversight' adalah kolokasi resmi yang berarti pengawasan atau supervisi dari pihak berwenang ('regulatory oversight').",
    keyRule: "regulatory oversight = pengawasan resmi dari regulator",
    distractorNote:
      "'overlook' berarti mengabaikan/terlewat (kata kerja); 'overseeing' adalah gerund/participle yang kurang tepat sebagai noun baku setelah 'regulatory'; 'overtook' adalah V2 dari 'overtake' (menyalip).",
    translation:
      "Tanpa pengawasan regulasi yang jelas, platform teknologi finansial baru dapat menghadapi celah kepatuhan.",
  },
  {
    id: "pt-c1-15",
    level: "C1",
    skillFocus: "Contrast (Notwithstanding / Albeit)",
    prompt:
      "The migration succeeded within two hours, ___ with minor latency during peak traffic.",
    options: ["albeit", "despite", "nevertheless", "unless"],
    correctIndex: 0,
    explanation:
      "Konjungsi formal 'albeit' bermakna 'walaupun demikian / meskipun hanya' dan secara alami langsung diikuti frasa keterangan singkat tanpa kata kerja penuh (seperti 'with minor latency').",
    keyRule: "albeit + adj / adverb / prepositional phrase (tanpa klausa penuh)",
    distractorNote:
      "'despite' membutuhkan noun phrase/V-ing (tidak natural langsung diikuti 'with...'); 'nevertheless' adalah conjunctive adverb yang biasanya memulai klausa baru atau diapit koma/titik koma; 'unless' bermakna syarat ('kecuali jika').",
    translation:
      "Migrasi tersebut berhasil dalam waktu dua jam, meskipun disertai sedikit latensi pada jam lalu lintas puncak.",
  },
  {
    id: "pt-c1-16",
    level: "C1",
    skillFocus: "It's high time + Past Tense",
    prompt:
      "It is high time the municipality ___ aging drainage pipes before the monsoon season.",
    options: ["replaces", "replaced", "will replace", "has replacing"],
    correctIndex: 1,
    explanation:
      "Idiom 'It is (high/about) time + S' selalu diikuti kata kerja bentuk Past Simple ('replaced') untuk menegaskan bahwa sesuatu seharusnya sudah dilakukan dan terasa mendesak sekarang.",
    keyRule: "It is (high) time + S + V2 (desakan saat ini)",
    distractorNote:
      "'replaces' dan 'will replace' melanggar pola subjunctive setelah 'It is high time'; 'has replacing' merupakan bentuk yang tidak gramatikal.",
    translation:
      "Sudah saatnya pemerintah kota mengganti pipa drainase yang sudah tua sebelum musim hujan tiba.",
  },
  {
    id: "pt-c1-17",
    level: "C1",
    skillFocus: "Only after + Inversion in Main Clause",
    prompt:
      "Only after the audit report was released ___ the scale of the discrepancy.",
    options: [
      "management realized",
      "did management realize",
      "realized management",
      "had realized management",
    ],
    correctIndex: 1,
    explanation:
      "Jika kalimat diawali frasa pembatas 'Only after + anak kalimat', pembalikan urutan (inversi) TIDAK dilakukan di anak kalimat pertama, melainkan pada KLAUSA UTAMA. Karena waktunya lampau, klausa utama menjadi 'did management realize'.",
    keyRule: "Only after + S1 V1, auxiliary + S2 + V2 (inversi di klausa utama)",
    distractorNote:
      "'management realized' tidak menerapkan inversi yang diwajibkan oleh 'Only after'; 'realized management' dan 'had realized management' memiliki susunan auxiliary/verb yang keliru.",
    translation:
      "Baru setelah laporan audit dirilis, pihak manajemen menyadari besarnya ketidaksesuaian tersebut.",
  },
  {
    id: "pt-c1-18",
    level: "C1",
    skillFocus: "Collocation (mitigate / exacerbate)",
    prompt:
      "Delayed maintenance will only ___ existing structural wear and raise future repair costs.",
    options: ["exacerbate", "alleviate", "reconcile", "substantiate"],
    correctIndex: 0,
    explanation:
      "Konteks kalimat menunjukkan akibat negatif dari menunda perawatan ('raise future repair costs'). Kata kerja akademik yang berarti memperburuk kerusakan atau masalah yang sudah ada adalah 'exacerbate'.",
    keyRule: "exacerbate = memperburuk masalah / kerusakan yang sudah ada",
    distractorNote:
      "'alleviate' justru berarti meringankan (berlawanan makna); 'reconcile' berarti mendamaikan/menyelaraskan; 'substantiate' berarti membuktikan klaim dengan fakta.",
    translation:
      "Perawatan yang tertunda hanya akan memperburuk keausan struktur yang sudah ada dan meningkatkan biaya perbaikan di masa depan.",
  },
  {
    id: "pt-c1-19",
    level: "C1",
    skillFocus: "Prepositional Idiom (in light of)",
    prompt:
      "___ recent supply-chain disruptions, several manufacturers have diversified local suppliers.",
    options: ["In light of", "In charge of", "By means of", "On behalf of"],
    correctIndex: 0,
    explanation:
      "Frasa preposisional formal 'In light of' bermakna 'mengingat / dengan mempertimbangkan' fakta atau kejadian terkini sebagai alasan diambilnya suatu tindakan.",
    keyRule: "In light of + noun phrase = mengingat / mempertimbangkan",
    distractorNote:
      "'In charge of' berarti bertanggung jawab atas; 'By means of' berarti dengan perantaraan/cara; 'On behalf of' berarti atas nama.",
    translation:
      "Mengingat gangguan rantai pasok baru-baru ini, beberapa produsen telah mendiversifikasi pemasok lokal.",
  },
  {
    id: "pt-c1-20",
    level: "C1",
    skillFocus: "Future in the Past (was to)",
    prompt:
      "They launched the tiny neighborhood clinic in 2012, unaware that it ___ serve half the province.",
    options: [
      "would eventually",
      "will eventually",
      "has eventually",
      "had eventually",
    ],
    correctIndex: 0,
    explanation:
      "Kejadian dasarnya terjadi di masa lalu ('launched ... in 2012'), lalu narasi menyoroti masa depan yang dilihat dari titik waktu 2012 tersebut (Future in the Past). Oleh sebab itu bentuk yang benar adalah 'would eventually + V1'.",
    keyRule: "Future in the past: past narrative + would + V1",
    distractorNote:
      "'will eventually' tidak selaras dengan bingkai narasi lampau 2012; 'has eventually' dan 'had eventually' tidak bisa langsung diikuti bare infinitive 'serve'.",
    translation:
      "Mereka membuka klinik lingkungan kecil itu pada tahun 2012, tanpa menyadari bahwa kelak klinik itu akan melayani separuh provinsi.",
  },

  // =========================================================================
  // C2 (20 questions)
  // =========================================================================
  {
    id: "pt-c2-1",
    level: "C2",
    skillFocus: "Mandative Subjunctive",
    prompt:
      "The committee insisted that the revised proposal ___ submitted before Friday.",
    options: ["is", "was", "be", "would be"],
    correctIndex: 2,
    explanation:
      "Verba formal bernuansa tuntutan atau keharusan seperti 'insist', 'demand', 'require', dan 'recommend' diikuti klausa 'that' dengan bentuk Mandative Subjunctive (bare infinitive tanpa perubahan tenses atau '-s'). Untuk bentuk pasif, digunakan 'be + V3': 'be submitted'.",
    keyRule: "insist / require / demand + that + S + be + V3 (pasif subjunctive)",
    distractorNote:
      "'is' dan 'was' adalah bentuk indikatif yang tidak mencerminkan mandative subjunctive baku; 'would be' keliru karena subjunctive tidak memakai modal 'would'.",
    translation:
      "Komite bersikeras agar proposal yang telah direvisi diserahkan sebelum hari Jumat.",
  },
  {
    id: "pt-c2-2",
    level: "C2",
    skillFocus: "Academic Collocation & Nuance",
    prompt:
      "The new policy successfully ___ the administrative bottleneck without compromising transparency.",
    options: ["alleviated", "evaporated", "exaggerated", "prohibited"],
    correctIndex: 0,
    explanation:
      "Kolokasi akademik yang tepat untuk menggambarkan berkurangnya beban, hambatan sistem, atau masalah ('administrative bottleneck') adalah 'alleviated' (meringankan atau meredakan).",
    keyRule: "alleviate a bottleneck / burden / pressure = meringankan hambatan",
    distractorNote:
      "'evaporated' dipakai untuk cairan atau harapan yang lenyap tanpa objek transitif seperti ini; 'exaggerated' berarti melebih-lebihkan; 'prohibited' berarti melarang.",
    translation:
      "Kebijakan baru tersebut berhasil meringankan hambatan administratif tanpa mengorbankan transparansi.",
  },
  {
    id: "pt-c2-3",
    level: "C2",
    skillFocus: "No Sooner ... Than Inversion",
    prompt:
      "No sooner had the keynote speaker stepped onto the stage ___ the microphone system failed.",
    options: ["when", "than", "then", "that"],
    correctIndex: 1,
    explanation:
      "Konstruksi korelatif 'No sooner had + S + V3 ...' untuk menyatakan dua kejadian berurutan sangat cepat selalu berpasangan baku dengan kata sambung 'than' (karena 'sooner' adalah bentuk komparatif).",
    keyRule: "No sooner had + S + V3 + than + S + V2",
    distractorNote:
      "'when' adalah pasangan untuk 'Hardly/Scarcely had...'; 'then' adalah kata keterangan urutan waktu (bukan pembanding); 'that' tidak dipakai dalam pasangan ini.",
    translation:
      "Baru saja pembicara utama melangkah ke atas panggung, sistem mikrofon langsung rusak.",
  },
  {
    id: "pt-c2-4",
    level: "C2",
    skillFocus: "Scarcely / Hardly ... When",
    prompt:
      "Scarcely ___ the preliminary treaty when border tensions flared up again.",
    options: [
      "the delegates had signed",
      "had the delegates signed",
      "did the delegates signed",
      "signed the delegates",
    ],
    correctIndex: 1,
    explanation:
      "Kata pembatas 'Scarcely' di awal kalimat (berpasangan dengan 'when') wajib diikuti inversi Past Perfect karena aksi penandatanganan terjadi tepat sebelum ketegangan pecah kembali: 'had the delegates signed'.",
    keyRule: "Scarcely / Hardly + had + S + V3 + when + S + V2",
    distractorNote:
      "'the delegates had signed' tidak mengalami inversi; 'did the delegates signed' salah bentuk ('did' + V2); 'signed the delegates' bukan pola inversi auxiliary yang benar.",
    translation:
      "Para delegasi nyaris belum selesai menandatangani perjanjian awal ketika ketegangan perbatasan kembali memanas.",
  },
  {
    id: "pt-c2-5",
    level: "C2",
    skillFocus: "Conditional Without If (Were it not for)",
    prompt:
      "___ the volunteers' tireless coordination, relief supplies would never have reached the remote valley.",
    options: [
      "Were it not for",
      "Had it not been for",
      "If it wasn't for been",
      "Unless it were",
    ],
    correctIndex: 1,
    explanation:
      "Klausa akibat 'would never have reached' merujuk masa lalu (Type 3). Oleh karena itu ungkapan formal 'andainya bukan karena...' di awal kalimat wajib memakai inversi Past Perfect: 'Had it not been for'.",
    keyRule: "Had it not been for + noun, S + would have + V3 (lampau)",
    distractorNote:
      "'Were it not for' dipakai untuk situasi masa kini (akibat 'would + V1'); 'If it wasn't for been' tidak gramatikal; 'Unless it were' juga untuk masa kini dan kurang lengkap tanpa 'for'.",
    translation:
      "Andai bukan karena koordinasi tanpa lelah para relawan, pasokan bantuan tidak akan pernah mencapai lembah terpencil itu.",
  },
  {
    id: "pt-c2-6",
    level: "C2",
    skillFocus: "Under No Circumstances Inversion",
    prompt:
      "Under no circumstances ___ unverified financial projections to external investors.",
    options: [
      "analysts should disclose",
      "should analysts disclose",
      "disclose analysts should",
      "are analysts disclose",
    ],
    correctIndex: 1,
    explanation:
      "Frasa larangan mutlak di awal kalimat seperti 'Under no circumstances' atau 'On no account' memicu inversi ketat modal/auxiliary + subjek. Jadi 'analysts should disclose' wajib dibalik menjadi 'should analysts disclose'.",
    keyRule: "Under no circumstances + modal/auxiliary + S + V1",
    distractorNote:
      "'analysts should disclose' belum diinversi; 'disclose analysts should' urutan katanya kacau; 'are analysts disclose' salah karena 'are' tidak bisa langsung diikuti V1 aktif.",
    translation:
      "Dalam kondisi apa pun, para analis tidak boleh mengungkapkan proyeksi keuangan yang belum terverifikasi kepada investor eksternal.",
  },
  {
    id: "pt-c2-7",
    level: "C2",
    skillFocus: "Concessive Inversion (Adjective + As)",
    prompt:
      "___, the architectural design failed to withstand prolonged coastal humidity.",
    options: [
      "Ingenious as it was",
      "As ingenious it was",
      "Despite ingenious it was",
      "Ingenious although was it",
    ],
    correctIndex: 0,
    explanation:
      "Dalam struktur konsesif tingkat C2 untuk menyatakan 'Meskipun sangat...', kata sifat dapat dikedepankan tepat sebelum 'as' atau 'though' diikuti subjek + verb normal: 'Ingenious as it was'.",
    keyRule: "Adjective/Adverb + as/though + S + V (makna: walaupun sangat...)",
    distractorNote:
      "'As ingenious it was' menaruh 'as' di posisi yang salah; 'Despite' hanya diikuti noun phrase/V-ing (bukan klausa); 'Ingenious although was it' tidak mengikuti pola baku maupun urutan S + V.",
    translation:
      "Meskipun sangat brilian, desain arsitektur tersebut gagal menahan kelembapan pesisir yang berkepanjangan.",
  },
  {
    id: "pt-c2-8",
    level: "C2",
    skillFocus: "Mandative Subjunctive (Adjective 'imperative')",
    prompt:
      "It is imperative that every clinic ___ strict sterilization protocols regardless of patient volume.",
    options: ["maintains", "maintain", "maintained", "will maintain"],
    correctIndex: 1,
    explanation:
      "Setelah ekspresi urgensi formal seperti 'It is imperative / essential / vital that...', klausa berikutnya memakai Mandative Subjunctive berupa bare infinitive tanpa tambahan '-s' walaupun subjeknya tunggal ('every clinic'): 'maintain'.",
    keyRule: "It is imperative / vital + that + S + V1 (tanpa -s)",
    distractorNote:
      "'maintains' adalah bentuk Present Simple indikatif (terjebak oleh subjek tunggal 'every clinic'); 'maintained' dan 'will maintain' tidak sesuai dengan pola subjunctive formal.",
    translation:
      "Sangat penting bagi setiap klinik untuk mempertahankan protokol sterilisasi yang ketat tanpa memandang jumlah pasien.",
  },
  {
    id: "pt-c2-9",
    level: "C2",
    skillFocus: "So + Adjective Inversion",
    prompt:
      "So ___ was the public outcry that the ministry withdrew the draft bill within forty-eight hours.",
    options: ["fierce", "fiercely", "fierceness", "fiercer"],
    correctIndex: 0,
    explanation:
      "Jika dikembalikan ke urutan biasa, kalimat ini berbunyi 'The public outcry was so ___ that...'. Karena mengikuti linking verb 'was', kata yang dibutuhkan di posisi setelah 'So' adalah kata sifat murni (adjective): 'fierce'.",
    keyRule: "So + adjective + be + S + that ... (inversi penekanan)",
    distractorNote:
      "'fiercely' adalah adverb (hanya dipakai jika verb-nya berupa kata kerja aksi); 'fierceness' adalah noun; 'fiercer' adalah bentuk komparatif yang tidak sesuai dengan struktur 'so ... that'.",
    translation:
      "Begitu kerasnya kecaman publik sehingga kementerian menarik rancangan undang-undang tersebut dalam waktu empat puluh delapan jam.",
  },
  {
    id: "pt-c2-10",
    level: "C2",
    skillFocus: "Lest + Passive Subjunctive",
    prompt:
      "The archivist handled the fragile parchment with cotton gloves lest it ___ irreparably.",
    options: ["is damaged", "was damaged", "be damaged", "would be damaged"],
    correctIndex: 2,
    explanation:
      "Konjungsi sastra dan formal 'lest' bermakna 'agar jangan sampai' dan secara baku diikuti bentuk Subjunctive (bare infinitive). Karena 'it' (perkamen) menerima tindakan perusakan, bentuk pasif subjunctive yang benar adalah 'be damaged'.",
    keyRule: "lest + S + (bare infinitive / be + V3) = agar jangan sampai",
    distractorNote:
      "'is damaged' dan 'was damaged' memakai bentuk indikatif yang tidak baku setelah 'lest'; 'would be damaged' keliru karena subjunctive tidak memerlukan 'would'.",
    translation:
      "Arsiparis tersebut menangani perkamen yang rapuh itu dengan sarung tangan katun agar jangan sampai rusak permanen.",
  },
  {
    id: "pt-c2-11",
    level: "C2",
    skillFocus: "Subtle Lexical Distinction (disinterested vs uninterested)",
    prompt:
      "An arbitration panel requires a genuinely ___ mediator who has no financial stake in either company.",
    options: ["uninterested", "disinterested", "indifferent", "apathetic"],
    correctIndex: 1,
    explanation:
      "Pada ragam formal/hukum, 'disinterested' bermakna tidak memihak/imparsial karena tidak memiliki kepentingan pribadi atau finansial ('no financial stake'). Ini berbeda tegas dari kata yang mirip bunyinya, 'uninterested'.",
    keyRule: "disinterested = imparsial/objektif | uninterested = tidak tertarik",
    distractorNote:
      "'uninterested' berarti tidak berminat/bosan; 'indifferent' dan 'apathetic' bermakna acuh tak acuh/tidak peduli, sifat yang justru buruk bagi seorang mediator.",
    translation:
      "Panel arbitrase memerlukan mediator yang benar-benar imparsial dan tidak memiliki kepentingan finansial pada kedua perusahaan.",
  },
  {
    id: "pt-c2-12",
    level: "C2",
    skillFocus: "Nuanced Idiom (weather the storm / double-edged)",
    prompt:
      "Unrestricted automation can be a ___, boosting efficiency while displacing entry-level roles.",
    options: [
      "foregone conclusion",
      "double-edged sword",
      "silver lining",
      "blessing in disguise",
    ],
    correctIndex: 1,
    explanation:
      "Kalimat menyoroti dua sisi berlawanan sekaligus: keuntungan ('boosting efficiency') dan kerugian ('displacing entry-level roles'). Idiom yang tepat untuk menggambarkan hal yang membawa manfaat sekaligus risiko adalah 'double-edged sword' (pedang bermata dua).",
    keyRule: "double-edged sword = membawa dampak positif & negatif sekaligus",
    distractorNote:
      "'foregone conclusion' berarti hasil yang sudah bisa dipastikan sejak awal; 'silver lining' berarti sisi positif di balik musibah; 'blessing in disguise' berarti kebaikan yang awalnya tampak buruk.",
    translation:
      "Otomatisasi tanpa batas dapat menjadi pedang bermata dua: meningkatkan efisiensi sekaligus menggantikan peran kerja tingkat pemula.",
  },
  {
    id: "pt-c2-13",
    level: "C2",
    skillFocus: "Academic Verb Precision (corroborate)",
    prompt:
      "Independent satellite imagery later ___ the geologists' initial estimates of shoreline erosion.",
    options: [
      "corroborated",
      "collaborated",
      "fabricated",
      "equivocated",
    ],
    correctIndex: 0,
    explanation:
      "Dalam konteks ilmiah/hukum, 'corroborate' berarti mengonfirmasi atau menguatkan bukti, laporan, atau estimasi sebelumnya melalui sumber independen ('satellite imagery').",
    keyRule: "corroborate = menguatkan/memvalidasi bukti atau laporan",
    distractorNote:
      "'collaborated' (sering tertukar karena mirip) berarti bekerja sama; 'fabricated' berarti memalsukan/mengarang; 'equivocated' berarti berbicara ambigu agar tidak berkomitmen.",
    translation:
      "Citra satelit independen kemudian menguatkan estimasi awal para ahli geologi mengenai erosi garis pantai.",
  },
  {
    id: "pt-c2-14",
    level: "C2",
    skillFocus: "Register & Prepositional Mastery (commensurate with)",
    prompt:
      "Executive compensation should remain ___ measurable long-term value creation.",
    options: [
      "commensurate with",
      "conducive of",
      "compliant for",
      "impervious with",
    ],
    correctIndex: 0,
    explanation:
      "Ekspresi akademik 'commensurate with' berarti sebanding, setimpal, atau proporsional dengan sesuatu. Makna dan pasangan preposisinya tepat untuk menghubungkan kompensasi eksekutif dengan nilai jangka panjang yang dihasilkan.",
    keyRule: "commensurate with + noun = sebanding / proporsional dengan",
    distractorNote:
      "Tiga opsi lain memakai pasangan preposisi yang salah: seharusnya 'conducive to', 'compliant with', dan 'impervious to'.",
    translation:
      "Kompensasi eksekutif seharusnya tetap sebanding dengan penciptaan nilai jangka panjang yang terukur.",
  },
  {
    id: "pt-c2-15",
    level: "C2",
    skillFocus: "Not Only ... But Also with Prepositional Objects",
    prompt:
      "True fluency is reflected not merely in grammatical accuracy, ___ in pragmatic sensitivity.",
    options: ["and also", "but also", "yet too", "as well"],
    correctIndex: 1,
    explanation:
      "Konjungsi korelatif 'not merely ...' berfungsi sebagai versi lebih formal dari 'not only ...' dan tetap wajib berpasangan paralel dengan 'but also' (menghubungkan dua frasa 'in grammatical accuracy' dan 'in pragmatic sensitivity').",
    keyRule: "not merely / not only [X], but also [Y] (struktur paralel)",
    distractorNote:
      "'and also', 'yet too', dan 'as well' tidak membentuk pasangan korelatif yang baku dengan 'not merely ...'.",
    translation:
      "Kefasihan sejati tidak semata-mata tercermin dari ketepatan tata bahasa, tetapi juga dari kepekaan pragmatis.",
  },
  {
    id: "pt-c2-16",
    level: "C2",
    skillFocus: "Participle + 'With' Absolute Construction",
    prompt: "___, the negotiators adjourned until the following Tuesday.",
    options: [
      "With neither side willing to concede",
      "Because neither side willing to concede",
      "Neither side was willing concede",
      "Despite neither side to concede",
    ],
    correctIndex: 0,
    explanation:
      "Konstruksi absolut formal dengan 'With + noun/pronoun + adjective/participle' digunakan untuk menjelaskan latar belakang atau alasan secara ringkas tanpa mengulang konjungsi klausul penuh ('With neither side willing to concede').",
    keyRule: "With + S + participle/adjective, [klausa utama]",
    distractorNote:
      "'Because' wajib diikuti klausa lengkap ber-verb (kurang 'was'); 'Neither side was willing concede' kehilangan 'to' dan menciptakan comma splice; 'Despite' tidak bisa memakai struktur 'neither side to concede'.",
    translation:
      "Dengan tidak adanya satu pihak pun yang bersedia mengalah, para negosiator menunda pertemuan hingga hari Selasa berikutnya.",
  },
  {
    id: "pt-c2-17",
    level: "C2",
    skillFocus: "Cleft + Emphatic Contrast",
    prompt:
      "Far from ___ consumer confidence, the abrupt price hike triggered widespread boycotts.",
    options: ["bolster", "bolstering", "to bolster", "bolstered"],
    correctIndex: 1,
    explanation:
      "Frasa penekanan kontras 'Far from' diakhiri oleh preposisi 'from'. Menurut kaidah tata bahasa Inggris, setiap kata kerja yang langsung mengikuti preposisi wajib diubah menjadi gerund (V-ing): 'bolstering'.",
    keyRule: "Far from + V-ing / noun = jauh dari ... (malah sebaliknya)",
    distractorNote:
      "'bolster' (V1), 'to bolster' (to-infinitive), dan 'bolstered' (V2/V3) semuanya tidak gramatikal tepat setelah preposisi 'from'.",
    translation:
      "Jauh dari memperkuat kepercayaan konsumen, kenaikan harga yang mendadak itu justru memicu boikot luas.",
  },
  {
    id: "pt-c2-18",
    level: "C2",
    skillFocus: "Nuanced Vocabulary (ephemeral vs perennial)",
    prompt:
      "Urban planners must distinguish ___ seasonal trends from structural demographic shifts.",
    options: ["ephemeral", "perpetual", "ubiquitous", "entrenched"],
    correctIndex: 0,
    explanation:
      "Kalimat ini membedakan dua sifat yang berlawanan: tren musiman vs pergeseran demografis struktural (jangka panjang). Kata yang bermakna sementara/berumur pendek dan paling pas untuk tren musiman adalah 'ephemeral'.",
    keyRule: "ephemeral = sementara / berumur pendek (lawan: enduring/permanent)",
    distractorNote:
      "'perpetual' berarti abadi/terus-menerus; 'ubiquitous' berarti ada di mana-mana; 'entrenched' berarti sudah mengakar kuat (lebih cocok untuk 'structural shifts').",
    translation:
      "Perencana tata kota harus membedakan tren musiman yang bersifat sementara dari pergeseran demografis yang struktural.",
  },
  {
    id: "pt-c2-19",
    level: "C2",
    skillFocus: "Ellipsis & Formal Auxiliary Substitution",
    prompt:
      "Should the prototype pass stress testing, as every indicator suggests it ___, production will begin in July.",
    options: ["does", "will", "would", "did"],
    correctIndex: 1,
    explanation:
      "Struktur 'Should the prototype pass...' merupakan inversi Type 1 untuk kemungkinan nyata di masa depan (setara 'If it passes...'). Karena klausa sisipan 'as every indicator suggests it ___' merujuk proyeksi kejadian tersebut di masa depan, auxiliary substitusi yang tepat adalah 'will' ('it will [pass]').",
    keyRule: "Ellipsis proyeksi masa depan: Should S V1, as ... suggests S will [V1]",
    distractorNote:
      "'does' merujuk kebiasaan saat ini; 'would' dipakai untuk konteks hipotetis Type 2 atau masa lalu; 'did' merujuk peristiwa lampau.",
    translation:
      "Apabila purwarupa tersebut lolos uji ketahanan — sebagaimana ditunjukkan oleh setiap indikator — produksi akan dimulai pada bulan Juli.",
  },
  {
    id: "pt-c2-20",
    level: "C2",
    skillFocus: "Academic Nuance (tantamount to)",
    prompt:
      "Ignoring repeated security advisories is ___ inviting an avoidable data breach.",
    options: [
      "tantamount to",
      "indicative from",
      "contingent of",
      "precluded by",
    ],
    correctIndex: 0,
    explanation:
      "Frasa akademik 'tantamount to' bermakna 'sama saja artinya dengan' (memiliki dampak atau keseriusan yang setara) dan langsung diikuti noun atau gerund ('inviting').",
    keyRule: "be tantamount to + V-ing / noun = sama saja artinya dengan",
    distractorNote:
      "'indicative from' dan 'contingent of' salah preposisi (bakunya 'indicative of' dan 'contingent on/upon'); 'precluded by' berarti dicegah/dihalangi oleh (berlawanan makna).",
    translation:
      "Mengabaikan peringatan keamanan yang berulang sama saja dengan mengundang kebocoran data yang sebenarnya dapat dihindari.",
  },
];
