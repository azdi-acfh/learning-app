import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeSentenceKey,
  parseGeminiShadowingVariationJson,
  parseGeminiSpeakingPromptJson,
  sanitizeCustomPromptPayload,
} from "./speakingGenerateUtils.ts";

test("parseGeminiSpeakingPromptJson parses valid fenced JSON and sets isAi", () => {
  const raw = [
    "```json",
    JSON.stringify({
      title: "Check-in Hotel di Tokyo",
      type: "role_play",
      typeLabel: "Simulasi Resepsionis",
      level: "B1",
      estimatedMinutes: 25,
      situation: "Anda baru tiba di hotel di Tokyo dan ingin check-in.",
      instruction: "Sapa petugas hotel dan sampaikan kode reservasi Anda.",
      pronunciationTip: "Ucapkan 'reservation' dengan tekanan pada suku kata ketiga.",
      keyTargetWords: ["reservation", "check in", "passport"],
      usefulExpressions: [
        {
          english: "I have a reservation under my name.",
          indonesian: "Saya punya reservasi atas nama saya.",
        },
        {
          english: "Here is my passport.",
          indonesian: "Ini paspor saya.",
        },
      ],
      shadowingLines: [
        {
          english: "Good afternoon, I would like to check in.",
          indonesian: "Selamat siang, saya ingin check-in.",
          focus: "Pelafalan polite request 'I would like to'",
        },
        {
          english: "I have a reservation under Dani Pratama.",
          indonesian: "Saya punya reservasi atas nama Dani Pratama.",
        },
      ],
      promptQuestion: "Bagaimana Anda menyapa resepsionis dan mengonfirmasi kamar?",
      sampleAnswer:
        "Good afternoon. I would like to check in, please. I have a reservation under Dani Pratama.",
      sampleTranslation:
        "Selamat siang. Saya ingin check-in. Saya punya reservasi atas nama Dani Pratama.",
      followUpQuestion: "Ask what time breakfast starts tomorrow morning.",
      selfChecklist: [
        "Saya menyebutkan nama reservasi dengan jelas.",
        "Saya berbicara dengan intonasi sopan.",
      ],
    }),
    "```",
  ].join("\n");

  const parsed = parseGeminiSpeakingPromptJson(raw, "A2", "test1");
  assert.ok(parsed);
  assert.equal(parsed.id, "ai-speak-test1");
  assert.equal(parsed.isAi, true);
  assert.equal(parsed.level, "B1");
  assert.equal(parsed.estimatedMinutes, 12);
  assert.equal(parsed.shadowingLines?.length, 2);
  assert.equal(parsed.usefulExpressions.length, 2);
});

test("parseGeminiSpeakingPromptJson returns null on malformed or incomplete JSON", () => {
  assert.equal(parseGeminiSpeakingPromptJson("{bad json", "A1"), null);

  const missingShadowing = JSON.stringify({
    title: "Latihan Singkat",
    situation: "Situasi uji coba.",
    instruction: "Instruksi uji coba.",
    promptQuestion: "Pertanyaan uji coba?",
    sampleAnswer: "This is a sample.",
    sampleTranslation: "Ini contohnya.",
    shadowingLines: [
      { english: "Only one line here.", indonesian: "Hanya satu baris." },
    ],
  });
  assert.equal(parseGeminiSpeakingPromptJson(missingShadowing, "A1"), null);
});

test("parseGeminiShadowingVariationJson filters out excluded sentences regardless of punctuation", () => {
  const raw = JSON.stringify({
    shadowingLines: [
      {
        english: "Good afternoon, I would like to check in!",
        indonesian: "Selamat siang, saya ingin check-in.",
      },
      {
        english: "Could you confirm my room type for three nights?",
        indonesian: "Bisakah Anda mengonfirmasi tipe kamar saya untuk tiga malam?",
        focus: "Intonasi kalimat tanya sopan",
      },
      {
        english: "Also, is Wi-Fi included in my stay?",
        indonesian: "Juga, apakah Wi-Fi sudah termasuk dalam biaya menginap?",
      },
    ],
    sampleAnswer:
      "Excuse me, could you confirm my room type for three nights and let me know the Wi-Fi password?",
    promptQuestion:
      "Tanyakan konfirmasi tipe kamar dan kata sandi Wi-Fi dengan sopan kepada resepsionis.",
    sampleTranslation:
      "Permisi, bisakah Anda mengonfirmasi tipe kamar saya untuk tiga malam dan memberi tahu kata sandi Wi-Fi?",
    keyTargetWords: ["confirm", "room type", "Wi-Fi"],
  });

  const variation = parseGeminiShadowingVariationJson(raw, [
    "Good afternoon I would like to check in",
  ]);
  assert.ok(variation);
  assert.equal(variation.shadowingLines.length, 2);
  assert.equal(
    variation.promptQuestion,
    "Tanyakan konfirmasi tipe kamar dan kata sandi Wi-Fi dengan sopan kepada resepsionis."
  );
  assert.equal(
    variation.shadowingLines.some(
      (line) =>
        normalizeSentenceKey(line.english) ===
        normalizeSentenceKey("Good afternoon, I would like to check in")
    ),
    false
  );
});

test("parseGeminiShadowingVariationJson returns null when fewer than 2 fresh lines remain", () => {
  const raw = JSON.stringify({
    shadowingLines: [
      {
        english: "Hello, my name is Budi.",
        indonesian: "Halo, nama saya Budi.",
      },
      {
        english: "Nice to meet you today.",
        indonesian: "Senang bertemu Anda hari ini.",
      },
    ],
    sampleAnswer: "Hello, my name is Budi. Nice to meet you today.",
    sampleTranslation: "Halo, nama saya Budi. Senang bertemu Anda hari ini.",
  });

  assert.equal(
    parseGeminiShadowingVariationJson(raw, ["Hello my name is Budi"]),
    null
  );
});

test("sanitizeCustomPromptPayload validates required fields and normalizes level", () => {
  assert.equal(sanitizeCustomPromptPayload(null), null);
  assert.equal(sanitizeCustomPromptPayload({ title: "Only title" }), null);

  const sanitized = sanitizeCustomPromptPayload({
    id: "ai-speak-123",
    level: "B2",
    type: "role_play",
    typeLabel: "Simulasi Kerja",
    title: "Interview Frontend Developer",
    situation: "Sesi tanya jawab pengalaman proyek React.",
    promptQuestion: "Tell me about a challenging UI bug you fixed.",
    sampleAnswer:
      "In my last project, I fixed a hydration mismatch by separating client-only state.",
    keyTargetWords: ["hydration", "project", "fixed"],
  });

  assert.ok(sanitized);
  assert.equal(sanitized.level, "B2");
  assert.equal(sanitized.type, "role_play");
  assert.equal(sanitized.keyTargetWords?.length, 3);
});
