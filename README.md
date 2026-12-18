# Nazmul Islam — Developer Portfolio

An original four-page, responsive personal portfolio for Nazmul Islam, final-year B.Sc. in Computer Science and Engineering student at Leading University (2023–2027). Built for the university Web Technology mini-project and professional project presentation.

## Quick start

**Option 1 (simplest):** Extract the ZIP, open the `Nazmul-Portfolio` folder, then double-click `index.html`. All CSS, icons, fonts and images are included locally, so the four pages work without a build step or a network connection. External repositories, the demo and email require their respective applications/network.

**Option 2 (recommended for development):** In the folder, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. On Windows, `py -m http.server 8000` is another option. Stop the server with Ctrl+C. You can also use VS Code's Live Server extension.

## Features

- Responsive Home, About, Projects and Contact pages, linked by consistent navigation
- Light/dark themes with system preference detection and local persistence
- Project filters, cards, accessible native detail dialogs, source links, and documented LUBeacon demo
- Real LUBeacon and Riddly repository screenshots; original compiler-pipeline illustration
- Semantic educational information, HTML lists and academic progress table
- Contact form with every required HTML input type, JavaScript validation, submit, reset, alert and email-draft fallback
- Reduced-motion support, keyboard-accessible controls, meaningful alternative text
- Professionally enhanced portrait on Home and About, plus a CV button that explains the missing file rather than linking to a fake CV

## Technology stack

HTML5, external CSS3, vanilla JavaScript, Bootstrap 5.3.3 (local CSS, responsive grid), Bootstrap Icons 1.11.3 (local CSS/font), Inter and Manrope fonts. No backend, bundler, package installation, React or other framework is required. Bootstrap's JavaScript bundle is not required; interaction uses native browser APIs.

## Project structure

```
Nazmul-Portfolio/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── themes.css
│   ├── js/
│   │   ├── main.js
│   │   ├── theme.js
│   │   ├── projects.js
│   │   └── contact.js
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/
│   ├── fonts/
│   ├── documents/README.md
│   └── vendor/
│       ├── bootstrap/
│       └── bootstrap-icons/
├── README.md
├── TESTING.md
└── .gitignore
```

## Customize the website

- **Profile photo:** The user-supplied portrait was enhanced with a neutral studio-style background and optimized for the web. The same `assets/images/profile.jpg` is used on Home and About. To update it, replace that file or change `profileImage` in `assets/js/main.js`, set `profileAlt` to an accurate description, and update the HTML image dimensions if the aspect ratio changes.
- **CV:** Save your authentic PDF as `assets/documents/resume.pdf`, then set `cvAvailable: true` inside `portfolioConfig` in `assets/js/main.js`. Change `cvPath` if needed. Until then, the Download CV button opens a useful unavailable-state dialog.
- **LinkedIn:** Use your individual public profile, e.g. `https://www.linkedin.com/in/your-profile/`, in the `linkedIn` config field. The supplied LinkedIn feed URL is not a personal profile; it is omitted until a correct URL is provided.
- **Email:** Change the `email` config field in `main.js`; the visible contact and mailto fallback update. Also change the static email anchors in HTML for users without JavaScript.
- **Academic and personal information:** Edit `about.html` and the relevant introduction in `index.html`. HSC, SSC, unprovided achievements and CGPA are intentionally omitted. Only the verified university program and final-year status are shown.
- **Design:** Edit CSS variables in `assets/css/themes.css`, shared components in `style.css` and media queries in `responsive.css`.

### Add a project

Add an object to the `projects` array in `assets/js/projects.js` with a unique id, name, category, filter group, image, alt text, visual note, description, stack, features, problem, implementation, status, contribution and repository URL. Optional `demo` and `original` fields are shown only when provided. Store images under `assets/images/projects/`. Update the no-JavaScript fallback content and featured-project count in the HTML if adding projects. Do not publish unsupported project claims.

### Contact form

The frontend validates the inputs, selections and optional phone preference, then generates an encoded `mailto:` draft. Submit does **not** send data or save a message. The visitor clicks Open email draft to open their email client and sends the email themselves. To use a real submission service later, replace the submit event handler in `contact.js` with an authorized service integration and accurate success/failure reporting.

## Repository analysis

The three linked public repositories and representative source files were inspected on 18 December 2026. Repository contributor listings identify dev-nzm99; no sole authorship or unverified individual responsibility is claimed.

| Project | Evidence and stack | Status/image |
| --- | --- | --- |
| [BanglaCompiler](https://github.com/dev-nzm99/BanglaCompiler) | README, `Program.cs`, `AST`, `Lexer`, `Parser`, `Semantic`, `CodeGeneration`; C#/.NET and generated Python 3 | Public CSE-4114 compiler project; no live demo found; local pipeline illustration (not a screenshot) |
| [LUBeacon](https://github.com/dev-nzm99/LUBeacon) | README, `lib/main.dart`, core/data/routes/screens organization; Flutter/Dart, Firebase, QR/BLE packages documented | Public project; [documented web demo](https://smart-presence-orcin.vercel.app); [original login screenshot](https://github.com/dev-nzm99/LUBeacon/blob/main/assets/screenshot/login%20page.jpeg) |
| [Riddly](https://github.com/dev-nzm99/Riddly) | README, `lib/views/quiz_screen.dart`, models/views/widgets; Flutter/Dart | Public educational app; no live demo found; [original screenshot](https://github.com/dev-nzm99/Riddly/blob/main/screenshots/4.png) |

Representative code was read; the portfolio does **not** claim that the three separate projects were compiled or run end-to-end, that any feature is production-ready, or that security claims are independently certified.

## GitHub Pages deployment

1. Sign into GitHub as the portfolio owner and create a new repository named `nazmul-portfolio` (public for straightforward GitHub Pages hosting; review the personal information and assets first).
2. Open Terminal or Git Bash inside the extracted `Nazmul-Portfolio` folder.
3. Run:

```bash
git init
git add .
git commit -m "Build personal developer portfolio"
git branch -M main
git remote add origin https://github.com/dev-nzm99/nazmul-portfolio.git
git push -u origin main
```

4. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/ (root)**, then click Save. Wait for GitHub to report successful deployment. The expected URL, if the repository and settings match, is `https://dev-nzm99.github.io/nazmul-portfolio/`.
5. Open and test the resulting live site on desktop and mobile.

The project has not been published to your account. The university requires two links: the GitHub code repository and its actual deployed portfolio URL. Submit both only after the deployment works.

## Assignment checklist

| Criterion (marks) | Implementation |
| --- | --- |
| Proper HTML tags (2) | Four semantic pages with header, nav, main, sections, articles and footer |
| CSS styling (2) | Shared external CSS, responsive layouts, colors, typography, table, form and images |
| Navigation (1) | Shared header/footer links and mobile menu |
| Form elements (2) | Name, email, message, four interest checkboxes, contact radios, dropdown, submit/reset/alert |
| Images, table, lists (2) | Profile portrait, project imagery, education/academic progress table, semantic lists |
| Design/creativity (1) | Original responsive design, theme, cards, icons, motion and interactive detail views |

**Important:** The assignment PDF literally asks for a table of academic results or achievements. To respect the instruction not to disclose CGPA or invent results/achievements, the table instead shows verified academic progress. If the instructor requires a result or achievement specifically, add an approved real one. No marks are guaranteed.

## Third-party assets

Bootstrap and Bootstrap Icons are MIT licensed; their included LICENSE files and copyright headers are retained. Inter and Manrope are SIL Open Font License fonts; their license texts are included. Project screenshots are credited to the listed repositories. The compiler illustration was created for this portfolio. The profile portrait is an AI-assisted edit of the photograph supplied by Nazmul Islam. No repository source code was incorporated into the website other than factual summaries and images described above.

## Remaining personal assets

- Real CV at `assets/documents/resume.pdf`
- Individual public LinkedIn profile URL
- Optional verified academic results/achievements, HSC/SSC information, and any additional skills that you approve

See `TESTING.md` for the tested behaviors and limitations.
"# my-portfolio" 
