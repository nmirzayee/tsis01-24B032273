# Deployment and launch

## Hosting platforms (all must use HTTPS)
infinity free
## Public URL
https://mirzayee.site.je/

## Release tag
<img width="1289" height="959" alt="image" src="https://github.com/user-attachments/assets/77226be1-234a-4080-bf07-9819e1d341d5" />

## Launch date
5/dec/2026

## Screenshots
<img width="1289" height="959" alt="image" src="https://github.com/user-attachments/assets/a686077c-853e-4cb2-a44b-d1a1fde363b3" />


## Checks on hosted site
yes

## Hosting limitations
Deployment and release
Hosting platforms (HTTPS required)
Platform	Purpose	URL	HTTPS
InfinityFree (free plan, free subdomain)	Hosts the public website (static files in htdocs)	https://mirzayee.site.je	Yes: InfinityFree's shared SSL certificate for free subdomains; HTTP redirected to HTTPS by .htaccess
GitHub	Public source repository, version history, release tag	https://github.com/nmirzayee/tsis01-24B032273	Yes
Bolt.new	Vibe-coding platform used to generate the first version	<!-- paste your Bolt project link -->	Yes

No paid hosting, domain or AI subscription was used.

Public URL

https://mirzayee.site.je

Use the address without www.: the free-subdomain certificate does not cover www.

Release tag

v1.0, created on the final submission commit:

bash
git tag v1.0
git push origin v1.0
git rev-parse v1.0   # full SHA entered in the MS Forms response
<!-- Full SHA: paste the output of git rev-parse v1.0 here -->
Launch checklist
[ ] Uploaded the contents of src/ (index.html, .htaccess, css/, js/) directly into htdocs; no package.json, preview-server.js or node_modules
[ ] https://mirzayee.site.je opens with the padlock; http:// redirects to https:// (T-15)
[ ] KK / RU / EN switch all text, and <html lang> changes (T-01 – T-03)
[ ] Profile photo loads (embedded in index.html)
[ ] All menu links and GitHub links work; no 404 (T-05, T-07)
[ ] No horizontal scrolling at 375 px; mobile menu works (T-09, T-10)
[ ] Checked on a real phone and in a second desktop browser (T-17)
[ ] No phone number, address, grades, documents or secrets on the site or in the repository (T-08)
[ ] Lighthouse mobile run on the live site (T-13, T-14)
[ ] Same files committed to GitHub; submission.json site_url = https://mirzayee.site.je
[ ] Tag v1.0 pushed; full SHA submitted in MS Forms
Screenshots
<!-- Add your screenshots of the live site (paths in docs/evidence/), for example: ![Desktop, Kazakh](evidence/t02-kk.png) ![Mobile 375 px, Russian](evidence/t09-375.png) ![Mobile menu](evidence/t10-menu.png) ![HTTPS padlock](evidence/t15-https.png) -->
Deployment problems and how they were solved
Problem	Cause	Solution
Bolt preview: "No preview available"	A plain static site has no dev server for Bolt's preview	Bolt added package.json + preview-server.js for preview only; these are not uploaded
Live page showed unstyled text and "—" placeholders	CSS and JS were not loaded from the server	Uploaded the full folder structure; CSS/JS rewritten for Bolt's HTML (ai/exchange-04.md)
Profile photo did not load	images/IMG_3298.JPG did not match the uploaded file (paths are case-sensitive on the server)	Photo embedded in index.html as base64
Known limitations and next improvement

Limitations

InfinityFree free hosting can be slow and may show a browser check on the first visit; automated tools (some validators, link checkers) may be blocked.
Kazakh and Russian text is applied with JavaScript; with JavaScript disabled the page shows English.
The Kazakh and Russian translations were drafted with AI help and reviewed by me; a native speaker review would improve them further.
There are only two projects so far (this website and my GitHub profile).

Next improvement

Add real course projects (C++, Python, Flutter) with screenshots and repository links as I publish them.
Pre-render separate /kk/, /ru/, /en/ pages so every language works without JavaScript and is indexed by search engines.

