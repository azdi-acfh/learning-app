import type { PlacementQuestion } from "../../types/learning";

/**
 * Curated Basic CEFR placement bank: Pre-A1 (20), A1 (20), A2 (20) = 60 questions.
 * Every item includes a comprehensive explanation (explicitly breaking down Rumpang 1 & 2
 * on multi-blank items), core grammar rule, distractor analysis, and Indonesian translation.
 */
export const PLACEMENT_BANK_BASIC: readonly PlacementQuestion[] = [
  // =========================================================================
  // PRE-A1 (20 questions)
  // =========================================================================
  {
    id: "pt-pre-a1-1",
    level: "Pre-A1",
    skillFocus: "Nominal Sentence (To Be)",
    prompt: "My younger sister ___ twenty years old and ___ very diligent.",
    options: ["have / is", "is / is", "are / is", "is / are"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Dalam bahasa Inggris, menyatakan usia wajib memakai 'to be' (bukan 'have'). Karena subjeknya tunggal ('My younger sister' = she), gunakan 'is'. Rumpang 2: Kata sifat ('very diligent') juga mengikuti 'to be' untuk subjek tunggal yang sama ('My younger sister'), sehingga tetap memakai 'is'.",
    keyRule: "Subjek tunggal (he/she/it) + is + usia / kata sifat",
    distractorNote:
      "'have / is' keliru karena terjebak terjemahan langsung bahasa Indonesia ('memiliki umur 20'). 'are / is' dan 'is / are' salah karena 'are' hanya untuk subjek jamak.",
    translation:
      "Adik perempuan saya berusia dua puluh tahun dan sangat rajin.",
  },
  {
    id: "pt-pre-a1-2",
    level: "Pre-A1",
    skillFocus: "Pronouns (Subject & Possessive)",
    prompt:
      "Rina and I are classmates. ___ always bring ___ dictionaries to class.",
    options: ["They / their", "We / our", "Us / our", "We / us"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Frasa 'Rina and I' berarti 'kami/kita' dan berada di posisi subjek kalimat, sehingga kata ganti subjek yang tepat adalah 'We'. Rumpang 2: Sebelum kata benda jamak 'dictionaries', kita membutuhkan possessive adjective milik 'we', yaitu 'our'.",
    keyRule: "Subjek 'We' ↔ Kepemilikan 'our + noun'",
    distractorNote:
      "'They / their' merujuk pada orang lain ('mereka'), bukan 'Rina and I'. 'Us' adalah kata ganti objek sehingga tidak boleh menjadi subjek atau modifier kepemilikan sebelum 'dictionaries'.",
    translation:
      "Rina dan saya adalah teman sekelas. Kami selalu membawa kamus kami ke kelas.",
  },
  {
    id: "pt-pre-a1-3",
    level: "Pre-A1",
    skillFocus: "To Be (I / Am)",
    prompt: "Hello! My name is Bagas. I ___ from Surabaya.",
    options: ["is", "are", "am", "be"],
    correctIndex: 2,
    explanation:
      "Kalimat ini merupakan kalimat Nominal masa kini yang menjelaskan asal seseorang ('from Surabaya'). Dalam bentuk Present Simple, subjek orang pertama tunggal 'I' selalu berpasangan khusus dengan 'am'.",
    keyRule: "I + am + keterangan asal / profesi / sifat",
    distractorNote:
      "'is' hanya dipakai untuk subjek he/she/it, 'are' untuk you/we/they, sedangkan 'be' adalah bentuk dasar yang belum disesuaikan dengan subjek kalimat.",
    translation: "Halo! Nama saya Bagas. Saya berasal dari Surabaya.",
  },
  {
    id: "pt-pre-a1-4",
    level: "Pre-A1",
    skillFocus: "To Be (Plural Subject)",
    prompt: "The students ___ very happy in the library today.",
    options: ["is", "am", "are", "was"],
    correctIndex: 2,
    explanation:
      "Subjek 'The students' memiliki akhiran '-s' yang menandakan bentuk jamak (setara 'they'). Penanda waktu 'today' menunjukkan situasi saat ini, sehingga pasangan 'to be' yang benar adalah 'are'.",
    keyRule: "Subjek jamak (plural noun / they) + are (Present)",
    distractorNote:
      "'is' untuk subjek tunggal dan 'am' khusus untuk 'I'. 'was' merupakan bentuk lampau tunggal sehingga salah baik secara jumlah subjek maupun waktunya.",
    translation: "Para siswa sangat senang di perpustakaan hari ini.",
  },
  {
    id: "pt-pre-a1-5",
    level: "Pre-A1",
    skillFocus: "Basic Articles (a / an)",
    prompt: "I usually eat ___ apple and ___ banana every morning.",
    options: ["a / a", "an / a", "an / an", "a / an"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Kata 'apple' (/ˈæp.əl/) diawali bunyi vokal, sehingga artikel tak tentu yang tepat adalah 'an'. Rumpang 2: Kata 'banana' (/bəˈnɑː.nə/) diawali bunyi konsonan /b/, sehingga artikel yang tepat adalah 'a'.",
    keyRule: "an + bunyi vokal (a, i, u, e, o) | a + bunyi konsonan",
    distractorNote:
      "Pemilihan 'a' atau 'an' ditentukan oleh bunyi awal kata setelahnya, bukan disamakan untuk semua buah dalam satu kalimat. Jadi 'a / a', 'an / an', dan 'a / an' semuanya keliru.",
    translation:
      "Saya biasanya makan sebuah apel dan sebuah pisang setiap pagi.",
  },
  {
    id: "pt-pre-a1-6",
    level: "Pre-A1",
    skillFocus: "Demonstratives (This / These)",
    prompt: "Look at ___ two cats over here. They are so cute!",
    options: ["this", "that", "these", "it"],
    correctIndex: 2,
    explanation:
      "Frasa 'two cats' menunjukkan jumlah benda jamak, sedangkan keterangan 'over here' menunjukkan jaraknya dekat dengan pembicara. Kata tunjuk yang tepat untuk benda jamak dan dekat adalah 'these'.",
    keyRule: "Dekat: this (tunggal) / these (jamak) | Jauh: that / those",
    distractorNote:
      "'this' dan 'it' hanya untuk benda tunggal dekat. 'that' dipakai untuk benda tunggal yang berada jauh, tidak cocok dengan 'two cats over here'.",
    translation: "Lihat dua kucing di sini ini. Mereka sangat lucu!",
  },
  {
    id: "pt-pre-a1-7",
    level: "Pre-A1",
    skillFocus: "There is / There are",
    prompt: "___ three clean chairs in the meeting room.",
    options: ["There is", "There are", "It is", "They is"],
    correctIndex: 1,
    explanation:
      "Untuk menyatakan keberadaan sesuatu di suatu tempat, bahasa Inggris memakai struktur 'There is/are'. Karena kata benda utamanya jamak ('three clean chairs'), bentuk yang benar adalah 'There are'.",
    keyRule: "There is + noun tunggal | There are + noun jamak",
    distractorNote:
      "'There is' hanya dipakai untuk benda tunggal atau uncountable. 'It is' tidak cocok untuk menyatakan keberadaan benda jamak, dan 'They is' secara tata bahasa salah (seharusnya 'They are').",
    translation: "Ada tiga kursi bersih di ruang rapat.",
  },
  {
    id: "pt-pre-a1-8",
    level: "Pre-A1",
    skillFocus: "Possessive Adjectives",
    prompt:
      "Mr. Hendra is our English teacher. ___ office is on the second floor.",
    options: ["He", "Him", "His", "Her"],
    correctIndex: 2,
    explanation:
      "Kata rumpang berada tepat sebelum kata benda 'office' untuk menyatakan kepemilikan. Karena pemiliknya adalah 'Mr. Hendra' (laki-laki tunggal), possessive adjective yang tepat adalah 'His'.",
    keyRule: "Possessive adjective laki-laki: His + noun",
    distractorNote:
      "'He' adalah subjek dan 'Him' adalah objek, jadi keduanya tidak bisa menerangkan kepemilikan 'office'. 'Her' merujuk pada perempuan, bukan 'Mr. Hendra'.",
    translation:
      "Pak Hendra adalah guru bahasa Inggris kami. Kantornya berada di lantai dua.",
  },
  {
    id: "pt-pre-a1-9",
    level: "Pre-A1",
    skillFocus: "Object Pronouns",
    prompt: "My friends are waiting outside. Can you call ___ right now?",
    options: ["they", "their", "them", "theirs"],
    correctIndex: 2,
    explanation:
      "Kata yang dicari menggantikan 'My friends' (jamak) dan berada tepat setelah kata kerja transitif 'call' sebagai objek. Oleh karena itu, object pronoun yang tepat adalah 'them'.",
    keyRule: "Verb / Preposition + Object Pronoun (me, you, him, her, us, them)",
    distractorNote:
      "'they' hanya untuk posisi subjek, 'their' harus diikuti kata benda, dan 'theirs' adalah possessive pronoun yang menyatakan milik ('milik mereka'), bukan penerima tindakan.",
    translation:
      "Teman-teman saya sedang menunggu di luar. Bisakah kamu menelepon mereka sekarang?",
  },
  {
    id: "pt-pre-a1-10",
    level: "Pre-A1",
    skillFocus: "Basic Have / Has",
    prompt: "Dina ___ a blue backpack, and I ___ a black one.",
    options: ["have / has", "has / have", "has / has", "have / have"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Subjek 'Dina' adalah orang ketiga tunggal (setara 'she'), sehingga bentuk kata kerja 'to have' masa kini yang benar adalah 'has'. Rumpang 2: Subjek 'I' (orang pertama tunggal) selalu memakai 'have'.",
    keyRule: "he/she/it + has | I/you/we/they + have",
    distractorNote:
      "'have / has' terbalik posisi subjeknya. 'has / has' keliru karena 'I' tidak pernah memakai 'has', dan 'have / have' salah karena subjek tunggal 'Dina' wajib memakai 'has'.",
    translation:
      "Dina punya tas punggung berwarna biru, dan saya punya yang berwarna hitam.",
  },
  {
    id: "pt-pre-a1-11",
    level: "Pre-A1",
    skillFocus: "Question Words (Where)",
    prompt: "___ do you live? — I live in Makassar.",
    options: ["Who", "What", "Where", "When"],
    correctIndex: 2,
    explanation:
      "Jawaban 'I live in Makassar' menyebutkan lokasi atau tempat tinggal. Untuk menanyakan tempat, kata tanya (Wh-word) yang digunakan dalam bahasa Inggris adalah 'Where'.",
    keyRule: "Where = lokasi/tempat | Who = orang | When = waktu | What = benda/hal",
    distractorNote:
      "'Who' menanyakan orang, 'What' menanyakan benda atau aktivitas, dan 'When' menanyakan waktu — tidak sesuai dengan jawaban berupa nama kota 'Makassar'.",
    translation: "Di mana kamu tinggal? — Saya tinggal di Makassar.",
  },
  {
    id: "pt-pre-a1-12",
    level: "Pre-A1",
    skillFocus: "Prepositions of Place (on / in)",
    prompt: "Your keys are ___ the dining table next to the glass.",
    options: ["on", "at", "between", "into"],
    correctIndex: 0,
    explanation:
      "Kunci berada menempel di atas permukaan datar ('the dining table'). Preposisi lokasi untuk posisi di atas suatu permukaan adalah 'on'.",
    keyRule: "on + permukaan datar (table, floor, wall, desk)",
    distractorNote:
      "'at' dipakai untuk titik lokasi umum (mis. 'at the door'), 'between' membutuhkan dua benda pembanding, dan 'into' menyatakan gerakan masuk ke dalam.",
    translation: "Kunci kamu ada di atas meja makan di sebelah gelas.",
  },
  {
    id: "pt-pre-a1-13",
    level: "Pre-A1",
    skillFocus: "Irregular Plural Nouns",
    prompt: "There are five ___ and two ___ playing in the park.",
    options: [
      "child / woman",
      "childs / womans",
      "children / women",
      "children / womans",
    ],
    correctIndex: 2,
    explanation:
      "Rumpang 1: Angka 'five' menuntut bentuk jamak dari 'child'; karena termasuk irregular noun, bentuk jamaknya adalah 'children' (tanpa akhiran '-s'). Rumpang 2: Angka 'two' menuntut bentuk jamak dari 'woman', yaitu 'women' (berubah vokal dari 'a' menjadi 'e').",
    keyRule: "Irregular Plural: child → children | woman → women | man → men",
    distractorNote:
      "'child / woman' masih berbentuk tunggal. Penambahan '-s' seperti 'childs' dan 'womans' adalah kesalahan umum karena keduanya tidak mengikuti pola jamak beraturan.",
    translation: "Ada lima anak dan dua wanita sedang bermain di taman.",
  },
  {
    id: "pt-pre-a1-14",
    level: "Pre-A1",
    skillFocus: "Can (Basic Ability)",
    prompt: "Sinta ___ swim very well, so she loves going to the pool.",
    options: ["can", "is can", "cans", "to can"],
    correctIndex: 0,
    explanation:
      "Modal verb 'can' menyatakan kemampuan dan sifatnya tetap (tidak berubah mengikuti subjek). 'can' juga langsung diikuti oleh kata kerja bentuk dasar ('swim') tanpa 'to' atau 'is'.",
    keyRule: "S + can + V1 (bare infinitive, tanpa '-s' atau 'to')",
    distractorNote:
      "Jangan menggabungkan 'to be' dengan modal ('is can'), jangan menambah '-s' untuk subjek tunggal ('cans'), dan jangan menaruh 'to' di depannya ('to can').",
    translation:
      "Sinta bisa berenang dengan sangat baik, jadi dia suka pergi ke kolam renang.",
  },
  {
    id: "pt-pre-a1-15",
    level: "Pre-A1",
    skillFocus: "Nominal Negative (To Be)",
    prompt: "Please open the door; it ___ locked.",
    options: ["not", "no is", "isn't", "don't"],
    correctIndex: 2,
    explanation:
      "Kata 'locked' di sini berfungsi sebagai kata sifat/status ('terkunci'), sehingga membentuk kalimat Nominal. Bentuk negatif Present Simple untuk subjek 'it' adalah 'is not' atau singkatannya 'isn't'.",
    keyRule: "Nominal negatif: S + am/is/are + not + adjective/noun",
    distractorNote:
      "'not' saja kehilangan 'to be'. 'no is' memiliki urutan yang salah. 'don't' hanya dipakai untuk menegasikan kalimat Verbal (kata kerja aksi), bukan 'to be'.",
    translation: "Tolong buka pintunya; pintunya tidak terkunci.",
  },
  {
    id: "pt-pre-a1-16",
    level: "Pre-A1",
    skillFocus: "Basic Imperatives",
    prompt: "___ quiet, please! The baby is sleeping.",
    options: ["Be", "Are", "Is", "Being"],
    correctIndex: 0,
    explanation:
      "Kalimat perintah (imperative) tidak menuliskan subjek 'you' dan selalu diawali bentuk dasar kata kerja. Karena diikuti kata sifat 'quiet', gunakan bentuk dasar 'to be', yaitu 'Be'.",
    keyRule: "Imperative Nominal: Be + adjective / noun!",
    distractorNote:
      "'Are' dan 'Is' sudah terkonjugasi sehingga tidak bisa membuka kalimat perintah. 'Being' adalah bentuk gerund/participle yang tidak tepat untuk instruksi langsung.",
    translation: "Harap tenang! Bayinya sedang tidur.",
  },
  {
    id: "pt-pre-a1-17",
    level: "Pre-A1",
    skillFocus: "Basic Preposition of Time (at)",
    prompt: "Our first morning class starts ___ 7:30 a.m.",
    options: ["in", "on", "at", "by"],
    correctIndex: 2,
    explanation:
      "Preposisi waktu untuk menunjukkan jam atau titik waktu yang tepat ('7:30 a.m.') selalu menggunakan 'at'.",
    keyRule: "at + jam/waktu tepat | on + hari/tanggal | in + bulan/tahun",
    distractorNote:
      "'in' dipakai untuk periode panjang (pagi/bulan/tahun), 'on' dipakai untuk hari/tanggal, dan 'by' berarti 'paling lambat sebelum', kurang sesuai untuk jadwal mulai tetap.",
    translation: "Kelas pagi pertama kami dimulai pukul 07.30.",
  },
  {
    id: "pt-pre-a1-18",
    level: "Pre-A1",
    skillFocus: "Daily Vocabulary in Context",
    prompt: "I am very ___. Could you give me a glass of cold water?",
    options: ["hungry", "thirsty", "sleepy", "angry"],
    correctIndex: 1,
    explanation:
      "Konteks kalimat lanjutan berupa permintaan segelas air dingin ('a glass of cold water') menunjukkan kondisi fisik haus, yaitu 'thirsty'.",
    keyRule: "thirsty = haus | hungry = lapar | sleepy = mengantuk",
    distractorNote:
      "'hungry' berkaitan dengan makanan, 'sleepy' berkaitan dengan kebutuhan tidur, dan 'angry' menyatakan emosi marah.",
    translation:
      "Saya sangat haus. Bisakah kamu memberi saya segelas air dingin?",
  },
  {
    id: "pt-pre-a1-19",
    level: "Pre-A1",
    skillFocus: "Yes/No Nominal Question",
    prompt: "___ your parents at home right now?",
    options: ["Is", "Do", "Are", "Does"],
    correctIndex: 2,
    explanation:
      "Kalimat ini menanyakan lokasi ('at home') tanpa kata kerja aksi, jadi tergolong kalimat Nominal. Karena 'your parents' berbentuk jamak (setara 'they'), pertanyaan dibuka dengan 'Are'.",
    keyRule: "Pertanyaan Nominal: Are + subjek jamak + keterangan tempat/sifat?",
    distractorNote:
      "'Is' hanya untuk subjek tunggal. 'Do' dan 'Does' adalah kata bantu untuk kalimat Verbal yang memiliki kata kerja aksi.",
    translation: "Apakah orang tuamu ada di rumah sekarang?",
  },
  {
    id: "pt-pre-a1-20",
    level: "Pre-A1",
    skillFocus: "Adjective + Noun Word Order",
    prompt: "Bima bought a ___ yesterday.",
    options: ["jacket red", "red jacket", "jackets red", "red a jacket"],
    correctIndex: 1,
    explanation:
      "Berbeda dari bahasa Indonesia ('jaket merah'), dalam bahasa Inggris kata sifat ('red') selalu diletakkan di depan kata benda yang diterangkannya ('jacket'). Karena diawali artikel 'a', kata bendanya harus tunggal.",
    keyRule: "Urutan frasa benda: a/an + adjective + noun (tunggal)",
    distractorNote:
      "'jacket red' mengikuti susunan bahasa Indonesia. 'jackets red' salah urutan sekaligus jamak padahal ada 'a'. 'red a jacket' menempatkan artikel 'a' di posisi yang salah.",
    translation: "Bima membeli sebuah jaket merah kemarin.",
  },

  // =========================================================================
  // A1 (20 questions)
  // =========================================================================
  {
    id: "pt-a1-1",
    level: "A1",
    skillFocus: "Verbal Simple Present & Articles",
    prompt: "___ your brother work in Bandung? It takes ___ hour by train.",
    options: ["Does / an", "Do / a", "Is / an", "Does / a"],
    correctIndex: 0,
    explanation:
      "Rumpang 1: Kalimat ini adalah pertanyaan Verbal Simple Present (ada kata kerja aksi 'work') dengan subjek orang ketiga tunggal ('your brother'), sehingga harus memakai kata bantu 'Does'. Rumpang 2: Kata 'hour' diawali huruf 'h' senyap sehingga dibaca dengan bunyi vokal /ˈaʊ.ər/, maka artikel yang benar adalah 'an'.",
    keyRule: "Does + S (tunggal) + V1? | an + bunyi awal vokal (an hour)",
    distractorNote:
      "'Do' hanya untuk subjek I/you/we/they dan 'Is' dipakai tanpa kata kerja V1. Artikel 'a' salah untuk 'hour' karena penentuan 'a/an' melihat bunyi pengucapan, bukan huruf pertamanya.",
    translation:
      "Apakah kakak/adik laki-lakimu bekerja di Bandung? Perjalanannya memakan waktu satu jam dengan kereta.",
  },
  {
    id: "pt-a1-2",
    level: "A1",
    skillFocus: "Simple Past (Verbal Negative)",
    prompt: "I was exhausted last night, so I ___ to the gym.",
    options: ["wasn't go", "didn't went", "didn't go", "don't went"],
    correctIndex: 2,
    explanation:
      "Penanda waktu 'last night' menuntut Simple Past. Karena ada kata kerja aksi 'go', bentuk negatifnya wajib menggunakan auxiliary 'didn't' lalu kata kerja kembali ke bentuk dasar V1 ('go').",
    keyRule: "Simple Past negatif Verbal: S + didn't + V1 (murni)",
    distractorNote:
      "'wasn't go' mencampur 'to be' dengan V1. 'didn't went' mengalami lampau ganda karena 'didn't' sudah menandai masa lampau. 'don't went' mencampur Present dengan V2.",
    translation:
      "Saya sangat kelelahan tadi malam, jadi saya tidak pergi ke gym.",
  },
  {
    id: "pt-a1-3",
    level: "A1",
    skillFocus: "Simple Present (3rd Person -s/-es)",
    prompt: "Every weekday, my father ___ coffee before he ___ the house.",
    options: [
      "drink / leave",
      "drinks / leaves",
      "is drink / leaves",
      "drinks / leave",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Penanda rutinitas 'Every weekday' memakai Simple Present; subjek 'my father' tunggal sehingga kata kerja 'drink' wajib ditambah '-s' menjadi 'drinks'. Rumpang 2: Klausa setelah 'before' memiliki subjek tunggal 'he', sehingga kata kerja 'leave' juga harus ditambah '-s' menjadi 'leaves'.",
    keyRule: "Simple Present (rutinitas): he/she/it + V1(-s/-es)",
    distractorNote:
      "'drink / leave' dan 'drinks / leave' melupakan akhiran '-s' pada subjek orang ketiga tunggal. 'is drink' salah karena kalimat Verbal tidak boleh menaruh 'is' sebelum V1.",
    translation:
      "Setiap hari kerja, ayah saya minum kopi sebelum ia meninggalkan rumah.",
  },
  {
    id: "pt-a1-4",
    level: "A1",
    skillFocus: "Present Continuous vs Simple Present",
    prompt: "Look! It ___ right now, so please bring your umbrella.",
    options: ["rains", "rained", "is raining", "rain"],
    correctIndex: 2,
    explanation:
      "Ungkapan seru 'Look!' dan keterangan 'right now' menunjukkan tindakan yang sedang berlangsung tepat saat kalimat diucapkan. Oleh karena itu, gunakan Present Continuous ('is raining').",
    keyRule: "Present Continuous: S + am/is/are + V-ing (now / right now)",
    distractorNote:
      "'rains' dan 'rain' dipakai untuk fakta atau kebiasaan umum, bukan kejadian detik ini. 'rained' menyatakan masa lampau sehingga tidak cocok dengan 'right now'.",
    translation:
      "Lihat! Sekarang sedang hujan, jadi tolong bawa payungmu.",
  },
  {
    id: "pt-a1-5",
    level: "A1",
    skillFocus: "Simple Past (Irregular Verbs)",
    prompt: "Two days ago, Nadia ___ her old friend at the bookshop.",
    options: ["meets", "meet", "met", "was met"],
    correctIndex: 2,
    explanation:
      "Frasa 'Two days ago' menandakan kejadian lampau yang sudah selesai, sehingga membutuhkan kata kerja bentuk V2. 'meet' adalah irregular verb yang bentuk lampaunya menjadi 'met'.",
    keyRule: "Simple Past positif: S + V2 (irregular: meet → met)",
    distractorNote:
      "'meets' dan 'meet' adalah bentuk Present Simple. 'was met' adalah kalimat pasif ('ditemui'), padahal konteksnya aktif karena ada objek 'her old friend'.",
    translation:
      "Dua hari lalu, Nadia bertemu teman lamanya di toko buku.",
  },
  {
    id: "pt-a1-6",
    level: "A1",
    skillFocus: "Prepositions of Time (on / in)",
    prompt: "The workshop will be held ___ Monday morning ___ May.",
    options: ["in / on", "on / in", "at / on", "on / at"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Meski ada kata 'morning', inti frasanya adalah nama hari spesifik ('Monday morning'), sehingga wajib menggunakan preposisi 'on'. Rumpang 2: Untuk nama bulan tanpa tanggal ('May'), preposisi waktu yang tepat adalah 'in'.",
    keyRule: "on + hari / hari+bagian waktu | in + bulan / tahun / musim",
    distractorNote:
      "'in / on' terbalik urutannya. 'at' hanya untuk jam atau titik waktu spesifik (mis. 'at noon', 'at 8 a.m.'), tidak dipakai sebelum 'May' ataupun 'Monday morning'.",
    translation:
      "Lokakarya tersebut akan diadakan pada Senin pagi di bulan Mei.",
  },
  {
    id: "pt-a1-7",
    level: "A1",
    skillFocus: "Countable vs Uncountable (How much / How many)",
    prompt: "___ sugar do you want in your tea, and ___ cups do we need?",
    options: [
      "How many / how much",
      "How much / how many",
      "How much / how much",
      "How many / how many",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: 'Sugar' (gula) adalah uncountable noun (benda tak dapat dihitung secara satuan tanpa wadah/takaran), sehingga kata tanya jumlah yang benar adalah 'How much'. Rumpang 2: 'Cups' (cangkir) adalah countable noun jamak (berakhiran '-s'), sehingga harus memakai 'How many'.",
    keyRule: "How much + uncountable noun | How many + countable plural noun",
    distractorNote:
      "'How many / how much' tertukar antara benda tak terhitung dan terhitung. Dua pilihan kembar ('much/much' dan 'many/many') gagal membedakan sifat 'sugar' dan 'cups'.",
    translation:
      "Berapa banyak gula yang kamu inginkan di tehmu, dan berapa banyak cangkir yang kita butuhkan?",
  },
  {
    id: "pt-a1-8",
    level: "A1",
    skillFocus: "Some vs Any",
    prompt: "We have ___ fresh bread, but we don't have ___ butter left.",
    options: ["any / some", "some / any", "a / any", "some / many"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Klausa pertama berbentuk kalimat positif ('We have...') dengan uncountable noun 'fresh bread', sehingga penanda jumlah yang wajar adalah 'some'. Rumpang 2: Klausa kedua berbentuk kalimat negatif ('we don't have...'), sehingga wajib menggunakan 'any' untuk menyatakan tidak ada tersisa.",
    keyRule: "Positif: some + uncountable/plural | Negatif: not + any",
    distractorNote:
      "'any / some' membalik aturan positif dan negatif. 'a' salah karena 'bread' tidak bisa dihitung satuan ('a loaf of bread'). 'many' salah karena 'butter' adalah uncountable noun.",
    translation:
      "Kita punya roti segar, tetapi kita tidak punya mentega tersisa.",
  },
  {
    id: "pt-a1-9",
    level: "A1",
    skillFocus: "Adverbs of Frequency Word Order",
    prompt: "Tari ___ late for class because she wakes up at 5 a.m.",
    options: ["is never", "never is", "does never", "is never be"],
    correctIndex: 0,
    explanation:
      "Kata sifat 'late' membutuhkan 'to be' ('is'). Aturan posisi kata keterangan frekuensi ('never', 'always', 'usually', 'often') adalah diletakkan tepat SETELAH 'to be', menjadi 'is never'.",
    keyRule: "S + to be + adverb of frequency (always/never/often) + adj",
    distractorNote:
      "'never is' salah urutan (adverb frekuensi hanya berada di depan kata kerja utama, bukan di depan 'to be'). 'does never' salah karena tidak ada V1, dan 'is never be' menggandakan 'to be'.",
    translation:
      "Tari tidak pernah terlambat masuk kelas karena ia bangun pukul 5 pagi.",
  },
  {
    id: "pt-a1-10",
    level: "A1",
    skillFocus: "Verb + Gerund (like / enjoy)",
    prompt: "My cousins really enjoy ___ badminton on Sunday afternoons.",
    options: ["play", "to playing", "playing", "played"],
    correctIndex: 2,
    explanation:
      "Dalam bahasa Inggris, kata kerja 'enjoy' selalu diikuti oleh kata kerja berbentuk V-ing (gerund) sebagai objek aktivitas yang dinikmati, yaitu 'playing'.",
    keyRule: "enjoy / finish / avoid + V-ing (Gerund)",
    distractorNote:
      "'play' (V1) dan 'played' (V2) tidak bisa langsung menjadi objek kata kerja 'enjoy'. 'to playing' mencampur pola 'to' dengan gerund secara keliru.",
    translation:
      "Sepupu-sepupu saya sangat suka bermain bulu tangkis pada Minggu sore.",
  },
  {
    id: "pt-a1-11",
    level: "A1",
    skillFocus: "Be Going To (Planned Future)",
    prompt: "Look at those dark clouds! It ___ rain soon.",
    options: ["going to", "is going to", "will going", "is go to"],
    correctIndex: 1,
    explanation:
      "Kalimat 'Look at those dark clouds!' memberikan bukti visual saat ini untuk memprediksi sesuatu yang hampir pasti terjadi. Pola prediksi berbasis bukti tersebut adalah 'to be + going to + V1' -> 'is going to rain'.",
    keyRule: "Prediksi dengan bukti sekarang: S + am/is/are + going to + V1",
    distractorNote:
      "'going to' kehilangan 'is'. 'will going' menggabungkan dua penanda masa depan secara salah. 'is go to' salah bentuk kata kerja (harus 'going').",
    translation: "Lihat awan gelap itu! Sebentar lagi akan hujan.",
  },
  {
    id: "pt-a1-12",
    level: "A1",
    skillFocus: "Simple Past Nominal (was / were)",
    prompt: "___ you and your family in Bali during the holiday last week?",
    options: ["Was", "Did", "Were", "Are"],
    correctIndex: 2,
    explanation:
      "Kalimat ini menanyakan lokasi ('in Bali') pada masa lalu ('last week') tanpa kata kerja aksi, jadi memakai 'to be' lampau. Subjek 'you and your family' bersifat jamak sehingga memakai 'Were'.",
    keyRule: "Pertanyaan Nominal Lampau: Were + you/we/they/plural?",
    distractorNote:
      "'Was' hanya dipakai untuk subjek tunggal (I/he/she/it). 'Did' membutuhkan V1 aksi. 'Are' menunjukkan waktu sekarang sehingga tidak sesuai dengan 'last week'.",
    translation:
      "Apakah kamu dan keluargamu berada di Bali selama liburan minggu lalu?",
  },
  {
    id: "pt-a1-13",
    level: "A1",
    skillFocus: "Possessive 's vs Plural",
    prompt: "I borrowed my ___ laptop because mine is being serviced.",
    options: ["sister", "sisters", "sister's", "sister is"],
    correctIndex: 2,
    explanation:
      "Kalimat menyatakan bahwa laptop tersebut dimiliki oleh saudara perempuan pembicara. Untuk menyatakan kepemilikan pada kata benda tunggal orang, tambahkan apostrof dan huruf s -> 'sister's laptop'.",
    keyRule: "Kepemilikan tunggal: noun + 's + benda yang dimiliki",
    distractorNote:
      "'sister' tidak menunjukkan hubungan kepemilikan. 'sisters' berarti jamak tanpa apostrof (seharusnya 'sisters'' bila milik banyak saudara). 'sister is' membuat kalimat memiliki dua verb.",
    translation:
      "Saya meminjam laptop kakak/adik perempuan saya karena milik saya sedang diservis.",
  },
  {
    id: "pt-a1-14",
    level: "A1",
    skillFocus: "Simple Comparative (-er than)",
    prompt: "The blue train is ___ than the local bus.",
    options: ["fast", "faster", "more fast", "fastest"],
    correctIndex: 1,
    explanation:
      "Kata 'than' menandakan perbandingan antara dua benda (kereta biru vs bus lokal). Karena kata sifat 'fast' hanya terdiri dari satu suku kata, bentuk komparatifnya ditambah '-er' menjadi 'faster'.",
    keyRule: "Comparative 1 suku kata: adjective + -er + than",
    distractorNote:
      "'fast' adalah bentuk dasar tanpa perbandingan. 'more fast' salah karena awalan 'more' hanya untuk kata sifat panjang (2+ suku kata). 'fastest' dipakai untuk superlatif (membandingkan 3+ hal).",
    translation: "Kereta biru itu lebih cepat daripada bus lokal.",
  },
  {
    id: "pt-a1-15",
    level: "A1",
    skillFocus: "Modal Must / Mustn't",
    prompt: "Visitors ___ touch the paintings inside the museum.",
    options: ["mustn't", "don't must", "aren't must", "mustn't to"],
    correctIndex: 0,
    explanation:
      "Menyentuh lukisan di museum merupakan larangan tegas. Modal 'must' langsung ditambah 'not' menjadi 'mustn't' dan diikuti kata kerja bentuk dasar ('touch') tanpa tambahan kata bantu lain.",
    keyRule: "Larangan tegas: S + mustn't (must not) + V1",
    distractorNote:
      "Modal verb tidak pernah menggunakan 'don't' ('don't must') atau 'to be' ('aren't must'), serta tidak diikuti 'to' ('mustn't to').",
    translation:
      "Pengunjung dilarang keras menyentuh lukisan-lukisan di dalam museum.",
  },
  {
    id: "pt-a1-16",
    level: "A1",
    skillFocus: "Wh- Question in Simple Past",
    prompt: "What time ___ the train arrive at the station yesterday?",
    options: ["was", "does", "did", "had"],
    correctIndex: 2,
    explanation:
      "Pertanyaan ini menanyakan kejadian lampau ('yesterday') dan sudah memiliki kata kerja utama bentuk dasar ('arrive'). Oleh karena itu, kata bantu tanya yang wajib dipakai adalah 'did'.",
    keyRule: "Wh- Question Simple Past Verbal: Wh- + did + S + V1?",
    distractorNote:
      "'was' tidak cocok dengan kata kerja dasar 'arrive'. 'does' dipakai untuk Present Simple. 'had' memerlukan bentuk V3 ('arrived'), bukan V1.",
    translation: "Jam berapa kereta itu tiba di stasiun kemarin?",
  },
  {
    id: "pt-a1-17",
    level: "A1",
    skillFocus: "Everyday Collocation",
    prompt: "Can you ___ a photo of us in front of the monument?",
    options: ["make", "take", "do", "give"],
    correctIndex: 1,
    explanation:
      "Dalam bahasa Inggris, pasangan kata alami (kolokasi) untuk kegiatan memotret atau mengambil gambar adalah 'take a photo' atau 'take a picture'.",
    keyRule: "Collocation: take a photo / take a picture / take a break",
    distractorNote:
      "'make a photo' adalah terjemahan harfiah yang kurang alami dalam bahasa Inggris. 'do a photo' dan 'give a photo' juga tidak sesuai dengan makna memotret.",
    translation:
      "Bisakah kamu memotret kami di depan monumen itu?",
  },
  {
    id: "pt-a1-18",
    level: "A1",
    skillFocus: "Would like (Polite Request)",
    prompt: "Good evening. I ___ to order a bowl of chicken soup, please.",
    options: ["would like", "am like", "would liking", "wanting"],
    correctIndex: 0,
    explanation:
      "Ungkapan standar dan sopan ketika memesan makanan atau menyampaikan keinginan adalah 'would like to + V1'. Ungkapan ini terdengar jauh lebih santun dibandingkan 'I want'.",
    keyRule: "Permintaan sopan: S + would like + to + V1",
    distractorNote:
      "'am like' bermakna 'saya seperti'. 'would liking' salah karena modal 'would' wajib diikuti V1 ('like'). 'wanting' tidak bisa langsung menjadi predikat tanpa 'am' dan tidak umum di konteks ini.",
    translation:
      "Selamat malam. Saya ingin memesan semangkuk sup ayam, ya.",
  },
  {
    id: "pt-a1-19",
    level: "A1",
    skillFocus: "Preposition of Movement",
    prompt: "We usually walk ___ the bridge to get to the train station.",
    options: ["across", "between", "underneath of", "at"],
    correctIndex: 0,
    explanation:
      "Gerakan berpindah dari satu sisi jembatan ke sisi seberangnya menggunakan preposisi arah 'across' ('walk across the bridge').",
    keyRule: "across = menyeberang dari satu sisi ke sisi lain",
    distractorNote:
      "'between' membutuhkan dua objek pembanding. 'underneath of' tidak baku (cukup 'underneath' atau 'under'). 'at' menunjukkan posisi diam di titik lokasi, bukan pergerakan.",
    translation:
      "Kami biasanya berjalan menyeberangi jembatan untuk sampai ke stasiun kereta.",
  },
  {
    id: "pt-a1-20",
    level: "A1",
    skillFocus: "Vocabulary in Context (Daily Routine)",
    prompt: "Don't forget to ___ the lights when you leave the room.",
    options: ["turn off", "turn in", "put on", "take out"],
    correctIndex: 0,
    explanation:
      "Saat meninggalkan ruangan, tindakan yang logis terhadap lampu adalah mematikannya. Phrasal verb yang tepat untuk mematikan listrik/lampu adalah 'turn off'.",
    keyRule: "turn off = mematikan perangkat | turn on = menyalakan",
    distractorNote:
      "'turn in' berarti menyerahkan tugas atau pergi tidur, 'put on' berarti mengenakan pakaian, dan 'take out' berarti mengeluarkan sesuatu (mis. sampah).",
    translation:
      "Jangan lupa mematikan lampu saat kamu meninggalkan ruangan.",
  },

  // =========================================================================
  // A2 (20 questions)
  // =========================================================================
  {
    id: "pt-a2-1",
    level: "A2",
    skillFocus: "Comparatives",
    prompt:
      "This online course is much ___ organized and ___ effective than the old handbook.",
    options: ["more / more", "better / more", "good / most", "well / as"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Sebelum participle 'organized', adverb pembanding dari 'well' (bagaimana kursus ini disusun) adalah bentuk tak beraturan 'better', sehingga menjadi 'better organized'. Rumpang 2: Kata sifat panjang 'effective' (3 suku kata) yang diikuti 'than' memakai awalan komparatif 'more', yaitu 'more effective than'.",
    keyRule: "Comparative tak beraturan: well/good → better | Panjang: more + adj + than",
    distractorNote:
      "'more / more' salah karena 'more organized' tidak sealami 'better organized' dan biasanya memakai penguat 'much better'. 'good / most' mencampur bentuk dasar dengan superlatif. 'well / as' tidak selaras dengan kata 'than'.",
    translation:
      "Kursus daring ini jauh lebih tertata dan lebih efektif dibandingkan buku panduan lama.",
  },
  {
    id: "pt-a2-2",
    level: "A2",
    skillFocus: "Past Continuous + Simple Past",
    prompt: "We ___ dinner when the electricity suddenly ___ out.",
    options: [
      "cooked / went",
      "were cooking / went",
      "were cooking / was going",
      "are cooking / went",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Aktivitas memasak makan malam berlangsung lebih lama sebagai latar belakang di masa lalu ketika kejadian lain datang, sehingga memakai Past Continuous ('were cooking' untuk subjek 'We'). Rumpang 2: Padamnya listrik ('suddenly') adalah kejadian singkat yang menyela di tengah aktivitas memasak, sehingga memakai Simple Past V2 ('went' dari 'go out').",
    keyRule: "S + was/were + V-ing + when + S + V2 (kejadian penyela)",
    distractorNote:
      "'cooked / went' tidak membedakan aksi latar yang sedang berlangsung. 'were cooking / was going' salah karena listrik padam secara mendadak, bukan berlangsung lama. 'are cooking' salah waktu (Present).",
    translation:
      "Kami sedang memasak makan malam ketika listrik tiba-tiba padam.",
  },
  {
    id: "pt-a2-3",
    level: "A2",
    skillFocus: "Superlatives",
    prompt: "That was ___ movie I have ever watched in this cinema.",
    options: [
      "the excitingest",
      "more exciting",
      "the most exciting",
      "most exciting",
    ],
    correctIndex: 2,
    explanation:
      "Frasa 'I have ever watched' menandakan perbandingan paling tinggi dari seluruh pengalaman menonton (superlatif). Karena 'exciting' terdiri dari 3 suku kata, gunakan pola 'the most + adjective' -> 'the most exciting'.",
    keyRule: "Superlative 2+ suku kata: the most + adjective",
    distractorNote:
      "'the excitingest' salah karena akhiran '-est' hanya untuk kata sifat pendek. 'more exciting' adalah komparatif untuk dua hal. 'most exciting' kehilangan artikel wajib 'the'.",
    translation:
      "Itu adalah film paling seru yang pernah saya tonton di bioskop ini.",
  },
  {
    id: "pt-a2-4",
    level: "A2",
    skillFocus: "Present Perfect (ever / never)",
    prompt: "Have you ___ tried traditional Acehnese coffee before?",
    options: ["never", "ever", "already", "since"],
    correctIndex: 1,
    explanation:
      "Kalimat tanya ini menanyakan apakah lawan bicara pernah mengalami sesuatu sepanjang hidupnya hingga saat ini. Dalam kalimat tanya Present Perfect, kata keterangan yang baku adalah 'ever' ('pernah').",
    keyRule: "Have/Has + S + ever + V3? (pertanyaan pengalaman hidup)",
    distractorNote:
      "'never' dipakai dalam kalimat berita positif bermakna negatif ('I have never tried'). 'already' berarti 'sudah' (biasanya pernyataan positif). 'since' diikuti titik awal waktu.",
    translation:
      "Apakah kamu pernah mencoba kopi tradisional Aceh sebelumnya?",
  },
  {
    id: "pt-a2-5",
    level: "A2",
    skillFocus: "Present Perfect (already / yet)",
    prompt:
      "Arif hasn't replied to my message ___, so I will wait until noon.",
    options: ["already", "just", "yet", "still not"],
    correctIndex: 2,
    explanation:
      "Kalimat berbentuk negatif Present Perfect ('hasn't replied') dan kata rumpang berada di akhir klausa. Gunakan 'yet' untuk menyatakan bahwa tindakan tersebut masih belum terjadi hingga sekarang.",
    keyRule: "Negatif Present Perfect: S + haven't/hasn't + V3 + ... + yet",
    distractorNote:
      "'already' dan 'just' umumnya digunakan pada kalimat positif sebelum V3. 'still not' akan menimbulkan negasi ganda karena sudah ada kata 'hasn't'.",
    translation:
      "Arif belum membalas pesan saya, jadi saya akan menunggu sampai siang.",
  },
  {
    id: "pt-a2-6",
    level: "A2",
    skillFocus: "First Conditional",
    prompt:
      "If the bus ___ on time tomorrow, we won't miss the morning briefing.",
    options: ["arrives", "will arrive", "arrived", "is arriving will"],
    correctIndex: 0,
    explanation:
      "Ini adalah pengandaian realistis di masa depan (First Conditional), terlihat dari klausa hasil 'we won't miss'. Pada klausa syarat setelah 'If', kita wajib memakai Simple Present (subjek tunggal 'the bus' -> 'arrives'), bukan 'will'.",
    keyRule: "First Conditional: If + S + V1(-s/-es), S + will/won't + V1",
    distractorNote:
      "Jangan menaruh 'will' di dalam klausa 'If' ('will arrive'). 'arrived' dipakai untuk Type 2 (pengandaian tidak nyata), dan 'is arriving will' tidak gramatikal.",
    translation:
      "Jika busnya tiba tepat waktu besok, kita tidak akan ketinggalan pengarahan pagi.",
  },
  {
    id: "pt-a2-7",
    level: "A2",
    skillFocus: "Used to (Past Habit)",
    prompt:
      "When I lived in Malang, I ___ ride my bicycle to school every day.",
    options: ["use to", "used to", "am used to", "was use to"],
    correctIndex: 1,
    explanation:
      "Klausa 'When I lived in Malang' menunjukkan kebiasaan masa lalu yang kini sudah berakhir. Untuk menyatakannya sebelum kata kerja dasar ('ride'), gunakan 'used to + V1'.",
    keyRule: "Kebiasaan lampau: S + used to + V1",
    distractorNote:
      "'use to' hanya dipakai jika didahului 'didn't' atau 'Did'. 'am used to' bermakna terbiasa saat ini dan wajib diikuti V-ing. 'was use to' salah bentuk.",
    translation:
      "Ketika saya tinggal di Malang, saya dulu biasa bersepeda ke sekolah setiap hari.",
  },
  {
    id: "pt-a2-8",
    level: "A2",
    skillFocus: "Quantifiers (too / enough)",
    prompt: "This suitcase is ___ heavy for me to carry upstairs alone.",
    options: ["enough", "too", "many", "very much"],
    correctIndex: 1,
    explanation:
      "Kalimat menyatakan berat koper tersebut melampaui batas sehingga tidak mampu diangkat sendirian. Pola baku untuk makna 'terlalu ... untuk dilakukan' adalah 'too + adjective + for someone + to V1'.",
    keyRule: "too + adjective + (for O) + to V1 = terlalu ... untuk ...",
    distractorNote:
      "'enough' diletakkan sesudah kata sifat dan bermakna positif ('cukup'). 'many' hanya untuk kata benda jamak. 'very much' tidak menerangkan kata sifat 'heavy' sebelum 'to carry'.",
    translation:
      "Koper ini terlalu berat bagi saya untuk diangkat ke lantai atas sendirian.",
  },
  {
    id: "pt-a2-9",
    level: "A2",
    skillFocus: "Enough Word Order",
    prompt: "Is the room ___ for twenty participants to sit comfortably?",
    options: ["enough large", "large enough", "too large", "largely enough"],
    correctIndex: 1,
    explanation:
      "Konteks menanyakan apakah kapasitas ruangan memadai ('cukup luas'). Aturan posisi kata 'enough' ketika menerangkan kata sifat adalah diletakkan tepat SETELAH kata sifatnya, sehingga menjadi 'large enough'.",
    keyRule: "Adjective + enough | enough + Noun",
    distractorNote:
      "'enough large' keliru karena urutan 'enough' di depan hanya berlaku untuk kata benda ('enough chairs'). 'too large' bermakna berlebihan/negatif. 'largely' adalah adverb ('sebagian besar').",
    translation:
      "Apakah ruangan itu cukup luas untuk dua puluh peserta duduk dengan nyaman?",
  },
  {
    id: "pt-a2-10",
    level: "A2",
    skillFocus: "Relative Pronouns (who / which)",
    prompt: "The technician ___ fixed our router was very polite.",
    options: ["which", "who", "whom", "where"],
    correctIndex: 1,
    explanation:
      "Kata rumpang merujuk pada orang ('The technician') dan berfungsi sebagai subjek dari kata kerja 'fixed'. Oleh karena itu, relative pronoun yang tepat adalah 'who'.",
    keyRule: "who + verb (untuk subjek orang) | which (benda) | where (tempat)",
    distractorNote:
      "'which' digunakan untuk benda/hewan, 'where' untuk tempat, dan 'whom' hanya untuk objek orang (tidak bisa langsung diikuti verb 'fixed').",
    translation:
      "Teknisi yang memperbaiki router kami sangat sopan.",
  },
  {
    id: "pt-a2-11",
    level: "A2",
    skillFocus: "Modal of Advice (Should)",
    prompt:
      "You have a sore throat; you ___ drink warm water and rest your voice.",
    options: ["should", "have", "ought", "must to"],
    correctIndex: 0,
    explanation:
      "Saat memberikan saran kesehatan yang ringan dan ramah, modal yang paling tepat diikuti langsung oleh kata kerja dasar 'drink' adalah 'should'.",
    keyRule: "Saran: S + should + V1 | S + ought to + V1",
    distractorNote:
      "'have' dan 'ought' tidak lengkap karena keduanya membutuhkan 'to' sebelum 'drink'. 'must to' salah karena modal 'must' tidak boleh diikuti 'to'.",
    translation:
      "Kamu sedang sakit tenggorokan; kamu sebaiknya minum air hangat dan mengistirahatkan suaramu.",
  },
  {
    id: "pt-a2-12",
    level: "A2",
    skillFocus: "Gerund vs Infinitive (decide)",
    prompt:
      "After discussing the budget, the team decided ___ the event to next month.",
    options: ["postponing", "postpone", "to postpone", "postponed"],
    correctIndex: 2,
    explanation:
      "Kata kerja 'decide' (memutuskan) termasuk kelompok verb yang selalu diikuti oleh to-infinitive ('to + V1'), sehingga bentuk yang tepat adalah 'decided to postpone'.",
    keyRule: "decide / plan / hope / promise + to + V1",
    distractorNote:
      "'postponing' (gerund) tidak berpasangan dengan 'decide'. 'postpone' (tanpa 'to') dan 'postponed' (V2) tidak dapat langsung mengikuti 'decided'.",
    translation:
      "Setelah mendiskusikan anggaran, tim memutuskan untuk menunda acara tersebut ke bulan depan.",
  },
  {
    id: "pt-a2-13",
    level: "A2",
    skillFocus: "Preposition + Gerund",
    prompt:
      "Thank you for ___ me prepare the presentation slides last night.",
    options: ["help", "helping", "to help", "helped"],
    correctIndex: 1,
    explanation:
      "Aturan universal dalam bahasa Inggris menyatakan bahwa apabila ada kata kerja yang jatuh tepat setelah preposisi ('for', 'in', 'about', 'without'), kata kerja tersebut wajib diubah ke bentuk gerund (V-ing), yaitu 'helping'.",
    keyRule: "Preposisi (for, of, in, at, without) + V-ing",
    distractorNote:
      "'help', 'to help', dan 'helped' tidak dapat digunakan langsung setelah preposisi 'for'.",
    translation:
      "Terima kasih sudah membantu saya menyiapkan slide presentasi tadi malam.",
  },
  {
    id: "pt-a2-14",
    level: "A2",
    skillFocus: "As ... As Equality Comparison",
    prompt: "The new laptop isn't ___ heavy ___ my previous one.",
    options: ["so / than", "as / as", "more / as", "same / like"],
    correctIndex: 1,
    explanation:
      "Rumpang 1: Sebelum kata sifat dasar 'heavy' dalam pola perbandingan kesetaraan/tidak setara, kita memakai kata 'as' (membentuk 'isn't as heavy'). Rumpang 2: Pasangan baku yang menutup 'as + adjective' untuk menunjuk pembanding ('my previous one') adalah 'as', bukan 'than'.",
    keyRule: "Perbandingan setara/negatif: (not) as + adjective + as",
    distractorNote:
      "'so / than' dan 'more / as' mencampur dua pola berbeda (seharusnya 'more ... than' atau 'as ... as'). 'same / like' tidak dipakai mengapit kata sifat 'heavy'.",
    translation:
      "Laptop baru ini tidak seberat laptop saya sebelumnya.",
  },
  {
    id: "pt-a2-15",
    level: "A2",
    skillFocus: "Indefinite Pronouns",
    prompt: "Did ___ leave a blue umbrella near the reception desk?",
    options: ["nobody", "anyone", "everyone", "nothing"],
    correctIndex: 1,
    explanation:
      "Kalimat ini adalah pertanyaan Yes/No terbuka mengenai apakah ada orang yang meninggalkan payung. Dalam kalimat tanya netral, gunakan indefinite pronoun 'anyone' ('siapa pun / seseorang').",
    keyRule: "Pertanyaan terbuka: anyone / anybody | Pernyataan positif: someone",
    distractorNote:
      "'nobody' mengandung makna negatif sehingga janggal di pertanyaan ini. 'everyone' berarti semua orang (kurang logis untuk satu payung). 'nothing' dipakai untuk benda, bukan orang.",
    translation:
      "Apakah ada seseorang yang meninggalkan payung biru di dekat meja resepsionis?",
  },
  {
    id: "pt-a2-16",
    level: "A2",
    skillFocus: "Don't have to vs Mustn't",
    prompt: "Tomorrow is a public holiday, so you ___ wake up at 5 a.m.",
    options: ["mustn't", "don't have to", "cannot", "haven't to"],
    correctIndex: 1,
    explanation:
      "Karena besok hari libur nasional, bangun pagi bukanlah keharusan — tetapi bukan berarti dilarang. Untuk menyatakan 'tidak perlu / tidak wajib', gunakan 'don't have to'.",
    keyRule: "don't have to = tidak wajib | mustn't = dilarang keras",
    distractorNote:
      "'mustn't' terlalu keras karena berarti dilarang. 'cannot' berarti tidak mampu. 'haven't to' adalah bentuk negatif yang tidak baku dalam Present Simple (harus pakai 'don't have to').",
    translation:
      "Besok adalah hari libur nasional, jadi kamu tidak perlu bangun jam 5 pagi.",
  },
  {
    id: "pt-a2-17",
    level: "A2",
    skillFocus: "Reflexive Pronouns",
    prompt: "Be careful with that sharp knife or you might cut ___.",
    options: ["you", "your", "yourself", "yours"],
    correctIndex: 2,
    explanation:
      "Subjek klausa kedua adalah 'you' dan objek yang terkena tindakan 'cut' juga orang yang sama. Ketika subjek dan objek merujuk pada diri sendiri, wajib gunakan reflexive pronoun 'yourself'.",
    keyRule: "Subjek = Objek → Reflexive Pronoun (you → yourself)",
    distractorNote:
      "'you' tidak dipakai jika pelaku dan korbannya orang yang sama. 'your' memerlukan noun setelahnya. 'yours' adalah possessive pronoun ('milikmu').",
    translation:
      "Hati-hati dengan pisau tajam itu atau kamu bisa melukai dirimu sendiri.",
  },
  {
    id: "pt-a2-18",
    level: "A2",
    skillFocus: "Connectors (Although vs Because)",
    prompt:
      "___ the weather was chilly, we still enjoyed walking around the lake.",
    options: ["Because", "Although", "So", "Therefore"],
    correctIndex: 1,
    explanation:
      "Ada hubungan kontras antara 'cuaca terasa dingin' dan 'kami tetap menikmati berjalan mengelilingi danau' (diperkuat kata 'still'). Konjungsi yang menghubungkan dua klausa bertentangan adalah 'Although'.",
    keyRule: "Pertentangan: Although + S + V, S + V",
    distractorNote:
      "'Because' menyatakan sebab-akibat langsung. 'So' dan 'Therefore' menyatakan akibat ('sehingga / oleh karena itu') dan tidak diletakkan di awal anak kalimat pertama sebelum koma seperti ini.",
    translation:
      "Meskipun cuacanya dingin, kami tetap menikmati berjalan-jalan di sekitar danau.",
  },
  {
    id: "pt-a2-19",
    level: "A2",
    skillFocus: "Vocabulary in Context (Travel)",
    prompt: "Please arrive at the airport two hours before your ___ time.",
    options: ["departure", "receipt", "delivery", "salary"],
    correctIndex: 0,
    explanation:
      "Dalam konteks bandara ('airport'), istilah standar untuk jadwal pesawat berangkat adalah 'departure time' (waktu keberangkatan).",
    keyRule: "Travel vocab: departure = keberangkatan | arrival = kedatangan",
    distractorNote:
      "'receipt' adalah struk/bukti pembayaran, 'delivery' adalah pengiriman barang, dan 'salary' adalah gaji.",
    translation:
      "Harap tiba di bandara dua jam sebelum waktu keberangkatan Anda.",
  },
  {
    id: "pt-a2-20",
    level: "A2",
    skillFocus: "A few vs A little",
    prompt:
      "We only have ___ minutes left before the session begins, and ___ time to review.",
    options: [
      "a little / a few",
      "a few / a little",
      "many / a few",
      "few / many",
    ],
    correctIndex: 1,
    explanation:
      "Rumpang 1: 'Minutes' adalah countable noun jamak (menit bisa dihitung satu, dua, tiga), sehingga memakai 'a few'. Rumpang 2: 'Time' dalam arti ketersediaan waktu secara umum adalah uncountable noun, sehingga pasangan yang tepat adalah 'a little'.",
    keyRule: "a few + countable plural noun | a little + uncountable noun",
    distractorNote:
      "'a little / a few' terbalik penempatannya. 'many' tidak cocok dengan konteks 'only' yang bermakna sedikit serta tidak bisa dipakai di depan 'time' ('many time' salah). 'few / many' pun bertentangan dengan konteks waktu yang terbatas.",
    translation:
      "Kita hanya punya beberapa menit tersisa sebelum sesi dimulai, dan sedikit waktu untuk meninjau ulang.",
  },
];
