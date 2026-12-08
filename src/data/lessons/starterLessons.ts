import type { LessonItem } from "@/types/learning";
import { ADVANCED_LESSONS } from "@/data/lessons/advancedLessons";

const CORE_STARTER_LESSONS: LessonItem[] = [
  {
    id: "pre-a1-alphabet-greetings",
    order: 1,
    title: "Alphabet & Basic Greetings",
    level: "Pre-A1",
    skill: "vocabulary",
    estimatedMinutes: 10,
    description:
      "Mengenal sapaan dasar sehari-hari seperti Hello, Good morning, dan cara menyapa dengan ramah.",
    learningObjective:
      "Mampu menyapa orang lain dalam bahasa Inggris sesuai waktu dan situasi sederhana.",
    prerequisiteIds: [],
    relatedVocabularyCategory: "Greetings & Polite Words",
    sections: [
      {
        title: "1. Sapaan Dasar (Basic Greetings)",
        explanation:
          "Dalam bahasa Inggris, kita menggunakan sapaan yang berbeda sesuai waktu. Untuk situasi santai kapan saja, gunakan 'Hello' atau 'Hi'.",
        examples: [
          {
            english: "Hello! Nice to meet you.",
            indonesian: "Halo! Senang bertemu denganmu.",
          },
          {
            english: "Good morning.",
            indonesian: "Selamat pagi (digunakan dari pagi hingga pukul 12 siang).",
          },
          {
            english: "Good afternoon.",
            indonesian: "Selamat siang/sore (pukul 12 siang hingga sekitar pukul 6 sore).",
          },
          {
            english: "Good evening.",
            indonesian: "Selamat malam (saat bertemu di malam hari).",
          },
        ],
        commonMistake: {
          wrong: "Good night! (saat baru bertemu di malam hari)",
          correct: "Good evening! (saat bertemu) / Good night! (saat berpisah atau hendak tidur)",
          reason:
            "'Good night' digunakan untuk berpisah atau mengucapkan selamat tidur, bukan sapaan pembuka.",
        },
      },
      {
        title: "2. Menanyakan Kabar",
        explanation:
          "Setelah menyapa, kita sering menanyakan kabar dengan 'How are you?' dan menjawab secara singkat dan sopan.",
        formula: "How are you? -> I am fine, thank you.",
        examples: [
          {
            english: "How are you today?",
            indonesian: "Bagaimana kabarmu hari ini?",
          },
          {
            english: "I am good, thank you. And you?",
            indonesian: "Saya baik, terima kasih. Dan kamu?",
          },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-greetings-1",
        question:
          "Sapaan apa yang tepat saat Anda baru bertemu teman pada pukul 8 malam?",
        options: ["Good night", "Good evening", "Good morning"],
        correctIndex: 1,
        explanation:
          "'Good evening' digunakan sebagai sapaan pembuka di malam hari, sedangkan 'Good night' digunakan saat berpisah atau akan tidur.",
      },
      {
        id: "qc-greetings-2",
        question: "Apa arti dari 'Thank you'?",
        options: ["Permisi", "Maaf", "Terima kasih"],
        correctIndex: 2,
        explanation:
          "'Thank you' berarti terima kasih. Anda juga bisa menyingkatnya menjadi 'Thanks' dalam situasi santai.",
      },
    ],
  },
  {
    id: "pre-a1-polite-introductions",
    order: 2,
    title: "Polite Expressions & Introductions",
    level: "Pre-A1",
    skill: "speaking",
    estimatedMinutes: 12,
    description:
      "Ungkapan sopan (please, sorry, excuse me) dan cara memperkenalkan nama diri dengan kalimat sederhana.",
    learningObjective:
      "Mampu menggunakan ungkapan sopan dasar dan memperkenalkan nama sendiri dalam bahasa Inggris.",
    prerequisiteIds: ["pre-a1-alphabet-greetings"],
    relatedVocabularyCategory: "Greetings & Polite Words",
    sections: [
      {
        title: "1. Ungkapan Sopan Sehari-hari",
        explanation:
          "Empat kata sopan ini sangat sering dipakai dalam percakapan bahasa Inggris.",
        examples: [
          {
            english: "Please help me.",
            indonesian: "Tolong bantu saya.",
            note: "'Please' membuat permintaan terdengar sopan.",
          },
          {
            english: "Excuse me, where is the station?",
            indonesian: "Permisi, di mana stasiun?",
            note: "'Excuse me' dipakai untuk meminta izin atau perhatian.",
          },
          {
            english: "I am sorry.",
            indonesian: "Saya minta maaf.",
          },
          {
            english: "You are welcome.",
            indonesian: "Sama-sama (balasan untuk 'Thank you').",
          },
        ],
      },
      {
        title: "2. Memperkenalkan Diri",
        explanation:
          "Gunakan pola sederhana berikut untuk menyebutkan nama Anda.",
        formula: "Hello, my name is [Nama]. / I am [Nama].",
        examples: [
          {
            english: "Hello, my name is Rani.",
            indonesian: "Halo, nama saya Rani.",
          },
          {
            english: "I am from Indonesia.",
            indonesian: "Saya berasal dari Indonesia.",
          },
        ],
        commonMistake: {
          wrong: "My name Rani.",
          correct: "My name is Rani.",
          reason:
            "Kalimat bahasa Inggris memerlukan kata kerja penghubung 'is' di antara 'My name' dan nama Anda.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-intro-1",
        question:
          "Kata apa yang tepat diucapkan untuk meminta perhatian seseorang dengan sopan sebelum bertanya?",
        options: ["You are welcome", "Excuse me", "Goodbye"],
        correctIndex: 1,
        explanation:
          "'Excuse me' berarti 'Permisi', cocok dipakai saat ingin bertanya atau melewati seseorang.",
      },
      {
        id: "qc-intro-2",
        question: "Manakah kalimat perkenalan yang benar?",
        options: [
          "My name is Budi.",
          "My name Budi.",
          "I name is Budi.",
        ],
        correctIndex: 0,
        explanation:
          "Pola yang benar adalah 'My name is [Nama]' atau 'I am [Nama]'.",
      },
    ],
  },
  {
    id: "pre-a1-subject-pronouns",
    order: 3,
    title: "Subject Pronouns (Kata Ganti Subjek)",
    level: "Pre-A1",
    skill: "grammar",
    estimatedMinutes: 12,
    description:
      "Mengenal kata ganti orang (I, You, We, They, He, She, It) sebagai dasar membentuk kalimat.",
    learningObjective:
      "Membedakan penggunaan 7 kata ganti subjek bahasa Inggris dengan tepat.",
    prerequisiteIds: ["pre-a1-polite-introductions"],
    relatedVocabularyCategory: "People & Pronouns",
    sections: [
      {
        title: "1. Tujuh Kata Ganti Subjek",
        explanation:
          "Subjek adalah pelaku atau topik utama di awal kalimat. Dalam bahasa Inggris, kata ganti orang dibedakan untuk laki-laki, perempuan, dan benda/hewan.",
        examples: [
          { english: "I", indonesian: "Saya (selalu ditulis huruf kapital 'I')" },
          { english: "You", indonesian: "Kamu / Kalian" },
          { english: "We", indonesian: "Kami / Kita" },
          { english: "They", indonesian: "Mereka" },
          { english: "He", indonesian: "Dia (laki-laki tunggal)" },
          { english: "She", indonesian: "Dia (perempuan tunggal)" },
          { english: "It", indonesian: "Ini / Itu (untuk 1 benda, tempat, atau hewan)" },
        ],
        commonMistake: {
          wrong: "i am a student.",
          correct: "I am a student.",
          reason:
            "Kata ganti 'I' (saya) selalu ditulis dengan huruf kapital meskipun berada di tengah kalimat.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-pronouns-1",
        question:
          "Kata ganti apa yang digunakan untuk menggantikan 'Siti' (satu orang perempuan)?",
        options: ["He", "She", "It"],
        correctIndex: 1,
        explanation: "'She' digunakan untuk dia perempuan tunggal.",
      },
      {
        id: "qc-pronouns-2",
        question:
          "Kata ganti apa yang digunakan untuk satu buah buku ('a book')?",
        options: ["They", "He", "It"],
        correctIndex: 2,
        explanation:
          "'It' digunakan untuk satu benda, hewan, atau konsep tunggal.",
      },
    ],
  },
  {
    id: "pre-a1-to-be",
    order: 4,
    title: "To Be: am, is, are",
    level: "Pre-A1",
    skill: "grammar",
    estimatedMinutes: 15,
    description:
      "Memasangkan kata ganti subjek dengan am, is, atau are untuk membuat kalimat pernyataan dasar.",
    learningObjective:
      "Mampu memilih 'am', 'is', atau 'are' sesuai subjeknya dalam kalimat positif sederhana.",
    prerequisiteIds: ["pre-a1-subject-pronouns"],
    relatedVocabularyCategory: "Basic Adjectives",
    sections: [
      {
        title: "1. Pasangan Subjek dan To Be",
        explanation:
          "Dalam bahasa Indonesia kita tidak punya kata khusus sebelum kata sifat atau profesi (misal: 'Saya senang'). Dalam bahasa Inggris, kita wajib memakai 'am', 'is', atau 'are'.",
        formula: "I + am | He / She / It + is | You / We / They + are",
        examples: [
          { english: "I am happy.", indonesian: "Saya senang." },
          { english: "She is a teacher.", indonesian: "Dia seorang guru." },
          { english: "It is a new book.", indonesian: "Ini sebuah buku baru." },
          { english: "They are my friends.", indonesian: "Mereka teman-teman saya." },
        ],
        commonMistake: {
          wrong: "You is my friend.",
          correct: "You are my friend.",
          reason:
            "Subjek 'You' selalu berpasangan dengan 'are', baik untuk satu orang maupun banyak orang.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-tobe-1",
        question: "Lengkapi kalimat berikut: 'We ___ ready to learn.'",
        options: ["am", "is", "are"],
        correctIndex: 2,
        explanation: "Subjek 'We' selalu berpasangan dengan 'are'.",
      },
      {
        id: "qc-tobe-2",
        question: "Lengkapi kalimat berikut: 'He ___ from Bandung.'",
        options: ["am", "is", "are"],
        correctIndex: 1,
        explanation: "Subjek tunggal 'He' berpasangan dengan 'is'.",
      },
    ],
  },
  {
    id: "a1-nouns-articles-numbers",
    order: 5,
    title: "Nouns, Articles (a/an), & Numbers",
    level: "A1",
    skill: "vocabulary",
    estimatedMinutes: 15,
    description:
      "Menyebutkan benda sehari-hari dengan artikel 'a' atau 'an' serta angka dasar 1–10.",
    learningObjective:
      "Memahami kapan memakai 'a' dan 'an' sebelum kata benda tunggal, serta mengenal angka dasar.",
    prerequisiteIds: ["pre-a1-to-be"],
    relatedVocabularyCategory: "Daily Objects",
    sections: [
      {
        title: "1. Artikel 'a' dan 'an' (Satu / Sebuah)",
        explanation:
          "Untuk benda tunggal yang bisa dihitung, gunakan 'a' sebelum bunyi huruf mati (konsonan) dan 'an' sebelum bunyi huruf hidup (vokal: a, e, i, o, u).",
        formula: "a + bunyi konsonan (a book) | an + bunyi vokal (an apple)",
        examples: [
          { english: "a pen", indonesian: "sebuah pulpen" },
          { english: "a table", indonesian: "sebuah meja" },
          { english: "an apple", indonesian: "sebuah apel" },
          { english: "an umbrella", indonesian: "sebuah payung" },
        ],
        commonMistake: {
          wrong: "I have a apple.",
          correct: "I have an apple.",
          reason:
            "Kata 'apple' diawali bunyi vokal, sehingga menggunakan 'an' agar lebih mudah diucapkan.",
        },
      },
      {
        title: "2. Angka Dasar (One to Five)",
        explanation:
          "Jika bendanya lebih dari satu, tambahkan akhiran '-s' pada kata benda biasa.",
        examples: [
          { english: "one book", indonesian: "satu buku" },
          { english: "two books", indonesian: "dua buku" },
          { english: "three pens", indonesian: "tiga pulpen" },
        ],
      },
    ],
    quickChecks: [
      {
        id: "qc-articles-1",
        question: "Manakah frasa yang benar untuk 'sebuah apel'?",
        options: ["a apple", "an apple", "are apple"],
        correctIndex: 1,
        explanation:
          "'Apple' diawali bunyi vokal, jadi artikel yang benar adalah 'an'.",
      },
      {
        id: "qc-articles-2",
        question: "Bagaimana bentuk jamak yang tepat untuk 'two + book'?",
        options: ["two book", "two books", "a two books"],
        correctIndex: 1,
        explanation:
          "Kata benda jamak (lebih dari satu) ditambahkan '-s': 'two books'.",
      },
    ],
  },
  {
    id: "a1-daily-routines",
    order: 6,
    title: "Simple Sentences & Daily Routines",
    level: "A1",
    skill: "reading",
    estimatedMinutes: 15,
    description:
      "Membaca dan menyusun kalimat aktivitas sehari-hari menggunakan kata kerja umum.",
    learningObjective:
      "Memahami pola Subjek + Kata Kerja untuk menceritakan rutinitas harian sederhana.",
    prerequisiteIds: ["a1-nouns-articles-numbers"],
    relatedVocabularyCategory: "Common Verbs",
    sections: [
      {
        title: "1. Pola Kalimat Aktivitas Harian",
        explanation:
          "Untuk menceritakan kebiasaan sehari-hari dengan subjek I, You, We, atau They, gunakan kata kerja dasar tanpa perubahan.",
        formula: "Subjek (I/You/We/They) + Kata Kerja Dasar + Keterangan",
        examples: [
          {
            english: "I wake up at six o'clock.",
            indonesian: "Saya bangun pada pukul enam.",
          },
          {
            english: "I drink water every morning.",
            indonesian: "Saya minum air setiap pagi.",
          },
          {
            english: "We study English together.",
            indonesian: "Kami belajar bahasa Inggris bersama.",
          },
        ],
        commonMistake: {
          wrong: "I am study English every day.",
          correct: "I study English every day.",
          reason:
            "Untuk kebiasaan rutin dengan kata kerja aksi ('study', 'work', 'read'), tidak perlu menambahkan 'am' di depan kata kerja dasar.",
        },
      },
    ],
    quickChecks: [
      {
        id: "qc-routine-1",
        question: "Manakah kalimat yang benar untuk menyatakan kebiasaan belajar?",
        options: [
          "I am study English every day.",
          "I study English every day.",
          "I studying English every day.",
        ],
        correctIndex: 1,
        explanation:
          "Gunakan kata kerja dasar langsung setelah subjek 'I' untuk kebiasaan: 'I study English every day.'",
      },
      {
        id: "qc-routine-2",
        question: "Apa arti dari 'I drink water every morning'?",
        options: [
          "Saya tidur setiap malam.",
          "Saya minum air setiap pagi.",
          "Saya membaca buku setiap sore.",
        ],
        correctIndex: 1,
        explanation:
          "'Drink' = minum, 'water' = air, dan 'every morning' = setiap pagi.",
      },
    ],
  },
];

export const STARTER_LESSONS: LessonItem[] = [
  ...CORE_STARTER_LESSONS,
  ...ADVANCED_LESSONS,
];

export function getLessonById(lessonId: string): LessonItem | undefined {
  return STARTER_LESSONS.find((lesson) => lesson.id === lessonId);
}
