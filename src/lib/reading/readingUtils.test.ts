import assert from "node:assert/strict";
import test from "node:test";
import {
  countReadingWords,
  extractLookupWord,
  parseGeminiReadingPassageJson,
  tokenizeParagraphForLookup,
} from "./readingUtils.ts";

test("countReadingWords and extractLookupWord handle punctuation and contractions", () => {
  assert.equal(countReadingWords(["Hello world.", "How are you today?"]), 6);
  assert.equal(countReadingWords(["  "]), 0);

  assert.equal(extractLookupWord('"ubiquitous,"'), "ubiquitous");
  assert.equal(extractLookupWord("double-edged"), "double-edged");
  assert.equal(extractLookupWord("08:00"), "");
  assert.equal(extractLookupWord("a"), "");
});

test("tokenizeParagraphForLookup preserves original text and highlights key vocab", () => {
  const paragraph = "The library is peaceful and convenient inside.";
  const tokens = tokenizeParagraphForLookup(paragraph, [
    "Peaceful",
    "The / convenient",
  ]);

  assert.equal(tokens.map((t) => t.text).join(""), paragraph);
  const highlighted = tokens
    .filter((t) => t.isKeyVocab)
    .map((t) => t.lookupWord);
  assert.deepEqual(highlighted, ["peaceful", "convenient"]);
});

test("parseGeminiReadingPassageJson parses fenced JSON cleanly and validates fields", () => {
  const raw = [
    "```json",
    JSON.stringify({
      title: "The Rise of Specialty Coffee in Indonesia",
      category: "Budaya & Ekonomi",
      level: "B1",
      estimatedMinutes: 35,
      readingGoal: "Memahami perkembangan budaya kedai kopi lokal di Indonesia.",
      readingTip: "Tandai kata penghubung waktu dan alasan popularitas kopi lokal.",
      textParagraphs: [
        "Over the last decade, local coffee shops have transformed urban neighborhoods across Indonesia.",
        "Young baristas collaborate with farmers in Aceh, Toraja, and Java to roast single-origin beans carefully.",
      ],
      indonesianSummary:
        "Selama dekade terakhir, kedai kopi lokal berkembang pesat dengan kolaborasi barista dan petani kopi Nusantara.",
      keyVocabulary: [
        {
          word: "decade",
          meaning: "dekade / sepuluh tahun",
          partOfSpeech: "noun",
          example: "Coffee culture grew over the last decade.",
          exampleTranslation: "Budaya kopi tumbuh selama dekade terakhir.",
        },
        {
          word: "collaborate",
          meaning: "berkolaborasi",
          partOfSpeech: "verb",
        },
      ],
      questions: [
        {
          skillTag: "Detail",
          question: "Dengan siapa barista muda bekerja sama?",
          options: ["Petani kopi lokal", "Pabrik teh", "Turis asing"],
          correctIndex: 0,
          explanation: "Disebutkan 'collaborate with farmers in Aceh, Toraja, and Java'.",
        },
        {
          skillTag: "Ide Utama",
          question: "Apa topik utama bacaan tersebut?",
          options: [
            "Ekspor beras Indonesia",
            "Pertumbuhan ekosistem kopi spesialti lokal Indonesia",
            "Cara menanam padi di Jawa",
          ],
          correctIndex: 1,
          explanation: "Kedua paragraf membahas perkembangan kedai kopi dan petani lokal.",
        },
      ],
    }),
    "```",
  ].join("\n");

  const parsed = parseGeminiReadingPassageJson(raw, "A2", "rtest");
  assert.ok(parsed);
  assert.equal(parsed.id, "ai-read-rtest");
  assert.equal(parsed.isAi, true);
  assert.equal(parsed.level, "B1");
  assert.equal(parsed.estimatedMinutes, 20);
  assert.equal(parsed.questions[0].skillTag, "Detail");
  assert.equal(parsed.keyVocabulary.length, 2);

  assert.equal(parseGeminiReadingPassageJson("{bad", "A1"), null);
});
