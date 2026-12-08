import type { GrammarTopic } from "@/types/learning";
import { ADVANCED_GRAMMAR_TOPICS } from "@/data/grammar/advancedGrammarTopics";
import { TOEFL_GRAMMAR_BANK_PART_1 } from "@/data/grammar/toeflGrammarBankPart1";
import { TOEFL_GRAMMAR_BANK_PART_2 } from "@/data/grammar/toeflGrammarBankPart2";

const CORE_GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "alphabet-basic-expressions",
    order: 1,
    title: "Alphabet & Basic Expressions",
    level: "Pre-A1",
    estimatedMinutes: 8,
    summary:
      "Pengenalan huruf vokal/konsonan dan ungkapan sopan dasar untuk memulai percakapan.",
    learningObjective:
      "Mengenal huruf vokal (a, e, i, o, u), huruf kapital 'I', dan ungkapan dasar sehari-hari.",
    explanation:
      "Alfabet bahasa Inggris memiliki 26 huruf yang sama dengan bahasa Indonesia, terdiri dari 5 huruf vokal (a, e, i, o, u) dan 21 huruf konsonan. Dalam kalimat bahasa Inggris, kata 'I' (saya) serta huruf pertama awal kalimat selalu ditulis kapital.",
    formula: "Huruf Vokal: A, E, I, O, U | Sapaan + Nama / Ucapan Sopan",
    correctExamples: [
      {
        english: "Hello, my name is Andi.",
        indonesian: "Halo, nama saya Andi.",
      },
      {
        english: "Good morning! How are you?",
        indonesian: "Selamat pagi! Apa kabar?",
      },
      {
        english: "Thank you very much.",
        indonesian: "Terima kasih banyak.",
      },
    ],
    commonMistake: {
      wrong: "hello, i am Sari.",
      correct: "Hello, I am Sari.",
      reason:
        "Huruf pertama di awal kalimat ('Hello') dan kata ganti 'I' (saya) selalu menggunakan huruf kapital.",
    },
    exercises: [
      {
        id: "g1-q1",
        type: "multiple_choice",
        prompt: "Manakah kelompok huruf vokal (vowels) dalam bahasa Inggris?",
        options: ["a, e, i, o, u", "b, c, d, f, g", "a, e, i, y, z"],
        acceptedAnswers: ["a, e, i, o, u"],
        explanation:
          "Lima huruf vokal utama dalam bahasa Inggris adalah a, e, i, o, dan u.",
      },
      {
        id: "g1-q2",
        type: "multiple_choice",
        prompt: "Pilih penulisan kalimat yang benar:",
        options: [
          "hi, i am Budi.",
          "Hi, I am Budi.",
          "Hi, i am budi.",
        ],
        acceptedAnswers: ["Hi, I am Budi."],
        explanation:
          "Awal kalimat, kata ganti 'I', dan nama orang ('Budi') wajib diawali huruf kapital.",
      },
      {
        id: "g1-q3",
        type: "fill_blank",
        prompt: "Lengkapi balasan sopan untuk 'Thank you': You are ___.",
        acceptedAnswers: ["welcome"],
        hint: "Satu kata bahasa Inggris untuk 'sama-sama'.",
        explanation:
          "'You are welcome' adalah ungkapan sopan standar untuk membalas ucapan terima kasih.",
      },
    ],
  },
  {
    id: "subject-pronouns",
    order: 2,
    title: "Subject Pronouns",
    level: "Pre-A1",
    estimatedMinutes: 10,
    summary:
      "Kata ganti subjek (I, You, We, They, He, She, It) untuk menggantikan nama orang atau benda.",
    learningObjective:
      "Menggunakan kata ganti subjek yang tepat untuk diri sendiri, lawan bicara, orang lain, dan benda.",
    explanation:
      "Subject pronoun diletakkan sebelum kata kerja untuk menunjukkan siapa pelaku atau topik kalimat. Dalam bahasa Inggris, kata 'dia' dibedakan menjadi 'He' (laki-laki), 'She' (perempuan), dan 'It' (satu benda/hewan).",
    formula: "I (saya) | You (kamu) | We (kami) | They (mereka) | He / She / It",
    correctExamples: [
      { english: "I live in Jakarta.", indonesian: "Saya tinggal di Jakarta." },
      { english: "She is my sister.", indonesian: "Dia saudara perempuan saya." },
      { english: "They play football.", indonesian: "Mereka bermain sepak bola." },
    ],
    commonMistake: {
      wrong: "My brother is tall. She is a student.",
      correct: "My brother is tall. He is a student.",
      reason:
        "'My brother' (saudara laki-laki) digantikan dengan 'He', bukan 'She'.",
    },
    exercises: [
      {
        id: "g2-q1",
        type: "multiple_choice",
        prompt: "Kata ganti untuk 'Andi dan saya' (Andi and I) adalah:",
        options: ["They", "We", "You"],
        acceptedAnswers: ["We"],
        explanation:
          "Karena Anda ikut termasuk di dalamnya ('Andi dan saya'), kata gantinya adalah 'We' (kami/kita).",
      },
      {
        id: "g2-q2",
        type: "multiple_choice",
        prompt: "Kata ganti untuk 'dua ekor kucing' (two cats) adalah:",
        options: ["It", "He", "They"],
        acceptedAnswers: ["They"],
        explanation:
          "'It' hanya untuk satu benda/hewan. Jika lebih dari satu (jamak), gunakan 'They'.",
      },
      {
        id: "g2-q3",
        type: "fill_blank",
        prompt: "Lengkapi dengan pronoun: Rina is kind. ___ helps me every day.",
        acceptedAnswers: ["she"],
        hint: "Rina adalah satu orang perempuan.",
        explanation:
          "Karena berada di awal kalimat dan merujuk pada Rina (perempuan tunggal), gunakan 'She'.",
      },
    ],
  },
  {
    id: "to-be",
    order: 3,
    title: "To Be: am, is, are",
    level: "Pre-A1",
    estimatedMinutes: 12,
    summary:
      "Kata kerja penghubung am, is, dan are untuk menyatakan identitas, profesi, sifat, atau lokasi.",
    learningObjective:
      "Memasangkan subjek dengan 'am', 'is', atau 'are' secara akurat dalam kalimat sederhana.",
    explanation:
      "Ketika kalimat menjelaskan keadaan, sifat, nama, profesi, atau lokasi (tanpa kata kerja aksi seperti makan/lari), bahasa Inggris wajib menyertakan 'to be': 'am' untuk I, 'is' untuk He/She/It, dan 'are' untuk You/We/They.",
    formula: "I + am | He/She/It + is | You/We/They + are",
    correctExamples: [
      { english: "I am a beginner.", indonesian: "Saya seorang pemula." },
      { english: "The coffee is hot.", indonesian: "Kopinya panas." },
      { english: "We are in the classroom.", indonesian: "Kami berada di ruang kelas." },
    ],
    commonMistake: {
      wrong: "She happy today.",
      correct: "She is happy today.",
      reason:
        "Kata sifat 'happy' membutuhkan penghubung 'is' setelah subjek 'She'.",
    },
    exercises: [
      {
        id: "g3-q1",
        type: "multiple_choice",
        prompt: "Pilih kata yang tepat: 'My parents ___ at home.'",
        options: ["am", "is", "are"],
        acceptedAnswers: ["are"],
        explanation:
          "'My parents' berarti kedua orang tua (jamak = They), sehingga menggunakan 'are'.",
      },
      {
        id: "g3-q2",
        type: "fill_blank",
        prompt: "Isi bagian kosong: 'I ___ ready to study English.'",
        acceptedAnswers: ["am"],
        hint: "Pasangan to be untuk subjek 'I'.",
        explanation: "Subjek 'I' selalu berpasangan dengan 'am'.",
      },
      {
        id: "g3-q3",
        type: "fill_blank",
        prompt: "Isi bagian kosong: 'This book ___ very useful.'",
        acceptedAnswers: ["is"],
        hint: "'This book' adalah satu benda tunggal (It).",
        explanation:
          "'This book' adalah benda tunggal, sehingga menggunakan 'is'.",
      },
    ],
  },
  {
    id: "nouns-articles",
    order: 4,
    title: "Nouns & Articles (a, an, the)",
    level: "Pre-A1",
    estimatedMinutes: 12,
    summary:
      "Memahami kata benda serta perbedaan artikel 'a', 'an', dan 'the'.",
    learningObjective:
      "Memilih artikel 'a', 'an', atau 'the' yang tepat sebelum kata benda.",
    explanation:
      "Gunakan 'a' atau 'an' untuk menyebut satu benda secara umum ('sebuah'). Gunakan 'a' sebelum bunyi konsonan dan 'an' sebelum bunyi vokal (a, e, i, o, u). Gunakan 'the' jika benda yang dimaksud sudah jelas/spesifik bagi pembicara dan pendengar.",
    formula: "a + bunyi konsonan | an + bunyi vokal | the + benda spesifik",
    correctExamples: [
      { english: "I have a notebook.", indonesian: "Saya punya sebuah buku catatan." },
      { english: "She eats an orange.", indonesian: "Dia makan sebuah jeruk." },
      { english: "Please close the door.", indonesian: "Tolong tutup pintu itu." },
    ],
    commonMistake: {
      wrong: "He is a honest man. / I saw an university.",
      correct: "He is an honest man. / I saw a university.",
      reason:
        "Pemilihan 'a' atau 'an' mengikuti BUNYI awal saat diucapkan: 'honest' berbunyi 'onest' (vokal -> an), sedangkan 'university' berbunyi 'yu-niversity' (konsonan y -> a).",
    },
    exercises: [
      {
        id: "g4-q1",
        type: "multiple_choice",
        prompt: "Pilih artikel yang tepat: 'I need ___ umbrella.'",
        options: ["a", "an", "the"],
        acceptedAnswers: ["an"],
        explanation:
          "'Umbrella' diawali bunyi vokal ('am-bre-la'), jadi gunakan 'an'.",
      },
      {
        id: "g4-q2",
        type: "multiple_choice",
        prompt: "Pilih artikel yang tepat: 'She buys ___ new bag.'",
        options: ["a", "an", "two"],
        acceptedAnswers: ["a"],
        explanation:
          "'New' diawali bunyi konsonan 'n', maka menggunakan 'a' ('a new bag').",
      },
      {
        id: "g4-q3",
        type: "fill_blank",
        prompt: "Lengkapi: 'Open ___ window in your room, please.' (jendela spesifik)",
        acceptedAnswers: ["the"],
        hint: "Artikel untuk benda yang sudah spesifik/diketahui.",
        explanation:
          "'The' digunakan karena jendelanya sudah spesifik (jendela di kamar Anda).",
      },
    ],
  },
  {
    id: "singular-plural",
    order: 5,
    title: "Singular & Plural Nouns",
    level: "Pre-A1",
    estimatedMinutes: 10,
    summary:
      "Mengubah kata benda tunggal (satu) menjadi jamak (lebih dari satu).",
    learningObjective:
      "Membentuk kata benda jamak beraturan (-s / -es) dan mengenal beberapa bentuk tidak beraturan umum.",
    explanation:
      "Sebagian besar kata benda jamak cukup ditambah '-s' (book -> books). Kata berakhiran -s, -sh, -ch, -x, atau -o tertentu ditambah '-es' (bus -> buses, box -> boxes). Beberapa kata penting memiliki bentuk jamak khusus seperti child -> children dan person -> people.",
    formula: "Umum: + -s | Akhir -s/-sh/-ch/-x: + -es | Tidak beraturan: hafalkan",
    correctExamples: [
      { english: "one pen -> three pens", indonesian: "satu pulpen -> tiga pulpen" },
      { english: "one box -> two boxes", indonesian: "satu kotak -> dua kotak" },
      { english: "one child -> many children", indonesian: "satu anak -> banyak anak" },
    ],
    commonMistake: {
      wrong: "I have two childs and three book.",
      correct: "I have two children and three books.",
      reason:
        "'Child' memiliki bentuk jamak tidak beraturan 'children', dan 'book' wajib ditambah '-s' setelah 'three'.",
    },
    exercises: [
      {
        id: "g5-q1",
        type: "multiple_choice",
        prompt: "Bentuk jamak yang benar dari 'watch' (jam tangan) adalah:",
        options: ["watchs", "watches", "watch"],
        acceptedAnswers: ["watches"],
        explanation: "Kata berakhiran '-ch' ditambahkan '-es' menjadi 'watches'.",
      },
      {
        id: "g5-q2",
        type: "multiple_choice",
        prompt: "Bentuk jamak dari 'person' (orang) adalah:",
        options: ["persons", "peoples", "people"],
        acceptedAnswers: ["people"],
        explanation:
          "Dalam penggunaan umum sehari-hari, bentuk jamak dari 'person' adalah 'people'.",
      },
      {
        id: "g5-q3",
        type: "fill_blank",
        prompt: "Ubah ke bentuk jamak: 'five ___' (dari kata 'apple')",
        acceptedAnswers: ["apples"],
        hint: "Tambahkan akhiran -s.",
        explanation: "'Apple' adalah kata benda beraturan, sehingga jamaknya 'apples'.",
      },
    ],
  },
  {
    id: "basic-adjectives",
    order: 6,
    title: "Basic Adjectives",
    level: "Pre-A1",
    estimatedMinutes: 10,
    summary:
      "Menggunakan kata sifat untuk mendeskripsikan orang, benda, dan perasaan.",
    learningObjective:
      "Menempatkan kata sifat dengan urutan yang benar sebelum kata benda atau setelah to be.",
    explanation:
      "Berbeda dengan Bahasa Indonesia ('rumah besar' -> benda dulu baru sifat), dalam bahasa Inggris kata sifat diletakkan SEBELUM kata benda ('big house'). Kata sifat tidak pernah ditambah '-s' meski bendanya banyak.",
    formula: "Adjective + Noun (a big house) | Subject + to be + Adjective",
    correctExamples: [
      { english: "It is a small room.", indonesian: "Ini adalah ruangan yang kecil." },
      { english: "They are good students.", indonesian: "Mereka adalah siswa yang baik." },
      { english: "The lesson is easy.", indonesian: "Pelajaran ini mudah." },
    ],
    commonMistake: {
      wrong: "I have a car red. / They are goods friends.",
      correct: "I have a red car. / They are good friends.",
      reason:
        "Kata sifat ('red') berada di depan benda ('car'), dan kata sifat ('good') tidak pernah ditambah '-s'.",
    },
    exercises: [
      {
        id: "g6-q1",
        type: "multiple_choice",
        prompt: "Terjemahan yang benar untuk 'sebuah buku baru' adalah:",
        options: ["a book new", "a new book", "a news book"],
        acceptedAnswers: ["a new book"],
        explanation:
          "Dalam bahasa Inggris, kata sifat ('new') selalu mendahului kata benda ('book').",
      },
      {
        id: "g6-q2",
        type: "multiple_choice",
        prompt: "Pilih kalimat yang benar:",
        options: [
          "These apples are sweets.",
          "These apples are sweet.",
          "These sweet are apples.",
        ],
        acceptedAnswers: ["These apples are sweet."],
        explanation:
          "Kata sifat 'sweet' tidak berubah menjadi jamak meskipun subjeknya jamak ('apples').",
      },
      {
        id: "g6-q3",
        type: "fill_blank",
        prompt: "Susun: 'a ___ day' (gunakan kata sifat untuk 'sibuk' / 'ramai')",
        acceptedAnswers: ["busy"],
        hint: "Dimulai dengan huruf 'b' (4 huruf).",
        explanation: "'A busy day' berarti hari yang sibuk.",
      },
    ],
  },
  {
    id: "simple-sentence-structure",
    order: 7,
    title: "Simple Sentence Structure",
    level: "Pre-A1",
    estimatedMinutes: 12,
    summary:
      "Menyusun kalimat utuh dengan pola dasar Subject + Verb + Object (S-V-O).",
    learningObjective:
      "Mampu menyusun kalimat pernyataan sederhana dengan urutan kata bahasa Inggris yang benar.",
    explanation:
      "Kalimat dasar bahasa Inggris mengikuti urutan tetap: Pelaku (Subject) -> Aksi (Verb) -> Sasaran (Object), dan dapat diikuti keterangan tempat/waktu di bagian akhir.",
    formula: "Subject + Verb + Object (+ Place / Time)",
    correctExamples: [
      { english: "I read a book every night.", indonesian: "Saya membaca buku setiap malam." },
      { english: "We drink tea in the morning.", indonesian: "Kami minum teh di pagi hari." },
      { english: "They learn English at school.", indonesian: "Mereka belajar bahasa Inggris di sekolah." },
    ],
    commonMistake: {
      wrong: "Every day I English study.",
      correct: "I study English every day.",
      reason:
        "Kata kerja ('study') harus langsung mengikuti subjek ('I') dan berada sebelum objek ('English').",
    },
    exercises: [
      {
        id: "g7-q1",
        type: "multiple_choice",
        prompt: "Susun kata menjadi kalimat yang benar: 'water / drink / I'",
        options: ["I water drink.", "Drink I water.", "I drink water."],
        acceptedAnswers: ["I drink water."],
        explanation: "Urutan standar adalah Subject (I) + Verb (drink) + Object (water).",
      },
      {
        id: "g7-q2",
        type: "multiple_choice",
        prompt: "Di mana posisi keterangan waktu 'every morning' yang paling alami?",
        options: [
          "We every morning walk.",
          "We walk every morning.",
          "Walk we every morning.",
        ],
        acceptedAnswers: ["We walk every morning."],
        explanation:
          "Keterangan waktu umumnya diletakkan di akhir kalimat setelah subjek dan kata kerja.",
      },
      {
        id: "g7-q3",
        type: "fill_blank",
        prompt: "Lengkapi pola S-V-O: 'She writes an ___.' (satu kata benda untuk 'surat' atau 'email')",
        acceptedAnswers: ["email", "letter"],
        hint: "Pilih 'email' atau 'letter'.",
        explanation:
          "Setelah kata kerja 'writes' dan artikel 'an' atau 'a', dibutuhkan objek kata benda seperti 'email'.",
      },
    ],
  },
  {
    id: "present-simple",
    order: 8,
    title: "Present Simple",
    level: "A1",
    estimatedMinutes: 15,
    summary:
      "Membicarakan kebiasaan rutin, fakta umum, dan jadwal tetap sehari-hari.",
    learningObjective:
      "Membedakan penggunaan kata kerja dasar dan penambahan '-s/-es' untuk subjek He, She, It.",
    explanation:
      "Present Simple dipakai untuk hal yang terjadi berulang kali (rutinitas) atau fakta. Untuk subjek I/You/We/They, gunakan kata kerja dasar. Untuk He/She/It, tambahkan '-s' atau '-es' pada kata kerja.",
    formula: "I/You/We/They + V1 | He/She/It + V1(-s/-es)",
    correctExamples: [
      { english: "I wake up at 6 a.m.", indonesian: "Saya bangun jam 6 pagi." },
      { english: "He works in an office.", indonesian: "Dia bekerja di kantor." },
      { english: "She watches TV after dinner.", indonesian: "Dia menonton TV setelah makan malam." },
    ],
    commonMistake: {
      wrong: "She work in Jakarta. / I works every day.",
      correct: "She works in Jakarta. / I work every day.",
      reason:
        "Akhiran '-s/-es' hanya ditambahkan untuk subjek tunggal orang ketiga (He, She, It), bukan untuk 'I'.",
    },
    exercises: [
      {
        id: "g8-q1",
        type: "multiple_choice",
        prompt: "Pilih kata kerja yang tepat: 'My father ___ coffee every morning.'",
        options: ["drink", "drinks", "drinking"],
        acceptedAnswers: ["drinks"],
        explanation:
          "'My father' setara dengan 'He', jadi kata kerja dalam Present Simple ditambah '-s' -> 'drinks'.",
      },
      {
        id: "g8-q2",
        type: "multiple_choice",
        prompt: "Pilih kalimat yang benar:",
        options: [
          "They studies English together.",
          "They study English together.",
          "They studying English together.",
        ],
        acceptedAnswers: ["They study English together."],
        explanation: "Untuk subjek 'They', gunakan kata kerja dasar 'study' tanpa '-s'.",
      },
      {
        id: "g8-q3",
        type: "fill_blank",
        prompt: "Lengkapi: 'The class ___ at 8 o'clock.' (kata kerja: start)",
        acceptedAnswers: ["starts"],
        hint: "'The class' adalah subjek tunggal (It).",
        explanation: "Karena 'The class' tunggal, 'start' menjadi 'starts'.",
      },
    ],
  },
  {
    id: "negatives-questions",
    order: 9,
    title: "Negatives & Questions",
    level: "A1",
    estimatedMinutes: 15,
    summary:
      "Membuat kalimat negatif (tidak) dan kalimat tanya (apakah) dengan do/does serta am/is/are.",
    learningObjective:
      "Membentuk kalimat negatif dan pertanyaan sederhana dengan kata bantu yang tepat.",
    explanation:
      "Jika kalimat menggunakan 'am/is/are', tambahkan 'not' untuk negatif dan pindahkan 'am/is/are' ke depan untuk bertanya. Jika kalimat menggunakan kata kerja aksi (work, like, study), gunakan 'do not (don't)' / 'does not (doesn't)' dan 'Do / Does' di awal pertanyaan.",
    formula: "I/You/We/They + don't + V1 | He/She/It + doesn't + V1",
    correctExamples: [
      { english: "I do not like tea.", indonesian: "Saya tidak suka teh." },
      { english: "Does she live near here?", indonesian: "Apakah dia tinggal di dekat sini?" },
      { english: "Are you ready?", indonesian: "Apakah kamu siap?" },
    ],
    commonMistake: {
      wrong: "She doesn't likes coffee. / Do he work here?",
      correct: "She doesn't like coffee. / Does he work here?",
      reason:
        "Setelah 'does' atau 'doesn't', kata kerja utama kembali ke bentuk dasar tanpa '-s' ('like', 'work').",
    },
    exercises: [
      {
        id: "g9-q1",
        type: "multiple_choice",
        prompt: "Pilih kalimat negatif yang benar:",
        options: [
          "He don't play tennis.",
          "He doesn't plays tennis.",
          "He doesn't play tennis.",
        ],
        acceptedAnswers: ["He doesn't play tennis."],
        explanation:
          "Subjek 'He' memakai 'doesn't', dan kata kerja kembali ke bentuk dasar 'play'.",
      },
      {
        id: "g9-q2",
        type: "multiple_choice",
        prompt: "Lengkapi pertanyaan: '___ you speak English?'",
        options: ["Do", "Does", "Is"],
        acceptedAnswers: ["Do"],
        explanation:
          "Karena ada kata kerja aksi 'speak' dan subjek 'you', gunakan kata bantu 'Do'.",
      },
      {
        id: "g9-q3",
        type: "fill_blank",
        prompt: "Lengkapi kalimat tanya: '___ she your teacher?'",
        acceptedAnswers: ["is"],
        hint: "Kalimat ini tidak punya kata kerja aksi, hanya kata benda 'teacher'.",
        explanation:
          "Gunakan 'Is' di awal kalimat tanya untuk subjek 'she' tanpa kata kerja aksi.",
      },
    ],
  },
  {
    id: "basic-prepositions",
    order: 10,
    title: "Basic Prepositions (in, on, at)",
    level: "A1",
    estimatedMinutes: 12,
    summary:
      "Penggunaan kata depan waktu dan tempat dasar: in, on, dan at.",
    learningObjective:
      "Membedakan pemakaian 'in', 'on', dan 'at' untuk waktu serta lokasi umum.",
    explanation:
      "Untuk waktu: 'at' dipakai untuk jam tepat (at 7 o'clock), 'on' untuk hari dan tanggal (on Monday), dan 'in' untuk bulan, tahun, atau bagian hari (in the morning, in May). Untuk tempat: 'in' berarti di dalam ruang/kota, 'on' di atas permukaan, dan 'at' di titik lokasi tertentu.",
    formula: "at + jam | on + hari | in + bulan / bagian hari",
    correctExamples: [
      { english: "I wake up at 6 a.m.", indonesian: "Saya bangun pukul 6 pagi." },
      { english: "We have a meeting on Monday.", indonesian: "Kami ada rapat pada hari Senin." },
      { english: "The book is on the table.", indonesian: "Buku itu ada di atas meja." },
    ],
    commonMistake: {
      wrong: "I study English in Monday at the morning.",
      correct: "I study English on Monday in the morning.",
      reason:
        "Hari selalu menggunakan 'on' (on Monday), sedangkan bagian hari menggunakan 'in' (in the morning).",
    },
    exercises: [
      {
        id: "g10-q1",
        type: "multiple_choice",
        prompt: "Pilih kata depan yang tepat: 'The class starts ___ 9:00 a.m.'",
        options: ["in", "on", "at"],
        acceptedAnswers: ["at"],
        explanation: "Untuk waktu jam yang tepat, selalu gunakan 'at'.",
      },
      {
        id: "g10-q2",
        type: "multiple_choice",
        prompt: "Pilih kata depan yang tepat: 'We practice speaking ___ Friday.'",
        options: ["in", "on", "at"],
        acceptedAnswers: ["on"],
        explanation: "Untuk nama hari (Monday, Friday, dll.), gunakan 'on'.",
      },
      {
        id: "g10-q3",
        type: "fill_blank",
        prompt: "Lengkapi: 'My phone is ___ the bag.' (di dalam tas)",
        acceptedAnswers: ["in"],
        hint: "Preposisi untuk menyatakan posisi 'di dalam'.",
        explanation: "'In' digunakan untuk menyatakan benda berada di dalam wadah/ruang.",
      },
    ],
  },
  {
    id: "present-continuous",
    order: 11,
    title: "Present Continuous",
    level: "A1",
    estimatedMinutes: 14,
    summary:
      "Menyatakan aktivitas yang sedang berlangsung tepat pada saat berbicara.",
    learningObjective:
      "Menyusun kalimat menggunakan am/is/are + Verb-ing untuk kegiatan yang sedang terjadi sekarang.",
    explanation:
      "Jika Anda ingin mengatakan sesuatu 'sedang' dilakukan sekarang (now / at the moment), gabungkan 'am/is/are' dengan kata kerja berakhiran '-ing'. Jangan lupa menyertakan 'to be' di depan kata kerja '-ing'.",
    formula: "Subject + am / is / are + Verb-ing",
    correctExamples: [
      { english: "I am reading a story now.", indonesian: "Saya sedang membaca cerita sekarang." },
      { english: "She is listening to music.", indonesian: "Dia sedang mendengarkan musik." },
      { english: "They are studying together.", indonesian: "Mereka sedang belajar bersama." },
    ],
    commonMistake: {
      wrong: "I reading a book now.",
      correct: "I am reading a book now.",
      reason:
        "Bentuk '-ing' harus selalu didampingi oleh to be ('am', 'is', atau 'are').",
    },
    exercises: [
      {
        id: "g11-q1",
        type: "multiple_choice",
        prompt: "Pilih kalimat yang benar untuk aktivitas yang sedang berlangsung:",
        options: [
          "She cooking dinner now.",
          "She is cook dinner now.",
          "She is cooking dinner now.",
        ],
        acceptedAnswers: ["She is cooking dinner now."],
        explanation:
          "Pola Present Continuous wajib memakai 'is' + Verb-ing ('is cooking').",
      },
      {
        id: "g11-q2",
        type: "multiple_choice",
        prompt: "Lengkapi: 'We ___ watching an English video.'",
        options: ["am", "is", "are"],
        acceptedAnswers: ["are"],
        explanation: "Subjek 'We' berpasangan dengan 'are'.",
      },
      {
        id: "g11-q3",
        type: "fill_blank",
        prompt: "Lengkapi dengan bentuk -ing dari 'write': 'He is ___ a short note.'",
        acceptedAnswers: ["writing"],
        hint: "Huruf 'e' di akhir kata 'write' dihilangkan sebelum ditambah -ing.",
        explanation:
          "Kata kerja berakhiran huruf 'e' bisu seperti 'write' menghilangkan 'e' menjadi 'writing'.",
      },
    ],
  },
  {
    id: "simple-past",
    order: 12,
    title: "Simple Past (Materi Lanjutan A1)",
    level: "A1",
    estimatedMinutes: 15,
    summary:
      "Menceritakan kejadian atau aktivitas yang sudah selesai di masa lampau (kemarin/tadi).",
    learningObjective:
      "Mengenal pola dasar kata kerja lampau beraturan (-ed) dan beberapa kata kerja tidak beraturan umum.",
    explanation:
      "Untuk menceritakan hal yang sudah selesai di waktu lampau (yesterday, last week, this morning), gunakan kata kerja bentuk kedua (V2). Kata kerja beraturan ditambah '-ed' (worked, studied), sedangkan beberapa kata umum berubah bentuk (go -> went, see -> saw, eat -> ate). Untuk kalimat negatif dan tanya, gunakan 'did' + kata kerja dasar.",
    formula: "Positif: Subject + V2 | Negatif: Subject + didn't + V1",
    correctExamples: [
      { english: "I watched a movie yesterday.", indonesian: "Saya menonton film kemarin." },
      { english: "She went to Bali last week.", indonesian: "Dia pergi ke Bali minggu lalu." },
      { english: "We did not study last night.", indonesian: "Kami tidak belajar tadi malam." },
    ],
    commonMistake: {
      wrong: "I didn't went to school yesterday.",
      correct: "I didn't go to school yesterday.",
      reason:
        "Setelah 'did' atau 'didn't', kata kerja harus kembali ke bentuk dasar (V1 -> 'go'), bukan V2 ('went').",
    },
    exercises: [
      {
        id: "g12-q1",
        type: "multiple_choice",
        prompt: "Pilih kalimat lampau yang benar untuk kejadian kemarin:",
        options: [
          "I visit my grandmother yesterday.",
          "I visited my grandmother yesterday.",
          "I visiting my grandmother yesterday.",
        ],
        acceptedAnswers: ["I visited my grandmother yesterday."],
        explanation:
          "Karena ada penanda waktu lampau 'yesterday', gunakan V2 'visited'.",
      },
      {
        id: "g12-q2",
        type: "multiple_choice",
        prompt: "Bentuk lampau (V2) dari kata kerja 'go' adalah:",
        options: ["goed", "went", "gone"],
        acceptedAnswers: ["went"],
        explanation: "'Go' adalah kata kerja tidak beraturan dengan bentuk V2 'went'.",
      },
      {
        id: "g12-q3",
        type: "fill_blank",
        prompt: "Lengkapi kalimat negatif lampau: 'They ___ not watch TV yesterday.'",
        acceptedAnswers: ["did"],
        hint: "Kata bantu untuk semua subjek dalam Simple Past.",
        explanation:
          "Dalam Simple Past, semua subjek menggunakan kata bantu 'did' untuk kalimat negatif dan tanya.",
      },
    ],
  },
];

const TOEFL_EXPANSION_BY_TOPIC = {
  ...TOEFL_GRAMMAR_BANK_PART_1,
  ...TOEFL_GRAMMAR_BANK_PART_2,
};

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  ...CORE_GRAMMAR_TOPICS,
  ...ADVANCED_GRAMMAR_TOPICS,
].map((topic) => {
  const extra = TOEFL_EXPANSION_BY_TOPIC[topic.id] ?? [];
  return {
    ...topic,
    exercises: [...extra, ...topic.exercises],
  };
});

export function getGrammarTopicById(topicId: string): GrammarTopic | undefined {
  return GRAMMAR_TOPICS.find((topic) => topic.id === topicId);
}
