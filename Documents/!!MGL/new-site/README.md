# Marsha Goluboff Low — Modern 2026 Website

A responsive, modern rebuild of marshagolubofflow.com with clean semantic HTML5, contemporary CSS, and mobile-first design.

## 📂 Files

```
new-site/
├── index.html          # Complete website (HTML + CSS + minimal JS)
├── serve.mjs           # Local development server
├── summary.md          # Design documentation & color/font choices
└── images/
    ├── 484.png        # Marsha's portrait
    ├── 1181.jpg       # Portrait (alt)
    └── 1183.jpg       # Book cover
```

## 🚀 Quick Start

### Option 1: Open Directly (No Server Needed)
Simply double-click `index.html` to view in your browser.

### Option 2: Local Server (Recommended for Testing)

**With Node.js:**
```bash
cd new-site
node serve.mjs
# Then visit http://localhost:3000
```

**With Python 3:**
```bash
cd new-site
python -m http.server 3000
# Then visit http://localhost:3000
```

**With Python 2:**
```bash
cd new-site
python -m SimpleHTTPServer 3000
# Then visit http://localhost:3000
```

**With Ruby:**
```bash
cd new-site
ruby -run -ehttpd . -p3000
# Then visit http://localhost:3000
```

## 🎨 Design Highlights

- **Responsive**: Mobile-first design, scales beautifully to tablets and desktop
- **Modern Typography**: Google Fonts (Cormorant Garamond + Inter) with fluid scaling
- **Preserved Colors**: Original warm palette (#F5D091 cream, dark backgrounds) applied with contemporary techniques
- **Smooth Interactions**: Link hover animations, image lifts, button state changes
- **Semantic HTML5**: Proper structure for accessibility and SEO
- **No Dependencies**: Single file, no build tools or frameworks needed

## 📱 Responsive Breakpoints

- **Mobile (< 640px)**: Single column, optimized touch targets
- **Tablet (640px - 1024px)**: Two-column layouts introduced
- **Desktop (> 1024px)**: Full multi-column grids, hero images visible

## 🔤 Font Choices

**Primary (Active):**
- **Display**: Cormorant Garamond (serif) — Elegant, literary
- **Body**: Inter (sans-serif) — Clean, modern, readable

**4 Alternatives Included:**
See `summary.md` for full explanation of each pairing and how to swap them.

## 🎯 Sections

1. **Header/Navigation** — Sticky, responsive nav with smooth scroll links
2. **Hero** — Welcome statement with portrait (desktop)
3. **The Orange Robe** — Book showcase with quote and Amazon CTA
4. **Music & Performance** — Passion projects and upcoming shows
5. **News & Events** — Calendar/updates section
6. **About** — Personal background and biography
7. **Contact** — Email, location, social links
8. **Footer** — Navigation and copyright (auto-updating year)

## 🎨 Customization

### Change Colors
Find the CSS variables at the top of `<style>` in `index.html`:
```css
:root {
    --color-cream: #F5D091;      /* Main accent */
    --color-dark: #1a1a1a;        /* Dark text/bg */
    --color-light-bg: #fafaf8;   /* Light sections */
}
```

### Change Fonts
See **Font Swapping** section in `summary.md` for easy instructions.

### Update Content
All text is in `index.html` within semantic tags. Simply edit and save.

### Add/Remove Sections
Each section is a self-contained `<section>` tag. Copy/paste or delete as needed.

## ♿ Accessibility

- WCAG AA color contrast compliant
- Semantic HTML5 structure
- Proper heading hierarchy
- Alt text on all images
- Keyboard-navigable links with focus states

## ⚡ Performance

- Single file (~25KB HTML with inline CSS)
- Lazy loading on images (`loading="lazy"`)
- Google Fonts with `swap` strategy
- Fast, no external dependencies
- Optimized shadow/gradient rendering

## 📝 License

Original content and designs © Marsha Goluboff Low
Modern rebuild © 2026

---

**Questions?** See `summary.md` for in-depth design documentation.
