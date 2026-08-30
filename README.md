# VedaAI - AI Assessment Extraction & Answer Mapping

An AI-powered assessment grading and answer mapping web application designed for educators, built for the **VedaAI Hiring Assignment**.

---

## 🌟 Live Demo & Quick Start

- **Tech Stack**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons, Canvas & PDF Engine.
- **AI Model**: Google **Gemini 3.1 Flash Lite** (`gemini-3.1-flash-lite`), with configurable support for `gemini-2.5-flash-lite` and `gemini-2.0-flash`.
- **Figma Reference**: Pixel-perfect implementation following the [VedaAI Figma Specification](https://www.figma.com/design/GEjt1rt1s7AXvkcr4t8muE/VedaAI-Hiring-Assignment?node-id=0-1).

---

## 🚀 Core Features & Assignment Requirements Met

| Requirement | Implementation Detail |
|---|---|
| **Question Extraction** | Extracts all printed questions from question papers in their exact printed order, preserving numbering (`Q1`, `Q2`, `Q3`, etc.). |
| **Sub-part Handling** | Automatically parses and treats labelled sub-parts as separate evaluatable question entries (e.g., `11 (a)` and `11 (b)` are distinct entries with individual marks). |
| **Out-of-Order Answers** | Detects when a student answers questions non-sequentially (e.g. Q4 answered on Page 3 before other questions) and marks them with an `Out of Order` badge while keeping the question list sequentially structured. |
| **Unanswered Questions** | Identifies questions that were skipped or left unattempted, flagging them with `Unanswered` status and 0 marks. |
| **Unmatched / Extra Content** | Detects extra notes, scrap calculations, or non-exam handwritten content and files them into a dedicated **Unmatched Content Drawer**. |
| **Interactive Region Highlighting** | Two-way synchronized binding: Clicking any question in the left panel automatically scrolls and highlights the exact bounding box `[ymin, xmin, ymax, xmax]` on the handwritten answer sheet. Clicking a bounding box on the sheet highlights the question. |
| **Multi-page Answer Spans** | Supports answers spanning multiple pages (e.g. Question 3 starting on Page 1 and continuing onto Page 2), showing linked bounding boxes and page-switch pills. |
| **AI Grading & Step Rubrics** | Evaluates answers against rubric criteria, calculates awarded marks, provides constructive feedback, and allows teacher manual overrides. |
| **1-Click Sample Previews** | Pre-loaded with realistic Class 12 Physics pre-board exam papers and multi-page handwritten student answer sheets for immediate testing. |

---

## 🛠️ Installation & Local Development

### Prerequisites
- Node.js >= 18.x (v22.x recommended)
- npm or yarn

### Steps to Run Locally

1. **Clone or Navigate to the Repository**:
   ```bash
   cd d:/vedaAi
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch the Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to [http://localhost:8000](http://localhost:8000).

---

## 🌐 Deploy to Vercel (1-Click Deployment)

This repository is optimized for zero-config deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial VedaAI assessment extraction and answer mapping"
   git remote add origin https://github.com/YOUR_USERNAME/veda-ai-assessment.git
   git push -u origin main
   ```
2. Go to **Vercel Dashboard** → **New Project** → Import the GitHub repository.
3. (Optional) Set `GEMINI_API_KEY` in Environment Variables if you want server-default key support.
4. Click **Deploy**.

---

## 📝 Submission Details

- **Assignment Title**: AI Assessment Extraction & Answer Mapping
- **Model Used**: Google Gemini 3.1 Flash Lite (`gemini-3.1-flash-lite`)
- **Submission Form**: [https://forms.gle/vFXzf3kcLmGougMr5](https://forms.gle/vFXzf3kcLmGougMr5)
