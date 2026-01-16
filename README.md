# The Winner Traders Cycle - Landing Page

A professional React + TypeScript landing page for The Winner Traders Cycle trading community.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
├── components/          # React components
│   ├── BackgroundGraphics.tsx
│   ├── Hero.tsx
│   ├── VSL.tsx
│   ├── Testimonials.tsx
│   ├── ModulesSection.tsx
│   ├── Roadmap.tsx
│   ├── Transformation.tsx
│   ├── Mentor.tsx
│   ├── StickyCTA.tsx
│   └── Intro.tsx
├── App.tsx             # Main app with error boundary
├── index.tsx           # Entry point
├── constants.tsx       # All data and content
├── types.ts            # TypeScript interfaces
├── index.html          # HTML template with SEO
└── vite.config.ts      # Vite configuration
```

## 🎨 Features

- ✅ Fully responsive design
- ✅ Dark/Light theme toggle
- ✅ SEO optimized (meta tags, Open Graph, Twitter Cards)
- ✅ Error boundary for graceful error handling
- ✅ Accessibility compliant (ARIA labels, keyboard navigation)
- ✅ TypeScript for type safety
- ✅ Modular component architecture
- ✅ Smooth animations and transitions

## 🔧 Configuration

### Update Content

All content is centralized in `constants.tsx`:
- URLs (Skool, YouTube, WhatsApp)
- Social media links
- Modules and formulas
- Reviews and testimonials
- Roadmap steps

### Update Styles

Tailwind CSS is used via CDN. Colors are defined in:
- `constants.tsx` - Color constants
- `index.html` - Tailwind config

### SEO Configuration

Update meta tags in `index.html`:
- Title, description, keywords
- Open Graph tags
- Twitter Card tags
- Canonical URL

## 📦 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### Build Output

The build creates a `dist/` folder with optimized static files.

## 🔐 Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Currently no environment variables are required.

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

© 2024 The Winner Traders Cycle. All rights reserved.

## 🤝 Support

For issues or questions, contact the development team.
