# ARN journey prototype · API revision 9 December 2026

Run `python3 -m http.server 8139 --bind 127.0.0.1` from this directory. Open http://127.0.0.1:8139/ . This is a separate local version; the previous prototype is preserved.

37 selectable scenarios cover the eight API statuses, profile approval substates, exam outcomes, refunds/reschedules, learning conditions, errors and empty states. The independent connection, Academy launch and team controls allow additional combinations. The clock is fixed to 9 December 2026 for reproducible past/future tests.

## Contract boundaries

- No backend changes or live API calls. All overview records are anonymous sample fixtures. The RM contact details are the sample contact previously supplied by the product owner.
- New documented fields: profile.status/feedback, nism_connection.status, exams[].state/reschedule_count/original_date.
- NISM buttons open the product-owner-supplied https://cert.nism.ac.in/ portal, not a fabricated deep link.
- Academy buttons simulate the documented no-body POST launch flow. A successful preview explains that production must mint and immediately open a fresh single-use URL. No hardcoded Academy bypass, fabricated ticket or unsupported destination parameter.
- Missing overview data does not imply invalid credentials or non-enrolment. A documented 404 hides the journey module. Other failures offer retry without pretending recovery occurred.
- Connection warnings preserve the stage, exams and learning data. Generic backend messages cannot override explicit outcomes or disapproval feedback.
- Unknown exam outcomes never imply failure, including after the seven-day grace period. Calendar dates use Asia/Kolkata and raw portal time remains separate.
- Refunds are excluded from displayed attempts; an older refund does not replace a current booking. Previous exam history is not displayed.
- Recorded answered mocks with omitted scores use the developer-confirmed zero fallback. Missing practice accuracy remains unavailable; no unsupported inference is made.
- Course progress does not advance the journey. Questions attempted, modules, official exam marks, profile dates, NISM email and ARN number are excluded because the revised partner contract does not expose them.
- Team members follow numeric sequence; actions require supplied phone/email. No WhatsApp capability is inferred. Missing team uses a clearly labelled support-flow preview, not an invented contact. The onboarding specialist is omitted after ARN attachment.
- Profile creation assistance goes to RM based on the documented operating-team flow. The final business wording can be confirmed with Operations.

## Validation

`node model.test.mjs` tests state coverage and edge cases. All 37 scenarios were exercised in the browser at desktop width with no console errors or page overflow. Expanded and collapsed widths matched. Also checked 390px mobile layout, Academy success/409/404 handling and valid zero scores. This is a prototype, not an authenticated production integration.

Files: `model.mjs` contains the pure display mapping, `fixtures.mjs` the sample responses, `app.mjs` the UI interactions, and `prototype.css` the journey layout. Existing dashboard styles and shell are retained.

## Published preview

https://ayush307k.github.io/wealthy-nism-journey/

Previous prototype: https://ayush307k.github.io/wealthy-nism-journey/previous-prototype/

GitHub Pages publishes the root of the main branch.
