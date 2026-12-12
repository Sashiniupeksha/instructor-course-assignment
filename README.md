# LearnSpace

A Next.js (TypeScript + Tailwind CSS) learning platform landing page featuring two reusable components:

- **InstructorCard**: banner, profile image, title, stats (enrollments, followers, rating), expertise tags, and a Follow button.
- **CourseCard**: thumbnail, category label, bookmark button, instructor info, title, rating, students, level, tags, and pricing.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- lucide-react (icons)

## Setup & Run

1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/learnspace.git
cd learnspace
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open http://localhost:3000

## Project Structure

```
app/
  layout.tsx          Root layout (Inter font, metadata)
  page.tsx            Home page (navbar, hero, instructor, courses, categories, footer)
  globals.css         Global styles
components/
  CourseCard.tsx      Reusable course card
  InstructorCard.tsx  Reusable instructor card
data/
  courses.ts          Mock course data and categories
  instructors.ts      Mock instructor data
public/               Images
screenshots/          Project screenshots
```

## Architectural Decisions

- **Reusable components:** Both cards receive all content through typed props (`CourseCardProps`, `InstructorCardProps`), so they can be reused with any data.
- **Data-driven rendering:** Content lives in `data/` files and is rendered with `.map()`, with no hardcoded content in component markup.
- **Local state for interactions:** Follow and Bookmark buttons use `useState`, with `aria-pressed` for accessibility. Following also updates the followers count.
- **Category filtering:** `selectedCategory` state in `page.tsx` filters the course list. Category cards and footer links also set this filter.
- **Responsive design:** Tailwind breakpoints (`sm`, `md`, `lg`) with a grid that goes from 1 to 2 to 3 columns, plus `flex-wrap` for smaller screens.
- **Styling:** Tailwind utility classes for consistent spacing, colors, borders, and shadows.

## Screenshots
<img width="1912" height="1012" alt="Screenshot 2026-12-12 210836" src="https://github.com/user-attachments/assets/9a49684a-1fb6-4e7c-a211-7397669a2a54" />
<img width="1912" height="947" alt="Screenshot 2026-12-12 212834" src="https://github.com/user-attachments/assets/a7f15118-ec40-4beb-9e1f-f9fdc585266a" />
<img width="1897" height="912" alt="Screenshot 2026-12-12 211134" src="https://github.com/user-attachments/assets/6bf18447-b4d7-4ef5-b0d5-96ad70e2efd9" />
<img width="1892" height="1012" alt="Screenshot 2026-12-12 211054" src="https://github.com/user-attachments/assets/49e0e0a8-999c-48d2-be87-6307dce2a12c" />
<img width="1916" height="1006" alt="Screenshot 2026-12-12 210957" src="https://github.com/user-attachments/assets/b0f0e6a2-6512-44ac-983d-8f322fc67c30" />
