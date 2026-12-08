import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  parseGeminiSoundPairsJson,
  parseGeminiWordFocusJson,
} from "./geminiPronunciation.ts";

describe("geminiPronunciation parsers", () => {
  it("parses sound pairs JSON cleanly and skips identical/incomplete items", () => {
    const raw = JSON.stringify({
      pairs: [
        {
          title: "Vokal /ʌ/ vs /ɒ/: 'luck' vs 'lock'",
          level: "A2",
          focusNote: "Bibir lebih netral untuk 'luck', agak membulat untuk 'lock'.",
          firstWord: {
            word: "luck",
            phoneticHint: "/lʌk/ (lak)",
            meaning: "keberuntungan",
            example: "Good luck with your speaking test!",
          },
          secondWord: {
            word: "lock",
            phoneticHint: "/lɒk/ (lok)",
            meaning: "mengunci / gembok",
            example: "Remember to lock the front door.",
          },
        },
        {
          // Identical pair -> filtered out
          title: "Duplicate",
          level: "A1",
          focusNote: "Same",
          firstWord: {
            word: "same",
            phoneticHint: "/seɪm/",
            meaning: "sama",
            example: "Same here.",
          },
          secondWord: {
            word: "same",
            phoneticHint: "/seɪm/",
            meaning: "sama",
            example: "Same here.",
          },
        },
      ],
    });

    const parsed = parseGeminiSoundPairsJson(raw);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].isAi, true);
    assert.equal(parsed[0].firstWord.word, "luck");
    assert.equal(parsed[0].secondWord.word, "lock");
  });

  it("parses word focus JSON cleanly and clamps syllableCount", () => {
    const raw = [
      "```json",
      JSON.stringify({
        words: [
          {
            word: "business",
            syllables: "bus • ness",
            stressPattern: "BIZ-ness",
            syllableCount: 2,
            meaning: "bisnis / usaha",
            level: "A2",
            tip: "Diucapkan 2 suku kata ('BIZ-nes'), huruf 'i' di tengah tidak dibaca.",
          },
        ],
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiWordFocusJson(raw);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].isAi, true);
    assert.equal(parsed[0].word, "business");
    assert.equal(parsed[0].syllableCount, 2);
    assert.equal(parsed[0].stressPattern, "BIZ-ness");
  });

  it("returns empty array safely on malformed JSON", () => {
    assert.deepEqual(parseGeminiSoundPairsJson("bad"), []);
    assert.deepEqual(parseGeminiWordFocusJson("{}"), []);
  });
});
