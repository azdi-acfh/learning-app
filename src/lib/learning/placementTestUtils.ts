import type { StarterLevel } from "../../types/learning";

export interface PlacementQuestion {
  id: string;
  level: StarterLevel;
  skillFocus: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PLACEMENT_CEFR_ORDER: readonly StarterLevel[] = [
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const PLACEMENT_TEST_QUESTIONS: readonly PlacementQuestion[] = [
  // Pre-A1 (Questions 1-2)
  {
    id: "pt-pre-a1-1",
    level: "Pre-A1",
    skillFocus: "Nominal Sentence (To Be)",
    prompt: "My younger sister ___ twenty years old and ___ very diligent.",
    options: ["have / is", "is / is", "are / is", "is / are"],
    correctIndex: 1,
    explanation:
      "Dalam bahasa Inggris, usia dan kata sifat (diligent) sama-sama memakai 'to be'. Untuk subjek tunggal 'My younger sister', gunakan 'is'.",
  },
  {
    id: "pt-pre-a1-2",
    level: "Pre-A1",
    skillFocus: "Pronouns (Subject & Possessive)",
    prompt: "Rina and I are classmates. ___ always bring ___ dictionaries to class.",
    options: ["They / their", "We / our", "Us / our", "We / us"],
    correctIndex: 1,
    explanation:
      "'Rina and I' = 'We' (subjek), sedangkan kepemilikan sebelum kata benda 'dictionaries' adalah 'our'.",
  },
  // A1 (Questions 3-4)
  {
    id: "pt-a1-1",
    level: "A1",
    skillFocus: "Verbal Simple Present & Articles",
    prompt: "___ your brother work in Bandung? It takes ___ hour by train.",
    options: ["Does / an", "Do / a", "Is / an", "Does / a"],
    correctIndex: 0,
    explanation:
      "Pertanyaan Verbal untuk subjek tunggal 'your brother' memakai 'Does', sedangkan 'hour' berbunyi vokal /ˈaʊər/ sehingga memakai 'an'.",
  },
  {
    id: "pt-a1-2",
    level: "A1",
    skillFocus: "Simple Past (Verbal Negative)",
    prompt: "I was exhausted last night, so I ___ to the gym.",
    options: ["wasn't go", "didn't went", "didn't go", "don't went"],
    correctIndex: 2,
    explanation:
      "Kalimat negatif Simple Past Verbal memakai 'didn't + V1 murni' ('didn't go'), bukan 'wasn't go' atau 'didn't went'.",
  },
  // A2 (Questions 5-6)
  {
    id: "pt-a2-1",
    level: "A2",
    skillFocus: "Comparatives",
    prompt: "This online course is much ___ organized and ___ effective than the old handbook.",
    options: [
      "more / more",
      "better / more",
      "good / most",
      "well / as",
    ],
    correctIndex: 1,
    explanation:
      "'Better organized' menggunakan bentuk komparatif tak beraturan ('better'), sedangkan kata sifat panjang 'effective' memakai 'more effective than'.",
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
      "Aktivitas yang sedang berlangsung di masa lalu ('were cooking') disela oleh kejadian singkat tiba-tiba ('went out').",
  },
  // B1 (Questions 7-8)
  {
    id: "pt-b1-1",
    level: "B1",
    skillFocus: "Present Perfect",
    prompt: "Dina ___ in Yogyakarta since 2021, so she knows the city well.",
    options: ["lives", "lived", "has lived", "is living"],
    correctIndex: 2,
    explanation:
      "Penanda 'since 2021' untuk keadaan yang dimulai di masa lalu dan masih berlanjut hingga sekarang menggunakan Present Perfect ('has lived').",
  },
  {
    id: "pt-b1-2",
    level: "B1",
    skillFocus: "Conditional Type 2",
    prompt: "If I ___ more free time this semester, I would join the debate club.",
    options: ["have", "had", "would have", "will have"],
    correctIndex: 1,
    explanation:
      "Conditional Type 2 (pengandaian saat ini) memakai pola 'If + Simple Past (had), S + would + V1'.",
  },
  // B2 (Questions 9-10)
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
      "'The main elevator' menerima tindakan perbaikan yang sedang berlangsung sekarang, sehingga bentuk pasifnya adalah 'is being repaired'.",
  },
  {
    id: "pt-b2-2",
    level: "B2",
    skillFocus: "Modals of Past Deduction",
    prompt: "Budi isn't answering his phone and his car is gone. He ___ already for the airport.",
    options: [
      "must leave",
      "must have left",
      "should leave",
      "could leaving",
    ],
    correctIndex: 1,
    explanation:
      "Untuk kesimpulan logis atas kejadian yang sudah terjadi di masa lalu berdasarkan bukti kuat, gunakan 'must have + V3' ('must have left').",
  },
  // C1 (Questions 11-12)
  {
    id: "pt-c1-1",
    level: "C1",
    skillFocus: "Negative Inversion",
    prompt: "Not only ___ the presentation early, but she also answered every technical question clearly.",
    options: [
      "she finished",
      "did she finish",
      "finished she",
      "had she finishing",
    ],
    correctIndex: 1,
    explanation:
      "Ketika kalimat diawali frasa negatif/pembatas seperti 'Not only', susunan subjek dan auxiliary dibalik (inversi): 'did she finish'.",
  },
  {
    id: "pt-c1-2",
    level: "C1",
    skillFocus: "Mixed Conditionals",
    prompt: "If he had accepted the scholarship two years ago, he ___ in Melbourne now.",
    options: [
      "would study",
      "would have studied",
      "would be studying",
      "will be studying",
    ],
    correctIndex: 2,
    explanation:
      "Mixed Conditional (syarat lampau 'had accepted' dengan dampak masa kini 'now') memakai 'would be + V-ing' atau 'would + V1'.",
  },
  // C2 (Questions 13-14)
  {
    id: "pt-c2-1",
    level: "C2",
    skillFocus: "Mandative Subjunctive",
    prompt: "The committee insisted that the revised proposal ___ submitted before Friday.",
    options: ["is", "was", "be", "would be"],
    correctIndex: 2,
    explanation:
      "Setelah verba tuntutan formal seperti 'insist that', bentuk Subjunctive menggunakan bare infinitive 'be' terlepas dari subjeknya.",
  },
  {
    id: "pt-c2-2",
    level: "C2",
    skillFocus: "Academic Collocation & Nuance",
    prompt: "The new policy successfully ___ the administrative bottleneck without compromising transparency.",
    options: [
      "alleviated",
      "evaporated",
      "exaggerated",
      "prohibited",
    ],
    correctIndex: 0,
    explanation:
      "Kolokasi akademik yang tepat untuk meringankan hambatan sistem ('bottleneck') adalah 'alleviated' (meringankan/mengurangi).",
  },
];

export interface PlacementLevelScore {
  level: StarterLevel;
  correct: number;
  total: number;
  mastered: boolean;
}

export interface PlacementResult {
  recommendedLevel: StarterLevel;
  totalCorrect: number;
  totalQuestions: number;
  percentage: number;
  levelBreakdown: PlacementLevelScore[];
  summaryText: string;
}

export function evaluatePlacementTest(
  questions: readonly PlacementQuestion[],
  answers: Record<string, number>
): PlacementResult {
  let totalCorrect = 0;

  const levelBreakdown: PlacementLevelScore[] = PLACEMENT_CEFR_ORDER.map(
    (level) => {
      const bandQuestions = questions.filter((q) => q.level === level);
      const bandCorrect = bandQuestions.filter(
        (q) => answers[q.id] === q.correctIndex
      ).length;
      totalCorrect += bandCorrect;

      return {
        level,
        correct: bandCorrect,
        total: bandQuestions.length,
        mastered:
          bandQuestions.length > 0 && bandCorrect === bandQuestions.length,
      };
    }
  );

  let recommendedIndex = 0;
  for (let i = 0; i < levelBreakdown.length; i += 1) {
    if (levelBreakdown[i].mastered) {
      recommendedIndex = Math.min(i + 1, PLACEMENT_CEFR_ORDER.length - 1);
    } else {
      recommendedIndex = i;
      break;
    }
  }

  const recommendedLevel = PLACEMENT_CEFR_ORDER[recommendedIndex];
  const totalQuestions = questions.length;
  const percentage =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  let summaryText: string;
  if (recommendedLevel === "Pre-A1") {
    summaryText =
      "Fondasi awal (Pre-A1) adalah titik mulai terbaik agar Anda menguasai bunyi huruf, kelas kata, dan Nominal Sentence tanpa celah.";
  } else if (recommendedLevel === "C2" && totalCorrect === totalQuestions) {
    summaryText =
      "Hasil diagnostik sempurna! Anda menguasai struktur dari dasar hingga wacana akademik lanjutan dan siap langsung mengasah presisi level C2.";
  } else {
    summaryText = `Anda telah menguasai level di bawah ${recommendedLevel} dengan baik. Level ${recommendedLevel} adalah titik paling efektif agar belajar terasa menantang namun tetap terstruktur.`;
  }

  return {
    recommendedLevel,
    totalCorrect,
    totalQuestions,
    percentage,
    levelBreakdown,
    summaryText,
  };
}
