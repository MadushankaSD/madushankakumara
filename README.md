# Madushanka Kumara — Portfolio

A fast, dependency-free personal profile site: plain HTML, CSS and JavaScript. No build step.

## Run locally
Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080   # then visit http://localhost:8080
```

## Structure
```
index.html        # all content (semantic sections)
css/styles.css    # design tokens (:root), layout, components, dark mode
js/main.js        # theme toggle, mobile menu, scroll-spy, form, experience counter
assets/           # favicon.svg, profile.jpg
```

## Things you may want to change
| What | Where |
| --- | --- |
| Career start date (drives the "N+ years" badge) | `CAREER_START` in `js/main.js` |
| Profile photo | replace `assets/profile.jpg` (keep the filename; square, 600px+ looks best) |
| CV download link | the "Download CV" button in `index.html` (Google Drive link; file must be shared "Anyone with the link") |
| Contact email / LinkedIn | the Contact section in `index.html` and `CONTACT_EMAIL` in `js/main.js` |
| Colours and spacing | CSS variables at the top of `css/styles.css` |

## Notes
- The contact form has no backend: a valid submission opens the visitor's email app. Swap the `mailto` block in `js/main.js` for a `fetch()` POST to use Formspree, Netlify Forms or your own API.
- Dark mode follows the system setting and can be toggled; the choice is remembered.
- Deploy anywhere that serves static files (GitHub Pages, Netlify, Cloudflare Pages, S3).
