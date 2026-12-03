<p align="center">
  <img src="https://img.shields.io/badge/NSDA-Web%20Design%20L3-0ea5e9?style=for-the-badge&labelColor=0f172a" alt="NSDA Web Design Level 3" />
  <img src="https://img.shields.io/badge/BNQF-Level%203-a78bfa?style=for-the-badge&labelColor=0f172a" alt="BNQF Level 3" />
  <img src="https://img.shields.io/badge/Units-9-22c55e?style=for-the-badge&labelColor=0f172a" alt="9 Units" />
  <img src="https://img.shields.io/badge/Hours-360-f59e0b?style=for-the-badge&labelColor=0f172a" alt="360 Hours" />
</p>

<h1 align="center">📘 NSDA Web Design Level 3<br/>Complete Guidebook</h1>

<p align="center">
  <strong>A premium, interactive web-based guidebook covering all 9 competency units of the National Skills Certificate in Web Design — with detailed answers, real-world code examples, and expert guidance.</strong>
</p>

<p align="center">
  <em>Competency Standard: CS-ICT-WD-L3-EN-V2 · Approved by 39th Authority Meeting of NSDA — 23 January 2025</em>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-units">Units</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-author">Author</a>
</p>

---

## 🌟 Features

| Feature | Description |
|---------|-------------|
| 🌙 **Dark / Light Theme** | Toggle between elegant dark and clean light modes — preference saved to localStorage |
| 📱 **Fully Responsive** | Looks great on mobile phones, tablets, and desktop monitors |
| 🔍 **Smart Search** | Instantly find any unit by name, code, or keyword |
| 📋 **Sidebar Navigation** | Scroll-spy sidebar on unit pages for quick section jumping |
| 💻 **Code Examples** | Syntax-highlighted code blocks with one-click copy |
| 🎵 **Accordions** | Expandable evidence guides and assessment sections |
| ✨ **Scroll Animations** | Smooth fade-up effects as you scroll through content |
| ⬆️ **Back to Top** | Floating button appears on scroll for easy navigation |
| 📊 **Rich Tables** | Comparison tables for tools, techniques, and specifications |
| 🏷️ **Unit Badges** | Color-coded badges for Generic, Sector, and Occupation units |
| 🎨 **Glassmorphism UI** | Modern frosted-glass design with subtle gradients |

---

## 📚 Units

The guidebook covers all **9 competency units** across **360 hours** of training:

### Generic Unit
| # | Code | Unit Title | Hours |
|---|------|-----------|-------|
| 1 | `GU-09-L2-V1` | [Practice Negotiation Skills](unit1-negotiation.html) | 20 |

### Sector-Specific Units
| # | Code | Unit Title | Hours |
|---|------|-----------|-------|
| 2 | `SU-ICT-10-L2-V1` | [Practice OSH Standard in ICT](unit2-osh.html) | 15 |
| 3 | `SU-ICT-11-L2-V1` | [Prepare Documents & Create Presentations](unit3-documents.html) | 45 |

### Occupation-Specific Units
| # | Code | Unit Title | Hours |
|---|------|-----------|-------|
| 4 | `OU-ICT-WD-01-L3-V2` | [Visual Design Principles & Color Sense](unit4-visual-design.html) | 35 |
| 5 | `OU-ICT-WD-02-L3-V2` | [Setup Web Design Environment](unit5-environment.html) | 40 |
| 6 | `OU-ICT-WD-03-L3-V2` | [Work with HTML](unit6-html.html) | 60 |
| 7 | `OU-ICT-WD-04-L3-V2` | [Work with CSS & CSS Frameworks](unit7-css.html) | 45 |
| 8 | `OU-ICT-WD-05-L3-V2` | [Perform Design to Web](unit8-design-to-web.html) | 40 |
| 9 | `OU-ICT-WD-06-L3-V2` | [Work with Core JavaScript](unit9-javascript.html) | 40 |

> **CBLM Alignment:** Units 5–9 also synthesize practical tutorials, Task/Job/Spec Sheets, and Self-Check Answer Keys from **NSDA CBLM Modules 1–7** (`CBLM-ICT-WD-01` through `07`), including a legacy CMS/WordPress reference (CBLM Module 7, removed in CS V2) archived inside Unit 5.

---

## 📖 What's Inside Each Unit

Every unit page is packed with:

```
✅ All Performance Criteria (PC) with detailed explanations
✅ Range of Variables expanded with real-world context
✅ Practical code examples with syntax highlighting
✅ Comparison tables for tools, techniques & options
✅ Real-world scenarios relevant to web design careers
✅ Evidence Guide (Critical Aspects, Knowledge, Skills, Attitudes)
✅ Assessment Methods & requirements
✅ CBLM Task Sheets, Job Sheets & Self-Check Answer Keys (Units 5–9)
✅ Previous / Next unit navigation
```

---

## 🛠️ Tech Stack

This guidebook is built with pure web technologies — **no frameworks, no build tools, no dependencies**.

```
HTML5        → Semantic structure & accessibility
CSS3         → Custom properties, Grid, Flexbox, animations
JavaScript   → Theme toggle, scroll spy, search, interactivity
```

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic page structure, SEO-optimized markup |
| **CSS3** | Design system with CSS variables, responsive layout, glassmorphism |
| **Vanilla JS** | Theme persistence, scroll spy, search, accordion, copy-to-clipboard |
| **Google Fonts** | Inter & JetBrains Mono for premium typography |

---

## 🚀 Getting Started

### Quick Start

No installation needed! Simply clone and open:

```bash
# Clone the repository
git clone https://github.com/ninazmul/nsda-web-design-l3-guidebook.git

# Navigate into the project
cd nsda-web-design-l3-guidebook

# Open in your browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Using Live Server (Recommended)

For the best development experience with auto-reload:

```bash
# If you have VS Code with Live Server extension:
# Right-click index.html → "Open with Live Server"

# Or use npx:
npx serve .
```

---

## 📁 Project Structure

```
nsda-web-design-l3-guidebook/
│
├── index.html                  # 🏠 Home — Hero, course overview, unit cards
├── unit1-negotiation.html      # 🤝 Unit 1 — Negotiation Skills (20 hrs)
├── unit2-osh.html              # 🛡️ Unit 2 — OSH in ICT (15 hrs)
├── unit3-documents.html        # 📄 Unit 3 — Documents & Presentations (45 hrs)
├── unit4-visual-design.html    # 🎨 Unit 4 — Visual Design & Color (35 hrs)
├── unit5-environment.html      # 💻 Unit 5 — Environment Setup (40 hrs)
├── unit6-html.html             # 🏗️ Unit 6 — Work with HTML (60 hrs)
├── unit7-css.html              # 🎯 Unit 7 — CSS & Frameworks (45 hrs)
├── unit8-design-to-web.html    # 🔨 Unit 8 — Design to Web (40 hrs)
├── unit9-javascript.html       # ⚡ Unit 9 — Core JavaScript (40 hrs)
├── last-assessment.html        # 📝 Last Assessment — 70 Questions + Practical Jobs 1 & 2 (News Portal, Ecommerce, Word)
│
├── styles.css                  # 🎨 Design system — themes, components, layout
├── script.js                   # ⚙️ Shared logic — theme, search, scroll, UI
│
└── README.md                   # 📘 This file
```

---

## 🎨 Design System

The CSS design system includes:

### Color Palette

| Token | Dark Mode | Light Mode | Usage |
|-------|-----------|------------|-------|
| `--bg-primary` | `#0a0e1a` | `#f8fafc` | Page background |
| `--bg-secondary` | `#0f1729` | `#f1f5f9` | Section backgrounds |
| `--bg-card` | `#151d30` | `#ffffff` | Cards & containers |
| `--accent-primary` | `#38bdf8` | `#0284c7` | Primary accent (sky blue) |
| `--accent-secondary` | `#a78bfa` | `#7c3aed` | Secondary accent (purple) |
| `--accent-green` | `#34d399` | `#059669` | Success & tips |
| `--text-primary` | `#e2e8f0` | `#1e293b` | Primary text |

### Typography

| Font | Usage |
|------|-------|
| **Inter** | Headings, body text, UI labels |
| **JetBrains Mono** | Code blocks, inline code, terminal commands |

### Breakpoints

| Breakpoint | Target |
|-----------|--------|
| `≤ 768px` | Mobile phones |
| `769px – 1024px` | Tablets |
| `≥ 1025px` | Desktop & larger |

---

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |
| Opera 76+ | ✅ |

---

## 📜 About NSDA

The **National Skills Development Authority (NSDA)** is a Government of Bangladesh organization responsible for coordinating and promoting skills development. This guidebook follows the **Competency Standard CS-ICT-WD-L3-EN-V2**, approved by the 39th Authority Meeting on **23 January 2025**.

### BNQF Level 3 — Skilled Worker

| Dimension | Requirement |
|-----------|-------------|
| **Knowledge** | Moderately broad knowledge in a specific work area |
| **Skills** | Basic cognitive and practical skills for routine problem-solving |
| **Responsibility** | Work under supervision with considerable autonomy |

---

## 👤 Author

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/ninazmul">
        <img src="https://github.com/ninazmul.png" width="120" style="border-radius:50%;" alt="N.I. Nazmul"/><br />
        <strong>N.I. Nazmul</strong>
      </a>
      <br />
      <em>Full-Stack Developer</em><br />
      <em>MERN Stack & Next.js Specialist</em>
      <br /><br />
      <a href="https://github.com/ninazmul">
        <img src="https://img.shields.io/badge/GitHub-ninazmul-181717?style=flat-square&logo=github" alt="GitHub" />
      </a>
    </td>
  </tr>
</table>

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the guidebook:

1. **Fork** this repository
2. **Create** a feature branch: `git checkout -b feature/improve-unit-6`
3. **Commit** your changes: `git commit -m "Add interactive HTML examples to Unit 6"`
4. **Push** to your branch: `git push origin feature/improve-unit-6`
5. **Open** a Pull Request

### What You Can Contribute

- 📝 Fix typos or improve explanations
- 💻 Add more code examples
- 🎨 Improve design or add new components
- 🌐 Add Bangla translations
- ♿ Improve accessibility features
- 📱 Enhance mobile responsiveness

---

## 📄 License

This guidebook is created for educational purposes based on the publicly available NSDA Competency Standard document. The content is intended to help students prepare for the National Skills Certificate in Web Design.

---

<p align="center">
  <strong>Built with ❤️ by <a href="https://github.com/ninazmul">N.I. Nazmul (Nazmul Islam)</a></strong><br />
  <em>Full-Stack Developer (MERN Stack & Next.js Specialist)</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Made%20with-HTML%2C%20CSS%20%26%20JS-0ea5e9?style=for-the-badge&labelColor=0f172a" alt="Made with HTML, CSS & JS" />
</p>
