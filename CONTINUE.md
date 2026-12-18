# Development handoff
Next.js foundation plus seven sourced model configurations, searchable directory, static individual profiles and developer-reported benchmark evidence. Historical models are intentionally included. No independent rankings yet. CI workflow added; check its actual status. Next: expand current model coverage, improve sample-size weighting and draw handling, Supabase migrations/auth, feats, lab, cards, moderation and Vercel. No production credentials configured. Always use main. Model records are source-backed, not independently reproduced. Existing battle engine is community-only and provisional.
Arena now selects catalog models and accepts profile preselection. Community scores remain manual and are not benchmark-derived.

Wiki redesign: sidebar, responsive article layout, homepage counts, benchmark archive. Six configurations remain after removing unsubstantiated DeepSeek V4.1 Flash record. Twenty GPT-4.1 family measurements transcribed from https://openai.com/index/gpt-4-1/ . Developer-reported historical data only. Archive currently groups by benchmark name; before adding other publications, enforce source/protocol grouping. Build and CI status not checked. Next: profile capability sections, cross-vendor sourced catalog, independent benchmark ingestion and deployment.

Structured model profiles now include summary, capability evidence mapping, benchmark tables, limitations, references, infobox, contents anchors, per-model metadata and responsive CSS. Unknown capabilities remain explicitly unsupported; no inferred numerical capability scores. Build and browser testing still outstanding. All commits on main.

Catalog expanded to 87 configurations across 11 developers. New entries are historical discovery records with generic developer source links, unknown release/context and pending source review; not exhaustive or current. Provisional tiers use equal-weight mean of six GPT-4.1 publication metrics only; thresholds 85/70/55/40/20, no hypothetical tier assignment. This is an editorial heuristic, not calibrated intelligence or independent verification. Next: validate every record, add model-specific sources and comparable independent benchmarks, document tiers on methodology page, test build. All commits main.

Added /rankings with cohort-only rankings, evidence coverage counts and unrated catalog list; methodology documents the six-metric index. Build still unverified. All changes main.

Added 16 DeepSeek developer-reported measurements across R1, R1-0528, V3 and V3-0324 from official March/May 2025 changelog. Catalog now 88. Distinct cohort labels prevent mixing GPQA and AIME versions. Global provisional tier formula unchanged. Build not checked.

Character-style arena now has opposing fighter cards, twelve community categories, matching-publication evidence comparisons, and PNG export with model names, scores, category results, winner and provenance label. Export disabled for incomplete or self matchups. Browser and CI tests remain outstanding. Main only.

Community arena supports custom categories (1–30, names up to 60 characters, case-insensitive duplicate prevention), removing categories clears their votes, restore defaults clears votes. PNG export uses selected categories. No persistence yet. Build/browser verification outstanding. Main only.

Completed matchups can now be saved, reopened and individually deleted using browser localStorage (50 entries maximum). Community categories and choices restored; evidence recalculated from current catalog. No cloud sync or immutable evidence snapshots. Build/browser testing outstanding. Main only.
