Id

7

Date

2026-12-05

Tool

Claude (claude.ai)

Model

Claude Opus 5.5

Stage

testing

Prompt summary

I asked the AI for step-by-step instructions for Phase 5 (testing) and for the test files: a test plan covering all acceptance criteria, automated checks, manual tests and a test with another person.

Exact prompt
<!-- Paste your messages: "give step by step of phase 5 how to do it" and "give the file to change in this phase" -->
Complete response
<!-- Paste the AI's complete replies from the chat. -->
Output used
docs/tests.csv: 18 test cases with steps, expected results and evidence names, covering AC-01 – AC-09
docs/04_testing.md: structure, automated check results, defects table, security note
Step-by-step procedure for DevTools, Lighthouse, the W3C validator and the peer test
Problems found
<!-- e.g. a test that did not fit your site, a Lighthouse score lower than expected, a FAIL you found -->
Changes made
<!-- e.g. tests you changed or added, fixes after a FAIL -->
Verification sources
I ran every test myself on https://mirzayee.site.je; screenshots are in docs/evidence/
Lighthouse report, W3C validator result, feedback from the person who tested the site
