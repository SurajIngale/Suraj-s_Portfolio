# Aura - AI Voice Assistant for Desktop

A modern, fully responsive landing page for Aura, an intelligent AI voice assistant for desktop computers. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Fully Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Dark/Light Theme Toggle**: Smooth theme switching with persistent preference storage
- **Smooth Animations**: Beautiful micro-interactions using Framer Motion
- **Sticky Navigation**: Fixed navbar with smooth scroll-to-section functionality
- **Modern UI Components**: Reusable components following best practices
- **TypeScript**: Full type safety throughout the application
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Accessible**: WCAG compliant with proper ARIA labels

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── DownloadCard.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── sections/           # Page sections
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   └── Download.tsx
├── hooks/              # Custom React hooks
│   └── useTheme.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16.x or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Customization

### Replacing Placeholder Assets

The project uses emoji placeholders for icons and a demonstration video placeholder. To use real assets:

1. **Platform Icons**: Replace emoji icons in `src/sections/Download.tsx` with actual icon components or images
2. **Demo Video**: Replace the placeholder in `src/sections/Hero.tsx` with an actual video or screenshot
3. **Favicon**: Replace `/public/vite.svg` with your custom favicon

### Updating Download Links

In `src/sections/Download.tsx`, update the `downloadUrl` property for each platform with actual download links:

```typescript
const platforms: Platform[] = [
  {
    id: 'windows',
    name: 'Windows',
    // ... other properties
    downloadUrl: 'https://your-cdn.com/aura-windows-2.0.1.exe'
  },
  // ... other platforms
];
```

### Customizing Theme Colors

Modify the color scheme in `tailwind.config.js` and update gradient colors throughout the components. The current theme uses:
- Primary: Blue (blue-600)
- Secondary: Cyan (cyan-600)
- Neutral: Slate

### Updating SHA-256 Checksums

Generate actual checksums for your installers and update them in `src/sections/Download.tsx`:

```bash
# On Linux/macOS
shasum -a 256 your-installer-file

# On Windows (PowerShell)
Get-FileHash -Algorithm SHA256 your-installer-file
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Run deployment:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

Or use Netlify's drag-and-drop interface with the `dist` folder.

### Other Platforms

The built application is a static site in the `dist` folder after running `npm run build`. Deploy this folder to any static hosting service:

- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Upload dist folder to S3 bucket
- **Firebase Hosting**: Use Firebase CLI
- **Cloudflare Pages**: Connect repository or upload dist

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory. The build is:
- Minified and optimized
- Code-split for better performance
- Ready for deployment to any static hosting service

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Performance Optimizations

- Lazy loading images and components
- Optimized animations with `will-change`
- Viewport-based animation triggers
- Code splitting
- Minified production builds

## Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Screen reader friendly

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions:
- Email: support@aura-ai.com
- Documentation: See inline code comments
- GitHub Issues: Create an issue in the repository

## Roadmap

Future enhancements could include:
- Blog section with MDX support
- User testimonials carousel
- Interactive product demo
- Pricing comparison table
- Multi-language support (i18n)
- Analytics integration

---

Built with care for the Aura AI voice assistant project.
