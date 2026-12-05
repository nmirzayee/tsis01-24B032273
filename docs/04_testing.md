# Testing, security and quality

## Automated checks

## Manual user testing

## Defects and corrections

## HTTPS, input validation, secrets, authentication, failure handling, backup

Testing

All test cases with results are in tests.csv (18 tests; every AC-01 – AC-09 is covered).

Automated checks
1. Browser script check (Playwright + Chrome), 5 December 2026

Run against the final src/ files before deployment, at widths 375, 768, 1024, 1280 and 1440 px, in kk, ru and en:

Check	Result
html lang after clicking KK / RU / EN	kk / ru / en ✔
Elements with data-i18n left empty or "—"	0 ✔
Horizontal overflow (scrollWidth − innerWidth)	0 px at every width ✔
data-section blocks	intro, education, subjects, activities, projects, plans, contact, privacy ✔
Images without alt / image loaded	0 / yes ✔
In-page links (#…) without a target	0 ✔
Mobile menu (data-testid="menu") at 375 px	aria-expanded="true", links visible ✔
Console errors / failed requests	0 ✔
Same keys in kk, ru, en translations	75 / 75 / 75 ✔
2. Lighthouse (live site, mobile)
<!-- Fill in after T-13/T-14: Performance __, Accessibility __, Best Practices __, SEO __. Screenshot: docs/evidence/t13-lighthouse.png -->
3. W3C HTML validator
<!-- Fill in after T-16: number of errors and warnings, what you fixed. Screenshot: docs/evidence/t16-w3c.png -->
Manual testing with another person
<!-- T-18. Write: who tested (first name or "a groupmate"), date, device/browser, tasks given, what they said, problems found. Example structure: - Tester: groupmate, 6 December 2026, iPhone / Safari - Tasks: switch to Kazakh, find my previous school, open my GitHub - Result: ... - Feedback: ... -->
Defects and fixes
ID	Found in	Defect	Fix	Retest
D-01	Deployment	Page showed unstyled text with "—" because CSS/JS were not loading on the server	Uploaded full css/, js/ structure; rewrote style.css, i18n.js, main.js for Bolt's HTML (exchange-04)	Passed
D-02	Deployment	Profile photo did not load (path images/IMG_3298.JPG did not match)	Photo embedded in index.html	<!-- Passed after you confirm -->
D-03	Content review	Kazakh/Russian versions showed English subjects and activities; school city wrong	Full kk/ru translations; city corrected (exchange-03)	Passed
<!-- Add any FAIL from tests.csv here, with its fix and retest result. -->
Security note
HTTPS: the site is served only over HTTPS (InfinityFree shared certificate); .htaccess redirects HTTP to HTTPS (T-15). All links and assets use https://.
Input validation: the site has no forms, login or user input, so no data is submitted or stored on a server.
Secret handling: no passwords, tokens or FTP credentials are stored in the repository or its history; the repository is public and contains only site code and documentation.
Error handling: localStorage access is wrapped in try/catch, so the site works when storage is blocked; if a translation key is missing, the English text in the HTML stays visible instead of breaking the page.
Backup / recovery: the full source is in GitHub (tag v1.0); if the hosting fails, the site can be re-uploaded from src/ in a few minutes.
Privacy: no cookies, analytics or tracking; only the selected language is saved in the visitor's browser.
