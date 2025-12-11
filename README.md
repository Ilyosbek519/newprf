# Frontend Developer Portfolio

A clean, minimalistic junior frontend developer portfolio built with Next.js, Tailwind CSS, and internationalization support.

## Features

- **Multilingual Support**: English, Russian, and Uzbek with automatic locale detection
- **Dark Mode**: Theme toggle with persistent storage using next-themes
- **Weather Widget**: Real-time weather data with 2-minute auto-refresh using Open-Meteo API
- **Responsive Design**: Mobile-first approach, optimized for all screen sizes
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, focus states
- **Modern Design**: Minimal black & white with subtle orange ("sabzi") shadows and soft borders
- **Fast & SEO**: Next.js App Router with optimized performance

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui
- **Internationalization**: Next.js i18n routing with middleware
- **Theme**: next-themes for dark mode support
- **Weather**: Open-Meteo API (free, no API key required)
- **Language**: TypeScript

## Project Structure

\`\`\`
├── app/
│   ├── [locale]/          # Locale-based routing
│   │   ├── page.tsx       # Home page
│   │   ├── projects/      # Projects page
│   │   ├── contact/       # Contact page
│   │   └── layout.tsx     # Locale layout
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── hero.tsx          # Hero section
│   ├── about.tsx         # About section
│   ├── projects.tsx      # Projects grid
│   ├── contact.tsx       # Contact section
│   ├── weather.tsx       # Weather widget
│   ├── header.tsx        # Navigation header
│   ├── footer.tsx        # Footer
│   ├── language-switcher.tsx
│   ├── theme-toggle.tsx
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── i18n.ts          # i18n utilities
│   └── utils.ts         # Helper functions
├── locales/             # Translation files
│   ├── en.json
│   ├── ru.json
│   └── uz.json
├── middleware.ts        # i18n locale detection
├── next.config.mjs      # Next.js config
└── tsconfig.json        # TypeScript config
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd portfolio
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

3. Run development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically redirect to your locale (e.g., `/en`, `/ru`, `/uz`)

## Available Languages

- **English** (`/en`)
- **Russian** (`/ru`)
- **Uzbek** (`/uz`)

Language detection happens automatically based on:
1. URL locale prefix
2. Browser's `Accept-Language` header
3. Falls back to English

## Features in Detail

### Weather Widget
- Real-time weather data from Open-Meteo API
- Automatic refresh every 2 minutes
- Geolocation-based weather for your location
- Fallback to Tashkent if geolocation unavailable
- Responsive design with icons and descriptions

### Dark Mode
- Toggle between light and dark themes
- Persists theme preference in localStorage
- Smooth transitions
- Semantic design tokens for consistency

### Internationalization (i18n)
- Server-side locale routing with Next.js middleware
- Complete translations for English, Russian, and Uzbek
- Language switcher in navigation
- All content properly translated

### Responsive Design
- Mobile-first approach
- Tailwind CSS responsive prefixes
- Optimized layouts for all screen sizes
- Touch-friendly navigation

### Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states for all interactive elements
- Screen reader friendly

## Customization

### Update Your Information

Edit the translation files to add your personal information:

- `locales/en.json` - English content
- `locales/ru.json` - Russian content
- `locales/uz.json` - Uzbek content

### Add Your Projects

Edit `components/projects.tsx` to showcase your projects with descriptions, tags, and links.

### Modify Colors

Design tokens are defined in `app/globals.css`. Update the color values to match your brand:

\`\`\`css
@theme inline {
  --color-background: oklch(100% 0 0);
  --color-foreground: oklch(10% 0 0);
  --color-sabzi: oklch(50% 0.15 95);
  /* ... more tokens ... */
}
\`\`\`

### Add Pages

Create new pages in `app/[locale]/new-page/page.tsx` and add to navigation in `components/header.tsx`.

## Building for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

\`\`\`bash
git push origin main
\`\`\`

### Deploy to Other Platforms

- **Netlify**: Connect GitHub repo, set build command to `npm run build`
- **Docker**: Create Dockerfile for containerized deployment

## Performance Tips

- Images are optimized automatically
- CSS is minified in production
- JavaScript is code-split by route
- Caching is configured for static assets
- Weather data is cached with 2-minute refresh

## Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest
- Mobile browsers: iOS Safari 12+, Chrome Mobile

## License

MIT - Feel free to use this portfolio template for your projects

## Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ using Next.js and Tailwind CSS**
