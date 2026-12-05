# AI workflow and agentic review

## Context given to the agent

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 |  |  |  |  |
AI review
Review prompt and context

Reviewer: a new AI chat, separate from the one that helped write the code, so the review is independent. The full exchange is in ai/exchange-06.md.

Context given: src/index.html, src/css/style.css, src/js/i18n.js, src/js/main.js, src/js/translations.js and docs/requirements.csv; a description of the project (static one-page site, kk/ru/en, InfinityFree, no login or forms); and the checker markers that must not change.

Prompt (summary): review the code against the requirements for correctness and requirement coverage (with requirement IDs), accessibility (WCAG AA), security and privacy, performance, maintainability and responsive design. Give numbered findings with file, problem, reason and suggested fix, ordered by importance, without rewriting the project.

The reviewer listed 8 findings and noted what was already implemented correctly. Each finding was checked against the code before deciding.

Review decisions
ID	Suggestion	Decision	Reason	Evidence
R-01	Professional goal missing from the introduction (FR-03)	accepted	Correct: the hero only said "A place for my education, interests…". FR-03 requires a one-line professional goal.	hero.summary in src/js/translations.js (kk/ru/en) now states "3rd-year student at KBTU… goal: professional full-stack developer"; commit "T7: AI review fixes"
R-02	Keyboard focus indicator has insufficient contrast (NFR-02)	accepted	Verified: amber #f2a900 on white is about 2:1, below the WCAG 1.4.11 minimum of 3:1.	src/css/style.css: navy --accent outline with a white gap; a white outline inside the dark contact section; T-12 retested
R-03	Future study plans need more detail (FR-08)	rejected	The current text states my real goal (professional full-stack developer, deepening front-end and back-end skills, building real projects). Adding more specific plans I have not decided would be a false claim, which the brief forbids.	No change; plans.text unchanged; see 02_content_privacy.md "False claims"
R-04	Introduction missing from the navigation (FR-11)	accepted	Correct: FR-11 requires links to every section, but there was no link to #intro.	src/index.html nav: added About / Мен туралы / Обо мне; nav.intro key added in 3 languages; header checked at 1180 px with no overflow
R-05	Privacy section needs a proper heading	accepted	Correct: it used a <span>, so screen-reader heading navigation skipped the section.	src/index.html: <h2 class="privacy-label">; CSS margin: 0 keeps the same look
R-06	Escape key should return keyboard focus to the menu button	accepted	Correct: after Escape closed the menu, focus could stay on a hidden link.	src/js/main.js: Escape closes the menu only when open and calls toggle.focus(); tested with Playwright (focus = data-testid="menu")
R-07	Profile image duplicated as Base64 and a JPG file; use only the JPG	corrected	The duplication was real, but I kept the base64 image instead of the file: the file path failed on InfinityFree (defect D-02), and base64 makes the photo load reliably. The image is only about 32 KB (about 43 KB as base64), under the 200 KB limit of NFR-06.	Removed the unused src/images/profile.jpg; the photo stays embedded in index.html
R-08	Privacy statement should mention hosting logs	accepted	Correct: the old text said the site "collects no visitor data", but InfinityFree may keep standard server logs (IP address, request time), so it was not fully accurate.	privacy.text in kk/ru/en now says that the site itself uses no cookies or analytics and that the host may keep standard server logs

Totals: 6 accepted, 1 corrected, 1 rejected.

Verification after the fixes
Automated Chrome check at 375, 768, 1024, 1180, 1280 and 1440 px in kk/ru/en: html lang switches, 0 empty texts, 0 px horizontal overflow, 8 data-section blocks, all anchors resolve, image loads, 0 console errors.
The kk, ru and en translations have the same 71 keys (unused keys removed, see ai/exchange-05.md).
Manual retest on the live site after upload: T-05, T-09, T-10, T-11, T-12 (see tests.csv).
