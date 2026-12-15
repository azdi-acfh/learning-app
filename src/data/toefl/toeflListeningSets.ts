import type { ToeflListeningSet } from "@/types/toefl";

export const TOEFL_LISTENING_SETS: ToeflListeningSet[] = [
  {
    id: "toefl-listening-short-dialogues",
    title: "Campus Decisions and Everyday Idioms",
    format: "short_dialogue",
    contextLabel: "TOEFL ITP Part A · Dialog Singkat Kampus",
    level: "B2",
    answerTimeSeconds: 180,
    transcript: [
      {
        speaker: "Woman (Exchange 1)",
        english:
          "Are you still planning to drive up to the mountain observatory tonight?",
        indonesian:
          "Apakah kamu masih berencana menyetir ke observatorium gunung malam ini?",
      },
      {
        speaker: "Man (Exchange 1)",
        english:
          "With that freezing rain advisory on the radio, I wouldn't count on it.",
        indonesian:
          "Dengan peringatan hujan es di radio barusan, sepertinya tidak jadi.",
      },
      {
        speaker: "Man (Exchange 2)",
        english:
          "Did Professor Lin approve your request for an extra week on the lab report?",
        indonesian:
          "Apakah Profesor Lin menyetujui permintaanmu untuk tambahan satu minggu pada laporan lab?",
      },
      {
        speaker: "Woman (Exchange 2)",
        english:
          "Only if I submit the preliminary graphs before five o'clock tomorrow.",
        indonesian:
          "Hanya jika saya mengumpulkan grafik awalnya sebelum jam lima besok.",
      },
      {
        speaker: "Woman (Exchange 3)",
        english:
          "I heard the student bookstore already ran out of the chemistry workbook.",
        indonesian:
          "Saya dengar toko buku mahasiswa sudah kehabisan buku kerja kimia.",
      },
      {
        speaker: "Man (Exchange 3)",
        english:
          "Actually, they just unpacked a second shipment behind the counter.",
        indonesian:
          "Sebenarnya, mereka baru saja membongkar kiriman kedua di belakang kasir.",
      },
      {
        speaker: "Man (Exchange 4)",
        english:
          "Do you mind if I rehearse my presentation slides out loud in here?",
        indonesian:
          "Apakah kamu keberatan kalau saya latihan membacakan slide presentasi dengan suara keras di sini?",
      },
      {
        speaker: "Woman (Exchange 4)",
        english:
          "Go right ahead—I finished my final problem set ten minutes ago.",
        indonesian:
          "Silakan saja—saya sudah menyelesaikan set soal terakhir saya sepuluh menit yang lalu.",
      },
    ],
    questions: [
      {
        id: "sd-q1",
        type: "inference",
        prompt: "In Exchange 1, what does the man imply about the trip?",
        options: [
          "He already reserved a cabin near the mountain observatory.",
          "He will probably cancel the drive because of the weather.",
          "He prefers listening to the radio while driving in heavy rain.",
          "He plans to leave earlier so he arrives before dark.",
        ],
        correctIndex: 1,
        explanation:
          'Ungkapan idiomatis "I wouldn\'t count on it" setelah mendengar peringatan hujan es menandakan dia kemungkinan besar membatalkan perjalanan.',
      },
      {
        id: "sd-q2",
        type: "detail",
        prompt:
          "In Exchange 2, what must the woman do to receive the extension?",
        options: [
          "Rewrite the entire lab report with a different partner.",
          "Attend Professor Lin's morning lecture next week.",
          "Turn in her preliminary graphs by five tomorrow.",
          "Wait until Professor Lin finishes grading other sections.",
        ],
        correctIndex: 2,
        explanation:
          'Perempuan itu berkata syarat perpanjangan waktu adalah "submit the preliminary graphs before five o\'clock tomorrow".',
      },
      {
        id: "sd-q3",
        type: "function",
        prompt:
          "In Exchange 3, why does the man mention the second shipment?",
        options: [
          "To correct the woman's assumption that no workbooks remain",
          "To complain that bookstore deliveries are always delayed",
          "To ask the woman to help him unpack boxes behind the counter",
          "To remind her that chemistry exams start next Friday",
        ],
        correctIndex: 0,
        explanation:
          'Kata "Actually" menandai koreksi atas anggapan si perempuan bahwa stok buku sudah habis; ternyata kiriman kedua baru saja datang.',
      },
      {
        id: "sd-q4",
        type: "speaker_attitude",
        prompt:
          "In Exchange 4, how does the woman feel about the man practicing out loud?",
        options: [
          "Annoyed because she still needs silence to study",
          "Completely willing because she has finished her work",
          "Confused about which slides he wants to rehearse",
          "Concerned that other students might complain",
        ],
        correctIndex: 1,
        explanation:
          '"Go right ahead" disertai alasan bahwa ia sudah selesai mengerjakan tugas menandakan ia mengizinkan dengan senang hati.',
      },
    ],
  },
  {
    id: "toefl-listening-library-archive",
    title: "Requesting Access to Rare Library Archives",
    format: "campus_conversation",
    contextLabel: "Campus Conversation · Layanan Arsip Perpustakaan",
    level: "B2",
    answerTimeSeconds: 210,
    transcript: [
      {
        speaker: "Student",
        english:
          "Excuse me. I'm writing my senior paper on nineteenth-century maritime maps, and the online catalog says two atlases are held here in Special Collections.",
        indonesian:
          "Permisi. Saya sedang menulis makalah akhir tentang peta maritim abad kesembilan belas, dan katalog daring menyebut dua atlas disimpan di Koleksi Khusus ini.",
      },
      {
        speaker: "Librarian",
        english:
          "Welcome to the archive desk. Yes, our rare maps are kept in a climate-controlled vault rather than on the open shelves.",
        indonesian:
          "Selamat datang di meja arsip. Ya, peta langka kami disimpan di ruang penyimpanan bersuhu terkontrol, bukan di rak terbuka.",
      },
      {
        speaker: "Student",
        english:
          "Can I check them out for the weekend if I leave my student ID?",
        indonesian:
          "Apakah saya bisa meminjamnya untuk akhir pekan kalau meninggalkan kartu mahasiswa?",
      },
      {
        speaker: "Librarian",
        english:
          "I'm afraid archival materials never leave the reading room. Even faculty members have to inspect them right here at the oak tables.",
        indonesian:
          "Maaf, materi arsip tidak pernah boleh dibawa keluar dari ruang baca. Bahkan dosen pun harus memeriksanya langsung di meja kayu ek di sini.",
      },
      {
        speaker: "Student",
        english:
          "Got it—that makes sense given how fragile old paper is. Can I bring my laptop to take notes and snap a few photos with my phone?",
        indonesian:
          "Baik—masuk akal mengingat betapa rapuhnya kertas tua. Bolehkah saya membawa laptop untuk mencatat dan memotret beberapa halaman dengan ponsel?",
      },
      {
        speaker: "Librarian",
        english:
          "Laptops and pencils are totally fine, and non-flash photography is allowed for personal research. Just remember no pens, water bottles, or backpacks at the table.",
        indonesian:
          "Laptop dan pensil boleh sekali, dan foto tanpa lampu kilat diizinkan untuk riset pribadi. Ingat saja jangan bawa pulpen, botol air, atau ransel ke meja.",
      },
      {
        speaker: "Student",
        english:
          "No problem, I'll lock my bag in the hallway lockers. Should I fill out a call slip now?",
        indonesian:
          "Tidak masalah, tas saya akan saya kunci di loker lorong. Apakah saya perlu mengisi formulir pemanggilan sekarang?",
      },
      {
        speaker: "Librarian",
        english:
          "Please do. Since it takes twenty minutes to retrieve items from the vault, submitting the form now will have them ready right after you stow your bag.",
        indonesian:
          "Silakan. Karena butuh dua puluh menit mengambil barang dari ruang arsip, mengisi formulir sekarang akan membuat atlas siap tepat setelah Anda menyimpan tas.",
      },
    ],
    questions: [
      {
        id: "lib-q1",
        type: "gist_purpose",
        prompt: "Why does the student visit the Special Collections desk?",
        options: [
          "To donate nineteenth-century maps for a senior project",
          "To find out how to access two rare atlases for his paper",
          "To renew an overdue textbook he borrowed last weekend",
          "To reserve a quiet hallway locker for the semester",
        ],
        correctIndex: 1,
        explanation:
          "Mahasiswa datang karena katalog menunjukkan dua atlas maritim abad ke-19 berada di Special Collections dan ia membutuhkannya untuk makalah akhirnya.",
      },
      {
        id: "lib-q2",
        type: "detail",
        prompt:
          "Which items are permitted at the Special Collections reading tables?",
        options: [
          "Water bottles and ink pens",
          "Backpacks and flash cameras",
          "Laptops, pencils, and non-flash phone cameras",
          "Faculty briefcases and overnight bags",
        ],
        correctIndex: 2,
        explanation:
          "Pustakawan menjelaskan laptop dan pensil diizinkan, serta foto tanpa flash diperbolehkan untuk riset pribadi; pulpen, botol minum, dan ransel dilarang.",
      },
      {
        id: "lib-q3",
        type: "function",
        prompt:
          "Why does the librarian mention that faculty members also inspect maps at the oak tables?",
        options: [
          "To emphasize that the non-circulation rule applies to everyone without exception",
          "To complain that professors often damage old atlases",
          "To suggest the student ask a professor to borrow the atlas for him",
          "To point out which seats are reserved exclusively for instructors",
        ],
        correctIndex: 0,
        explanation:
          "Menyebut dosen pun harus membaca di tempat berfungsi menegaskan bahwa aturan dilarang membawa arsip keluar ruang baca berlaku ketat bagi siapa saja.",
      },
      {
        id: "lib-q4",
        type: "speaker_attitude",
        prompt:
          "How does the student react when told he cannot borrow the atlases overnight?",
        options: [
          "Frustrated that his research deadline will be ruined",
          "Understanding because he recognizes how delicate old paper is",
          "Skeptical that the vault actually contains both atlases",
          "Reluctant to leave his backpack in the hallway locker",
        ],
        correctIndex: 1,
        explanation:
          'Ia langsung berkata "Got it—that makes sense given how fragile old paper is", menunjukkan sikap mengerti dan kooperatif.',
      },
      {
        id: "lib-q5",
        type: "inference",
        prompt: "What will the student most likely do immediately next?",
        options: [
          "Fill out the call slip and put his bag in a hallway locker",
          "Return next week with written permission from his advisor",
          "Search the open shelves on the main floor for the atlases",
          "Download scanned maps from the catalog at a café",
        ],
        correctIndex: 0,
        explanation:
          "Pustakawan menganjurkan mengisi call slip sekarang supaya sambil ia mengunci tas di loker lorong, staf punya waktu 20 menit mengambil atlas dari ruang arsip.",
      },
    ],
  },
  {
    id: "toefl-listening-research-grant",
    title: "Revising a Field Research Proposal",
    format: "campus_conversation",
    contextLabel: "Campus Conversation · Konsultasi Dosen Pembimbing",
    level: "C1",
    answerTimeSeconds: 210,
    transcript: [
      {
        speaker: "Student",
        english:
          "Professor Alvarez, thanks for reading the draft of my summer grant proposal on urban pollinator corridors. Did you think the budget looked realistic?",
        indonesian:
          "Profesor Alvarez, terima kasih sudah membaca draf proposal hibah musim panas saya tentang koridor penyerbuk perkotaan. Menurut Anda apakah anggarannya terlihat realistis?",
      },
      {
        speaker: "Professor",
        english:
          "Actually, your equipment estimates are quite reasonable, Maya. My main concern isn't the funding—it's the scope of your sampling sites.",
        indonesian:
          "Sebenarnya, perkiraan peralatanmu cukup masuk akal, Maya. Kekhawatiran utama saya bukan dananya—melainkan cakupan lokasi pengambilan sampelmu.",
      },
      {
        speaker: "Student",
        english:
          "Oh? I listed twelve neighborhood parks across four districts so the data would represent the whole city.",
        indonesian:
          "Oh ya? Saya mencantumkan dua belas taman lingkungan di empat distrik agar datanya mewakili seluruh kota.",
      },
      {
        speaker: "Professor",
        english:
          "That ambition is admirable, yet with only eight weeks of summer funding, surveying twelve parks twice weekly will leave you zero margin for rainy days or specimen identification in the lab.",
        indonesian:
          "Ambisi itu patut dipuji, namun dengan pendanaan musim panas hanya delapan minggu, menyurvei dua belas taman dua kali seminggu tidak menyisakan ruang untuk hari hujan atau identifikasi spesimen di lab.",
      },
      {
        speaker: "Student",
        english:
          "Right, I hadn't factored in lab processing hours at all. Would cutting the list down to four or six high-contrast parks hurt my chances with the review committee?",
        indonesian:
          "Benar juga, saya sama sekali belum memperhitungkan jam pemrosesan di lab. Apakah memangkas daftarnya menjadi empat atau enam taman yang kontras akan menurunkan peluang saya di komite peninjau?",
      },
      {
        speaker: "Professor",
        english:
          "Quite the opposite! Grant committees favor tightly controlled designs over sprawling wish lists. Comparing three native-meadow parks against three conventional turf parks will yield cleaner statistical power.",
        indonesian:
          "Justru sebaliknya! Komite hibah lebih menyukai rancangan yang terkontrol ketat ketimbang daftar keinginan yang terlalu melebar. Membandingkan tiga taman padang rumput alami dengan tiga taman rumput konvensional akan menghasilkan kekuatan statistik yang lebih bersih.",
      },
      {
        speaker: "Student",
        english:
          "That sounds far more manageable—and the paired comparison sharpens my research question too.",
        indonesian:
          "Itu terdengar jauh lebih terkelola—dan perbandingan berpasangan itu juga mempertajam pertanyaan riset saya.",
      },
      {
        speaker: "Professor",
        english:
          "Exactly. Revise the methods table by Thursday afternoon, and I'll attach my letter of support before Friday's portal deadline.",
        indonesian:
          "Tepat. Revisi tabel metodemu sebelum Kamis sore, dan saya akan melampirkan surat dukungan saya sebelum tenggat portal hari Jumat.",
      },
    ],
    questions: [
      {
        id: "grant-q1",
        type: "gist_purpose",
        prompt:
          "Why does Maya meet with Professor Alvarez?",
        options: [
          "To request extra summer salary for hiring lab assistants",
          "To get feedback on her draft summer research grant proposal",
          "To ask for an extension beyond Friday's grant portal deadline",
          "To complain that four city districts denied park permits",
        ],
        correctIndex: 1,
        explanation:
          "Maya bertemu dosennya untuk meminta masukan atas draf proposal hibah riset musim panasnya (khususnya sempat menanyakan anggaran, lalu diarahkan pada cakupan metode).",
      },
      {
        id: "grant-q2",
        type: "detail",
        prompt:
          "Why does Professor Alvarez think surveying twelve parks twice a week is impractical?",
        options: [
          "The parks require expensive entrance fees for researchers.",
          "Eight weeks leaves no buffer for bad weather or lab identification.",
          "Pollinators only appear in suburban forests during summer.",
          "The review committee refuses proposals covering more than two districts.",
        ],
        correctIndex: 1,
        explanation:
          "Profesor Alvarez menjelaskan bahwa durasi 8 minggu tidak menyisakan waktu cadangan untuk hari hujan dan waktu identifikasi spesimen di laboratorium.",
      },
      {
        id: "grant-q3",
        type: "function",
        prompt:
          'What does the professor mean when he says, "Quite the opposite!"?',
        options: [
          "Reducing the number of parks will actually strengthen the proposal.",
          "The review committee prefers funding sports turf instead of meadows.",
          "Maya should increase her park count from twelve to twenty.",
          "Lab hours cost significantly more than field travel expenses.",
        ],
        correctIndex: 0,
        explanation:
          "Saat Maya khawatir pemangkasan lokasi akan merugikan peluangnya, Profesor menjawab 'Justru sebaliknya!' untuk menekankan bahwa desain yang fokus justru lebih disukai komite.",
      },
      {
        id: "grant-q4",
        type: "speaker_attitude",
        prompt:
          "How does Maya respond to the professor's suggestion of a paired comparison?",
        options: [
          "Hesitant because she dislikes working in conventional turf parks",
          "Discouraged that her original twelve-park plan was rejected",
          "Enthusiastic because it simplifies logistics and clarifies her focus",
          "Confused about how statistical power applies to biology",
        ],
        correctIndex: 2,
        explanation:
          'Maya mengatakan ide itu "far more manageable" sekaligus "sharpens my research question too", menandakan ia antusias dan setuju.',
      },
      {
        id: "grant-q5",
        type: "inference",
        prompt:
          "What can be inferred about Friday's submission timeline?",
        options: [
          "Maya must revise the methods table by Thursday so the professor can add his support letter in time.",
          "The professor will rewrite the entire budget section on Friday morning.",
          "Rainy weather has forced the university to postpone the portal until August.",
          "Maya has already uploaded her final proposal without a faculty letter.",
        ],
        correctIndex: 0,
        explanation:
          "Profesor meminta tabel metode direvisi sebelum Kamis sore agar ia bisa melampirkan surat dukungannya sebelum batas akhir portal pada hari Jumat.",
      },
    ],
  },
  {
    id: "toefl-listening-biomimicry-lecture",
    title: "Biomimicry in Sustainable Architecture",
    format: "academic_lecture",
    contextLabel: "Academic Lecture · Arsitektur Berkelanjutan",
    level: "C1",
    answerTimeSeconds: 240,
    transcript: [
      {
        speaker: "Professor",
        english:
          "Today we're examining biomimicry in architecture—specifically, how engineers study living organisms not merely to copy their visual shapes, but to replicate their energy-saving systems.",
        indonesian:
          "Hari ini kita membahas biomimikri dalam arsitektur—khususnya bagaimana insinyur mempelajari organisme hidup bukan sekadar meniru bentuk visualnya, melainkan mereplikasi sistem hemat energinya.",
      },
      {
        speaker: "Professor",
        english:
          "A classic case is the Eastgate Centre in Harare, Zimbabwe. Outside daytime temperatures routinely soar above thirty-five degrees Celsius, yet the massive concrete office complex operates without conventional air conditioning.",
        indonesian:
          "Kasus klasiknya adalah Eastgate Centre di Harare, Zimbabwe. Suhu luar siang hari rutin menembus tiga puluh lima derajat Celsius, tetapi kompleks perkantoran beton besar ini beroperasi tanpa AC konvensional.",
      },
      {
        speaker: "Professor",
        english:
          "Architect Mick Pearce drew inspiration from the mounds built by Macrotermes michaelseni termites. Contrary to popular belief, termites don't sleep inside the tall mud chimneys themselves; rather, they cultivate underground fungus gardens that require a steady thirty degrees Celsius.",
        indonesian:
          "Arsitek Mick Pearce terinspirasi oleh gundukan yang dibangun rayap Macrotermes michaelseni. Berlawanan dengan anggapan umum, rayap tidak tinggal di cerobong lumpur tingginya; melainkan membudidayakan kebun jamur bawah tanah yang butuh suhu stabil tiga puluh derajat Celsius.",
      },
      {
        speaker: "Professor",
        english:
          "To keep that subterranean garden from overheating, the mound relies on a porous network of vents and chimneys that harness natural convection and external wind pressure to draw warm metabolic air upward and pull cooler night air in.",
        indonesian:
          "Agar kebun bawah tanah itu tidak terlalu panas, gundukan memanfaatkan jaringan ventilasi berpori dan cerobong yang memakai konveksi alami serta tekanan angin luar untuk menarik udara hangat ke atas dan memasukkan udara malam yang lebih sejuk.",
      },
      {
        speaker: "Student",
        english:
          "Wait—concrete buildings don't have living fungus producing heat inside. How does the Eastgate Centre mimic the mound if the heat source is completely different?",
        indonesian:
          "Tunggu—gedung beton tidak punya jamur hidup yang menghasilkan panas di dalam. Bagaimana Eastgate Centre meniru gundukan jika sumber panasnya sama sekali berbeda?",
      },
      {
        speaker: "Professor",
        english:
          "Great question. In an office building, computers, lighting, and hundreds of occupants supply that internal heat, while sunlit concrete absorbs warmth during the afternoon. At night, low-power fans pull cool night air across the hollow concrete floor slabs, flushing stored daytime heat out through forty-eight rooftop stacks.",
        indonesian:
          "Pertanyaan bagus. Di gedung kantor, komputer, lampu, dan ratusan penghuni menjadi sumber panas internal, sementara beton menyerap panas siang hari. Pada malam hari, kipas berdaya rendah menarik udara malam sejuk melewati pelat lantai berongga untuk membuang panas tersimpan melalui empat puluh delapan cerobong atap.",
      },
      {
        speaker: "Professor",
        english:
          "Notice that Eastgate isn't purely passive—it still uses small fans rather than zero electricity. Nevertheless, it consumes roughly thirty-five percent less energy than comparable air-conditioned towers in the same city.",
        indonesian:
          "Perhatikan bahwa Eastgate tidak sepenuhnya pasif—gedung ini tetap memakai kipas kecil, bukan nol listrik. Namun, konsumsinya sekitar tiga puluh lima persen lebih hemat energi dibanding gedung ber-AC sejenis di kota yang sama.",
      },
      {
        speaker: "Professor",
        english:
          "This illustrates why biomimicry differs from simple ornament: curving a roof like a seashell looks poetic, whereas transferring a thermal regulation principle transforms building performance.",
        indonesian:
          "Hal ini menggambarkan mengapa biomimikri berbeda dari ornamen semata: melengkungkan atap seperti cangkang kerang memang puitis, tetapi mentransfer prinsip regulasi termal benar-benar mengubah kinerja bangunan.",
      },
    ],
    questions: [
      {
        id: "bio-q1",
        type: "gist_purpose",
        prompt: "What is the main subject of the lecture?",
        options: [
          "The dietary habits of African fungus-farming termites",
          "Why concrete absorbs more heat than steel in desert cities",
          "How architectural design adapts biological thermal systems rather than visual forms",
          "Comparing passive seashell roofs across Southern Africa",
        ],
        correctIndex: 2,
        explanation:
          "Dosen membuka dan menutup kuliah dengan perbedaan inti antara meniru bentuk visual dan mentransfer prinsip sistem biologis (contoh kasus ventilasi gundukan rayap pada Eastgate Centre).",
      },
      {
        id: "bio-q2",
        type: "detail",
        prompt:
          "According to the professor, why must termites regulate temperature inside their mounds?",
        options: [
          "To protect their delicate mud chimneys from heavy tropical rain",
          "To keep underground fungus gardens near a steady 30 degrees Celsius",
          "To freeze invading insects entering through rooftop vents",
          "To trap daytime heat so concrete chambers stay warm at dawn",
        ],
        correctIndex: 1,
        explanation:
          "Dosen menjelaskan bahwa rayap membudidayakan kebun jamur bawah tanah yang membutuhkan suhu stabil sekitar 30 derajat Celsius.",
      },
      {
        id: "bio-q3",
        type: "function",
        prompt:
          "Why does the student ask about living fungus inside concrete buildings?",
        options: [
          "To clarify how an office tower replicates the biological heat cycle without fungus",
          "To argue that Mick Pearce should have grown plants inside the basement",
          "To suggest that office computers consume less power than fungus gardens",
          "To ask whether termites damaged the Eastgate Centre floor slabs",
        ],
        correctIndex: 0,
        explanation:
          "Mahasiswa menanyakan kesenjangan analogi karena gedung kantor tidak memiliki jamur — sehingga dosen dapat menjelaskan penggantinya (panas dari komputer, lampu, penghuni, dan beton).",
      },
      {
        id: "bio-q4",
        type: "speaker_attitude",
        prompt:
          "What is the professor's attitude toward Eastgate Centre's use of small electric fans?",
        options: [
          "Disappointed that the building failed to achieve zero electricity usage",
          "Pragmatic, noting that it still achieves around 35% energy savings",
          "Doubtful that rooftop stacks actually release nighttime heat",
          "Convinced that conventional air conditioning is cheaper in Harare",
        ],
        correctIndex: 1,
        explanation:
          'Dosen bersikap realistis/pragmatis: meski tidak murni tanpa listrik, sistem tersebut tetap menghemat sekitar 35% energi dibanding menara ber-AC konvensional ("Nevertheless, it consumes roughly thirty-five percent less energy...").',
      },
      {
        id: "bio-q5",
        type: "inference",
        prompt:
          "How would the professor most likely classify a stadium built purely to look like a bird's nest without using bird nest insulation principles?",
        options: [
          "As true functional biomimicry",
          "As visual ornament rather than biomimetic engineering",
          "As an energy-positive convection structure",
          "As a direct improvement over the Eastgate Centre",
        ],
        correctIndex: 1,
        explanation:
          "Di segmen penutup, dosen membedakan atap melengkung seperti cangkang kerang yang hanya bersifat puitis/ornamen visual dengan transfer prinsip kerja fungsional.",
      },
    ],
  },
];
