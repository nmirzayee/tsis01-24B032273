---
id: 6
date:
tool:
model:
stage: review
---
## Prompt summary

## Exact prompt
You are reviewing a student's personal website for a Software Engineering course (KBTU, TSIS #01). It is a static one-page site in plain HTML, CSS and vanilla JavaScript, hosted on InfinityFree at https://mirzayee.site.je. Languages: Kazakh, Russian, English, switched with JavaScript (data-i18n attributes, translations in js/translations.js, html lang must change to kk/ru/en). No login, no forms, no database.

Attached: index.html, css/style.css, js/i18n.js, js/main.js, js/translations.js and requirements.csv (functional, non-functional requirements and acceptance criteria).

Mandatory markers that must not be removed: data-testid="lang-kk|lang-ru|lang-en|menu" and data-section="intro|education|subjects|activities|projects|plans|contact|privacy".

Review the code against the requirements and these areas:
1. Correctness and requirement coverage (cite requirement IDs)
2. Accessibility (WCAG AA, keyboard, screen readers, alt text, contrast)
3. Security and privacy (HTTPS, external links, data exposure)
4. Performance (page size, images, loading)
5. Maintainability (structure, unused code, duplication)
6. Responsive design (375 px and up)

Give a numbered list of concrete findings. For each: file and line/selector, the problem, why it matters, and a suggested fix (code if short). Order by importance. Do not rewrite the whole project.

## Complete response

## Output used

## Problems found

## Changes made

## Verification sources

