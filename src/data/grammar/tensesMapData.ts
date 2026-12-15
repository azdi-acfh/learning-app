import type { StarterLevel } from "@/types/learning";

export type TenseTimeAxis = "Present" | "Past" | "Future" | "Past Future";
export type TenseAspectAxis =
  | "Simple"
  | "Continuous"
  | "Perfect"
  | "Perfect Continuous";

export interface TenseMapEntry {
  id: string;
  name: string;
  timeAxis: TenseTimeAxis;
  aspectAxis: TenseAspectAxis;
  cefrLevel: StarterLevel;
  corePriority: boolean;
  functionId: string;
  formulaPositive: string;
  formulaNegative: string;
  formulaInterrogative: string;
  timeSignals: string[];
  example: {
    english: string;
    indonesian: string;
  };
  linkedGrammarTopicId?: string;
}

export const TENSE_TIME_AXES: readonly TenseTimeAxis[] = [
  "Present",
  "Past",
  "Future",
  "Past Future",
];

export const TENSE_ASPECT_AXES: readonly TenseAspectAxis[] = [
  "Simple",
  "Continuous",
  "Perfect",
  "Perfect Continuous",
];

export const SIXTEEN_TENSES_MAP: readonly TenseMapEntry[] = [
  // 1. PRESENT
  {
    id: "simple-present",
    name: "Simple Present",
    timeAxis: "Present",
    aspectAxis: "Simple",
    cefrLevel: "A1",
    corePriority: true,
    functionId:
      "Menyatakan kebiasaan rutin, jadwal tetap, dan fakta umum yang selalu berlaku.",
    formulaPositive: "S + V1 (-s/-es)  |  S + am/is/are + ANA",
    formulaNegative: "S + don't/doesn't + V1  |  S + am/is/are + not",
    formulaInterrogative: "Do/Does + S + V1?  |  Am/Is/Are + S + ANA?",
    timeSignals: ["every day", "usually", "always", "seldom"],
    example: {
      english: "She practices English for thirty minutes every morning.",
      indonesian: "Dia berlatih bahasa Inggris selama 30 menit setiap pagi.",
    },
    linkedGrammarTopicId: "present-simple",
  },
  {
    id: "present-continuous",
    name: "Present Continuous",
    timeAxis: "Present",
    aspectAxis: "Continuous",
    cefrLevel: "A1",
    corePriority: true,
    functionId:
      "Menyatakan aktivitas yang sedang berlangsung detik ini atau rencana sementara dalam waktu dekat.",
    formulaPositive: "S + am/is/are + V-ing",
    formulaNegative: "S + am/is/are + not + V-ing",
    formulaInterrogative: "Am/Is/Are + S + V-ing?",
    timeSignals: ["now", "right now", "at the moment", "Look!"],
    example: {
      english: "We are reviewing the sixteen tenses matrix right now.",
      indonesian: "Kami sedang mengulas matriks 16 tenses saat ini.",
    },
    linkedGrammarTopicId: "present-continuous",
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    timeAxis: "Present",
    aspectAxis: "Perfect",
    cefrLevel: "B1",
    corePriority: true,
    functionId:
      "Menyatakan pengalaman hidup atau kejadian yang dimulai di masa lalu dan hasilnya terasa hingga sekarang.",
    formulaPositive: "S + have/has + V3  |  S + have/has + been + ANA",
    formulaNegative: "S + have/has + not + V3",
    formulaInterrogative: "Have/Has + S + V3?",
    timeSignals: ["since", "for", "already", "yet", "ever"],
    example: {
      english: "I have lived in Yogyakarta since 2021.",
      indonesian: "Saya telah tinggal di Yogyakarta sejak tahun 2021.",
    },
    linkedGrammarTopicId: "present-perfect",
  },
  {
    id: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    timeAxis: "Present",
    aspectAxis: "Perfect Continuous",
    cefrLevel: "B2",
    corePriority: false,
    functionId:
      "Menekankan durasi aktivitas yang sudah dimulai di masa lalu dan masih terus berlangsung sampai saat ini.",
    formulaPositive: "S + have/has + been + V-ing",
    formulaNegative: "S + have/has + not + been + V-ing",
    formulaInterrogative: "Have/Has + S + been + V-ing?",
    timeSignals: ["for two hours", "since morning", "all day"],
    example: {
      english: "They have been waiting for the bus for twenty minutes.",
      indonesian: "Mereka sudah menunggu bus selama dua puluh menit (dan masih menunggu).",
    },
    linkedGrammarTopicId: "present-perfect",
  },

  // 2. PAST
  {
    id: "simple-past",
    name: "Simple Past",
    timeAxis: "Past",
    aspectAxis: "Simple",
    cefrLevel: "A1",
    corePriority: true,
    functionId:
      "Menceritakan kejadian atau keadaan yang sudah selesai tuntas di waktu lampau yang spesifik.",
    formulaPositive: "S + V2  |  S + was/were + ANA",
    formulaNegative: "S + didn't + V1  |  S + wasn't/weren't",
    formulaInterrogative: "Did + S + V1?  |  Was/Were + S + ANA?",
    timeSignals: ["yesterday", "last week", "two days ago", "in 2022"],
    example: {
      english: "Yesterday I bought a new notebook and studied two units.",
      indonesian: "Kemarin saya membeli buku catatan baru dan mempelajari dua unit.",
    },
    linkedGrammarTopicId: "simple-past",
  },
  {
    id: "past-continuous",
    name: "Past Continuous",
    timeAxis: "Past",
    aspectAxis: "Continuous",
    cefrLevel: "A2",
    corePriority: false,
    functionId:
      "Menggambarkan aktivitas yang sedang berlangsung pada titik waktu lampau atau saat kejadian lain menyela.",
    formulaPositive: "S + was/were + V-ing",
    formulaNegative: "S + was/were + not + V-ing",
    formulaInterrogative: "Was/Were + S + V-ing?",
    timeSignals: ["while", "when", "at 8 PM last night"],
    example: {
      english: "I was cooking dinner when the phone suddenly rang.",
      indonesian: "Saya sedang memasak makan malam ketika telepon tiba-tiba berdering.",
    },
    linkedGrammarTopicId: "past-continuous-comparisons",
  },
  {
    id: "past-perfect",
    name: "Past Perfect",
    timeAxis: "Past",
    aspectAxis: "Perfect",
    cefrLevel: "B2",
    corePriority: false,
    functionId:
      "Menunjukkan kejadian yang SUDAH lebih dulu selesai sebelum kejadian lampau lainnya terjadi.",
    formulaPositive: "S + had + V3",
    formulaNegative: "S + hadn't + V3",
    formulaInterrogative: "Had + S + V3?",
    timeSignals: ["before", "after", "by the time", "already"],
    example: {
      english: "The train had already left when we arrived at the station.",
      indonesian: "Kereta sudah lebih dulu berangkat ketika kami tiba di stasiun.",
    },
    linkedGrammarTopicId: "mixed-conditionals-participle",
  },
  {
    id: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    timeAxis: "Past",
    aspectAxis: "Perfect Continuous",
    cefrLevel: "C1",
    corePriority: false,
    functionId:
      "Menekankan durasi suatu proses yang terus berlangsung sebelum disela kejadian lain di masa lampau.",
    formulaPositive: "S + had + been + V-ing",
    formulaNegative: "S + hadn't + been + V-ing",
    formulaInterrogative: "Had + S + been + V-ing?",
    timeSignals: ["for an hour before", "since morning when"],
    example: {
      english: "She had been working there for five years before she moved.",
      indonesian: "Dia sudah bekerja di sana selama lima tahun sebelum pindah.",
    },
  },

  // 3. FUTURE
  {
    id: "simple-future",
    name: "Simple Future",
    timeAxis: "Future",
    aspectAxis: "Simple",
    cefrLevel: "A2",
    corePriority: true,
    functionId:
      "Menyatakan keputusan spontan, janji/prediksi (will), atau rencana matang yang sudah disiapkan (be going to).",
    formulaPositive: "S + will + V1  |  S + am/is/are + going to + V1",
    formulaNegative: "S + won't + V1",
    formulaInterrogative: "Will + S + V1?",
    timeSignals: ["tomorrow", "next week", "soon", "tonight"],
    example: {
      english: "I will call you as soon as I arrive in Surabaya.",
      indonesian: "Saya akan meneleponmu segera setelah tiba di Surabaya.",
    },
    linkedGrammarTopicId: "future-will-going-to",
  },
  {
    id: "future-continuous",
    name: "Future Continuous",
    timeAxis: "Future",
    aspectAxis: "Continuous",
    cefrLevel: "B2",
    corePriority: false,
    functionId:
      "Menyatakan aktivitas yang akan sedang berlangsung pada waktu spesifik di masa depan.",
    formulaPositive: "S + will + be + V-ing",
    formulaNegative: "S + won't + be + V-ing",
    formulaInterrogative: "Will + S + be + V-ing?",
    timeSignals: ["at this time tomorrow", "at 9 AM next Monday"],
    example: {
      english: "At this time tomorrow, we will be flying to Bali.",
      indonesian: "Pada jam segini besok, kami akan sedang terbang menuju Bali.",
    },
    linkedGrammarTopicId: "future-will-going-to",
  },
  {
    id: "future-perfect",
    name: "Future Perfect",
    timeAxis: "Future",
    aspectAxis: "Perfect",
    cefrLevel: "B2",
    corePriority: false,
    functionId:
      "Menyatakan target atau pekerjaan yang akan SUDAH rampung sebelum batas waktu tertentu di masa depan.",
    formulaPositive: "S + will + have + V3",
    formulaNegative: "S + won't + have + V3",
    formulaInterrogative: "Will + S + have + V3?",
    timeSignals: ["by next month", "by the end of the year", "before noon"],
    example: {
      english: "By next Friday, she will have completed all ten units.",
      indonesian: "Menjelang Jumat depan, dia akan sudah menyelesaikan kesepuluh unit.",
    },
  },
  {
    id: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    timeAxis: "Future",
    aspectAxis: "Perfect Continuous",
    cefrLevel: "C1",
    corePriority: false,
    functionId:
      "Menekankan lama durasi suatu aktivitas ketika mencapai titik waktu tertentu di masa depan.",
    formulaPositive: "S + will + have + been + V-ing",
    formulaNegative: "S + won't + have + been + V-ing",
    formulaInterrogative: "Will + S + have + been + V-ing?",
    timeSignals: ["for ten years by next June", "by the end of this month"],
    example: {
      english: "By December, I will have been teaching here for six years.",
      indonesian: "Menjelang Desember, saya akan sudah mengajar di sini selama enam tahun.",
    },
  },

  // 4. PAST FUTURE
  {
    id: "simple-past-future",
    name: "Simple Past Future",
    timeAxis: "Past Future",
    aspectAxis: "Simple",
    cefrLevel: "B1",
    corePriority: false,
    functionId:
      "Dipakai dalam Conditional Type 2 (pengandaian saat ini), permintaan sopan, dan rencana lampau yang diucapkan di masa lalu.",
    formulaPositive: "S + would + V1",
    formulaNegative: "S + wouldn't + V1",
    formulaInterrogative: "Would + S + V1?",
    timeSignals: ["if I had...", "he said that... would..."],
    example: {
      english: "If I had more time today, I would study two extra lessons.",
      indonesian: "Seandainya saya punya waktu lebih hari ini, saya akan mempelajari dua lesson tambahan.",
    },
    linkedGrammarTopicId: "conditionals-1-2",
  },
  {
    id: "past-future-continuous",
    name: "Past Future Continuous",
    timeAxis: "Past Future",
    aspectAxis: "Continuous",
    cefrLevel: "C1",
    corePriority: false,
    functionId:
      "Menyatakan aktivitas yang sedang akan dilakukan dalam konteks pengandaian masa kini atau kalimat tidak langsung lampau.",
    formulaPositive: "S + would + be + V-ing",
    formulaNegative: "S + wouldn't + be + V-ing",
    formulaInterrogative: "Would + S + be + V-ing?",
    timeSignals: ["if he had accepted...", "now (mixed conditional)"],
    example: {
      english: "If he had taken the job, he would be living in Tokyo now.",
      indonesian: "Seandainya dulu dia mengambil pekerjaan itu, dia sekarang akan sedang tinggal di Tokyo.",
    },
    linkedGrammarTopicId: "mixed-conditionals-participle",
  },
  {
    id: "past-future-perfect",
    name: "Past Future Perfect",
    timeAxis: "Past Future",
    aspectAxis: "Perfect",
    cefrLevel: "B2",
    corePriority: false,
    functionId:
      "Kunci Conditional Type 3: membayangkan hasil yang sudah terjadi di masa lalu seandainya syaratnya berbeda (penyesalan/evaluasi lampau).",
    formulaPositive: "S + would + have + V3",
    formulaNegative: "S + wouldn't + have + V3",
    formulaInterrogative: "Would + S + have + V3?",
    timeSignals: ["if I had known...", "last year"],
    example: {
      english: "If we had left earlier, we would have caught the morning train.",
      indonesian: "Seandainya kita berangkat lebih awal, kita pasti sudah sempat mengejar kereta pagi.",
    },
    linkedGrammarTopicId: "mixed-conditionals-participle",
  },
  {
    id: "past-future-perfect-continuous",
    name: "Past Future Perfect Continuous",
    timeAxis: "Past Future",
    aspectAxis: "Perfect Continuous",
    cefrLevel: "C2",
    corePriority: false,
    functionId:
      "Menyatakan durasi aktivitas yang semestinya sudah berlangsung di masa lalu dalam pengandaian hipotetis lanjutan.",
    formulaPositive: "S + would + have + been + V-ing",
    formulaNegative: "S + wouldn't + have + been + V-ing",
    formulaInterrogative: "Would + S + have + been + V-ing?",
    timeSignals: ["for years if...", "by that time"],
    example: {
      english: "Without that delay, the team would have been working smoothly for hours.",
      indonesian: "Tanpa penundaan itu, tim semestinya sudah bekerja dengan lancar selama berjam-jam.",
    },
  },
];
