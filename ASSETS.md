# Assets Guide

This document explains where and how to replace placeholder assets with your actual brand assets.

## Current Placeholders

The project currently uses emoji and text placeholders for visual elements. Below is a guide to replacing them with real assets.

## 1. Logo and Branding

### Location: Multiple components
- `src/components/Navbar.tsx` - Logo in navigation (✨ emoji)
- `src/components/Footer.tsx` - Logo in footer (✨ emoji)

### To Replace:

1. Add your logo to `public/` directory (e.g., `public/logo.svg`)
2. Update Navbar.tsx:

```tsx
// Replace:
<motion.div className="text-2xl">✨</motion.div>

// With:
<motion.div>
  <img src="/logo.svg" alt="Aura Logo" className="w-8 h-8" />
</motion.div>
```

## 2. Platform Icons

### Location: `src/sections/Download.tsx`

Currently using emoji (🪟, 🍎, 🐧).

### To Replace:

**Option A**: Use Lucide React icons (already installed):
```tsx
import { Monitor, Apple, Box } from 'lucide-react';

// Then update getIcon function
const getIcon = (iconName: string) => {
  const icons: { [key: string]: JSX.Element } = {
    windows: <Monitor size={40} className="text-blue-600" />,
    macos: <Apple size={40} className="text-slate-700" />,
    linux: <Box size={40} className="text-orange-500" />
  };
  return icons[iconName];
};
```

**Option B**: Use custom SVG icons:
1. Add icons to `public/icons/` directory
2. Update the component:

```tsx
const getIcon = (iconName: string) => {
  return <img src={`/icons/${iconName}.svg`} alt={iconName} className="w-10 h-10" />;
};
```

## 3. Hero Section Video/Demo

### Location: `src/sections/Hero.tsx`

Currently shows a placeholder with microphone emoji.

### To Replace with Video:

```tsx
// Replace the placeholder div with:
<video
  autoPlay
  loop
  muted
  playsInline
  poster="/demo-poster.jpg"
  className="w-full h-full object-cover rounded-lg"
>
  <source src="/videos/aura-demo.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
```

### To Replace with Screenshot:

```tsx
<img
  src="/images/aura-screenshot.png"
  alt="Aura Interface"
  className="w-full h-full object-cover rounded-lg"
/>
```

## 4. Favicon

### Location: `public/vite.svg`

Replace the default Vite favicon with your own.

### To Replace:

1. Create or download your favicon (recommend using https://realfavicongenerator.net/)
2. Replace files in `public/`:
   - `favicon.ico` (32x32)
   - `apple-touch-icon.png` (180x180)
   - `favicon-16x16.png`
   - `favicon-32x32.png`
   - `android-chrome-192x192.png`
   - `android-chrome-512x512.png`

3. Update `index.html`:

```html
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```

## 5. Open Graph Images (Social Sharing)

Add images for better social media sharing.

### To Add:

1. Create OG image (1200x630px recommended)
2. Save to `public/og-image.jpg`
3. Update `index.html`:

```html
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:title" content="Aura - AI Voice Assistant for Desktop" />
<meta property="og:description" content="Your intelligent desktop companion" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="/og-image.jpg" />
```

## 6. Background Images/Patterns

You may want to add custom backgrounds or patterns.

### Example locations:

**Hero Background**: `src/sections/Hero.tsx`
```tsx
// Add custom background image
<section
  className="min-h-screen ... bg-cover bg-center"
  style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
>
```

## Recommended Asset Specifications

### Images
- **Format**: WebP for modern browsers, with JPG/PNG fallback
- **Optimization**: Use tools like TinyPNG or Squoosh
- **Sizes**:
  - Hero images: 1920x1080px
  - OG images: 1200x630px
  - Icons: SVG (scalable) or 512x512px PNG

### Videos
- **Format**: MP4 (H.264)
- **Length**: 10-30 seconds for demos
- **Size**: Optimize to < 5MB
- **Resolution**: 1920x1080px

### Icons
- **Format**: SVG preferred (scalable)
- **Fallback**: PNG at 2x resolution (e.g., 64x64 for 32x32 display)

## Directory Structure for Assets

Organize your assets like this:

```
public/
├── favicon.ico
├── logo.svg
├── images/
│   ├── hero-bg.jpg
│   ├── demo-screenshot.png
│   └── og-image.jpg
├── videos/
│   └── aura-demo.mp4
└── icons/
    ├── windows.svg
    ├── macos.svg
    └── linux.svg
```

## Image Optimization Tips

1. **Compress images** before adding:
   ```bash
   # Using ImageMagick
   convert input.jpg -quality 85 -resize 1920x1080 output.jpg
   ```

2. **Use WebP format**:
   ```bash
   # Convert to WebP
   cwebp input.jpg -q 80 -o output.webp
   ```

3. **Lazy load images** (for images below the fold):
   ```tsx
   <img src="/image.jpg" loading="lazy" alt="Description" />
   ```

## Stock Photo Resources

If you need temporary high-quality images:

- [Pexels](https://www.pexels.com) - Free stock photos
- [Unsplash](https://unsplash.com) - Free high-res photos
- [Pixabay](https://pixabay.com) - Free images and videos

## Icon Resources

- [Lucide Icons](https://lucide.dev) - Already installed in this project
- [Heroicons](https://heroicons.com) - Free MIT icons
- [Tabler Icons](https://tabler-icons.io) - Open source icons

## Important Notes

1. **Copyright**: Ensure you have rights to all assets you use
2. **License**: Keep attribution if required by the license
3. **Size**: Optimize all assets to keep bundle size small
4. **Accessibility**: Always include descriptive `alt` text for images
5. **Responsive**: Provide multiple sizes for different screen sizes if needed

## Testing Your Assets

After adding new assets:

1. Check all pages load correctly
2. Test on mobile devices
3. Verify loading times (use Lighthouse)
4. Ensure images are crisp on retina displays
5. Test social sharing preview on Facebook, Twitter, LinkedIn

---

Need help? See [README.md](./README.md) for general project information.
