# Vivek Gaikwad — Portfolio Notebook

Personal portfolio website styled as a colorful college-ruled **Spiral Journal**, featuring 5 numbered bookmark divider tabs (`Summary`, `Skills`, `Experience`, `Contributions`, `Education & Achievements`), articulated paper-bend page-turn animations around the spiral spine, and clean expandable tiles populated strictly from Vivek Gaikwad's resume.

## Structure
- `index.html` — Page shell and metadata
- `styles.css` — Ruled paper, metallic spiral binding, colorful bookmark tabs, articulated curved page-turn styles, sticky notes, expandable tiles, and desk theme toggle
- `app.js` — Resume data object, 12-strip flexible paper-bend page-turn physics, bookmark navigation (clicks, Prev/Next, and Arrow keys), expand/collapse tiles, email copy, and desk theme persistence
- `Vivek_MBD_Resume.pdf` — Original resume PDF linked directly from the Download Resume buttons
- `favicon.svg` — Notebook favicon
- `.nojekyll` — Direct static serving on GitHub Pages

## Updating Content
All profile, skills, experience, contributions, education, and achievement entries live in the `RESUME` object at the top of `app.js`.

## GitHub Pages
Published from the `main` branch (`/ (root)`):
- Repository: `https://github.com/magician232/vivek-gaikwad-profile`
- Site URL: `https://magician232.github.io/vivek-gaikwad-profile/`
