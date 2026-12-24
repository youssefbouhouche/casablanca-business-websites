# Feature & Package Architecture — Milestone 0 audit + Milestone 1

## M0 findings (2026-12-23, feat @ 410f8de)

- Templates: Atlas restaurant (multi-page), Lumière beauty (multi-page),
  Family Smile dental (single-page, separate BusinessProfile model).
- Data: build-time TypeScript configs; admin (React/Vite) writes
  Supabase `clients.config` JSONB with RLS; public site does NOT read
  Supabase yet (Phase D decision open). No feature/package model existed.
- Registries already present: template-registry, design-variants,
  color-palettes (canonical PaletteId). Feature registry follows the
  same pattern — one source of truth in `src/config/features.ts`.
- Routes: studio `/factory/<slug>/…`, per-client root via CLIENT_SLUG,
  isolation tested. Entitlement enforcement point: route generation +
  template section rendering (build-side; disabled = absent from output).
- DB: no migration required for M1 — commercial state lives inside the
  existing config JSON (`commercial` field), backward compatible
  (absent = essential defaults, content retained on downgrade).
  Audit history: append-only `commercial.audit` array in config for M1;
  a dedicated table is a Phase D/M5 decision, not speculative now.

## Model

- Template capabilities: feature registry `niches` compatibility.
- Packages: essential/business/premium default feature sets (no prices).
- Client entitlements: package defaults ± overrides (add-ons/disabled).
- Subscription: trial/active/suspended/cancelled; suspended/cancelled
  resolve to essential-only rendering, content retained.
- Resolution: `resolveEntitlements(commercial, category)` pure function,
  validated by `validateCommercial` (unknown feature, niche mismatch,
  unknown package are errors).
- CMS: package assignment + resolved feature visibility in ClientForm;
  only niche-compatible features shown, included vs upgrade labelled.

## Phases

M1 foundation (this), M2 dental multi-page, M3 Atlas, M4 Lumière,
M5 shared CMS, M6 hardening. Each stops for owner review.
