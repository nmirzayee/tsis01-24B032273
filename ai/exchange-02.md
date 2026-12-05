---
id: 2
date: 2026-12-05
tool: Bolt.new
model:
stage: implementation
---
## Prompt summary

I gave Bolt my requirements, design (one page, plain HTML/CSS/JS, data-i18n translations) and real content, and asked it to generate the first version of the website.

## Exact prompt
Build a personal portfolio website for a KBTU university student using ONLY plain HTML, CSS and vanilla JavaScript (no React, no Vite, no build step, no npm). Files: index.html, css/style.css, js/i18n.js, js/translations.js, images/ folder.
Content (real, do not invent anything else):

Name: [your name], Major at KBTU: [major], Year: [year]
Previous high school: [school, city]
Completed subjects: [list 4-6 with one-line description each]
Hobbies/achievements/extracurricular: [list]
Projects: [list with GitHub links if public]
Future plans: [text]
Contact: [university email / LinkedIn / GitHub] — no phone number, no address Requirements:
Three languages: Kazakh (kk), Russian (ru), English (en). All text, nav labels, buttons, alt text and <title> must be translated. Store translations in js/translations.js; elements use data-i18n="key".
Language buttons visible on every page: <button data-testid="lang-kk">KK</button>, <button data-testid="lang-ru">RU</button>, <button data-testid="lang-en">EN</button>. If they are inside a mobile hamburger menu, the menu button must have data-testid="menu".
Switching language must set document.documentElement.lang to "kk", "ru" or "en", and save the choice in localStorage.
Sections with these exact attributes: data-section="intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy". The privacy section is a short privacy statement.
<meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1">, meaningful <title>.
Every image has alt text. Fully responsive; no horizontal scrolling at 375px width.
Semantic HTML (header, nav, main, section, footer), accessible keyboard navigation, good color contrast.
All links and assets use https://, no external http:// resources. No placeholder text like "Lorem ipsum".
Subtle scroll animations that respect prefers-reduced-motion. Design: clean, minimal, inspired by karpathy.ai — restrained colors, good typography. the app should follow all instruction and be functional with preview check the preview should be available and use photo for profile and check everything app should be ready to publish

See [docs/evidence/initial-prompt.md](../docs/evidence/initial-prompt.md). Paste the same text here.

## Complete response

I’ll build the static portfolio from scratch, using the provided profile photo, then verify the files for responsive layout, language switching, accessibility, and publishing readiness.


3
0123456789
actions taken
The project is a blank static site with one supplied portrait, so I’m keeping the build dependency-free and using the requested bracketed fields without inventing personal details.


5
0123456789
actions taken
The first build is in place: a single-page portfolio with a sticky header, mobile menu, language persistence, animated sections, privacy note, and responsive photo treatment.


6
0123456789
actions taken
The requirement checks are clean so far, and the JavaScript parses correctly. I’m making one final accessibility pass so the page description also changes with the selected language.


6
0123456789
actions taken
The final checks pass: all required sections and language controls are present, the image has translated alt text, there are no insecure external URLs, and both JavaScript files parse cleanly.


todowrite
Your multilingual KBTU portfolio is built and preview-ready with a clean karpathy.ai-inspired design, responsive layout, mobile menu, saved language switching, translated accessibility text, subtle animations, privacy statement, and your supplied profile photo.

All checks pass for required sections, metadata, image alt text, language controls, secure links, and JavaScript syntax. The bracketed personal details remain exactly as provided and should be replaced with your real information before publishing.

<!-- Paste Bolt's full chat reply here: its explanation plus the list of files it created. The generated code itself is in src/ and docs/evidence/first-output. -->

## Output used

<!-- e.g. index.html structure, translations.js, i18n.js, style.css -->

## Problems found

<!-- e.g. wrong Kazakh word, invented claim, http link, horizontal scroll at 375 px, used React anyway -->

## Changes made

<!-- What you fixed by hand or with a follow-up prompt -->

## Verification sources

- Preview in Bolt and in my browser, DevTools device mode at 375 px
- requirements.csv acceptance criteria AC-01 – AC-09
