# Missy - An Open Software Engineering Journey

An open product-development journal and educational software engineering case study documenting the evolution of **Missy**-a personal mission by **🫪** to explore how technology can help people intentionally maintain meaningful relationships across life transitions.

- **Public Website:** https://esti-tech.github.io/mobile_app_dev/
- **Founder GitHub:** https://github.com/esti-tech

---

## Purpose of the Website

Missy is not presented as a finished product or marketing site. Instead, this website documents two things simultaneously:

1. **The evolution of the Missy application** from a personal observation to iteratively evaluated releases.
2. **The software engineering process behind it**-making initial assumptions, requirements, design trade-offs, defects, external research comparisons, and revisions transparent as an educational resource.

This repository contains **only the public documentation website**. The Missy mobile application source code is kept separate.

---

## The Five Main Sections

1. **Mission** (`pages/mission.html`) - Explains why Missy exists and preserves the founder's original vision (*"Missy - My Initial Vision"*) verbatim.
2. **Journey** (`pages/journey.html`) - Explains the iterative seven-stage methodology (*Understand, Specify, Design, Implement, Test and Evaluate, Reflect and Compare, Improve*) and the deliberate independence restriction of Cycle 01.
3. **Development** (`pages/development.html`) - Index of individual development cycles (`Cycle 01`, `Cycle 02`, `Cycle 03`, and future cycles), each preserving its own historical documentation.
4. **Progress** (`pages/progress.html`) - *Missy Development History*, separating **Engineering Progress**, **Knowledge Progress**, and **Decision History** without fabricated milestones or metrics.
5. **Participate** (`pages/participate.html`) - Invites readers, students, and developers to share experiences, review engineering artifacts, and follow the project on GitHub.

---

## Development Methodology

- **Cycle 01 - Build from My Own Understanding:** An independent engineering exercise that deliberately avoids existing product analysis, external solution research, or tutorials so the founder's starting assumptions remain visible.
- **Cycle 02 - Look Beyond My Understanding:** Deliberately introduces external research, literature, and industry approaches, comparing them critically against Cycle 01's working product through gap analysis and versioned revisions.
- **Cycle 03 and Beyond - Continuous Improvement:** Repeats the iterative loop using a reusable documentation structure that supports adding `cycle-04/`, `cycle-05/`, and future cycles without redesigning the site.

---

## Repository Structure

```text
mobile_app_dev/
├── index.html
├── README.md
├── pages/
│   ├── mission.html
│   ├── journey.html
│   ├── development.html
│   ├── progress.html
│   ├── participate.html
│   └── cycles/
│       ├── cycle-01/
│       │   ├── overview.html
│       │   ├── problem-understanding.html
│       │   ├── requirements.html
│       │   ├── analysis.html
│       │   ├── design.html
│       │   ├── implementation.html
│       │   └── evaluation.html
│       ├── cycle-02/
│       │   ├── overview.html
│       │   ├── external-discovery.html
│       │   ├── comparison.html
│       │   ├── gap-analysis.html
│       │   ├── revised-requirements.html
│       │   ├── revised-design.html
│       │   ├── implementation.html
│       │   └── evaluation.html
│       └── cycle-03/
│           └── overview.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── components.css
│   ├── js/
│   │   ├── main.js
│   │   └── progress.js
│   └── images/
│       └── favicon.svg
└── records/
    ├── decisions/
    │   ├── README.md
    │   └── DEC-001-independent-cycle-01.md
    └── releases/
        └── README.md
```

---

## Technology Stack

- **HTML5** (semantic landmarks, accessible tables, responsive structure)
- **CSS3** (custom properties, CSS Grid/Flexbox, zero external CSS frameworks)
- **Vanilla JavaScript** (accessible mobile navigation toggle and history filtering, zero external libraries)
- **GitHub Pages** (static hosting under `/mobile_app_dev/` with strictly relative paths)

---

## Local Development Instructions

To mirror the GitHub Pages subdirectory URL (`/mobile_app_dev/`), serve the **parent directory** containing `mobile_app_dev/`:

```bash
# From the parent directory that contains mobile_app_dev/
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/mobile_app_dev/
```

All stylesheets, scripts, images, and navigation links use relative paths so the site works identically from `http://localhost:8000/mobile_app_dev/` and `https://esti-tech.github.io/mobile_app_dev/`.

---

## GitHub Pages Deployment Instructions

1. Ensure the `mobile_app_dev/` directory is pushed to the `main` branch of your GitHub repository (for example, `https://github.com/esti-tech/mobile_app_dev` served at `/mobile_app_dev/`, or under a user site repository's `mobile_app_dev/` subdirectory).
2. In the GitHub repository settings, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder (if `mobile_app_dev` is the repo root, or the parent root if hosted as a subdirectory), and save.
4. Once GitHub Pages builds, verify the live deployment at `https://esti-tech.github.io/mobile_app_dev/`.

---

## Contribution and Participation

Because this site is statically hosted on GitHub Pages, there is no backend form. To share lived experiences, challenge assumptions, or review engineering decisions:

- Visit **https://github.com/esti-tech**
- Review the cycle documentation and decision records under `pages/cycles/` and `records/decisions/`
- Share feedback via GitHub Issues or Discussions where enabled
