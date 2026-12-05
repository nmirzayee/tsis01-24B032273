# Initial prompt (Bolt.new)

Date: 2026-12-05
Platform: Bolt.new (free plan)

## Exact prompt

```
Build a personal portfolio website for a university student. Use ONLY plain HTML, CSS and vanilla JavaScript: no React, no Vite, no TypeScript, no npm packages, no build step. The files must work when opened directly and when uploaded to static hosting.

File structure:
- index.html
- css/style.css
- js/translations.js  (one object: translations = { kk: {...}, ru: {...}, en: {...} } with identical keys)
- js/i18n.js          (language switching)
- js/main.js          (mobile menu, scroll animations)
- images/profile.jpg  (I will upload my photo; use this path)

CONTENT (real facts, do not invent anything else, no fake numbers, no fake companies, no lorem ipsum):
- Name: Nematullah Mirzayee
- Goal line: Software Engineering student, future full-stack developer
- University: Kazakh-British Technical University (KBTU), Almaty
- Major: Software Engineering and Computer Science
- Previous school: Sayed Jamaladin High School, Kabul
- Completed subjects (short, honest 1-2 sentence descriptions):
  1. Web Development: building web pages with HTML, CSS and JavaScript
  2. Object-Oriented Programming: classes, objects, encapsulation, inheritance, polymorphism
  3. Programming in C++: core syntax, memory, functions, OOP in C++
  4. Programming in Python: scripting, data structures, problem solving
- Hobbies: playing football, reading books
- Activities and achievements: volunteer work; received a Peace Ambassador certificate
- Projects: (1) this personal website (link: https://github.com/nmirzayee/tsis01-24B032273), (2) my GitHub profile (https://github.com/nmirzayee)
- Future plans: become a professional full-stack developer; keep building real projects and grow front-end and back-end skills
- Contact: GitHub https://github.com/nmirzayee (no email, no phone, no address)
- Privacy statement: the site publishes only my name, photo, education, studies, activities and GitHub link. Phone number, address, grades and documents are intentionally not published. The site uses no cookies and collects no visitor data; only the chosen language is saved in the browser.

REQUIRED TECHNICAL RULES (must all be met exactly):
1. Three languages: Kazakh (kk), Russian (ru), English (en). Translate ALL text: headings, paragraphs, navigation labels, buttons, image alt text, <title> and meta description. Use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Elements use data-i18n="key"; alt text uses data-i18n-alt="key".
2. Language buttons visible on every screen size, in the header:
   <button data-testid="lang-kk">KK</button> <button data-testid="lang-ru">RU</button> <button data-testid="lang-en">EN</button>
   Active language has aria-pressed="true".
3. Switching language must set document.documentElement.lang to "kk", "ru" or "en", update <title>, and save the choice in localStorage (wrap localStorage in try/catch). On load, apply the saved language. Default: en. English text is also written in the HTML as a fallback.
4. Exactly these sections, each as <section id="X" data-section="X">: intro, education, subjects, activities, projects, plans, contact, privacy.
5. Header navigation links to every section. Under 768px the links collapse into a hamburger button with data-testid="menu" and aria-expanded; the language buttons stay visible outside the menu. Clicking a link closes the menu.
6. <html lang="en">, <meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1">, meaningful <title>.
7. Every image has alt text. Fully responsive, mobile-first. NO horizontal scrolling at 375px width (use max-width:100%, flex-wrap, no fixed widths).
8. Semantic HTML: header, nav, main, section, footer, one h1. Keyboard accessible with visible focus. WCAG AA colour contrast.
9. Only https:// links and assets. External links open with target="_blank" rel="noopener noreferrer". No http:// anywhere.
10. Subtle fade-in on scroll using IntersectionObserver; disable all animations with @media (prefers-reduced-motion: reduce).
11. No contact form, no login, no analytics, no external JS libraries.

DESIGN: clean, minimal and professional, inspired by karpathy.ai and mihaileric.com: lots of white space, one accent colour (deep navy #1e2a5a), readable system font stack, cards for subjects and activities, round profile photo in the intro.
```
