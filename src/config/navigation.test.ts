import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  ALL_NAVIGATION,
  NAVIGATION_SECTIONS,
  findNavItemByPath,
  isNavItemActive,
} from "./navigation.ts";

describe("navigation hierarchy", () => {
  it("groups navigation into 4 Option A sections covering all items", () => {
    assert.deepEqual(
      NAVIGATION_SECTIONS.map((s) => s.id),
      ["primary", "priority-skills", "language-foundation", "support-settings"]
    );

    const sectionItems = NAVIGATION_SECTIONS.flatMap((s) => s.items);
    assert.equal(sectionItems.length, ALL_NAVIGATION.length);
    assert.deepEqual(
      NAVIGATION_SECTIONS[0].items.map((item) => item.id),
      ["dashboard", "learning-path", "toefl"]
    );
  });

  it("matches exact and nested routes cleanly including TOEFL Center vs Grammar", () => {
    const grammarItem = ALL_NAVIGATION.find((item) => item.id === "grammar");
    assert.ok(grammarItem);
    assert.equal(grammarItem.children, undefined);

    const toeflItem = ALL_NAVIGATION.find((item) => item.id === "toefl");
    assert.ok(toeflItem);

    assert.equal(isNavItemActive("/toefl", toeflItem), true);
    assert.equal(isNavItemActive("/grammar/toefl-simulation", toeflItem), true);
    assert.equal(isNavItemActive("/grammar/toefl-simulation", grammarItem), false);
    assert.equal(isNavItemActive("/grammar", grammarItem), true);
    assert.equal(isNavItemActive("/grammar/to-be", grammarItem), true);

    assert.equal(findNavItemByPath("/toefl")?.label, "TOEFL Center");
    assert.equal(
      findNavItemByPath("/grammar/toefl-simulation")?.label,
      "TOEFL Center"
    );
    assert.equal(findNavItemByPath("/grammar/to-be")?.label, "Grammar");

    const pathItem = ALL_NAVIGATION.find((item) => item.id === "learning-path");
    assert.ok(pathItem);
    assert.equal(isNavItemActive("/learning-path/pre-a1-to-be", pathItem), true);
    assert.equal(findNavItemByPath("/")?.label, "Dashboard");
    assert.equal(
      findNavItemByPath("/placement-test")?.label,
      "Tes Penempatan CEFR"
    );
    assert.equal(findNavItemByPath("/sign-in")?.label, "Masuk Akun");
    assert.equal(findNavItemByPath("/sign-up")?.label, "Daftar Akun");
  });
});
