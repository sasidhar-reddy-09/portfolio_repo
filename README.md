# Sasidhar Reddy Bodolla — Portfolio

A premium, dark-themed, cybersecurity-inspired portfolio site built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

🔗 **Live site:** _add your deployed URL here once published_

## Features

- Hero section with rotating role titles and a typing animation
- About section with profile summary card
- Animated, scroll-triggered skill bars across 7 categories (languages, frontend, backend, databases, DevOps/cloud, cybersecurity, networking)
- Fully interactive command-line terminal — type `help`, `about`, `skills`, `projects`, `scan`, `contact`, or `clear`
- Project cards for **Scan2Order** and **AgriSmart** with custom SVG art, tech stacks, and links
- Animated education timeline
- Tabbed training & certifications section
- Achievements section
- Animated GitHub stats panel
- Contact section with a front-end contact form
- Dark/light theme toggle, animated particle background, scanline effect, scroll progress bar, custom boot loader, and responsive mobile navigation

## Tech stack

- HTML5
- CSS3 (custom properties, no framework)
- Vanilla JavaScript (IntersectionObserver for scroll reveals, no dependencies)
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (display) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (monospace)

## Project structure

```
portfolio/
├── index.html      # markup
├── style.css       # all styling
├── script.js       # all interactivity
├── README.md
├── LICENSE
└── .gitignore
```

## Running locally

No build tools needed. Either:

1. Open `index.html` directly in a browser, or
2. Serve it locally for the best experience (some browsers restrict certain features over `file://`):

```bash
# Python
python3 -m http.server 8000

# Node
npx serve
```

Then visit `http://localhost:8000`.

## Deploying

This is a static site, so any static host works:

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` → `/ (root)`
- **Netlify / Vercel:** drag-and-drop the folder or connect the repo, no build command needed
- **Cloudflare Pages:** same as above

## Before going live — checklist

- [ ] Replace the placeholder phone number in the Contact section (`index.html`)
- [ ] Add your real LinkedIn URL in the Contact section
- [ ] Host your resume PDF somewhere (e.g. in this repo, or Google Drive) and update the `#resume-btn` link in `index.html`
- [ ] Wire the contact form to a real backend — it currently only simulates sending. Easiest options: [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com), both work with a static site and no server
- [ ] (Optional) Replace the illustrative GitHub stats with live data pulled from the GitHub API
- [ ] Update the favicon/meta tags if you want a custom tab icon and social preview image

## License

MIT — see [LICENSE](LICENSE). Feel free to fork and adapt for your own portfolio.
