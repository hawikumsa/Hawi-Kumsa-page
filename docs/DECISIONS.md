# Decisions

## 1. One catalogue, not two sites

The scroll story was already paper while the rest of the site was a dark salon.
Rather than keep two visual systems, the whole site is now one warm-chalk
editorial document with charcoal insets: the interlude, the footer, the front
faces of the standards cards and the simulation stage. This keeps the existing
copy and structure while making the experience continuous.

## 2. London editorial and civic modernism

The reference images suggested a catalogue spread and a monochrome presentation
mockup. The result uses generous margins, hairline rules, an editorial serif for
display, a humanist sans for reading and mono for metadata. Sentence case is
used throughout. Motion is limited to a 250ms transition and the scroll story.

## 3. Racing green as the single civic accent

Brass was retired from interface colour. Racing green `#004225` is the one
accent for links, rules, figures and primary buttons. On charcoal blocks the
accent becomes sage `#a8cbb3` so contrast survives. Brass survives only as a
heritage detail in the crest and faded artifacts.

## 4. London cues without inventing an office

The practice is in Addis Ababa. The site says “Addis Ababa · London” and “London
standards, applied locally”, shows a live London clock and an Addis clock, and
uses British English, UK dates and a UK phone format. It does not claim a London
address, team or client.

## 5. The guest story stays fictional and labelled

Sample Hotel A, the six chapters and the one hundred simulated guests are
illustrative. The interface says so. The verification ledger records which
claims are confirmed, which are pending and which must not be made.

## 6. Quick lead and full enquiry remain separate

The home page keeps a short lead form for people who are not ready to write a
brief. The full enquiry page keeps the detailed fields, consent and calendar.
Both post to `/api/leads` through different branches.

## 7. Header, footer and clock

The header is light and sticky. The footer is a charcoal colophon. The live
clock appears in the header at desktop width and in the footer everywhere, with
GMT/BST for London and EAT for Addis Ababa. The clock is a client component and
renders a neutral placeholder until hydration.

## 8. Accessibility is a build gate

WCAG 2.2 AA is treated as a release condition, not a review note. Axe runs over
every route at 375 and 1280 in the test suite. Contrast tokens were chosen to
pass AA on paper and on charcoal.
