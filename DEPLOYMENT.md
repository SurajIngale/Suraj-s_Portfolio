# Deployment Guide

This guide provides detailed instructions for deploying your Aura landing page to various hosting platforms.

## Quick Deployment Options

### Option 1: Vercel (Recommended)

Vercel offers the fastest and easiest deployment experience with automatic CI/CD.

#### Method A: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign up/login
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the Vite configuration
6. Click "Deploy"

That's it! Vercel will automatically deploy on every git push.

#### Method B: CLI Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Environment Variables**: Not needed for this static site, but can be added in Vercel dashboard if required later.

### Option 2: Netlify

Another excellent option with drag-and-drop deployment.

#### Method A: Drag and Drop

1. Build your project:
   ```bash
   npm run build
   ```
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deployment area
4. Done!

#### Method B: CLI Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize (first time only)
netlify init

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

#### Method C: GitHub Integration

1. Push code to GitHub
2. Connect repository in Netlify dashboard
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Option 3: GitHub Pages

Free hosting for public repositories.

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

**Note**: You may need to update `base` in `vite.config.ts` to match your repo name:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
});
```

### Option 4: Cloudflare Pages

Fast global CDN with generous free tier.

#### Via Dashboard

1. Push code to GitHub/GitLab
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect your repository
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy

#### Via Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Login
wrangler login

# Deploy
npm run build
wrangler pages deploy dist
```

### Option 5: AWS S3 + CloudFront

For enterprise-grade hosting with full AWS integration.

1. Build the project:
   ```bash
   npm run build
   ```

2. Create S3 bucket:
   ```bash
   aws s3 mb s3://aura-landing-page
   ```

3. Enable static website hosting:
   ```bash
   aws s3 website s3://aura-landing-page --index-document index.html --error-document index.html
   ```

4. Upload files:
   ```bash
   aws s3 sync dist/ s3://aura-landing-page --acl public-read
   ```

5. (Optional) Set up CloudFront for CDN and HTTPS

### Option 6: Firebase Hosting

Google's hosting solution with SSL and CDN included.

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Select:
# - Public directory: dist
# - Configure as SPA: Yes
# - GitHub deploys: Optional

# Build and deploy
npm run build
firebase deploy
```

## Build Configuration

The project uses Vite for building. Build output goes to the `dist` directory.

```bash
# Development build
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Domain Configuration

### Custom Domain on Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown
4. SSL certificate is automatic

### Custom Domain on Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS
4. SSL is automatic via Let's Encrypt

## Environment Variables

This project doesn't require environment variables for production, but if you add backend features later:

### Vercel
Add in Project Settings → Environment Variables

### Netlify
Add in Site Settings → Environment Variables

### Format
Create a `.env.production` file:
```
VITE_API_URL=https://api.yoursite.com
```

## Performance Optimization

The build is already optimized, but for best performance:

1. **Enable Compression**: Most platforms do this automatically
2. **Set Cache Headers**: Configure in your hosting platform
3. **Use CDN**: Vercel, Netlify, and Cloudflare include this
4. **Enable HTTP/2**: Usually automatic with modern hosts

## Monitoring

### Analytics Integration

To add analytics, insert tracking code in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>

<!-- Or use Vercel Analytics -->
npm install @vercel/analytics
```

### Error Tracking

Consider adding Sentry:

```bash
npm install @sentry/react
```

## Continuous Deployment

All major platforms support automatic deployment from Git:

1. **Push to main/master**: Deploys to production
2. **Push to other branches**: Creates preview deployments
3. **Pull requests**: Automatic preview URLs

## Rollback

Most platforms support instant rollback:

- **Vercel**: Deployments page → Select previous deployment
- **Netlify**: Deploys page → Publish older deploy
- **Cloudflare**: Deployments → Select version

## Cost Estimates

- **Vercel**: Free for personal projects
- **Netlify**: Free (100GB bandwidth/month)
- **GitHub Pages**: Free for public repos
- **Cloudflare Pages**: Free (unlimited bandwidth)
- **Firebase**: Free tier: 10GB transfer/month
- **AWS S3**: ~$0.50/month for small sites

## Troubleshooting

### Build Fails

1. Check Node version (requires 16+)
2. Clear cache: `rm -rf node_modules package-lock.json && npm install`
3. Check for TypeScript errors: `npm run typecheck`

### 404 on Refresh

Configure your host for SPA routing:

**Vercel**: Automatic
**Netlify**: Add `_redirects` file:
```
/*    /index.html   200
```

### Blank Page

1. Check browser console for errors
2. Verify base path in `vite.config.ts`
3. Ensure all assets are loading correctly

## Security

The build includes:
- Minified code
- No sensitive data exposure
- HTTPS (automatic on most platforms)
- CSP headers (configure in hosting platform)

## Next Steps

After deployment:

1. Set up custom domain
2. Configure analytics
3. Set up monitoring
4. Enable automatic deployments
5. Configure caching strategy

For production use, consider:
- CDN configuration
- Image optimization
- Bundle size monitoring
- Performance monitoring
- A/B testing tools

---

Need help? Check the [README.md](./README.md) for general setup instructions.
