# Content Evidence Log

**Rule:** Nothing may be published on the site unless it has a row here with a verification date and source URL. Open PRs are always labeled **open** — never "merged". Closed-unmerged PRs are never labeled "merged". Vendor-acknowledged disclosures are labeled **acknowledged** — never "fixed".

All rows verified live on **2026-11-06**.

**Re-verified 2026-11-07 (M3 publish pass):** OSS statuses unchanged (#114809 merged 2026-09-18; #106626 + #122144 open, updated 2026-10-17; minimax #141 closed not_planned 2026-10-19). `fotedev/ghost` re-confirmed: public, **28 stars**, Apache-2.0, pushed 2026-11-07. `fotedev/Masar-x-next` re-confirmed: public, homepage `https://masarx.vercel.app/`, pushed 2026-11-07. **khalat published as a case study per owner directive (2026-11-07): repository is private (GitHub API 404, verified 2026-11-06), so all case-study statements are owner-attested in this conversation; the UI renders a "Private production repo" badge and `repo_url` stays NULL — no public-source claim is made. `fotedev/context` stays unpublished (undocumented repo; owner directive: keep as draft — no row created).**

## Re-verification pass — 2026-11-16 (pre-launch / M6, live GitHub API checks)

| Claim | Live state 2026-11-16 | Verdict |
|---|---|---|
| hermes-agent #114809 | `merged=true`, merged 2026-09-18T16:41:03Z by teknium1; title verbatim unchanged | ✅ row accurate |
| hermes-agent #106626 | **STATE CHANGED — closed, not merged** (PR updated 2026-11-13; close event actor `fotedev`, no merge commit) | ✅ RESOLVED 2026-11-17 — migration `0004` + `oss.closed` label shipped (PR `fix/hermes-closed-status`); seed + prod row now `closed`/2026-11-16 |
| hermes-agent #122144 | open (last activity 2026-11-07T19:19:31Z) | ✅ row accurate |
| minimax-code #141 | closed `not_planned` 2026-10-19T08:26:16Z; no fix PR referenced | ✅ row accurate — stays **acknowledged**, never "fixed" |
| `fotedev/ghost` | public, Apache-2.0, **29 stars** (up from 28), pushed 2026-11-15T04:06:33Z | ✅ row accurate (star count refreshed) |
| `fotedev/Masar-x-next` | public, homepage `https://masarx.vercel.app/`, pushed 2026-11-15T00:39:28Z | ✅ row accurate |
| khalat private handling | unchanged — repo private, `repo_url` NULL, all statements owner-attested | ✅ |
| Certificate | no change — date / credential ID / verify-URL remain **TO VERIFY** | ✅ |

**Cross-check vs the expanded evidence source:** the owner's own contributions record (`C:\programming\opensource\My-Contributions`, deep-swept 2026-11-14 against the GitHub API) documents 25 third-party PRs (8 merged), the JetBrains/swot merge (#41592, 2026-11-12), dev-resources default-branch commits, SigmaHQ/signature-base/YARA PavinLoader detection rules, ezoo-download PR #63, the future-agi race-condition report, and the cli/cli discussion reply. **The site currently publishes only the four seeded `contributions` rows** (hermes ×3 + minimax #141) — none of the additional items appear in site copy (`messages/en.json` + `supabase/seed.sql` checked 2026-11-16), so no new evidence rows are required for what is published today. If any of those additional contributions are added to the site later, each needs its own row here **first** (rule at the top of this file).

**✅ Action item RESOLVED (2026-11-17, pre-launch):** the fix described below shipped in PR `fix/hermes-closed-status`: (a) migration `0004_contribution_status_closed.sql` — `ALTER TYPE public.contribution_status ADD VALUE IF NOT EXISTS 'closed';` (applied to production before the row update); (b) `oss.closed` = "Closed (not merged)" / "مغلق (غير مدموج)" in `messages/en.json` + `messages/ar.json`, the `statusOf` mapping in `about/page.tsx`, and an explicit neutral pill case in `statusPillKind` (`src/lib/content/localize.ts`); (c) seed row + production row now `status='closed'`, `verification_date='2026-11-16'`, with both locale summaries reworded to "closed unmerged by the author on 2026-11-13 — not merged" (never "merged"). *Original finding (kept for the record):* #106626's status changed after the seed was written, and a one-word seed fix was not possible: the `contribution_status` enum was `merged|open|acknowledged` (no `closed` value), and the About UI (`oss-contributions.tsx` + `about/page.tsx` `statusOf`) rendered any non-merged/non-acknowledged status as "Open PR" — exactly the mislabeling the top-of-file rule forbids.

## Verified profile links (seed source: profile README `fotedev/fotedev`)

| Item | Value | Source |
|---|---|---|
| Email (public) | `fote.engineer@gmail.com` | README "Connect" section (mailto) |
| GitHub | `https://github.com/fotedev` | README |
| LinkedIn | `https://www.linkedin.com/in/fotedev` | README |
| X (Twitter) | `https://x.com/FoteTeam` | README |
| Telegram | `https://t.me/ACYRO0016K` | README |
| YouTube | `https://www.youtube.com/channel/UCmfp_B-hOFq4UW5g1T4LCvQ` | README (badge URL carries `?sub_confirmation=1` — strip it on the site) |
| Facebook | `https://www.facebook.com/profile.php?id=61558539080140` | README (optional footer only) |
| Instagram | `https://www.instagram.com/devtech.team/` | README (optional footer only) |

## Case-study candidates (proposal — Ahmed approves at GATE 1)

| Repo | Verified state (2026-11-06) | Live demo | Honest summary | Recommendation |
|---|---|---|---|---|
| `fotedev/Masar-x-next` | Public, TypeScript, last commit 2026-11-05 (active) | `https://masarx.vercel.app` (repo homepage + README) | pnpm monorepo: Next.js web (live in production) + Electron desktop + Expo mobile sharing one Supabase backend (RLS, Edge Functions); bilingual AR/EN AI study platform with semantic PDF search and vector indexing | **Strong — propose as case study #1** |
| `fotedev/ghost` | Public, PowerShell (+ Python core), 28 stars (re-verified 2026-11-07), Apache-2.0, Pester/ShellCheck/unittest suites + CI | none (CLI, clone-and-run) | GHOST rotates device/machine identifiers for AI IDEs (Cursor, Windsurf, ZCode, …) with audit logs and restore scripts. **Caveat:** its own README/SECURITY.md warn it may violate vendor ToS — frame strictly as privacy/dev-hygiene engineering, or skip | **PUBLISHED in M3 (owner decision 2026-11-07): privacy/dev-hygiene framing + explicit responsible-use note in both locales** |
| `fotedev/context` | Public, Python, last commit 2026-09-21; no root README (`docs/README.md` is entry), no demo | none | "File Aggregator": CLI/TUI/GUI aggregating source files + snippets into arena contexts, tiktoken token counting, Gemini Flash judge for model-output comparison (LMArena workflow), 18 stars | **Weak — real but undocumented; needs a README pass before it can be a case study** |
| `fotedev/khalat` | **Does not exist publicly — GitHub API 404.** Closest match: `fotedev/ELKHLAT` is **private** | n/a | n/a publicly | **PUBLISHED in M3 (owner directive 2026-11-07, option c): private production repo, `repo_url` NULL, "Private production repo" badge, all statements owner-attested — zero public-source claims** |
| Old `fotedev/My_portfolio` | Public, JavaScript, pushed 2025-09-02; README fetch failed (API symlink-blob error) — metadata only | `https://fote.vercel.app` (repo homepage) | Previous portfolio; self-referential for the new site | **Skip as case study** |
| "Interactive SaaS & UI Platform" / "AI Pipelines & Agentic Tooling" (profile rows) | Both link to the GitHub **profile**, not distinct repos | — | Content leads only — no backing repo found | **Not publishable as case studies** |

## Verified open-source & security contributions

| Claim | Source (URL) | Verified | Status to publish |
|---|---|---|---|
| hermes-agent PR #109834 (`fix(cli): honour key_env/api_key in config.yaml model.aliases entries`) authored by `fotedev` | https://github.com/NousResearch/hermes-agent/pull/109834 | 2026-11-06 | **Closed (not merged)** — accurate phrasing: *"closed as superseded; the fix was salvaged into merged PR #114809 with an attributed commit"* |
| Salvage: #114809 merged to main 2026-09-18 by `teknium`; commit `74f75fe` authored by `fotedev` ("Source hunk from PR #109834"); #114809 body credits "Salvages #109834 (@fotedev) — source hunk, earliest filer" | https://github.com/NousResearch/hermes-agent/pull/114809 | 2026-11-06 | **Merged (the salvage PR is the merged artifact)** |
| #114809 verbatim title (re-read live for the seed): `fix(config): malformed custom_providers no longer empties the providers view; config set refuses type mismatches; nested aliases keep key_env (#114605, #114471, salvage #45730, #109834)` | https://github.com/NousResearch/hermes-agent/pull/114809 | 2026-11-06 | **Confirmed verbatim** (PR page title; merged=true 2026-09-18T16:41:03Z, merged_by=teknium1) |
| hermes-agent PR #106626 (`fix(gateway): prefer session model override in /usage billing route`) | https://github.com/NousResearch/hermes-agent/pull/106626 | 2026-11-06 (state re-verified 2026-11-16) | **Closed (not merged)** — closed unmerged by the author 2026-11-13; site row updated to `closed` on 2026-11-17 (see the re-verification table above) |
| hermes-agent PR #122144 (`fix(windows): respawn gateway on the venv interpreter …`) | https://github.com/NousResearch/hermes-agent/pull/122144 | 2026-11-06 | **Open** (last updated 2026-10-17) |
| minimax-code issue #141 (insecure plaintext storage of Telegram bot tokens; Windows NTFS permission fallbacks in `@mavis/local-runtime`) — vendor response 2026-09-21 by collaborator `hetaoBackend`: "Thank you for the responsible, detailed disclosure. Acknowledged on both counts… Forwarded to security review." | https://github.com/MiniMax-AI/minimax-code/issues/141#issuecomment-5753819247 | 2026-11-06 | **Acknowledged** — issue closed 2026-10-19 as `not_planned`; no fix PR referenced. Never label "fixed" or "resolved" |

## Certificate (source of truth: the PDF itself)

Source: `certificates/ahmed-aboalayoun-certificate.pdf` (local, 1 page, bilingual AR/EN — owner-regenerated 2026-12-01 with the unified recipient spelling; supersedes the 2026-11-06 copy that printed "Ahmed Aboalyoun"). Image-based page (no text layer) — extracted from the rendered image 2026-12-01:

| Field | Value |
|---|---|
| Program | «مليون خيّر لأوامر الذكاء الاصطناعي» / **1 MILLION PROMPTERS** (both printed on the certificate) |
| Issuer marks | Printed as logo wordmarks (no "issued by" sentence): **Dubai Future Foundation** (مؤسسة دبي للمستقبل) and **Dubai Centre for Artificial Intelligence**. Site wording must be "logo credits", not a legal issuer sentence. |
| Recipient | **Ahmed Aboalayoun** (Latin script, as printed on the regenerated PDF) — matches the unified site identity |
| Date | **TO VERIFY** — no date printed anywhere on the page |
| Credential ID | **TO VERIFY** — none printed |
| Verification URL | **TO VERIFY** — a QR code is printed (bottom-left) but no URL text; QR target not resolved |
| Reference link used in docs | `https://dub.ai/omp` (from Ahmed; not printed on the PDF — treat as external reference, cite as "program page") |
| Qualification wording | Arabic completion text present; two segments possibly OCR-imperfect («تتمكين», «وبالتالي مع المنظمة الشامل») — spot-check against the PDF before quoting verbatim on the site |
| Visual | "شهادة إتمام" (Certificate of Completion) header; blue radial motif; DFF oval logo, DCAI wordmark, circular seal; QR bottom-left; no signature block, no date, no ID |

**Publication rule for the certificate:** show program name + recipient + issuer logo credits; date/ID/verify-URL stay `TO VERIFY` until Ahmed supplies them (or QR is resolved). Do not state an issue date on the site until verified.

**Owner unification directive (2026-12-01):** the displayed recipient spelling is unified to **"Ahmed Aboalayoun"** (the locked site identity, `prompt-0.md` §2). The owner regenerated the OMP certificate PDF so it now prints "Ahmed Aboalayoun" directly — the displayed spelling and the source document agree; no override applies. Storage: the PDF is served from `public-assets/certificates/ahmed-aboalayoun-certificate.pdf` (286,152 bytes; public fetch verified 2026-12-01) — the old `certificates/omp-certificate.pdf` object was deleted. The Proton Localization Community certificate also prints "Ahmed Aboalayoun" — consistent with the unified identity.

## Certificate 2 — ITI / Mahara-Tech AI4E (source of truth: the PDF itself)

Source: `certificates/Attendance Certificate.pdf` → committed as `public/certificates/iti-ai4e-certificate.pdf` (local, 1 page, English). Extracted verbatim 2026-11-28:

| Field | Value |
|---|---|
| Header | "Certificate of Completion" — "ITI Platform Mahara-Tech Certifies that" |
| Program | **AI For Everyone (AI4E)** |
| Recipient | **AHMED ABOALAYOUN** (Latin script, as printed) |
| Issuer marks | Header logos: **Information Technology Institute (ITI)** + **Ministry of Communications and Information Technology** (Egypt); footer wordmarks: **MaharaTech — Information Technology Institute Platform** and **Artificial Intelligence Academy** |
| Course duration | **1 Hour 30 Minutes** (printed) |
| Completion date | **November 19, 2026** (printed) |
| Verification code | **ITSM7Eb451** (printed) |
| Verification URL | none printed — code verifiable on the Mahara-Tech platform; `proof_url` points at maharatech.gov.eg (platform of issuance, not printed on the PDF — cite as platform link) |
| Visual | Certificate of Completion header, orange AI4E highlight, seal-and-ribbon motif, AI-circuit brain graphic, TCPDF footer (platform-generated) |

**Publication note:** unlike the OMP certificate, date + verification code are **printed on the PDF** — both may be shown on the site verbatim. PDF is repo-served via `public/certificates/` (the documented M1 fallback path); `asset_media_id` stays null until a Storage upload replaces it.

## Certificate 3 — Proton Localization Community (source of truth: the PDF itself)

Source: `certificates/proton-2-identities/volunteer-certificate-ahmed-aboalayoun-1796086188577.pdf` (local, 1 page, English). Extracted verbatim 2026-12-01:

| Field | Value |
|---|---|
| Program | **VOLUNTEER TRANSLATION EXCELLENCE** — header reads "CERTIFICATE OF APPRECIATION" |
| Issuer | **Proton** — "Proton Localization Community" ("has been a member of our Proton Localization Community for 1 month"); "POWERED BY" badge at the bottom (Crowdin — confirmed by the verify domain `crowdin.net`); signed **Soykan Ataman**, "LOCALIZATION COMMUNITY MANAGER", Proton |
| Recipient | **Ahmed Aboalayoun** (Latin script, as printed) — matches the unified site identity |
| Date | **DECEMBER 1, 2026** — printed |
| Credential ID | none printed |
| Verification URL | **printed**: `https://volunteer-certificates.app.crowdin.net/c/d95016d9-ae7e-41e7-b361-b465d5849e82` |
| Visual | Certificate of Appreciation header; "VOLUNTEER TRANSLATION EXCELLENCE" strapline; signature block (Soykan Ataman); date line; verify URL footer |
| Note | A second PDF in the same folder, `volunteer-certificate-fotedev-proton-community.pdf`, is the same certificate issued to the handle **"fotedev"** — kept as backup, not published; the real-name copy is authoritative |

**Publication note:** date + verify URL are **printed on the PDF** — both recorded verbatim (`issued_at = 2026-12-01`, `verification_url` set). PDF served from Supabase Storage `public-assets/certificates/proton-volunteer-certificate.pdf` (70,027 bytes; public fetch verified 2026-12-01); wired via `media_assets` + `credentials.asset_media_id`, `sort_order 2`, `status published`. The site displays issuer as "Proton Localization Community" (the printed membership sentence) — the Crowdin "powered by" mark is cited in prose, never as an issuer sentence.

## Re-verification policy

- OSS statuses re-checked at seed time (M1) and before launch (M6).
- Any content change touching a claim must add/refresh its row here first.
