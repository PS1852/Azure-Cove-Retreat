# 🌊 Azure Cove Retreat

> A **production-ready luxury resort website** built with React, TypeScript, and Tailwind CSS — featuring a live booking calendar, room comparison, LocalStorage persistence, and a full suite of resort pages.

---

## 📸 Preview

| Home | Rooms | Booking |
|------|-------|---------|
| ![Hero Section](docs/screenshots/home.png) | ![Rooms Gallery](docs/screenshots/rooms.png) | ![Booking Flow](docs/screenshots/booking.png) |

> ℹ️ Screenshots are stored in `docs/screenshots/` — run `npm run dev` and capture via browser to populate.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🏨 **Room Gallery** | Three luxury accommodation types with modal previews |
| 📅 **Booking Calendar** | Interactive date picker with visual highlight range |
| ✅ **Availability Simulation** | Rooms dynamically update based on selected dates |
| 💾 **LocalStorage Persistence** | All bookings persist across browser sessions |
| 🎠 **Testimonials Slider** | Auto-rotating testimonials with smooth CSS transitions |
| 🌟 **Experiences Page** | Curated excursions, fine dining, and wellness spa sections |
| 📞 **Contact Page** | Full contact form with inquiry type selector |
| 📱 **Responsive Design** | Fully responsive across mobile, tablet, and desktop |
| 🎨 **Premium Aesthetic** | Playfair Display + Inter fonts, gold/navy color palette, glassmorphism |
| ♿ **Accessible** | Semantic HTML, `aria-hidden` on decorative elements, `alt` on all images |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + custom CSS |
| **Routing** | [React Router v7](https://reactrouter.com/) |
| **Date Utilities** | [date-fns v4](https://date-fns.org/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Build Tool** | [Vite 7](https://vitejs.dev/) |
| **Fonts** | Google Fonts — Playfair Display, Inter |

---

## 📁 Project Structure

```
azure-cove-retreat/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── BookingCalendar.tsx   # Interactive date range picker
│   │   ├── Footer.tsx            # Site-wide footer with contact info
│   │   ├── Navbar.tsx            # Responsive, scroll-aware navigation
│   │   ├── RoomCard.tsx          # Room card with modal preview
│   │   └── TestimonialSlider.tsx # Auto-sliding testimonial component
│   ├── hooks/
│   │   └── useBooking.ts         # Booking state, LocalStorage sync, room data
│   ├── routes/
│   │   ├── Home.tsx              # Landing page with hero + featured rooms
│   │   ├── Rooms.tsx             # Full room gallery
│   │   ├── Booking.tsx           # 3-step booking flow with summary sidebar
│   │   ├── Experiences.tsx       # Resort experiences (excursions, dining, spa)
│   │   ├── Contact.tsx           # Contact form + info panel
│   │   └── NotFound.tsx          # Custom 404 page
│   ├── App.tsx                   # Root component with route definitions
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Global styles + Tailwind import + animations
├── index.html                    # HTML entry point with SEO meta tags
├── vite.config.ts                # Vite + Tailwind plugin config
├── tsconfig.json                 # TypeScript project references
└── package.json                  # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v18+**
- [npm](https://www.npmjs.com/) v9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/azure-cove-retreat.git

# 2. Navigate into the project
cd azure-cove-retreat

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Type-check and compile production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## 🌍 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel
```

Or connect via GitHub at [vercel.com/new](https://vercel.com/new) — Vite projects are auto-detected. No extra configuration needed.

---

### Netlify

```bash
# Build first
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy dist/ folder
netlify deploy --prod --dir=dist
```

Or drag-and-drop the `dist/` folder at [app.netlify.com](https://app.netlify.com).

> **Important:** Add a `_redirects` file inside `public/` for proper SPA routing on Netlify:
> ```
> /*    /index.html    200
> ```

---

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Then deploy
npm run deploy
```

> **Important:** Set `base` in `vite.config.ts` to your repo name:
> ```ts
> export default defineConfig({ base: '/azure-cove-retreat/', plugins: [...] });
> ```

---

## 🔧 Pushing to GitHub

```bash
# Initialize a new Git repository
git init

# Stage all files
git add .

# Initial commit
git commit -m "feat: initial production release of Azure Cove Retreat"

# Create a new repo on GitHub (https://github.com/new), then:
git remote add origin https://github.com/YOUR_USERNAME/azure-cove-retreat.git
git branch -M main
git push -u origin main
```

---

## 📞 Contact Information

| | |
|---|---|
| **Email** | reservations@azurecove.com |
| **Phone** | +61 7 5550 0177 |
| **Address** | 124 Azure Drive, Gold Coast, QLD 4217, Australia |

---

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Built with 🌊 by the Azure Cove team — where the ocean meets refined elegance.</sub>
</div>
