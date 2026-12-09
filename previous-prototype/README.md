# Wealthy ARN Journey

Static interactive prototype following the supplied Lovable ARN journey design.

## Preview

Serve this folder with `python3 -m http.server 8127`. GitHub Pages publishes the root of the main branch.
Select a preview state to inspect 21 journey and fallback scenarios.

## Information hierarchy

- Best mock score is the main metric; mock count is directly below it.
- Course progress lives in the smaller blue sidebar card.
- A status badge and stage-specific next action appear once in the main card.
- Expanded details add stage metadata, learning activity, and prior official attempts only when present.
- RM contact tabs show one destination at a time; expansion adds the other contact methods and relevant guidance.
- The card keeps its width when expanded. Reduced motion and keyboard navigation are supported.

## Data and fallback behaviour

All records are sample fixtures, including dates and learning metrics. No production API is connected.
`resolveJourney` classifies explicit invalid credentials, API errors, empty responses, explicit non-enrolment and unknown statuses. Empty data is never interpreted as a password failure or non-enrolment.
Learning information is kept separately from journey status. Unavailable metrics use a dash rather than zero. The retry button demonstrates the interaction and explains that a live request is not connected; it does not fabricate recovery.
Previous attempts are read from `previousAttempts` and can be supplied at any stage. Mock tests are not mixed into the official exam history.

## Destinations

NISM actions open https://cert.nism.ac.in/ . Course and mock actions open https://academy.wealthy.in/course/nism-series-va . RM contact details are supplied by the requester. Link settings are stored only in the current browser.

## Files

- `index.html`: page shell
- `styles.css`: responsive layout and motion
- `journey-data.js`: demo fixtures and data classification
- `app.js`: rendering and interactions

Production integration should replace the fixtures, map the actual API status contract, wire retry to the API request, and use independent authenticated learning and assigned-RM data. Do not infer exam attendance or failure from dates or missing data.

## Design variations

The page defaults to the preserved Variation 1. Use the top switch or `?variation=2` to open Variation 2.

Variation 2 shows stage details upfront in the centre, moves the best mock score and mocks taken to the blue sidebar card, and places course progress and learning activity in two horizontal cards inside the expansion. The same content nodes and actions are reused without duplicate metrics. Changing variation preserves the selected journey state and expansion state.
