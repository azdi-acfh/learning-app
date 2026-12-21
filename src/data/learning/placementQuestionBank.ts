import type { PlacementQuestion } from "../../types/learning";
import { PLACEMENT_BANK_BASIC } from "./placementBankBasic.ts";
import { PLACEMENT_BANK_INTERMEDIATE } from "./placementBankIntermediate.ts";
import { PLACEMENT_BANK_ADVANCED } from "./placementBankAdvanced.ts";

export const PLACEMENT_QUESTION_BANK: readonly PlacementQuestion[] = [
  ...PLACEMENT_BANK_BASIC,
  ...PLACEMENT_BANK_INTERMEDIATE,
  ...PLACEMENT_BANK_ADVANCED,
];
