import type { WritingTask } from "@/types/learning";

export const WRITING_TASKS: WritingTask[] = [
  {
    id: "writing-1-complete",
    order: 1,
    title: "1. Melengkapi Kalimat Dasar",
    level: "Pre-A1",
    mode: "guided_closed",
    estimatedMinutes: 6,
    instruction:
      "Lengkapi setiap kalimat dengan satu kata bahasa Inggris yang tepat sesuai konteks.",
    targetDescription: "3 kalimat isian tertutup dengan pemeriksaan kunci jawaban otomatis.",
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
    sampleAnswer: "Hello, my name is Budi. I am a new student. Thank you for your help.",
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
    title: "2. Menyusun Kata Menjadi Kalimat",
    level: "Pre-A1",
    mode: "guided_closed",
    estimatedMinutes: 8,
    instruction:
      "Susun kata-kata acak berikut menjadi kalimat bahasa Inggris yang benar. Awali dengan huruf kapital dan akhiri dengan tanda titik.",
    targetDescription: "3 latihan menyusun kalimat dengan pola S + V + O.",
    closedItems: [
      {
        id: "w2-1",
        prompt: "Susun: every day / English / study / I",
        hint: "Mulai dengan subjek 'I'.",
        acceptedAnswers: ["I study English every day.", "I study English every day"],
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
    sampleAnswer: "I study English every day. She is my teacher. We drink tea in the morning.",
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
    title: "3. Menulis Kalimat Sederhana",
    level: "Pre-A1",
    mode: "open_prompt",
    estimatedMinutes: 8,
    instruction:
      "Tulis 3 kalimat sederhana tentang diri Anda sendiri: (1) nama Anda, (2) kota asal atau tempat tinggal Anda, dan (3) satu hal yang Anda sukai.",
    targetDescription: "Minimal 12 kata (sekitar 3 kalimat pendek). Draft dapat disimpan dan direvisi.",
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
    title: "4. Menulis Paragraf Pendek",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 10,
    instruction:
      "Tulis satu paragraf pendek (4–5 kalimat) tentang rutinitas pagi Anda. Sebutkan jam bangun, sarapan, dan aktivitas setelahnya.",
    targetDescription: "Minimal 25 kata dalam satu paragraf padu.",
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
    title: "5. Menulis Jurnal Harian",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 10,
    instruction:
      "Tulis catatan jurnal singkat tentang hari ini: bagaimana perasaan Anda, satu kegiatan yang sudah Anda lakukan, dan rencana Anda malam ini.",
    targetDescription: "Minimal 25 kata. Anda dapat kembali dan merevisi jurnal kapan saja.",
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
    title: "6. Menulis Email Sederhana",
    level: "A1",
    mode: "open_prompt",
    estimatedMinutes: 12,
    instruction:
      "Tulis email singkat kepada teman atau rekan belajar bahasa Inggris untuk memperkenalkan diri dan mengajak belajar bersama akhir pekan ini.",
    targetDescription: "Minimal 30 kata lengkap dengan sapaan pembuka, isi singkat, dan penutup.",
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
    title: "7. Cerita Pengalaman Akhir Pekan",
    level: "A2",
    mode: "open_prompt",
    estimatedMinutes: 12,
    instruction:
      "Ceritakan satu pengalaman akhir pekan atau perjalanan singkat yang pernah Anda lakukan menggunakan bentuk lampau (Simple Past) dan kata hubung urutan (First, Then, Finally).",
    targetDescription: "Minimal 40 kata dengan urutan kejadian yang jelas.",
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
    title: "8. Email Permintaan & Kolaborasi",
    level: "B1",
    mode: "open_prompt",
    estimatedMinutes: 14,
    instruction:
      "Tulis email profesional kepada rekan kerja atau pembimbing untuk meminta masukan (feedback) atas dokumen Anda sebelum batas waktu hari Jumat.",
    targetDescription: "Minimal 50 kata dengan nada sopan dan profesional.",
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
    title: "9. Paragraf Opini & Sanggahan",
    level: "B2",
    mode: "open_prompt",
    estimatedMinutes: 16,
    instruction:
      "Tulis paragraf argumentatif singkat mengenai apakah belajar mandiri 30 menit setiap hari lebih efektif daripada belajar intensif hanya di akhir pekan. Sertakan minimal satu idiom atau kata hubung kontras ('although', 'nevertheless').",
    targetDescription: "Minimal 65 kata yang memuat klaim, bukti, dan sanggahan.",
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
    title: "10. Ringkasan Analitis (Academic / C1)",
    level: "C1",
    mode: "open_prompt",
    estimatedMinutes: 18,
    instruction:
      "Tulis analisis singkat mengenai tantangan penerapan alat digital dalam pendidikan serta langkah pragmatis untuk memitigasi risikonya. Gunakan hedging dan kosakata C1.",
    targetDescription: "Minimal 80 kata dengan nada objektif dan terstruktur.",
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
    title: "11. Sintesis Editorial & Presisi Gaya (C2)",
    level: "C2",
    mode: "open_prompt",
    estimatedMinutes: 20,
    instruction:
      "Tulis paragraf editorial bernuansa C2 yang membandingkan kejelasan bahasa dengan penggunaan jargon kompleks. Terapkan minimal satu struktur inversi/konsesi formal serta diksi presisi C2.",
    targetDescription: "Minimal 90 kata dengan keseimbangan retoris dan kejelasan makna.",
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
