import type { WritingTask } from "@/types/learning";

export const WRITING_TASKS: WritingTask[] = [
  {
    id: "writing-1-complete",
    order: 1,
    title: "Melengkapi Kalimat Dasar",
    level: "Pre-A1",
    mode: "guided_closed",
    estimatedMinutes: 6,
    instruction:
      "Lengkapi setiap kalimat dengan satu kata bahasa Inggris yang tepat sesuai konteks.",
    targetDescription:
      "3 kalimat isian tertutup dengan pemeriksaan kunci jawaban otomatis.",
    grammarFocus: "To be (am / is) & kosakata perkenalan dasar",
    structureSteps: [
      "Perhatikan subjek kalimat sebelum memilih kata (I + am, my name + is).",
      "Baca ulang kalimat secara utuh untuk memastikan maknanya masuk akal.",
    ],
    usefulPhrases: [
      { english: "My name is...", indonesian: "Nama saya adalah..." },
      { english: "I am a student.", indonesian: "Saya seorang siswa." },
      { english: "Thank you for your help.", indonesian: "Terima kasih atas bantuanmu." },
    ],
    targetKeywords: ["name", "am", "help"],
    closedItems: [
      {
        id: "w1-1",
        prompt: "Hello, my ___ is Budi.",
        hint: "Kata bahasa Inggris untuk 'nama'.",
        acceptedAnswers: ["name"],
        explanation: "Pola perkenalan dasar adalah 'My name is [Nama]'.",
      },
      {
        id: "w1-2",
        prompt: "I ___ a new student.",
        hint: "Pasangan to be untuk subjek 'I'.",
        acceptedAnswers: ["am"],
        explanation: "Subjek 'I' selalu berpasangan dengan 'am'.",
      },
      {
        id: "w1-3",
        prompt: "Thank you for your ___.",
        hint: "Kata untuk 'bantuan' (4 huruf, dimulai huruf h).",
        acceptedAnswers: ["help"],
        explanation: "'Thank you for your help' berarti terima kasih atas bantuanmu.",
      },
    ],
    sampleAnswer:
      "Hello, my name is Budi. I am a new student. Thank you for your help.",
    sampleTranslation:
      "Halo, nama saya Budi. Saya seorang siswa baru. Terima kasih atas bantuanmu.",
    selfChecklist: [
      "Setiap kata sudah dieja dengan benar.",
      "Subjek 'I' dipasangkan dengan 'am'.",
    ],
  },
  {
    id: "writing-2-word-order",
    order: 2,
    title: "Menyusun Kata Menjadi Kalimat",
    level: "Pre-A1",
    mode: "guided_closed",
    estimatedMinutes: 8,
    instruction:
      "Susun kata-kata acak berikut menjadi kalimat bahasa Inggris yang benar. Awali dengan huruf kapital dan akhiri dengan tanda titik.",
    targetDescription: "3 latihan menyusun kalimat dengan pola S + V + O.",
    grammarFocus: "Urutan kalimat dasar: Subject + Verb + Object + Time",
    structureSteps: [
      "Temukan subjek pelaku di awal kalimat (I, She, We).",
      "Pasangkan langsung dengan kata kerja atau to be (study, is, drink), baru lengkapi objek dan waktu.",
    ],
    usefulPhrases: [
      { english: "I study English every day.", indonesian: "Saya belajar bahasa Inggris setiap hari." },
      { english: "She is my teacher.", indonesian: "Dia adalah guru saya." },
    ],
    targetKeywords: ["study", "teacher", "drink", "morning"],
    closedItems: [
      {
        id: "w2-1",
        prompt: "Susun: every day / English / study / I",
        hint: "Mulai dengan subjek 'I'.",
        acceptedAnswers: [
          "I study English every day.",
          "I study English every day",
        ],
        explanation:
          "Urutan yang benar: Subject (I) + Verb (study) + Object (English) + Time (every day).",
      },
      {
        id: "w2-2",
        prompt: "Susun: my / is / teacher / She",
        hint: "Mulai dengan 'She'.",
        acceptedAnswers: ["She is my teacher.", "She is my teacher"],
        explanation: "Urutan kalimat: 'She is my teacher.'",
      },
      {
        id: "w2-3",
        prompt: "Susun: tea / morning / We / in the / drink",
        hint: "Mulai dengan 'We drink...'.",
        acceptedAnswers: [
          "We drink tea in the morning.",
          "We drink tea in the morning",
        ],
        explanation:
          "Subjek 'We' + kata kerja 'drink' + objek 'tea' + keterangan waktu 'in the morning'.",
      },
    ],
    sampleAnswer:
      "I study English every day. She is my teacher. We drink tea in the morning.",
    sampleTranslation:
      "Saya belajar bahasa Inggris setiap hari. Dia adalah guru saya. Kami minum teh di pagi hari.",
    selfChecklist: [
      "Urutan kalimat mengikuti pola Subjek + Kata Kerja + Objek.",
      "Huruf kapital digunakan di awal kalimat dan kata 'I'.",
    ],
  },
  {
    id: "writing-3-simple-sentences",
    order: 3,
    title: "Menulis Kalimat Sederhana",
    level: "Pre-A1",
    mode: "open_prompt",
    estimatedMinutes: 8,
    instruction:
      "Tulis 3 kalimat sederhana tentang diri Anda sendiri: (1) nama Anda, (2) kota asal atau tempat tinggal Anda, dan (3) satu hal yang Anda sukai.",
    targetDescription:
      "Minimal 12 kata (sekitar 3 kalimat pendek). Draft dapat disimpan dan direvisi.",
    grammarFocus: "Simple Present (My name is / I live in / I like + V-ing)",
    structureSteps: [
      "Kalimat 1: Sapa dan perkenalkan nama Anda.",
      "Kalimat 2: Sebutkan kota tempat tinggal atau asal Anda.",
      "Kalimat 3: Ceritakan satu hobi atau hal yang Anda sukai.",
    ],
    usefulPhrases: [
      { english: "Hello, my name is...", indonesian: "Halo, nama saya..." },
      { english: "I live in...", indonesian: "Saya tinggal di..." },
      { english: "I like reading books.", indonesian: "Saya suka membaca buku." },
    ],
    targetKeywords: ["name", "live", "like"],
    minWords: 12,
    sampleAnswer:
      "Hello, my name is Adi. I live in Semarang. I like reading books and drinking coffee.",
    sampleTranslation:
      "Halo, nama saya Adi. Saya tinggal di Semarang. Saya suka membaca buku dan minum kopi.",
    selfChecklist: [
      "Menyebutkan nama menggunakan 'My name is...' atau 'I am...'.",
      "Setiap kalimat diawali huruf kapital dan diakhiri tanda titik.",
      "Kata 'I' selalu ditulis dengan huruf kapital.",
    ],
  },
  {
    id: "writing-4-short-paragraph",
    order: 4,
    title: "Menulis Paragraf Pendek",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 10,
    instruction:
      "Tulis satu paragraf pendek (4–5 kalimat) tentang rutinitas pagi Anda. Sebutkan jam bangun, sarapan, dan aktivitas setelahnya.",
    targetDescription: "Minimal 25 kata dalam satu paragraf padu.",
    grammarFocus:
      "Simple Present + Time Markers (at six o'clock, first, after breakfast)",
    structureSteps: [
      "Pembuka: Sebutkan jam bangun pagi kebiasaan Anda.",
      "Isi: Jelaskan aktivitas pagi dan menu/jam sarapan Anda.",
      "Penutup: Ceritakan persiapan kerja, sekolah, atau belajar setelah sarapan.",
    ],
    usefulPhrases: [
      { english: "I usually wake up at...", indonesian: "Saya biasanya bangun pada..." },
      { english: "First, I wash my face.", indonesian: "Pertama, saya mencuci muka." },
      { english: "After breakfast, I...", indonesian: "Setelah sarapan, saya..." },
    ],
    targetKeywords: ["usually", "morning", "breakfast", "after"],
    minWords: 25,
    sampleAnswer:
      "I usually wake up at six o'clock in the morning. First, I wash my face and drink a glass of water. At seven o'clock, I eat breakfast with rice and eggs. After breakfast, I get ready for work and study English for twenty minutes.",
    sampleTranslation:
      "Saya biasanya bangun pukul enam pagi. Pertama, saya mencuci muka dan minum segelas air. Pada pukul tujuh, saya sarapan nasi dan telur. Setelah sarapan, saya bersiap bekerja dan belajar bahasa Inggris selama dua puluh menit.",
    selfChecklist: [
      "Menggunakan Present Simple (wake up, eat, drink, study).",
      "Menyebutkan minimal dua keterangan waktu (at 6 a.m., in the morning, after breakfast).",
      "Kalimat saling terhubung dalam satu topik rutinitas pagi.",
    ],
  },
  {
    id: "writing-5-daily-journal",
    order: 5,
    title: "Menulis Jurnal Harian",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 10,
    instruction:
      "Tulis catatan jurnal singkat tentang hari ini: bagaimana perasaan Anda, satu kegiatan yang sudah Anda lakukan, dan rencana Anda malam ini.",
    targetDescription:
      "Minimal 25 kata. Anda dapat kembali dan merevisi jurnal kapan saja.",
    grammarFocus:
      "Adjective perasaan + Simple Past (tadi pagi) + Future plan (want to / will)",
    structureSteps: [
      "Perasaan: Buka dengan kondisi atau perasaan Anda hari ini.",
      "Kilas balik: Ceritakan satu kegiatan yang sudah dikerjakan tadi pagi/siang.",
      "Rencana: Tutup dengan rencana kegiatan malam nanti atau persiapan besok.",
    ],
    usefulPhrases: [
      { english: "Today I feel happy and...", indonesian: "Hari ini saya merasa senang dan..." },
      { english: "This morning, I practiced...", indonesian: "Tadi pagi, saya berlatih..." },
      { english: "Tonight, I want to...", indonesian: "Malam ini, saya ingin..." },
    ],
    targetKeywords: ["today", "feel", "morning", "tonight"],
    minWords: 25,
    sampleAnswer:
      "Today I feel happy and motivated. This morning, I practiced twenty English words and listened to a short dialogue. Tonight, I want to review my notes and rest early so I am ready for tomorrow.",
    sampleTranslation:
      "Hari ini saya merasa senang dan bersemangat. Tadi pagi saya berlatih dua puluh kata bahasa Inggris dan mendengarkan dialog singkat. Malam ini saya ingin mengulas catatan dan beristirahat lebih awal agar siap untuk besok.",
    selfChecklist: [
      "Menuliskan perasaan hari ini dengan kata sifat (happy, tired, excited, calm).",
      "Menceritakan minimal satu aktivitas yang sudah dilakukan dan satu rencana.",
      "Penggunaan tanda baca titik dan koma sudah rapi.",
    ],
  },
  {
    id: "writing-6-simple-email",
    order: 6,
    title: "Menulis Email Sederhana",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 12,
    instruction:
      "Tulis email singkat kepada teman atau rekan belajar bahasa Inggris untuk memperkenalkan diri dan mengajak belajar bersama akhir pekan ini.",
    targetDescription:
      "Minimal 30 kata lengkap dengan sapaan pembuka, isi singkat, dan penutup.",
    grammarFocus:
      "Struktur Email Ramah + Polite Invitation (Would you like to...?)",
    structureSteps: [
      "Sapaan pembuka: Gunakan 'Hi [Nama],' atau 'Hello [Nama],'.",
      "Isi: Perkenalkan diri singkat, kebiasaan belajar Anda, lalu ajak berlatih.",
      "Penutup: Akhiri dengan 'Best regards,' atau 'See you,' lalu nama Anda.",
    ],
    usefulPhrases: [
      { english: "Hi Maya,", indonesian: "Hai Maya," },
      { english: "Would you like to practice together?", indonesian: "Mau berlatih bersama?" },
      { english: "Best regards,", indonesian: "Salam hangat," },
    ],
    targetKeywords: ["practice", "would you like", "regards"],
    minWords: 30,
    sampleAnswer:
      "Hi Maya,\n\nMy name is Rina, and I am a beginner English learner from Yogyakarta. I practice English for thirty minutes every day. Would you like to practice speaking together this Saturday morning?\n\nBest regards,\nRina",
    sampleTranslation:
      "Hai Maya, Nama saya Rina, dan saya pembelajar bahasa Inggris tingkat pemula dari Yogyakarta. Saya berlatih bahasa Inggris selama tiga puluh menit setiap hari. Apakah kamu mau berlatih berbicara bersama Sabtu pagi ini? Salam hangat, Rina.",
    selfChecklist: [
      "Memiliki sapaan pembuka (Hi / Hello / Dear [Nama]).",
      "Isi email jelas menyebutkan tujuan (berkenalan & mengajak berlatih).",
      "Memiliki salam penutup (Best regards / Thanks, diikuti nama Anda).",
    ],
  },
  {
    id: "writing-7-a2-travel-story",
    order: 7,
    title: "Cerita Pengalaman Akhir Pekan",
    level: "A2",
    mode: "open_prompt",
    estimatedMinutes: 12,
    instruction:
      "Ceritakan satu pengalaman akhir pekan atau perjalanan singkat yang pernah Anda lakukan menggunakan bentuk lampau (Simple Past) dan kata hubung urutan (First, Then, Finally).",
    targetDescription: "Minimal 40 kata dengan urutan kejadian yang jelas.",
    grammarFocus: "Simple Past Tense (V2) & Sequence Connectors",
    structureSteps: [
      "Orientasi: Kapan, ke mana, dan dengan siapa Anda pergi.",
      "Urutan aksi: Gunakan 'First,' dan 'Then,' dengan kata kerja lampau (visited, bought, saw).",
      "Penutup: Ceritakan aktivitas terakhir atau kesan perjalanan Anda.",
    ],
    usefulPhrases: [
      { english: "Last Sunday, I visited...", indonesian: "Minggu lalu, saya mengunjungi..." },
      { english: "First, we bought...", indonesian: "Pertama, kami membeli..." },
      { english: "After lunch, we went home.", indonesian: "Setelah makan siang, kami pulang." },
    ],
    targetKeywords: ["last", "first", "then", "went"],
    minWords: 40,
    sampleAnswer:
      "Last Sunday, I visited a small museum in the city center with my cousin. First, we bought tickets and checked the map. Then, we walked through the history gallery and took several photos. After lunch at an affordable cafe nearby, we went home happily.",
    sampleTranslation:
      "Minggu lalu, saya mengunjungi museum kecil di pusat kota bersama sepupu saya. Pertama, kami membeli tiket dan memeriksa peta. Lalu, kami berjalan melewati galeri sejarah dan mengambil beberapa foto. Setelah makan siang di kafe terjangkau di dekatnya, kami pulang dengan senang.",
    selfChecklist: [
      "Menggunakan kata kerja bentuk lampau (visited, bought, went, saw).",
      "Memakai kata urutan seperti 'First', 'Then', atau 'After'.",
      "Menjelaskan tempat, teman/pendamping, dan perasaan akhir.",
    ],
  },
  {
    id: "writing-8-b1-formal-request",
    order: 8,
    title: "Email Permintaan & Kolaborasi",
    level: "B1",
    mode: "open_prompt",
    estimatedMinutes: 14,
    instruction:
      "Tulis email profesional kepada rekan kerja atau pembimbing untuk meminta masukan (feedback) atas dokumen Anda sebelum batas waktu hari Jumat.",
    targetDescription: "Minimal 50 kata dengan nada sopan dan profesional.",
    grammarFocus:
      "Polite Requests (I would appreciate...) & Present Perfect",
    structureSteps: [
      "Pembuka profesional: Salam hormat ('Dear...') dan kalimat sapaan sopan.",
      "Inti permintaan: Jelaskan dokumen yang sudah selesai dan tanggal deadline-nya.",
      "Tindak lanjut & penutup: Tawarkan klarifikasi bila perlu dan tutup dengan kalimat profesional.",
    ],
    usefulPhrases: [
      { english: "I hope this message finds you well.", indonesian: "Semoga kabar Anda baik." },
      { english: "I would really appreciate your feedback.", indonesian: "Saya sangat menghargai masukan Anda." },
      { english: "I look forward to hearing from you.", indonesian: "Saya menantikan kabar dari Anda." },
    ],
    targetKeywords: ["feedback", "appreciate", "deadline", "look forward"],
    minWords: 50,
    sampleAnswer:
      "Dear Ms. Clara,\n\nI hope this message finds you well. I have finished drafting the project itinerary for next week's workshop, and I would really appreciate your feedback before Friday's deadline.\n\nIf anything needs clarification, please let me know so we can figure out the adjustments early. I look forward to hearing your thoughts.\n\nBest regards,\nAdi",
    sampleTranslation:
      "Yth. Ibu Clara, Semoga kabar Anda baik. Saya telah menyelesaikan draf jadwal proyek untuk lokakarya minggu depan, dan saya sangat menghargai masukan Anda sebelum batas waktu hari Jumat. Jika ada yang perlu diperjelas, beri tahu saya agar kita bisa menyelesaikannya sejak awal. Terima kasih, Adi.",
    selfChecklist: [
      "Memiliki salam pembuka formal/semi-formal ('Dear...').",
      "Menyebutkan tujuan email serta batas waktu dengan jelas.",
      "Menggunakan ungkapan sopan seperti 'I would appreciate...' atau 'I look forward to...'.",
    ],
  },
  {
    id: "writing-9-b2-argument-essay",
    order: 9,
    title: "Paragraf Opini & Sanggahan",
    level: "B2",
    mode: "open_prompt",
    estimatedMinutes: 16,
    instruction:
      "Tulis paragraf argumentatif singkat mengenai apakah belajar mandiri 30 menit setiap hari lebih efektif daripada belajar intensif hanya di akhir pekan. Sertakan minimal satu idiom atau kata hubung kontras ('although', 'nevertheless').",
    targetDescription:
      "Minimal 65 kata yang memuat klaim, bukti, dan sanggahan.",
    grammarFocus:
      "Concession Clauses (Although / By contrast) & Argumentation",
    structureSteps: [
      "Kalimat topik + konsesi: Akui sekilas alasan pihak lain dengan 'Although...', lalu nyatakan posisi Anda.",
      "Argumen & bukti: Bandingkan dampak retensi memori antara belajar maraton vs rutin harian.",
      "Simpulan tajam: Gunakan transisi 'Consequently' atau 'In the long run' untuk menutup argumen.",
    ],
    usefulPhrases: [
      { english: "Although ... may appear productive,", indonesian: "Meskipun ... tampak produktif," },
      { english: "By contrast, daily repetition...", indonesian: "Sebaliknya, pengulangan harian..." },
      { english: "in the long run", indonesian: "dalam jangka panjang" },
    ],
    targetKeywords: ["although", "routine", "contrast", "consequently"],
    minWords: 65,
    sampleAnswer:
      "Although weekend marathon sessions may appear productive on the surface, a consistent thirty-minute daily routine is far more sustainable in the long run. Learners who burn the midnight oil once a week often struggle to retain new vocabulary. By contrast, daily repetition keeps everyone on track without causing mental fatigue. Consequently, steady small habits hit the nail on the head for lasting language mastery.",
    sampleTranslation:
      "Meskipun sesi maraton akhir pekan tampak produktif di permukaan, rutinitas harian 30 menit jauh lebih berkelanjutan. Pembelajar yang belajar larut malam seminggu sekali sering kesulitan mengingat kosakata. Sebaliknya, pengulangan harian menjaga fokus tanpa kelelahan mental.",
    selfChecklist: [
      "Menyertakan sanggahan atau sudut pandang berlawanan ('Although...').",
      "Menghubungkan ide menggunakan transisi seperti 'By contrast' atau 'Consequently'.",
      "Menggunakan minimal satu kosakata B2/idiom secara alami.",
    ],
  },
  {
    id: "writing-10-c1-executive-summary",
    order: 10,
    title: "Ringkasan Analitis (Academic / C1)",
    level: "C1",
    mode: "open_prompt",
    estimatedMinutes: 18,
    instruction:
      "Tulis analisis singkat mengenai tantangan penerapan alat digital dalam pendidikan serta langkah pragmatis untuk memitigasi risikonya. Gunakan hedging dan kosakata C1.",
    targetDescription:
      "Minimal 80 kata dengan nada objektif dan terstruktur.",
    grammarFocus:
      "Academic Hedging (can foster, depends heavily on) & Nominalization",
    structureSteps: [
      "Konteks & tesis: Perkenalkan fenomena alat belajar digital dengan kalimat konsesif ('While...').",
      "Identifikasi risiko: Jelaskan kelemahan konsumsi pasif tanpa klaim berlebihan.",
      "Rekomendasi pragmatis & bukti: Tawarkan kerangka solusi praktis dan tutup dengan kesimpulan analitis.",
    ],
    usefulPhrases: [
      { english: "depends heavily on", indonesian: "sangat bergantung pada" },
      { english: "To mitigate these ramifications,", indonesian: "Untuk memitigasi dampak ini," },
      { english: "Independent evaluations corroborate that...", indonesian: "Evaluasi independen menguatkan bahwa..." },
    ],
    targetKeywords: ["depends", "mitigate", "pragmatic", "feedback"],
    minWords: 80,
    sampleAnswer:
      "While digital learning tools have become ubiquitous, their effectiveness depends heavily on instructional design rather than technology alone. Passive consumption can foster an illusion of competence unless paired with active recall. To mitigate these ramifications, educators should adopt a pragmatic framework that prioritizes deliberate practice and timely feedback. Independent evaluations corroborate that structured guidance, rather than sheer volume of content, yields resilient comprehension.",
    sampleTranslation:
      "Meskipun alat belajar digital kini ada di mana-mana, efektivitasnya sangat bergantung pada rancangan pembelajaran, bukan teknologi semata. Konsumsi pasif dapat memicu ilusi kompetensi kecuali dipadukan dengan latihan aktif.",
    selfChecklist: [
      "Menghindari klaim absolut yang berlebihan (menggunakan hedging seperti 'can foster', 'depends heavily on').",
      "Menggunakan minimal 3 kosakata C1 (misalnya ubiquitous, mitigate, pragmatic, corroborate).",
      "Alur argumen jelas dari identifikasi masalah ke solusi.",
    ],
  },
  {
    id: "writing-11-c2-editorial-synthesis",
    order: 11,
    title: "Sintesis Editorial & Presisi Gaya (C2)",
    level: "C2",
    mode: "open_prompt",
    estimatedMinutes: 20,
    instruction:
      "Tulis paragraf editorial bernuansa C2 yang membandingkan kejelasan bahasa dengan penggunaan jargon kompleks. Terapkan minimal satu struktur inversi/konsesi formal serta diksi presisi C2.",
    targetDescription:
      "Minimal 90 kata dengan keseimbangan retoris dan kejelasan makna.",
    grammarFocus:
      "Formal Inversion / Subjunctive ('Were writers to...', 'Adjective + though...') & Parallelism",
    structureSteps: [
      "Pembuka retoris: Buka dengan struktur konsesi formal ('Persuasive though...') yang mengontraskan jargon vs kejelasan.",
      "Kontras presisi: Gunakan paralelisme ('not in..., but in...') untuk menegaskan makna kefasihan sejati.",
      "Kondisional formal & sintesis: Terapkan 'Were writers to...' dan akhiri dengan aforisma penutup yang seimbang.",
    ],
    usefulPhrases: [
      { english: "rather than clarify intent", indonesian: "alih-alih memperjelas maksud" },
      { english: "Were writers to cultivate clarity,", indonesian: "Andaikan penulis menumbuhkan kejelasan," },
      { english: "a double-edged sword", indonesian: "pedang bermata dua" },
    ],
    targetKeywords: ["clarity", "jargon", "context", "ultimately"],
    minWords: 90,
    sampleAnswer:
      "Persuasive though specialized jargon may ostensibly appear, dense phrasing frequently serves to obfuscate rather than clarify intent. True eloquence resides not in parading obscure synonyms, but in choosing the quintessential term for each context. Were writers to take sensational complexity with a grain of salt and cultivate clarity with equanimity, public discourse would grow both richer and more accessible. Ultimately, lexical sophistication is a double-edged sword: wielded with restraint, it sharpens thought; indulged indiscriminately, it alienates the reader.",
    sampleTranslation:
      "Betapapun meyakinkannya jargon khusus di permukaan, susunan kata yang berbelit sering kali justru mengaburkan alih-alih memperjelas maksud. Kefasihan sejati terletak pada ketepatan memilih istilah yang paling pas untuk tiap konteks.",
    selfChecklist: [
      "Menerapkan struktur formal tingkat lanjut (misal 'Persuasive though...', 'Were writers to...').",
      "Memilih diksi C2 secara presisi tanpa mengorbankan keterbacaan.",
      "Menyajikan sintesis penutup yang tajam dan berimbang.",
    ],
  },
];
