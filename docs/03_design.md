# Design

## Sitemap and wireframes

The site is one page (`index.html`) with eight anchored sections. Source: [diagrams/sitemap.mmd](diagrams/sitemap.mmd).

```mermaid
flowchart TD
  H["index.html (Home)"]
  H --> S1["#intro"]
  H --> S2["#education"]
  H --> S3["#subjects"]
  H --> S4["#activities"]
  H --> S5["#projects"]
  H --> S6["#plans"]
  H --> S7["#contact"]
  H --> S8["#privacy"]
  H -.-> L["Language: KK / RU / EN on every section"]
```

Low-fidelity wireframes:
- Desktop (1200 px): [diagrams/wireframe-desktop.png](diagrams/wireframe-desktop.png)
- Mobile (375 px): [diagrams/wireframe-mobile.png](diagrams/wireframe-mobile.png)

![Desktop wireframe](diagrams/wireframe-desktop.png)
![Mobile wireframe](diagrams/wireframe-mobile.png)

## UML diagrams

Editable Mermaid sources are in `docs/diagrams/`:
- Use-case diagram: [usecase.mmd](diagrams/usecase.mmd)
- Sequence diagram (language switching): [sequence-language.mmd](diagrams/sequence-language.mmd)
- Component / class diagram: [components.mmd](diagrams/components.mmd)

```mermaid
sequenceDiagram
  actor U as Visitor
  participant B as Language button
  participant I as i18n.js
  participant T as translations.js
  participant D as DOM
  participant S as localStorage
  U->>B: click "RU" (data-testid="lang-ru")
  B->>I: setLang("ru")
  I->>T: get translations["ru"]
  T-->>I: key/value strings
  I->>D: replace text of every [data-i18n] element
  I->>D: set <html lang="ru"> and <title>
  I->>S: save lang = "ru"
  D-->>U: page shown in Russian
```

```mermaid
classDiagram
  class IndexHTML { header, main with 8 sections, footer }
  class StyleCSS { variables, mobile-first layout, media queries }
  class I18n { +init() +setLang(code) +applyTranslations() +updateHtmlLang() }
  class Translations { +kk +ru +en }
  class Main { +toggleMenu() +revealOnScroll() }
  class LocalStorage { lang }
  IndexHTML --> StyleCSS
  IndexHTML --> I18n
  IndexHTML --> Main
  I18n --> Translations
  I18n --> LocalStorage
```

## Architecture and page structure

A static, client-side-only website. There is no server code, database or build step.

```
src/
  index.html          semantic structure: header > nav, main > 8 sections, footer
  css/style.css       all styles; CSS variables; mobile-first media queries
  js/translations.js  one object with kk, ru and en dictionaries (same keys)
  js/i18n.js          language switching and saving the choice
  js/main.js          mobile menu and scroll animations
  images/profile.jpg  my photo (480x600, about 32 KB)
  .htaccess           forces HTTPS on InfinityFree
```

Each section is a `<section id="…" data-section="…">` element, so the automated checker and the navigation anchors use the same structure. Content (text strings) is kept in `translations.js`, separate from presentation (`style.css`) and structure (`index.html`).

## Navigation

- A sticky header holds the name, links to all sections and the three language buttons.
- On screens under 768 px the section links collapse into a menu button (`data-testid="menu"`, `aria-expanded`). The language buttons stay visible in the header, so the language can be changed in one tap.
- The links are in-page anchors (`#education` etc.) with smooth scrolling. Choosing a link in the mobile menu closes it.
- All controls are real `<a>` or `<button>` elements and can be used with the keyboard. Focus outlines are visible.

## Language switching

- Every translatable element has a `data-i18n="key"` attribute. The alt text uses `data-i18n-alt`.
- `i18n.setLang(code)` replaces the text from `translations[code]`, sets `document.documentElement.lang` to `kk`, `ru` or `en`, updates `<title>` and the meta description, and marks the active button with `aria-pressed="true"`.
- The default language is English. The HTML also contains the English text, so the page is readable even if JavaScript fails.
- The sequence is shown in the sequence diagram above.

## Storage

- No server-side storage and no cookies.
- `localStorage` stores one value: the selected language (`lang`). Access is wrapped in `try/catch`, so the site still works when storage is blocked (e.g. in private mode).
- No personal data of visitors is collected.

## Design decisions and trade-offs

**D1. One page with JavaScript language switching, not three separate HTML files per language.**
- Chosen because the structure is written only once, so all three languages always have the same sections, and switching keeps the visitor in the same place on the page (they don't get lost).
- Trade-off: the Kazakh and Russian text depends on JavaScript, and search engines mostly index the default English text. Mitigation: English text is in the HTML as a fallback, and `html lang` and `<title>` are updated.
- Rejected alternative: `/kk/`, `/ru/`, `/en/` folders. These are better for SEO, but every change would have to be made three times, which risks the versions drifting apart.

**D2. Plain HTML, CSS and vanilla JavaScript, not React/Vite (Bolt's default).**
- Chosen because InfinityFree serves static files, so the files can be uploaded to `htdocs` directly with no build step. It is also easier for me to read, explain and maintain every line.
- Trade-off: no component framework, so repeated cards (subjects, activities) are written by hand in HTML, and there is no automatic re-rendering.
- Rejected alternative: React + Vite with `npm run build`, which adds a build step, `node_modules` and a bigger bundle for a small site.

**D3. Contact through GitHub instead of a contact form.**
- Chosen because a form on free hosting needs PHP mail and spam protection, and it would collect visitors' personal data.
- Trade-off: visitors need a GitHub account to message me directly.

## Reused components

| Component | Source | License | Where |
| --- | --- | --- | --- |
| (fill in if used, e.g. a Google Font) | fonts.google.com | SIL Open Font License 1.1 | style.css |

All reused items are also listed in [../LICENSES.md](../LICENSES.md). If no external fonts, icons or libraries are used, write "None, all code was generated for this project and reviewed by me."
