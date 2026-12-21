# RU Web Development Practicals

![Status](https://img.shields.io/badge/Status-Live%20%26%20Verified-0f766e?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-0f2942?style=for-the-badge&logo=github&logoColor=white)
![University](https://img.shields.io/badge/Rungta%20International%20Skills%20University-CSE%20AIML-1e3a8a?style=for-the-badge)

> A structured, multi-module front-end engineering repository containing **5 independent Web Development Practicals** and a unified navigation hub, built and deployed for **Rungta International Skills University** (B.Tech CSE — AI & ML in association with IBM).

---

## Table of Contents

1. [Live Deployment & Links](#live-deployment--links)
2. [Executive Summary](#executive-summary)
3. [Practicals Matrix](#practicals-matrix)
4. [Deep Dive: Practical 5 (`CampusCode Summit 2026`)](#deep-dive-practical-5-campuscode-summit-2026)
5. [Repository Architecture & File Tree](#repository-architecture--file-tree)
6. [Design System & Engineering Standards](#design-system--engineering-standards)
7. [Local Development & Testing Guide](#local-development--testing-guide)
8. [Git Workflow & GitHub Pages Deployment](#git-workflow--github-pages-deployment)
9. [Security & Persistence Notes](#security--persistence-notes)
10. [Troubleshooting & Known Edge Cases](#troubleshooting--known-edge-cases)
11. [Academic Metadata & Author](#academic-metadata--author)

---

## Live Deployment & Links

| Target | Purpose | Live URL |
| :--- | :--- | :--- |
| **Main Hub (`index.html`)** | Central launcher connecting all 5 practicals | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/ |
| **Practical 1 — Travel Showcase** | Destination cards & local photography gallery | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-1-travel/ |
| **Practical 2 — Event Registration** | Registration form & input controls | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-2-event-registration/ |
| **Practical 3 — Course Page** | Course landing page & external stylesheet | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-3-course-page/ |
| **Practical 4 — Calculator** | Interactive arithmetic calculator (`calculator.js`) | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-4-calculator/ |
| **Practical 5 — CampusCode Summit 2026** | Event portal, RSVP modal, Canvas PNG pass & PIN-gated Admin DB | https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-5-college-event-site/ |
| **Source Repository** | Version-controlled codebase & commit history | https://github.com/jiteshpatel8007-prog/RU-Web-development-Practical |

---

## Executive Summary

This repository organizes five laboratory assignments into **isolated, self-contained modules** under a single root hub so that each practical can be inspected, graded, or extended without cross-file collisions. Every module uses relative asset paths (`assets/...`, `styles.css`, `calculator.js`) so that both local `file://` / Live Server previews and GitHub Pages subpath hosting work reliably.

---

## Practicals Matrix

| Unit | Module Name | Folder | Live Page | Primary Artifacts | Key Capabilities |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **Unit 1** | **Travel Showcase** | `practical-1-travel/` | [Open](https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-1-travel/) | `index.html`, `assets/*.jpg` | Destination cards, local photography assets, semantic layout |
| **Unit 2** | **Event Registration** | `practical-2-event-registration/` | [Open](https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-2-event-registration/) | `index.html` | Registration form structure, input validation & semantic grouping |
| **Unit 3** | **Course Landing Page** | `practical-3-course-page/` | [Open](https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-3-course-page/) | `index.html`, `styles.css` | External stylesheet separation, typography hierarchy, section rhythm |
| **Unit 4** | **Interactive Calculator** | `practical-4-calculator/` | [Open](https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-4-calculator/) | `index.html`, `calculator.js` | DOM event handling, arithmetic state, keypad UX |
| **Unit 5** | **CampusCode Summit 2026** | `practical-5-college-event-site/` | [Open](https://jiteshpatel8007-prog.github.io/RU-Web-development-Practical/practical-5-college-event-site/) | `index.html`, `styles.css`, `assets/banner.jpg` | Event timeline, RSVP modal, Canvas PNG ticket export, PIN-gated Admin DB |

---

## Deep Dive: Practical 5 (`CampusCode Summit 2026`)

Practical 5 is implemented as a complete front-end event experience with a clear separation between **attendee actions** and **organizer database access**:

### Attendee Flow
1. User opens **Quick RSVP / Download Ticket** modal.
2. Enters **Student Name** and **Branch / Section** (e.g., `B.Tech CSE-AIML (1A)`).
3. System generates a unique pass identifier (`CC26-XXXX`) and records the timestamp.
4. User downloads a formatted **PNG Entry Ticket** (`CampusCode-Pass-CC26-XXXX.png`) generated dynamically via the **HTML5 Canvas API**.

### Organizer / Admin Flow
- Regular attendees **cannot** browse or clear saved registrations inside the modal.
- Clicking **Admin Database Access** reveals a PIN prompt.
- Unlocking with the configured PIN (`admin2026` by default in `ADMIN_PIN`) exposes:
  - Total saved registration count
  - Attendee list with one-click **PNG** ticket re-download
  - **Export JSON** backup download (`campuscode-2026-admin-rsvps.json`)
  - **Clear DB** and **Lock** controls

---

## Repository Architecture & File Tree

```text
RU-Web-development-Practical/
├── index.html                          # Root navigation hub for all 5 practicals
├── README.md                           # Repository documentation
├── practical-1-travel/
│   ├── index.html
│   └── assets/
│       ├── chitrakote.jpg
│       ├── danteshwari.jpg
│       ├── kanger-valley.jpg
│       └── tirathgarh.jpg
├── practical-2-event-registration/
│   └── index.html
├── practical-3-course-page/
│   ├── index.html
│   └── styles.css
├── practical-4-calculator/
│   ├── index.html
│   └── calculator.js
└── practical-5-college-event-site/
    ├── index.html
    ├── styles.css
    └── assets/
        └── banner.jpg
