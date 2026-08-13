# Developer Portfolio

A responsive, single-page developer portfolio built with plain HTML/CSS/JS
(no build step — works on any static host). Code-editor theme: tab-bar
navigation, a typewriter terminal hero, dark/light mode, scroll animations,
project filtering, and a live GitHub stats badge.

## Files

```
index.html      structure & content
style.css       design tokens, layout, theme, animations
script.js       content data + interactivity (edit your info here)
resume.pdf      placeholder — replace with your real resume
README.md       this file
```

## 1. Personalize it (do this first)

Almost all real content lives in **one place**, at the top of `script.js`:

- `CONFIG.githubUsername` — powers the live "public repos / followers" line
  that appears in the terminal.
- `SKILLS` — array of skill categories and tags.
- `PROJECTS` — each project's name, description, tech list, GitHub link and
  live-demo link. Filter chips are generated automatically from the `tech`
  tags, so you never edit those by hand.
- `CERTIFICATIONS` — name, issuer, credential URL, badge initials.

The rest of the personal details (name, role, bio, education, contact
links, social links) are written directly in `index.html` — use your editor's
find-and-replace for:

- `Alex Rivera` → your name
- `alex.rivera@email.com`, the phone number, and the GitHub/LinkedIn URLs
- the `<div class="about-text">` paragraphs and `.about-facts` numbers
- the `.timeline-item` blocks under **Education**

Replace `resume.pdf` with your actual résumé (keep the same filename, or
update the `href="resume.pdf"` in `index.html` if you rename it).

Add a real photo at `assets/profile.jpg` and swap the `.photo-placeholder`
div in `index.html` for `<img src="assets/profile.jpg" alt="Your name">`.

## 2. Wire up the contact form

The form posts to Formspree by default. To make it live:

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy your form endpoint (looks like `https://formspree.io/f/xxxxxxx`).
3. Paste it into the `action="..."` attribute of `#contactForm` in
   `index.html`.

Until you do that, the form falls back to opening the visitor's email
client with a pre-filled message — so it still works with zero setup.

## 3. Run it locally

No build tools needed — just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## 4. Deploy for free

**GitHub Pages (recommended)**
1. Create a new GitHub repo and push these files to it.
2. Repo → Settings → Pages → Source → deploy from the `main` branch, `/root`.
3. Your site goes live at `https://<username>.github.io/<repo-name>/`.

**Netlify**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the
   `portfolio` folder in. It deploys instantly with a free URL.

**Vercel**
1. `npm i -g vercel` → run `vercel` inside the folder and follow the prompts.

## Feature checklist (for grading)

- [x] Responsive layout, tab-bar navigation with active-section highlighting
- [x] Profile / About / Skills / Projects / Education / Certifications / Contact
- [x] Project cards with description, tech tags, GitHub + live-demo links
- [x] GitHub and LinkedIn links (header, hero, contact section)
- [x] Working contact form (Formspree, with mailto fallback)
- [x] Dark / light mode toggle (persisted)
- [x] Scroll-reveal animations + hover micro-interactions
- [x] Résumé download button
- [x] GitHub API integration (live public-repo/follower count)
- [x] Interactive project filtering by technology
