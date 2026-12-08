<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# LingoPath — Repository Engineering Guide (`AGENTS.md`)

**LingoPath** (`lingopath` v0.1.0) is a personal English learning web application (CEFR `Pre-A1` through `C2`, UI and explanations primarily in Bahasa Indonesia) built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript (strict)**, and **Tailwind CSS v4**.

MVP persistence uses browser `localStorage` via a centralized, SSR-safe store (`src/lib/storage/learningStorage.ts` + `src/hooks/useLearningProgress.ts`). Optional AI enrichment (Dictionary, TOEFL Grammar Quiz, Pronunciation Practice) runs strictly server-side via Next.js Route Handlers calling the Google Gemini REST API with automatic fallback to local banks and free public APIs.

See [LingoPath_PRD.md](./LingoPath_PRD.md) for product vision, CEFR scope, and functional acceptance criteria.

---

## 1. Tech Stack & Runtime Baseline

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | Next.js `^16.4.6` (App Router) | Async `params: Promise<...>` in dynamic routes; `generateStaticParams` on detail pages |
| UI Runtime | React `^19.3.1` | Server Components for route entrypoints; `"use client"` for interactive feature shells |
| Language | TypeScript `^5.7.0` | `strict: true`, `allowImportingTsExtensions: true`, `@/*` -> `./src/*` |
| Styling | Tailwind CSS `^4.3.5` + `@tailwindcss/postcss` | CSS-first `@theme inline` tokens in `src/app/globals.css` (no `tailwind.config.*`) |
| Icons & Class Utils | `lucide-react`, `clsx`, `tailwind-merge` | Use `cn()` from `src/lib/utils/cn.ts` |
| Persistence | Browser `localStorage` | Single key `lingopath_learning_state_v1`, schema `version: 1` |
| Server AI / APIs | Native `fetch` + `AbortSignal.timeout` | Gemini REST (`GEMINI_API_KEY`, optional `GEMINI_MODEL`), Free Dictionary API, MyMemory |
| Testing | Node built-in `node:test` + `node:assert/strict` | Verified on Node `v26.14.0` native TS stripping |

---

## 2. Commands & Verification Workflow

> **Windows PowerShell note:** If `npm` is blocked by PowerShell `ExecutionPolicy` (`npm.ps1` UnauthorizedAccess), invoke `npm.cmd` (or `npx.cmd`) instead.

```bash
npm.cmd run dev        # Start Next.js dev server (Turbopack)
npm.cmd run build      # Production build (verify outside restricted sandboxes if PostCSS worker spawning is blocked)
npm.cmd run typecheck  # tsc --noEmit
npm.cmd run lint       # eslint (eslint-config-next/core-web-vitals + typescript)
npm.cmd test           # node --test on unit test files listed in package.json
```

### Mandatory Verification Before Completing Work
1. Run `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd test` after any logic, type, or component change.
2. Run `npm.cmd run build` whenever modifying routes, `src/app/layout.tsx`, `src/app/globals.css`, `next.config.ts`, or `useSearchParams` boundaries.
3. If you add a new `*.test.ts` file, **register it explicitly in `package.json` `"scripts.test"`** (the current script enumerates test files rather than globbing).

---

## 3. Project Structure & Layer Boundaries

```text
src/
├── app/                        # Next.js App Router pages, layout, globals.css, and API Route Handlers
│   ├── api/
│   │   ├── dictionary/route.ts             # GET  /api/dictionary?q=...&dir=en-id|id-en
│   │   ├── grammar-quiz/route.ts           # POST /api/grammar-quiz
│   │   └── pronunciation-practice/route.ts # POST /api/pronunciation-practice
│   ├── learning-path/[lessonId]/page.tsx   # Static-param dynamic route
│   ├── grammar/[topicId]/page.tsx          # Static-param dynamic route
│   ├── grammar/toefl-simulation/page.tsx   # TOEFL Section 2 mini simulation
│   ├── reading/[passageId]/page.tsx        # Static-param dynamic route
│   └── vocabulary/page.tsx                 # Wraps VocabularyClient in <Suspense> (uses useSearchParams)
├── components/
│   ├── ui/                     # Reusable design-system primitives (Button, Card, Badge, Input, Select, Textarea, FormField, ProgressBar, PaginationBar)
│   ├── layout/                 # AppShell, Sidebar, MobileNav, Header, BrandLogo, NavIcon, SidebarNavLinks
│   └── <feature>/              # Client feature modules (dashboard, learning, vocabulary, grammar, listening, speaking, reading, pronunciation, progress, settings)
├── config/navigation.ts        # MAIN_NAVIGATION, SECONDARY_NAVIGATION, findNavItemByPath
├── data/                       # Curated static content (Pre-A1..C2), separated from UI and logic
├── hooks/useLearningProgress.ts# Central React store (useSyncExternalStore + cross-tab storage sync)
├── lib/
│   ├── storage/learningStorage.ts          # Schema validation, normalization, pure state transitions
│   ├── dictionary/                         # 3-layer hybrid lookup, text normalization, Gemini parser
│   ├── grammar/                            # Quiz session builder, TOEFL sim builder, Gemini parser
│   ├── pronunciation/                      # Gemini sound-pair & word-stress parsers
│   └── utils/cn.ts
└── types/                      # Shared domain contracts (learning.ts, navigation.ts)
```

### Architectural Rules
- **Keep layers strictly separated:** Static curriculum/banks belong in `src/data/`, pure business logic and persistence helpers in `src/lib/`, React state binding in `src/hooks/`, and presentation/interaction in `src/components/`.
- **Route pages (`src/app/**/page.tsx`) stay thin:** Keep them as Server Components that resolve params/metadata/Suspense and delegate interactivity to `*Client.tsx` components.
- **Reuse existing UI primitives and tokens:** Build with `src/components/ui/*` and Tailwind theme tokens (`--lp-*` mapped in `@theme inline` in `src/app/globals.css`) rather than inventing ad-hoc colors or duplicate button/card markup.

---

## 4. Persistence, Hydration & State Rules

1. **Never access `window.localStorage` directly in components.** Always read and mutate state through `useLearningProgress()` (`src/hooks/useLearningProgress.ts`) and pure reducers in `src/lib/storage/learningStorage.ts`.
2. **Respect SSR hydration safety:** `useLearningProgress()` uses `React.useSyncExternalStore` with a fixed `SERVER_SNAPSHOT` and an `isHydrated` flag. Client components must render a loading skeleton while `!isHydrated` and must never assume `window`, `speechSynthesis`, or `MediaRecorder` exist during SSR.
3. **Preserve backward compatibility on stored state:** `validateAndNormalizeState()` sanitizes every field read from `localStorage`. When extending `LearningProgressState`, normalize new optional fields safely in `learningStorage.ts` rather than breaking existing `version: 1` user data (or implement an explicit version migration).
4. **Honest Functionality (PRD Principle):** Never display decorative/hardcoded progress numbers, fake streaks/XP, or buttons that look interactive without real behavior. Every metric on `/dashboard` and `/progress` must derive from `LearningProgressState`.
5. **Known storage caps:** `activities` is capped at `100`, `quizAttempts` at `200`, `writingDrafts` at `50`, and `customVocabulary` at `300`. Avoid relying on unbounded `activities` history for lifetime totals if adding long-term analytics—introduce dedicated aggregate counters if needed.

---

## 5. Server Routes, External APIs & Security

- **Environment variables:**
  - `GEMINI_API_KEY` (optional): Server-only. Never prefix with `NEXT_PUBLIC_` and never import server Gemini modules into `"use client"` files.
  - `GEMINI_MODEL` (optional): Overrides/prepends the model fallback list (`gemini-flash-lite-latest` -> `gemini-3.1-flash-lite` -> `gemini-3-flash-preview` -> `gemini-flash-latest`).
- **Always validate & fail gracefully:**
  - Validate request bodies/query params at the top of `src/app/api/*/route.ts` (bounds, types, lengths).
  - Never trust raw LLM JSON: parse and strictly validate every field (as done in `parseGeminiDictionaryJson`, `parseGeminiToeflQuestionsJson`, `parseGeminiSoundPairsJson`, `parseGeminiWordFocusJson`).
  - When `GEMINI_API_KEY` is missing, rate-limited (`429`), or unavailable (`404`/`500`/`503`/timeout), return clean fallback metadata so the UI seamlessly uses local banks or Layer 3 free APIs.
- **Node `--test` constraint for `src/lib/`:**
  - `npm.cmd test` executes `node --test` directly on `.ts` files **without** resolving tsconfig `@/*` path aliases.
  - Any `src/lib/**` file imported by a `*.test.ts` file **must** use relative imports with explicit `.ts` extensions for runtime module imports (e.g., `import { cleanTranslationText } from "./dictionaryTextUtils.ts"`), while `import type` may use relative paths without `.ts`.

---

## 6. UI, Accessibility & Content Conventions

- **Language & tone:** UI labels, feedback, grammar explanations, and error messages are written in clear, beginner-friendly **Bahasa Indonesia** (`<html lang="id">`). English is used for target learning content, prompts, and examples.
- **Accessibility baseline:**
  - Maintain `aria-label` on icon-only buttons, `aria-hidden="true"` on decorative Lucide icons, `role="alert"` for validation errors, and `role="status"` for live feedback banners.
  - Interactive modals/drawers (`MobileNav`, `VocabularyDetailModal`) must support `Escape` to close and `role="dialog"` + `aria-modal="true"` (prefer adding focus trapping and body scroll locking when adding or refactoring dialogs).
- **Avoid React anti-patterns:** Do not call React state setters synchronously during the render phase (use `React.useEffect` or derive state directly).

---

## 7. Known Tech Debt & Watchouts (From Repo Audit)

When touching nearby files, keep these existing edge cases in mind:
- **Duplicated Gemini REST boilerplate:** `src/lib/dictionary/geminiDictionary.ts`, `src/lib/grammar/geminiGrammarQuiz.ts`, and `src/lib/pronunciation/geminiPronunciation.ts` duplicate model fallback lists, code-fence stripping, CEFR validation, and `fetch` retry loops. Consolidate into a shared `src/lib/ai/geminiClient.ts` helper if modifying or adding AI features.
- **Render-phase `setState` in Settings:** `src/components/settings/SettingsClient.tsx` syncs initial form state during render (`if (isHydrated && !initializedForProfile)`); refactor to `useEffect` or key-based reset if modifying Settings.
- **Unused/incomplete fields:**
  - `LEARNING_PATH_PREVIEW` in `src/data/curriculum.ts` is unused (`LearningPathPreview.tsx` slices `STARTER_LESSONS` directly).
  - `SkillComputedStats.completedLessonsCount` in `src/lib/storage/learningStorage.ts` is initialized to `0` and never incremented.
- **Pronunciation pair filter operator:** `src/app/api/pronunciation-practice/route.ts` filters AI pairs with `||` instead of `&&` when checking `excludeSet`, allowing pairs where only one word was already seen.
- **Local dictionary latency offline:** `lookupHybridDictionary` (`src/lib/dictionary/dictionaryService.ts`) calls `fetchFreeDictionary()` even on local `en-id` hits (`curated`/`word_bank`) to enrich phonetics/audio, adding up to a 5.5s wait when offline.
- **Production hardening (pre-Vercel):** API routes currently have no rate limiting, and `lookupCache` in `dictionaryService.ts` is process-local in-memory. Add rate limiting / distributed caching before public multi-user deployment.
