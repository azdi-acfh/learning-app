import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  completeLessonProgress,
  createDefaultProgressState,
  recordQuizAttempt,
  recordSkillPractice,
  saveCustomVocabulary,
  saveLessonPracticeDraft,
  saveWritingDraft,
  setVocabularyMastery,
} from "./learningStorage.ts";
import {
  areProgressStatesEqual,
  hasMeaningfulProgress,
  mergeLearningProgress,
} from "./progressSyncUtils.ts";

describe("progressSyncUtils", () => {
  it("detects meaningful progress vs a brand-new default state", () => {
    const empty = createDefaultProgressState("2026-12-29T00:00:00.000Z");
    assert.equal(hasMeaningfulProgress(empty), false);

    const withLesson = completeLessonProgress(
      empty,
      {
        id: "pre-a1-alphabet-greetings",
        title: "Alphabet & Greetings",
        skill: "pronunciation",
        estimatedMinutes: 15,
      },
      new Date("2026-12-29T01:00:00.000Z")
    );
    assert.equal(hasMeaningfulProgress(withLesson), true);
  });

  it("merges local and remote progress non-destructively across devices", () => {
    const baseTime = "2026-12-29T00:00:00.000Z";
    let local = createDefaultProgressState(baseTime);
    let remote = createDefaultProgressState(baseTime);

    // Local device completed Unit 1, learned vocab 'hello', saved newer writing draft
    local = {
      ...local,
      profile: {
        ...local.profile,
        name: "Budi",
        startingLevel: "A2",
        onboardingCompleted: true,
        updatedAt: "2026-12-29T03:00:00.000Z",
      },
    };
    local = completeLessonProgress(
      local,
      {
        id: "unit-1",
        title: "Unit 1",
        skill: "grammar",
        estimatedMinutes: 10,
      },
      new Date("2026-12-29T02:00:00.000Z")
    );
    local = setVocabularyMastery(local, "vocab-1", "learning");
    local = saveWritingDraft(
      local,
      {
        id: "draft-1",
        taskId: "task-1",
        title: "Daily Routine",
        content: "Updated content from laptop",
      },
      new Date("2026-12-29T03:00:00.000Z")
    );
    local = saveLessonPracticeDraft(
      local,
      {
        lessonId: "unit-2",
        source: "curated",
        answers: { q1: 1, q2: 0 },
        draftInputs: {},
      },
      "2026-12-29T03:05:00.000Z"
    );
    local = recordQuizAttempt(
      local,
      {
        lessonId: "toefl-reading-1",
        skill: "reading",
        title: "TOEFL Reading",
        score: 4,
        totalQuestions: 5,
        durationMinutes: 6,
      },
      new Date("2026-12-29T02:10:00.000Z")
    );

    // Remote device completed Unit 2, mastered vocab 'hello', added custom word, older draft
    remote = {
      ...remote,
      profile: {
        ...remote.profile,
        name: "",
        startingLevel: "A1",
        onboardingCompleted: true,
        updatedAt: "2026-12-29T01:30:00.000Z",
      },
      archivedSkillTotals: {
        listening: { totalMinutes: 40, sessionsCount: 6 },
      },
    };
    remote = completeLessonProgress(
      remote,
      {
        id: "unit-2",
        title: "Unit 2",
        skill: "speaking",
        estimatedMinutes: 12,
      },
      new Date("2026-12-29T01:20:00.000Z")
    );
    remote = setVocabularyMastery(remote, "vocab-1", "mastered");
    remote = saveCustomVocabulary(
      remote,
      {
        word: "resilient",
        partOfSpeech: "adjective",
        indonesianMeaning: "tangguh",
        pronunciationHint: "ri-zil-yuhnt",
        exampleSentence: "Learners stay resilient.",
        exampleTranslation: "Pembelajar tetap tangguh.",
        level: "B2",
      },
      new Date("2026-12-29T01:25:00.000Z")
    );
    remote = saveWritingDraft(
      remote,
      {
        id: "draft-1",
        taskId: "task-1",
        title: "Daily Routine",
        content: "Older content from phone",
      },
      new Date("2026-12-29T01:15:00.000Z")
    );
    remote = recordSkillPractice(
      remote,
      { skill: "listening", title: "Phone listening", durationMinutes: 5 },
      new Date("2026-12-29T01:29:00.000Z")
    );

    const merged = mergeLearningProgress(local, remote);

    assert.equal(merged.profile.name, "Budi");
    assert.equal(merged.profile.startingLevel, "A2");
    assert.equal(merged.profile.onboardingCompleted, true);
    assert.deepEqual(merged.completedLessonIds.sort(), ["unit-1", "unit-2"]);
    assert.equal(merged.vocabularyStatus["vocab-1"], "mastered");
    assert.equal(merged.customVocabulary.length, 1);
    assert.equal(merged.customVocabulary[0].word, "resilient");
    assert.equal(
      merged.writingDrafts.find((d) => d.id === "draft-1")?.content,
      "Updated content from laptop"
    );
    assert.equal(
      merged.lessonPracticeDrafts?.["unit-2"]?.answers.q1,
      1
    );
    assert.equal(merged.archivedSkillTotals?.listening?.totalMinutes, 40);
    assert.equal(merged.quizAttempts.length, 1);
    assert.ok(merged.activities.length >= 2);
  });

  it("compares progress states reliably independent of object key order", () => {
    const a = createDefaultProgressState("2026-12-29T00:00:00.000Z");
    const b = {
      ...a,
      vocabularyStatus: { z: "mastered" as const, a: "learning" as const },
    };
    const c = {
      ...a,
      vocabularyStatus: { a: "learning" as const, z: "mastered" as const },
    };

    assert.equal(areProgressStatesEqual(b, c), true);
    assert.equal(areProgressStatesEqual(a, b), false);
  });
});
