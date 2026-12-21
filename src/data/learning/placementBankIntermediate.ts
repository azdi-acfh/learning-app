import type { PlacementQuestion } from "../../types/learning";

/**
 * Curated Intermediate CEFR placement bank: B1 (20), B2 (20) = 40 questions.
 */
export const PLACEMENT_BANK_INTERMEDIATE: readonly PlacementQuestion[] = [
  // =========================================================================
  // B1 (20 questions)
  // =========================================================================
  {
    id: "pt-b1-1",
    level: "B1",
    skillFocus: "Present Perfect",
    prompt: "Dina ___ in Yogyakarta since 2021, so she knows the city well.",
    options: ["lives", "lived", "has lived", "is living"],
    correctIndex: 2,
    explanation:
      "Penanda 'since 2021' menunjukkan suatu keadaan yang dimulai di masa lalu dan masih terus berlangsung hingga sekarang. Dalam bahasa Inggris, rentang waktu dari masa lalu hingga kini wajib memakai Present Perfect ('has lived').",
    keyRule: "Present Perfect: S + have/has + V3 + since (titik awal) / for (durasi)",
    distractorNote:
      "'lives' (Simple Present) tidak bisa digabung langsung dengan 'since 2021'. 'lived' berarti sudah tidak tinggal di sana lagi. 'is living' hanya menekankan situasi sementara tanpa struktur 'since' yang tepat.",
    translation:
      "Dina telah tinggal di Yogyakarta sejak 2021, jadi ia sangat mengenal kota tersebut.",
  },
  {
    id: "pt-b1-2",
    level: "B1",
    skillFocus: "Conditional Type 2",
    prompt:
      "If I ___ more free time this semester, I would join the debate club.",
    options: ["have", "had", "would have", "will have"],
    correctIndex: 1,
    explanation:
      "Klausa hasil memakai 'would join', yang menandakan pengandaian tidak nyata di masa sekarang (Conditional Type 2). Pada klausa 'If', kita wajib memakai bentuk Simple Past — bentuk lampau dari 'have' adalah 'had'.",
    keyRule: "Conditional Type 2: If + S + V2 (were/had), S + would + V1",
    distractorNote:
      "'have' cocok untuk Type 1 (dengan 'will join'). Jangan memakai 'would have' di dalam klausa 'If'. 'will have' tidak selaras dengan 'would join'.",
    translation:
      "Seandainya saya punya lebih banyak waktu luang semester ini, saya akan bergabung dengan klub debat.",
  },
  {
    id: "pt-b1-3",
    level: "B1",
    skillFocus: "Present Perfect vs Simple Past",
    prompt:
      "My manager ___ the annual report last Friday, and we ___ any feedback yet.",
    options: [
      "has sent / didn't receive",
      "sent / haven't received",
      "sent / didn't received",
      "has sent / haven't received",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Ada penanda waktu lampau yang spesifik dan sudah selesai ('last Friday'), sehingga wajib memakai Simple Past V2 ('sent'). Rumpang 2: Klausa kedua memakai kata 'yet' yang berarti 'belum hingga detik ini', sehingga wajib memakai Present Perfect negatif ('haven't received').",
    keyRule: "Waktu lampau pasti (last Friday) → V2 | Kondisi hingga kini (yet) → have/has + V3",
    distractorNote:
      "'has sent' salah karena Present Perfect tidak boleh berpasangan dengan waktu lampau spesifik 'last Friday'. 'didn't received' salah bentuk karena setelah 'didn't' harus kembali ke V1 ('receive'), bukan V2/V3.",
    translation:
      "Manajer saya mengirim laporan tahunan pada Jumat lalu, dan kami belum menerima masukan apa pun hingga saat ini.",
  },
  {
    id: "pt-b1-4",
    level: "B1",
    skillFocus: "Passive Voice (Simple Past)",
    prompt: "The historical bridge ___ in 1928 and restored ten years ago.",
    options: ["built", "was built", "has built", "was building"],
    correctIndex: 1,
    explanation:
      "Subjek 'The historical bridge' tidak bisa membangun dirinya sendiri, melainkan menjadi objek yang dibangun pada tahun lampau ('in 1928'). Oleh sebab itu, gunakan Passive Voice Simple Past ('was + V3' -> 'was built').",
    keyRule: "Passive Simple Past: S + was/were + V3",
    distractorNote:
      "'built' dan 'has built' adalah bentuk aktif (seolah jembatan itu yang membangun). 'was building' adalah aktif Continuous lampau dan juga tidak masuk akal untuk sebuah jembatan.",
    translation:
      "Jembatan bersejarah itu dibangun pada tahun 1928 dan dipugar sepuluh tahun lalu.",
  },
  {
    id: "pt-b1-5",
    level: "B1",
    skillFocus: "Reported Speech (Statements)",
    prompt:
      "Sari told me that she ___ her laptop at the office the previous day.",
    options: ["leaves", "has left", "had left", "will leave"],
    correctIndex: 2,
    explanation:
      "Ini adalah kalimat tidak langsung (Reported Speech) dengan reporting verb lampau ('told me') serta keterangan 'the previous day' (bentuk mundur dari 'yesterday'). Simple Past mengalami backshift satu tingkat menjadi Past Perfect ('had left').",
    keyRule: "Reported Speech (lampau): Simple Past → Past Perfect (had + V3)",
    distractorNote:
      "'leaves', 'has left', dan 'will leave' masih dalam kerangka waktu Present/Future sehingga tidak selaras dengan 'told me' dan 'the previous day'.",
    translation:
      "Sari memberi tahu saya bahwa ia telah meninggalkan laptopnya di kantor sehari sebelumnya.",
  },
  {
    id: "pt-b1-6",
    level: "B1",
    skillFocus: "Past Perfect Sequence",
    prompt: "By the time we reached the seminar hall, the keynote speaker ___.",
    options: [
      "already started",
      "had already started",
      "has already started",
      "was already starting",
    ],
    correctIndex: 1,
    explanation:
      "Frasa 'By the time we reached...' menetapkan sebuah titik di masa lalu. Peristiwa yang sudah lebih dulu tuntas sebelum titik lampau tersebut wajib dinyatakan dalam Past Perfect ('had already started').",
    keyRule: "By the time + S + V2, S + had + V3",
    distractorNote:
      "'already started' kurang tepat dalam kalimat baku untuk memperjelas urutan waktu lampau. 'has already started' salah waktu karena tidak memakai 'had'. 'was already starting' menekankan proses yang sedang mulai, bukan yang sudah selesai dimulai lebih dulu.",
    translation:
      "Saat kami tiba di aula seminar, pembicara utama sudah mulai berbicara.",
  },
  {
    id: "pt-b1-7",
    level: "B1",
    skillFocus: "Relative Clause (Possession - whose)",
    prompt:
      "We interviewed a candidate ___ portfolio impressed the entire panel.",
    options: ["who", "which", "whose", "whom"],
    correctIndex: 2,
    explanation:
      "Kata rumpang menghubungkan orang ('a candidate') dengan kata benda yang dimilikinya ('portfolio'). Untuk menunjukkan hubungan kepemilikan di dalam relative clause, gunakan 'whose'.",
    keyRule: "Relative Possession: noun (orang) + whose + noun yang dimiliki",
    distractorNote:
      "'who' harus diikuti verb (subjek). 'which' tidak dipakai untuk orang. 'whom' dipakai untuk objek orang dan tidak bisa diikuti kata benda 'portfolio' sebagai milik.",
    translation:
      "Kami mewawancarai seorang kandidat yang portofolionya memukau seluruh panel penilai.",
  },
  {
    id: "pt-b1-8",
    level: "B1",
    skillFocus: "Be Used To + Gerund",
    prompt:
      "At first the night shift felt tiring, but now Fahmi is used to ___ late.",
    options: ["work", "working", "worked", "works"],
    correctIndex: 1,
    explanation:
      "Hati-hati membedakan 'used to + V1' (dulu terbiasa) dengan 'be used to + V-ing' (saat ini sudah terbiasa dengan). Karena di depan ada 'is used to', kata kerja 'work' harus berbentuk gerund 'working'.",
    keyRule: "be/get used to + V-ing / noun (sudah terbiasa dengan)",
    distractorNote:
      "Pelajar sering tertipu kata 'to' lalu memilih V1 ('work'). Di sini 'to' adalah preposisi, bukan bagian dari to-infinitive. 'worked' dan 'works' juga salah bentuk.",
    translation:
      "Awalnya shift malam terasa melelahkan, tetapi sekarang Fahmi sudah terbiasa bekerja hingga larut.",
  },
  {
    id: "pt-b1-9",
    level: "B1",
    skillFocus: "Verb + Infinitive vs Gerund (avoid)",
    prompt:
      "To keep the team focused, let's avoid ___ unrelated topics during stand-up.",
    options: ["to discuss", "discussing", "discuss", "discussed"],
    correctIndex: 1,
    explanation:
      "Kata kerja 'avoid' (menghindari) selalu diikuti oleh bentuk gerund (V-ing) untuk menyatakan aktivitas yang dihindari, sehingga menjadi 'avoid discussing'.",
    keyRule: "avoid / consider / mind / keep + V-ing (Gerund)",
    distractorNote:
      "'to discuss' adalah to-infinitive yang tidak baku setelah 'avoid'. 'discuss' dan 'discussed' tidak dapat langsung berfungsi sebagai objek gerund dari 'avoid'.",
    translation:
      "Agar tim tetap fokus, mari hindari membahas topik yang tidak relevan saat rapat singkat harian.",
  },
  {
    id: "pt-b1-10",
    level: "B1",
    skillFocus: "Subject-Verb Agreement (Collective / Each)",
    prompt: "Each of the participants ___ required to submit an ID card.",
    options: ["are", "were", "is", "have"],
    correctIndex: 2,
    explanation:
      "Walaupun terdapat kata jamak 'participants' sebelum kata kerja, subjek inti kalimat adalah 'Each' (masing-masing individu) yang secara tata bahasa selalu tunggal. Maka pasangan yang benar adalah 'is'.",
    keyRule: "Each / Every / One + of + plural noun + verb tunggal (is/has/V-s)",
    distractorNote:
      "'are' dan 'were' terkecoh oleh kata jamak 'participants'. 'have' tidak membentuk kalimat pasif yang tepat dengan 'required' (harus 'is/are required').",
    translation:
      "Masing-masing peserta diwajibkan menyerahkan kartu identitas.",
  },
  {
    id: "pt-b1-11",
    level: "B1",
    skillFocus: "Phrasal Verbs (put off)",
    prompt:
      "Due to the heavy storm, the organizers had to ___ the outdoor concert until Saturday.",
    options: ["put off", "put on", "call in", "take over"],
    correctIndex: 0,
    explanation:
      "Akibat badai lebat, konser luar ruang digeser jadwalnya ke hari Sabtu ('until Saturday'). Phrasal verb yang berarti 'menunda jadwal' (sinonim 'postpone') adalah 'put off'.",
    keyRule: "put off = menunda | put on = mengenakan / menyelenggarakan",
    distractorNote:
      "'put on' berarti mengenakan pakaian atau mementaskan, bukan memundurkan jadwal. 'call in' berarti memanggil seseorang masuk, dan 'take over' berarti mengambil alih kendali.",
    translation:
      "Karena badai besar, panitia harus menunda konser luar ruang tersebut hingga hari Sabtu.",
  },
  {
    id: "pt-b1-12",
    level: "B1",
    skillFocus: "Modal of Present Deduction",
    prompt:
      "That courier package ___ belong to Pak Agus; I saw his name on the label.",
    options: ["must", "can't", "shouldn't", "had better"],
    correctIndex: 0,
    explanation:
      "Kalimat kedua memberikan bukti nyata saat ini ('I saw his name on the label'). Untuk menyatakan kesimpulan logis yang sangat kuat di masa kini, gunakan modal deduksi 'must'.",
    keyRule: "Deduksi kuat masa kini: must + V1 = pasti ... (berdasarkan bukti)",
    distractorNote:
      "'can't' justru berarti 'tidak mungkin'. 'shouldn't' dan 'had better' adalah bentuk saran/peringatan, bukan penyimpulan berbasis bukti.",
    translation:
      "Paket kurir itu pasti milik Pak Agus; saya melihat namanya tertera di label.",
  },
  {
    id: "pt-b1-13",
    level: "B1",
    skillFocus: "Indirect Questions Word Order",
    prompt: "Could you tell me where ___?",
    options: [
      "is the nearest pharmacy",
      "the nearest pharmacy is",
      "does the nearest pharmacy",
      "was located the pharmacy",
    ],
    correctIndex: 1,
    explanation:
      "Kalimat sudah dibuka dengan bentuk tanya sopan 'Could you tell me...'. Pada anak kalimat setelah kata tanya 'where', susunan kalimat TIDAK lagi dibalik seperti pertanyaan langsung, melainkan kembali ke urutan normal (Subjek + Verb): 'the nearest pharmacy is'.",
    keyRule: "Indirect Question: Could you tell me + Wh- + S + V?",
    distractorNote:
      "'is the nearest pharmacy' mengulang inversi pertanyaan langsung. 'does the nearest pharmacy' kehilangan kata kerja utama. 'was located the pharmacy' salah urutan sekaligus salah waktu.",
    translation:
      "Bisakah Anda memberi tahu saya di mana apotek terdekat berada?",
  },
  {
    id: "pt-b1-14",
    level: "B1",
    skillFocus: "Connectors (Unless)",
    prompt:
      "We cannot process your refund ___ you attach the original purchase receipt.",
    options: ["unless", "if", "provided", "despite"],
    correctIndex: 0,
    explanation:
      "Kalimat menyatakan bahwa pengembalian dana tidak bisa diproses *jika Anda tidak* melampirkan struk asli. Konjungsi bermakna 'kecuali jika / jika tidak' yang langsung diikuti klausa positif adalah 'unless'.",
    keyRule: "unless + klausa positif = if ... not ...",
    distractorNote:
      "Jika memakai 'if' atau 'provided' (asalkan), maknanya jadi terbalik ('kami tidak bisa memproses jika Anda melampirkan struk'). 'despite' tidak bisa diikuti klausa S + V.",
    translation:
      "Kami tidak dapat memproses pengembalian dana Anda kecuali Anda melampirkan struk pembelian asli.",
  },
  {
    id: "pt-b1-15",
    level: "B1",
    skillFocus: "Adjectives Ending in -ed vs -ing",
    prompt:
      "The instructions were so ___ that several students felt ___ during the test.",
    options: [
      "confused / confusing",
      "confusing / confused",
      "confuse / confused",
      "confusing / confusing",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Subjek 'The instructions' adalah hal yang MENYEBABKAN rasa bingung, sehingga harus menggunakan akhiran '-ing' ('confusing'). Rumpang 2: Subjek 'several students' adalah orang yang MENGALAMI perasaan tersebut (setelah 'felt'), sehingga wajib menggunakan akhiran '-ed' ('confused').",
    keyRule: "Penyebab perasaan: V-ing | Perasaan yang dialami: V-ed",
    distractorNote:
      "'confused / confusing' terbalik — instruksi tidak bisa merasa bingung. 'confuse' adalah kata kerja dasar, bukan kata sifat. 'confusing / confusing' salah di rumpang kedua karena menggambarkan siswa seolah membuat bingung.",
    translation:
      "Instruksinya sangat membingungkan sehingga beberapa siswa merasa bingung selama ujian.",
  },
  {
    id: "pt-b1-16",
    level: "B1",
    skillFocus: "So vs Such",
    prompt:
      "It was ___ an inspiring speech that everyone stood up and applauded.",
    options: ["so", "such", "very", "too"],
    correctIndex: 1,
    explanation:
      "Setelah kata rumpang terdapat artikel + kata sifat + kata benda utuh ('an inspiring speech'). Untuk pola sebab-akibat yang diikuti frasa kata benda dengan 'that', gunakan 'such', bukan 'so'.",
    keyRule: "such + (a/an) + adj + noun + that | so + adj/adv + that",
    distractorNote:
      "'so' hanya diikuti adjective atau adverb tanpa kata benda (kecuali dibalik menjadi 'so inspiring a speech'). 'very' dan 'too' tidak berpasangan dengan klausa hasil 'that everyone...'.",
    translation:
      "Itu adalah pidato yang sangat menginspirasi sehingga semua orang berdiri dan bertepuk tangan.",
  },
  {
    id: "pt-b1-17",
    level: "B1",
    skillFocus: "Tag Questions",
    prompt: "You haven't submitted the registration form yet, ___?",
    options: ["did you", "have you", "haven't you", "aren't you"],
    correctIndex: 1,
    explanation:
      "Aturan question tag: jika pernyataan utama berbentuk negatif, tag di belakang harus positif dengan auxiliary yang sama. Karena kalimat utama memakai 'haven't', tag yang benar adalah 'have you?'.",
    keyRule: "Pernyataan negatif (haven't) → Tag positif (have + subjek)?",
    distractorNote:
      "'did you' salah auxiliary (Simple Past). 'haven't you' salah polaritas (negatif ketemu negatif). 'aren't you' memakai 'to be', bukan auxiliary 'have'.",
    translation:
      "Kamu belum menyerahkan formulir pendaftaran, kan?",
  },
  {
    id: "pt-b1-18",
    level: "B1",
    skillFocus: "Vocabulary & Collocations",
    prompt:
      "Before signing any contract, make sure you ___ attention to the cancellation terms.",
    options: ["give", "pay", "take", "do"],
    correctIndex: 1,
    explanation:
      "Dalam bahasa Inggris baku, pasangan kata tetap (kolokasi) untuk 'memberikan perhatian / memperhatikan' adalah 'pay attention to', bukan 'give attention'.",
    keyRule: "Collocation tetap: pay attention to (memperhatikan)",
    distractorNote:
      "'give', 'take', dan 'do' merupakan terjemahan langsung atau kolokasi yang tidak alami saat dipasangkan dengan 'attention to'.",
    translation:
      "Sebelum menandatangani kontrak apa pun, pastikan kamu memperhatikan ketentuan pembatalannya.",
  },
  {
    id: "pt-b1-19",
    level: "B1",
    skillFocus: "Preposition + Relative Pronoun",
    prompt:
      "Bali is the island ___ my parents spent their honeymoon thirty years ago.",
    options: ["which", "where", "who", "when"],
    correctIndex: 1,
    explanation:
      "Klausa 'my parents spent their honeymoon' sudah lengkap subjek dan objeknya serta membutuhkan keterangan tempat ('in which' = di mana). Karena tidak ada preposisi 'in' atau 'on' di dalam kalimat, gunakan 'where'.",
    keyRule: "where = in/on/at which (merujuk tempat berlangsungnya peristiwa)",
    distractorNote:
      "'which' membutuhkan preposisi tambahan ('on which'). 'who' hanya untuk orang dan 'when' hanya untuk waktu.",
    translation:
      "Bali adalah pulau tempat orang tua saya menghabiskan bulan madu mereka tiga puluh tahun lalu.",
  },
  {
    id: "pt-b1-20",
    level: "B1",
    skillFocus: "Stop + Gerund vs Infinitive",
    prompt:
      "The doctor advised him to stop ___ sugary drinks for three months.",
    options: ["to drink", "drinking", "drink", "drank"],
    correctIndex: 1,
    explanation:
      "Kata kerja 'stop' memiliki perbedaan makna penting: 'stop + V-ing' berarti menghentikan suatu kebiasaan, sedangkan 'stop + to V1' berarti berhenti sejenak *untuk melakukan* hal lain. Saran dokter tentu berarti menghentikan kebiasaan minum manis ('stop drinking').",
    keyRule: "stop + V-ing = hentikan kebiasaan | stop + to V1 = berhenti agar bisa melakukan",
    distractorNote:
      "'to drink' justru mengubah artinya menjadi 'berhenti berjalan agar bisa minum'. 'drink' dan 'drank' tidak bisa langsung mengikuti 'stop'.",
    translation:
      "Dokter menyarankannya untuk berhenti mengonsumsi minuman manis selama tiga bulan.",
  },

  // =========================================================================
  // B2 (20 questions)
  // =========================================================================
  {
    id: "pt-b2-1",
    level: "B2",
    skillFocus: "Passive Voice (Continuous)",
    prompt: "Please take the stairs; the main elevator ___ right now.",
    options: [
      "is repairing",
      "repaired",
      "is being repaired",
      "has repaired",
    ],
    correctIndex: 2,
    explanation:
      "Penanda 'right now' menunjukkan kejadian sedang berlangsung, dan subjek 'the main elevator' bersifat pasif (dikenai perbaikan, bukan memperbaiki). Oleh karena itu, bentuk Present Continuous Passive yang tepat adalah 'is being repaired'.",
    keyRule: "Present Continuous Passive: S + am/is/are + being + V3",
    distractorNote:
      "'is repairing', 'repaired', dan 'has repaired' semuanya berbentuk aktif sehingga secara logika seolah lift itu sendiri yang melakukan perbaikan.",
    translation:
      "Harap gunakan tangga; lift utama sedang diperbaiki saat ini.",
  },
  {
    id: "pt-b2-2",
    level: "B2",
    skillFocus: "Modals of Past Deduction",
    prompt:
      "Budi isn't answering his phone and his car is gone. He ___ already for the airport.",
    options: ["must leave", "must have left", "should leave", "could leaving"],
    correctIndex: 1,
    explanation:
      "Dua bukti kuat saat ini (telepon tidak diangkat & mobil tidak ada) mengarahkan kesimpulan logis bahwa tindakan berangkat sudah terjadi di masa lalu. Gunakan modal deduksi masa lalu: 'must have + V3' -> 'must have left'.",
    keyRule: "Deduksi kuat masa lalu: must + have + V3",
    distractorNote:
      "'must leave' merujuk pada keharusan masa sekarang/depan. 'should leave' berarti saran. 'could leaving' salah struktur karena modal tidak boleh langsung bertemu V-ing.",
    translation:
      "Budi tidak menjawab teleponnya dan mobilnya sudah tidak ada. Dia pasti sudah berangkat ke bandara.",
  },
  {
    id: "pt-b2-3",
    level: "B2",
    skillFocus: "Third Conditional",
    prompt:
      "If we ___ the traffic forecast earlier, we would have taken the toll road.",
    options: ["checked", "had checked", "would check", "have checked"],
    correctIndex: 1,
    explanation:
      "Klausa hasil 'would have taken' menandakan pengandaian masa lalu yang tidak terjadi (Conditional Type 3). Oleh karena itu, klausa syarat setelah 'If' wajib memakai Past Perfect ('had + V3' -> 'had checked').",
    keyRule: "Conditional Type 3: If + S + had + V3, S + would have + V3",
    distractorNote:
      "'checked' dipakai untuk Type 2 (masa kini). 'have checked' adalah Present Perfect. 'would check' tidak pernah dipakai di dalam klausa 'If'.",
    translation:
      "Seandainya kita memeriksa perkiraan lalu lintas lebih awal, kita pasti sudah melewati jalan tol.",
  },
  {
    id: "pt-b2-4",
    level: "B2",
    skillFocus: "Despite vs Although",
    prompt:
      "___ facing tight budget constraints, the research lab delivered the prototype on schedule.",
    options: ["Although", "Even though", "Despite", "However"],
    correctIndex: 2,
    explanation:
      "Bagian 'facing tight budget constraints' merupakan frasa V-ing (bukan klausa lengkap yang memiliki subjek dan predikat). Untuk menyatakan pertentangan sebelum noun phrase atau V-ing, gunakan preposisi 'Despite'.",
    keyRule: "Despite / In spite of + Noun/V-ing | Although + S + V",
    distractorNote:
      "'Although' dan 'Even though' wajib diikuti klausa lengkap (S + V). 'However' adalah kata hubung antarkalimat yang dipisahkan titik atau titik koma dan diikuti koma.",
    translation:
      "Meskipun menghadapi keterbatasan anggaran yang ketat, laboratorium riset tetap menyerahkan prototipe tepat waktu.",
  },
  {
    id: "pt-b2-5",
    level: "B2",
    skillFocus: "Causative (have something done)",
    prompt:
      "My laptop screen cracked yesterday, so I need to ___ before Monday.",
    options: [
      "have replaced it",
      "have it replaced",
      "get replacing it",
      "make it replace",
    ],
    correctIndex: 1,
    explanation:
      "Kalimat menyatakan pembicara meminta jasa teknisi/orang lain untuk mengganti layar laptopnya. Pola kausatif pasif yang benar menempatkan objek di tengah: 'have + object + V3' -> 'have it replaced'.",
    keyRule: "Causative Passive: have/get + object + V3",
    distractorNote:
      "'have replaced it' bermakna aktif (saya sudah menggantinya sendiri). 'get replacing it' dan 'make it replace' sama sekali menyalahi pola kausatif.",
    translation:
      "Layar laptop saya retak kemarin, jadi saya perlu menggantinya (di tempat servis) sebelum Senin.",
  },
  {
    id: "pt-b2-6",
    level: "B2",
    skillFocus: "Modals of Past Regret (should have)",
    prompt:
      "Our presentation went overtime because we didn't rehearse; we ___ our slides beforehand.",
    options: [
      "should rehearse",
      "should have rehearsed",
      "must rehearse",
      "might rehearse",
    ],
    correctIndex: 1,
    explanation:
      "Presentasinya sudah terlanjur kelebihan waktu ('went overtime') karena dulu tidak berlatih. Untuk mengekspresikan penyesalan atau evaluasi atas sesuatu yang seharusnya dilakukan di masa lalu, gunakan 'should have + V3'.",
    keyRule: "Penyesalan/evaluasi masa lalu: should have + V3",
    distractorNote:
      "'should rehearse', 'must rehearse', dan 'might rehearse' semuanya merujuk ke waktu sekarang atau masa depan, bukan kesalahan yang sudah berlalu.",
    translation:
      "Presentasi kami melewati batas waktu karena tidak berlatih; seharusnya kami melatih slide kami terlebih dahulu.",
  },
  {
    id: "pt-b2-7",
    level: "B2",
    skillFocus: "Participle Clause (Passive Reduced)",
    prompt:
      "___ in 2019, the scholarship program has already supported over 400 students.",
    options: ["Founding", "Founded", "Was founded", "Having found"],
    correctIndex: 1,
    explanation:
      "Ini adalah pemangkasan klausa relatif pasif ('Which was founded in 2019'). Karena subjek 'the scholarship program' menerima tindakan ('didirikan', bukan 'mendirikan'), gunakan Past Participle V3 di awal kalimat: 'Founded'.",
    keyRule: "Reduced Passive Clause: V3 ..., S + V (menggantikan 'which was V3')",
    distractorNote:
      "'Founding' dan 'Having found' bermakna aktif ('mendirikan'). 'Was founded' tidak bisa berdiri di awal kalimat tanpa kata hubung dan subjek.",
    translation:
      "Didirikan pada tahun 2019, program beasiswa ini telah mendukung lebih dari 400 mahasiswa.",
  },
  {
    id: "pt-b2-8",
    level: "B2",
    skillFocus: "Wish / If Only (Present Unreal)",
    prompt:
      "Rafi lives far from the campus; he often wishes he ___ closer to the library.",
    options: ["lives", "lived", "will live", "has lived"],
    correctIndex: 1,
    explanation:
      "Saat ini Rafi tinggal jauh dari kampus, dan ia mengandaikan keadaan yang berlawanan dengan kenyataan sekarang ('wishes'). Pola 'wish' untuk kondisi masa kini yang tidak nyata selalu mundur ke Simple Past ('lived').",
    keyRule: "Wish (harapan sekarang): S + wish(es) + S + V2 (were/lived)",
    distractorNote:
      "'lives', 'will live', dan 'has lived' gagal menunjukkan sifat pengandaian tidak nyata yang wajib diungkapkan dengan bentuk lampau setelah 'wish'.",
    translation:
      "Rafi tinggal jauh dari kampus; ia sering berharap ia tinggal lebih dekat ke perpustakaan.",
  },
  {
    id: "pt-b2-9",
    level: "B2",
    skillFocus: "Reporting Verbs (suggest + gerund)",
    prompt:
      "During the meeting, Maya suggested ___ the onboarding checklist for new hires.",
    options: ["to simplify", "simplifying", "simplify", "to simplifying"],
    correctIndex: 1,
    explanation:
      "Kata kerja pelaporan 'suggest' memiliki aturan ketat: ia TIDAK boleh langsung diikuti to-infinitive. Jika langsung diikuti aktivitas, wajib gunakan gerund (V-ing) -> 'suggested simplifying'.",
    keyRule: "suggest + V-ing | suggest + (that) + S + (should) + V1",
    distractorNote:
      "'suggested to simplify' adalah kesalahan klasik yang sangat umum. 'simplify' tanpa klausa subjek dan 'to simplifying' tidak gramatikal.",
    translation:
      "Saat rapat, Maya menyarankan penyederhanaan daftar periksa orientasi bagi karyawan baru.",
  },
  {
    id: "pt-b2-10",
    level: "B2",
    skillFocus: "Future Perfect",
    prompt:
      "By the end of December, the engineering team ___ all twenty modules.",
    options: [
      "will complete",
      "will have completed",
      "completed",
      "has completed",
    ],
    correctIndex: 1,
    explanation:
      "Penanda 'By the end of December' merujuk pada tenggat waktu di masa depan. Untuk menekankan bahwa seluruh pekerjaan sudah selesai *sebelum atau pada* titik masa depan tersebut, gunakan Future Perfect ('will have completed').",
    keyRule: "Future Perfect: By + waktu depan, S + will have + V3",
    distractorNote:
      "'will complete' lebih umum untuk rencana tanpa penekanan ketuntasan 'by'. 'completed' dan 'has completed' merujuk pada waktu lampau/sekarang.",
    translation:
      "Menjelang akhir Desember, tim engineering akan telah menyelesaikan seluruh dua puluh modul.",
  },
  {
    id: "pt-b2-11",
    level: "B2",
    skillFocus: "Contrast Connectors (Whereas)",
    prompt:
      "Electric buses have low operating costs, ___ diesel buses require frequent engine maintenance.",
    options: ["despite", "whereas", "therefore", "moreover"],
    correctIndex: 1,
    explanation:
      "Dua klausa dalam kalimat ini menyajikan fakta yang saling berkebalikan secara langsung (bus listrik hemat vs bus diesel sering dirawat). Konjungsi pembanding antarklausa yang paling tepat adalah 'whereas' ('sedangkan').",
    keyRule: "Kontras langsung 2 klausa: Klausa A, whereas + Klausa B",
    distractorNote:
      "'despite' hanya diikuti noun phrase/V-ing. 'therefore' menyatakan akibat ('oleh karena itu'). 'moreover' menyatakan penambahan searah, bukan kontras.",
    translation:
      "Bus listrik memiliki biaya operasional yang rendah, sedangkan bus diesel membutuhkan perawatan mesin yang sering.",
  },
  {
    id: "pt-b2-12",
    level: "B2",
    skillFocus: "Phrasal Verbs (turn down)",
    prompt:
      "Although the job offer was generous, Putri decided to ___ it ___ because she wanted to finish her master's degree.",
    options: ["turn / down", "put / out", "bring / up", "get / over"],
    correctIndex: 0,
    explanation:
      "Rumpang 1: Dari konteks 'job offer was generous' yang berlawanan dengan 'wanted to finish her master's degree', kata kerja phrasal yang berarti 'menolak tawaran' adalah 'turn' (bagian pertama dari 'turn down'). Rumpang 2: Partikel penutupnya adalah 'down'. Perhatikan bahwa 'turn down' termasuk separable phrasal verb: ketika objeknya berupa kata ganti pendek ('it'), objek WAJIB diletakkan di tengah di antara verb dan partikel ('turn it down', bukan 'turn down it').",
    keyRule: "Separable Phrasal Verb: verb + pronoun (it/them) + particle (turn it down)",
    distractorNote:
      "'put out' berarti memadamkan api/rokok, 'bring up' berarti mengungkit topik atau membesarkan anak, dan 'get over' berarti pulih dari sakit/kekecewaan (selain itu 'get over' tidak bisa dipisah oleh objek 'it').",
    translation:
      "Meskipun tawaran pekerjaan itu menggiurkan, Putri memutuskan untuk menolaknya karena ia ingin menyelesaikan gelar magisternya.",
  },
  {
    id: "pt-b2-13",
    level: "B2",
    skillFocus: "Subject-Verb Agreement (Prepositional Phrases)",
    prompt:
      "The quality of the recent customer surveys ___ improved dramatically this quarter.",
    options: ["have", "has", "are", "were"],
    correctIndex: 1,
    explanation:
      "Jangan terkecoh kata jamak 'surveys' yang berada tepat sebelum rumpang. Frasa 'of the recent customer surveys' hanyalah keterangan penjelas; subjek inti kalimat adalah kata tunggal tak terhitung 'The quality', sehingga kata bantunya wajib tunggal ('has').",
    keyRule: "S (tunggal) + [of + noun jamak] + verb tunggal (has/is/V-s)",
    distractorNote:
      "'have', 'are', dan 'were' adalah kata bantu jamak. Selain itu 'are/were' juga tidak membentuk struktur aktif yang pas dengan 'improved dramatically'.",
    translation:
      "Kualitas survei pelanggan terbaru telah meningkat drastis pada kuartal ini.",
  },
  {
    id: "pt-b2-14",
    level: "B2",
    skillFocus: "Non-defining Relative Clause",
    prompt:
      "Bandung, ___ is famous for its cool highland weather, attracts many weekend visitors.",
    options: ["that", "which", "where", "who"],
    correctIndex: 1,
    explanation:
      "Informasi di dalam apitan dua koma adalah keterangan tambahan (non-defining relative clause). Di sini Bandung berfungsi sebagai benda/tempat yang menjadi subjek kata kerja 'is famous', sehingga relative pronoun yang benar adalah 'which'.",
    keyRule: "Non-defining clause (setelah koma): pakai which / who, JANGAN pakai that",
    distractorNote:
      "Kata 'that' dilarang keras dalam non-defining clause yang dipisahkan tanda koma. 'where' tidak bisa menjadi subjek dari 'is famous'. 'who' hanya dipakai untuk manusia.",
    translation:
      "Bandung, yang terkenal dengan cuaca dataran tingginya yang sejuk, menarik banyak pengunjung di akhir pekan.",
  },
  {
    id: "pt-b2-15",
    level: "B2",
    skillFocus: "Parallel Structure",
    prompt:
      "Good leadership requires clear communication, decisive action, and ___ to feedback.",
    options: ["to listen openly", "openness", "listen openly", "being openly"],
    correctIndex: 1,
    explanation:
      "Kalimat mendaftar tiga hal yang dihubungkan oleh 'and'. Dua item pertama adalah frasa kata benda ('clear communication' dan 'decisive action'), sehingga item ketiga wajib setara berupa kata benda pula: 'openness'.",
    keyRule: "Parallel Structure: Noun phrase, Noun phrase, and Noun phrase",
    distractorNote:
      "'to listen openly' (infinitive) dan 'listen openly' (V1) merusak kesejajaran bentuk kata. 'being openly' salah secara tata bahasa karena kata sifat 'open' bukan adverb 'openly'.",
    translation:
      "Kepemimpinan yang baik menuntut komunikasi yang jelas, tindakan yang tegas, dan keterbukaan terhadap masukan.",
  },
  {
    id: "pt-b2-16",
    level: "B2",
    skillFocus: "Collocation (pose a challenge)",
    prompt:
      "Rapid urbanization can ___ serious challenges for municipal water supplies.",
    options: ["pose", "do", "make", "tell"],
    correctIndex: 0,
    explanation:
      "Dalam ragam bahasa Inggris akademik dan profesional, kata kerja kolokasi standar yang berpasangan dengan 'challenges', 'risks', atau 'threats' adalah 'pose' (menimbulkan/menghadirkan tantangan).",
    keyRule: "Academic Collocation: pose a challenge / pose a risk / pose a threat",
    distractorNote:
      "'do', 'make', dan 'tell' tidak berkolokasi secara alami maupun formal dengan 'serious challenges'.",
    translation:
      "Urbanisasi yang pesat dapat menimbulkan tantangan serius bagi pasokan air perkotaan.",
  },
  {
    id: "pt-b2-17",
    level: "B2",
    skillFocus: "Modals of Past Possibility (couldn't have)",
    prompt:
      "Rendra couldn't ___ the confidential file; he didn't even have server access.",
    options: ["delete", "have deleted", "be deleting", "deleted"],
    correctIndex: 1,
    explanation:
      "Bukti kalimat kedua ('didn't even have server access') menegaskan ketidakmungkinan suatu kejadian di masa lalu. Gunakan modal deduksi negatif lampau: 'couldn't have + V3' -> 'couldn't have deleted'.",
    keyRule: "Mustahil terjadi di masa lalu: couldn't / can't + have + V3",
    distractorNote:
      "'delete' hanya bermakna kemampuan masa kini. 'be deleting' salah konteks waktu lampau. 'deleted' langsung setelah modal melanggar aturan tata bahasa.",
    translation:
      "Rendra tidak mungkin menghapus berkas rahasia itu; ia bahkan tidak memiliki akses ke server.",
  },
  {
    id: "pt-b2-18",
    level: "B2",
    skillFocus: "Preposition Collocations (accustomed to)",
    prompt:
      "New remote employees quickly become accustomed ___ asynchronous updates.",
    options: ["with", "to", "for", "about"],
    correctIndex: 1,
    explanation:
      "Kata sifat 'accustomed' (terbiasa) selalu berpasangan tetap dengan preposisi 'to', bukan 'with' (walau dalam bahasa Indonesia kita mengatakan 'terbiasa dengan').",
    keyRule: "Collocation tetap: accustomed to + noun / V-ing",
    distractorNote:
      "'with', 'for', dan 'about' adalah preposisi yang tidak baku jika mengikuti kata 'accustomed'.",
    translation:
      "Karyawan jarak jauh yang baru dengan cepat terbiasa dengan pembaruan kerja asinkron.",
  },
  {
    id: "pt-b2-19",
    level: "B2",
    skillFocus: "In Case vs If",
    prompt:
      "Take a printed copy of your boarding pass ___ your phone battery runs out.",
    options: ["in case", "unless", "provided", "whether"],
    correctIndex: 0,
    explanation:
      "Tindakan membawa cetakan boarding pass dilakukan lebih dulu sebagai langkah pencegahan sebelum baterai habis. Frasa konjungsi untuk makna 'berjaga-jaga apabila' adalah 'in case'.",
    keyRule: "Tindakan pencegahan: A + in case + B (berjaga-jaga jika B terjadi)",
    distractorNote:
      "'unless' ('kecuali jika'), 'provided' ('asalkan'), dan 'whether' ('apakah') tidak menyatakan maksud persiapan antisipatif.",
    translation:
      "Bawalah salinan cetak boarding pass Anda untuk berjaga-jaga jika baterai ponsel Anda habis.",
  },
  {
    id: "pt-b2-20",
    level: "B2",
    skillFocus: "Academic Vocabulary (feasible)",
    prompt:
      "After reviewing the costs, the committee agreed that building a solar microgrid was economically ___.",
    options: ["feasible", "fragile", "hesitant", "negligible"],
    correctIndex: 0,
    explanation:
      "Komite telah meninjau rincian biaya lalu sepakat proyek tersebut memungkinkan secara ekonomi. Kata sifat akademik yang bermakna 'layak / dapat diwujudkan secara praktis' adalah 'feasible'.",
    keyRule: "economically feasible = layak / realistis secara ekonomi",
    distractorNote:
      "'fragile' berarti rapuh, 'hesitant' berarti ragu-ragu (biasanya untuk sikap orang), dan 'negligible' berarti sangat kecil sehingga bisa diabaikan.",
    translation:
      "Setelah meninjau biayanya, komite sepakat bahwa pembangunan jaringan mikro tenaga surya itu layak secara ekonomi.",
  },
];
