import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseGeminiDictionaryJson } from "./geminiDictionary.ts";

describe("geminiDictionary parser", () => {
  it("parses valid structured JSON for a rare English idiom with typo correction", () => {
    const raw = JSON.stringify({
      word: "burn the candle at both ends",
      translation: "bekerja terlalu keras dari pagi hingga larut malam hingga kelelahan",
      partOfSpeech: "idiom",
      phonetic: "/bɜːrn ðə ˈkændl æt boʊθ endz/",
      suggestedLevel: "C1",
      definitions: [
        {
          partOfSpeech: "idiom",
          definition:
            "Menguras tenaga dengan bekerja atau beraktivitas tanpa henti dari pagi hingga larut malam.",
          example: "You will get sick if you keep burning the candle at both ends.",
        },
      ],
      synonyms: ["overwork", "push yourself too hard"],
      exampleSentence: "She has been burning the candle at both ends to finish her thesis.",
      exampleTranslation:
        "Ia terus bekerja habis-habisan dari pagi sampai larut malam demi menyelesaikan skripsinya.",
      usageNote:
        "Idiom kiasan (bukan membakar lilin di kedua ujung secara harfiah), dipakai untuk mengingatkan seseorang agar tidak kelelahan.",
      correctedFrom: "burn the candl at both ends",
    });

    const parsed = parseGeminiDictionaryJson(
      raw,
      "burn the candl at both ends",
      "en-id"
    );

    assert.ok(parsed);
    assert.equal(parsed.word, "burn the candle at both ends");
    assert.equal(parsed.partOfSpeech, "idiom");
    assert.equal(parsed.suggestedLevel, "C1");
    assert.equal(parsed.correctedFrom, "burn the candl at both ends");
    assert.equal(parsed.synonyms.length, 2);
    assert.equal(parsed.definitions.length, 1);
  });

  it("handles markdown-fenced JSON and falls back cleanly on unknown POS/level", () => {
    const fenced = [
      "```json",
      JSON.stringify({
        word: "serendipity",
        translation: "keberuntungan tak terduga",
        partOfSpeech: "weird-pos",
        suggestedLevel: "UNKNOWN",
        definitions: [],
        synonyms: ["serendipity", "chance", "good fortune"],
        exampleSentence: "Finding that mentor was pure serendipity.",
        exampleTranslation: "Bertemu mentor itu adalah keberuntungan tak terduga.",
        correctedFrom: "serendipity",
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiDictionaryJson(fenced, "serendipity", "en-id");
    assert.ok(parsed);
    assert.equal(parsed.partOfSpeech, "expression");
    assert.equal(parsed.suggestedLevel, "B2");
    assert.equal(parsed.correctedFrom, undefined);
    // Deduplicates self from synonyms
    assert.deepEqual(parsed.synonyms, ["chance", "good fortune"]);
    // Synthesizes at least 1 definition from translation
    assert.equal(parsed.definitions.length, 1);
    assert.equal(parsed.definitions[0].definition, "keberuntungan tak terduga");
  });

  it("returns null safely on malformed JSON or missing required fields", () => {
    assert.equal(parseGeminiDictionaryJson("not json", "test", "en-id"), null);
    assert.equal(
      parseGeminiDictionaryJson(JSON.stringify({ word: "only-word" }), "only-word", "en-id"),
      null
    );
  });
});
