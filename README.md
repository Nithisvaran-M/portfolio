# Nithisvaran M — Cyber Security Portfolio

A hand-coded personal portfolio built with **pure HTML, CSS and vanilla JavaScript**.
No frameworks, no build step required, no trackers.

**Positioning:** Cyber Security is presented as the primary profession (VAPT, SOC
operations, OWASP Top 10, incident response, digital forensics, malware triage and
Kali/Linux security). Programming and AI are explicitly labelled as *supporting* skills
with lower weightings — an honest hierarchy, not an inflated one.

The current version also includes resume data supplied by Nithisvaran: VAPT internship,
technical stack, B.E. Cyber Security education, certifications, CTF/TryHackMe practice,
and public contact actions through LinkedIn and GitHub only.

🔗 **GitHub:** [@Nithisvaran-M](https://github.com/Nithisvaran-M) · **LinkedIn:** [nithisvaran-m](https://www.linkedin.com/in/nithisvaran-m-820652370/)

---

## 📁 Files

| File | Purpose |
|---|---|
| `index.html` | All markup / sections |
| `style.css`  | Design system, animations, responsive rules |
| `script.js`  | Interactions, canvas background, live GitHub API |

That's it — three files. Everything else in this repo is optional tooling.

---

## 🚀 Host it on GitHub Pages (2 minutes)

1. Create a new repository, e.g. `Nithisvaran-M/portfolio`
   (or name it `Nithisvaran-M.github.io` to get a root-level URL).
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repo root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait ~1 minute → your site is live at
   `https://nithisvaran-m.github.io/portfolio/`

Because every asset is referenced **relatively** (`./style.css`, `./script.js`),
it works at the root *and* inside a `/repo-name/` sub-path.

---

## ✨ Features

- **Cinematic preloader** with an animated SVG shield + progress feed
- **Interactive particle constellation** background on `<canvas>` that reacts to the cursor
- **Custom cursor** (dot + easing ring) with hover growth — auto-disabled on touch
- **Dark / light theme** with `localStorage` persistence
- **Typewriter** hero headline + animated gradient text
- **Scroll progress bar** and **scroll-spy** navigation
- **Reveal-on-scroll** via `IntersectionObserver` with staggered delays
- **Animated counters** and **animated skill bars**
- **Tabbed skills** (Security / AI / Languages / Web / Tools) + an honest
  "currently strengthening" strip
- **Filterable projects** with 3D tilt + cursor-follow spotlight
- **Live GitHub integration** — profile stats, language footprint and latest
  repositories fetched from the GitHub REST API at runtime (with offline fallbacks)
- **Timeline** of real, dated milestones
- **Contact form** that formats your message, copies it to the clipboard and
  opens LinkedIn ready to paste
- **Fully responsive** — 320px phones → ultrawide, with a slide-in mobile drawer
- **Accessible**: semantic landmarks, focus styles, `prefers-reduced-motion` support

---

## 🛠 Local preview

Just open `index.html` with a local server (module scripts need HTTP):

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## 💡 Suggested next steps

- Add a real `resume.pdf` to the repo and link it in the hero
- Drop project screenshots into `assets/` and swap the emoji tiles for images
- Point a custom domain at GitHub Pages via **Settings → Pages → Custom domain**

---

© Nithisvaran M
