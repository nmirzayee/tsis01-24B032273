# Requirements baseline

Project: personal website of Nematullah Mirzayee (24B032273), KBTU, Software Engineering and Computer Science.
Full requirement list with stable IDs: [requirements.csv](requirements.csv).

## Target audience

1. **Teachers and classmates at KBTU**, who review the site as a TSIS #01 deliverable.
2. **Recruiters and internship coordinators** looking for a junior / intern full-stack developer.
3. **Kazakh-, Russian- and English-speaking visitors** who want to know who I am and what I study.

## User goals

- Understand quickly who I am, what I study and what I want to become (a professional full-stack developer).
- Read the site in Kazakh, Russian or English and switch language at any moment.
- See my education (KBTU and Sayed Jamaladin High School, Kabul), completed subjects, activities and plans.
- Open my code on GitHub and contact me professionally.
- Use the site comfortably on a phone as well as on a desktop.

## Scope

In scope:
- A one-page static website with eight sections: intro, education, subjects, activities, projects, plans, contact, privacy.
- Three complete language versions (kk, ru, en) with a language switcher on every main page.
- A responsive layout (desktop and mobile), accessible navigation and light animations.
- Deployment on an InfinityFree free subdomain over HTTPS.

## Constraints

- Deadline: 6 December 2026, 23:59 (UTC+5).
- Free tools only: Bolt.new free tokens, InfinityFree free hosting and subdomain, public GitHub repository.
- Static hosting on InfinityFree, so plain HTML, CSS and JavaScript with no build step and no server-side code.
- Required markers for the automated checker: `data-testid` language buttons, `data-section` blocks, `<html lang>` updates.
- The repository is public, so no secrets or private data.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | Machine translation of Kazakh/Russian is wrong or unnatural | High | High | Review every string myself and ask a native speaker to check |
| RK-02 | AI generates false or exaggerated claims about me | Medium | High | Compare every generated sentence with my real information |
| RK-03 | Bolt generates React/Vite code that cannot run on InfinityFree | Medium | High | Ask explicitly for plain HTML/CSS/JS; check the files before upload |
| RK-04 | Free Bolt tokens run out | Medium | Medium | Write precise prompts with full context; do small fixes by hand |
| RK-05 | Oversharing personal data | Low | High | Privacy classification in 02_content_privacy.md; checked before each release |
| RK-06 | InfinityFree outage or slow activation | Medium | Medium | Deploy early; keep the full source on GitHub as a backup |
| RK-07 | Not enough time before the deadline | High | High | Two short iterations; core content first, polish second |

## Exclusions

- No login or authentication (`has_auth: false`), so no private area.
- No contact form, database or server-side code (avoids spam and the need to process personal data).
- No phone number, home address, grades, ID documents or scans of certificates.
- No paid domain, hosting or AI subscription.

## Backlog and iterations

| Priority | Item | Requirements | Iteration |
| --- | --- | --- | --- |
| 1 | Page structure with eight sections and real content | FR-03 – FR-10 | 1 |
| 2 | Three-language switching (kk/ru/en) | FR-01, NFR-08 | 1 |
| 3 | Privacy statement and content review | FR-10, NFR-04 | 1 |
| 4 | Maintainable structure, translations in one file | NFR-07 | 1 |
| 5 | Remember language, update `html lang` | FR-02 | 2 |
| 6 | Mobile menu and responsive layout | FR-11, NFR-01 | 2 |
| 7 | Accessibility and performance fixes after Lighthouse | NFR-02, NFR-06 | 2 |
| 8 | HTTPS-only deployment and redirect | NFR-05 | 2 |
| 9 | Scroll animations with reduced-motion support | FR-12 | 2 |

**Iteration 1 (5 December 2026):** requirements, design, first Bolt version with all content in three languages.
**Iteration 2 (6 December 2026):** mobile and accessibility polish, deployment, testing, AI review fixes.

### Changes after supervision checkpoints

<!-- Write here only what really happened. Example: "Checkpoint 01: teacher asked to … → changed FR-xx". If no checkpoint was held, write "No checkpoint was held before submission." -->
