import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  cleanTranslationText,
  findBestLocalEnglishMatch,
  levenshteinDistance,
  pickBestBilingualTranslation,
  stripLeadingArticles,
  stripParentheticalLabel,
} from "./dictionaryTextUtils.ts";

describe("dictionaryTextUtils", () => {
  it("decodes numeric and named HTML entities and collapses whitespace", () => {
    assert.equal(cleanTranslationText("cairan ingestif&#10;"), "cairan ingestif");
    assert.equal(
      cleanTranslationText("don&#39;t &amp; won&#x27;t\n\tstop"),
      "don't & won't stop"
    );
    assert.equal(cleanTranslationText("  &quot;hello&quot;  "), '"hello"');
  });

  it("strips parenthetical part-of-speech labels cleanly", () => {
    assert.equal(stripParentheticalLabel("present (noun)"), "present");
    assert.equal(stripParentheticalLabel("record (verb)"), "record");
    assert.equal(stripParentheticalLabel("affect"), "affect");
  });

  it("picks accurate bilingual dictionary terms for single words and preserves phrases", () => {
    // Bare "effect" where machine translation guesses "memengaruhi" but noun sense is efek/pengaruh/akibat
    assert.equal(
      pickBestBilingualTranslation({
        primaryText: "memengaruhi",
        bilingualGroups: [
          { partOfSpeech: "noun", terms: ["efek", "pengaruh", "akibat", "hasil"] },
          { partOfSpeech: "verb", terms: ["menyebabkan", "mengakibatkan"] },
        ],
        isSingleWord: true,
      }),
      "efek / pengaruh / akibat"
    );

    // "affect" where primary text matches verb dictionary sense
    assert.equal(
      pickBestBilingualTranslation({
        primaryText: "memengaruhi",
        bilingualGroups: [
          { partOfSpeech: "verb", terms: ["mempengaruhi", "mengenai"] },
        ],
        isSingleWord: true,
      }),
      "mempengaruhi / mengenai"
    );

    // "apple" where primary text directly matches first group
    assert.equal(
      pickBestBilingualTranslation({
        primaryText: "apel",
        bilingualGroups: [{ partOfSpeech: "noun", terms: ["apel", "buah apel"] }],
        isSingleWord: true,
      }),
      "apel"
    );

    // Multi-word phrase always preserves sentence translation
    assert.equal(
      pickBestBilingualTranslation({
        primaryText: "memecahkan kebekuan",
        bilingualGroups: [],
        isSingleWord: false,
      }),
      "memecahkan kebekuan"
    );
  });

  it("normalizes articles and computes edit distance accurately", () => {
    assert.equal(stripLeadingArticles("A piece of cake!"), "piece of cake");
    assert.equal(stripLeadingArticles("It's a piece of cake"), "piece of cake");
    assert.equal(stripLeadingArticles("To make a long story short"), "make a long story short");
    assert.equal(levenshteinDistance("peace of cake", "piece of cake"), 2);
    assert.equal(levenshteinDistance("spil the beans", "spill the beans"), 1);
  });

  it("matches idioms across exact, article-variant, homophone typo, and edit-distance typos without false single-word matches", () => {
    const sampleEntries = [
      { word: "piece of cake", aliases: ["a piece of cake"] },
      { word: "peace of mind" },
      { word: "spill the beans" },
      { word: "under the weather" },
      { word: "plant" },
      { word: "peace" },
    ];

    // Exact match
    const exact = findBestLocalEnglishMatch("piece of cake", sampleEntries);
    assert.equal(exact?.entry.word, "piece of cake");
    assert.equal(exact?.matchType, "exact");

    // Exact match for peace of mind must NOT be altered
    const exactPeaceOfMind = findBestLocalEnglishMatch("peace of mind", sampleEntries);
    assert.equal(exactPeaceOfMind?.entry.word, "peace of mind");
    assert.equal(exactPeaceOfMind?.matchType, "exact");

    // Article variant match
    const variant = findBestLocalEnglishMatch("it's a piece of cake!", sampleEntries);
    assert.equal(variant?.entry.word, "piece of cake");
    assert.equal(variant?.matchType, "variant");

    // Homophone typo: "peace of cake" -> "piece of cake"
    const homophone = findBestLocalEnglishMatch("peace of cake", sampleEntries);
    assert.equal(homophone?.entry.word, "piece of cake");
    assert.equal(homophone?.matchType, "typo");

    // Homophone typo: "under the whether" -> "under the weather"
    const weatherTypo = findBestLocalEnglishMatch("under the whether", sampleEntries);
    assert.equal(weatherTypo?.entry.word, "under the weather");
    assert.equal(weatherTypo?.matchType, "typo");

    // Edit-distance typo on multi-word idiom
    const editTypo = findBestLocalEnglishMatch("spil the beans", sampleEntries);
    assert.equal(editTypo?.entry.word, "spill the beans");
    assert.equal(editTypo?.matchType, "typo");

    // Single valid online word ("planet") MUST NOT fuzzy-match local "plant"
    const noSingleFuzzy = findBestLocalEnglishMatch("planet", sampleEntries);
    assert.equal(noSingleFuzzy, null);

    // Exact single word "peace" stays "peace"
    const exactSingle = findBestLocalEnglishMatch("peace", sampleEntries);
    assert.equal(exactSingle?.entry.word, "peace");
    assert.equal(exactSingle?.matchType, "exact");
  });
});
