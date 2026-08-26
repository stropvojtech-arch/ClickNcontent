# ClicknContent — website preview

A rebuilt version of [clickncontent.dk](https://clickncontent.dk), for review.

**Live preview:** https://stropvojtech-arch.github.io/ClickNcontent/

This is a working preview, not a deployed site. Every page is real and
clickable; three integrations are deliberately left unconnected, because they
need decisions from ClicknContent rather than code. Each one has a labelled
slot in the source.

## What's here

14 pages in Danish, with an English toggle in the header:

| | |
|---|---|
| `index.html` | Forside |
| `saadan-arbejder-vi.html` | Sådan arbejder vi |
| `cases.html` + 7 `case-*.html` | Cases, and one page per case |
| `om-os.html` | Om os |
| `kontakt.html` | Kontakt |
| `privatlivspolitik.html` | Privatlivs- og cookiepolitik |
| `404.html` | Fejlside |

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.
To serve it locally: `python3 -m http.server 8000`.

## Not connected yet

**1. The contact forms don't send anywhere.** They validate, show the sending
state and confirm — but nothing is transmitted. Point `FORM_ENDPOINT` in
`assets/js/manus-ui.js` at a receiving URL and every form on the site starts
posting to it, with the fields `navn`, `telefon`, `email`, `virksomhed`,
`besked`, `samtykke`.

**2. There's no cookie banner and no tracking.** Nothing on the site currently
sets a cookie or contacts an analytics endpoint, so a consent tool can be
dropped in without unpicking anything first. There's a marked slot before
`</head>` on every page for the banner, the Meta Pixel and the Google Ads tag,
in that order.

**3. There's no share image.** Links shared on LinkedIn or Facebook will show
no picture until a 1200×630 image is added at `assets/brand/share.jpg`. All the
surrounding Open Graph tags are already in place.

## Notes on this copy

- Every page carries `<meta name="robots" content="noindex, nofollow">` so this
  preview stays out of search results and doesn't compete with the live site.
  **Remove those lines before deploying for real.**
- The privacy policy is ClicknContent's own published text, restyled. It has not
  been reviewed by a lawyer and should be confirmed as current before launch.
- The policy is intentionally left in Danish even when the site is switched to
  English — an unofficial translation of a legal document is worse than none,
  because a visitor could rely on it. Only the link label switches.

## Structure

```
assets/
  css/manus.css        vendored, never edited
  css/manus-extra.css  all authored styling
  js/i18n.js           Danish → English dictionary
  js/manus-ui.js       menu, forms, accordions, call sheet
  video/ media/ bts/ poster/ logos/ brand/
```
