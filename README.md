# NewSite - Modern Portfolio Website

A modern, responsive, multilingual portfolio website for Heberth Silva - Senior FullStack Developer specialized in Backend (C#, .NET, Node.js).

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Internationalization**: next-intl (PT-BR + EN-US)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Fonts**: Geist Sans + Geist Mono
- **Deployment**: Cloudflare Pages
- **CI/CD**: GitHub Actions

## ✨ Features

- 🌍 **Multilingual**: Portuguese (PT-BR) and English (EN-US) with path-based routing
- 🌙 **Dark/Light/System Theme**: Persisted preference with system detection
- ♿ **Accessible**: WCAG 2.1 AA compliant
- 📱 **Responsive**: Mobile-first, works on all devices
- ⚡ **Performance**: Static export, optimized images, Core Web Vitals focused
- 🔍 **SEO Ready**: Meta tags, Open Graph, Twitter Cards, JSON-LD, Sitemap
- 🧪 **Tested**: Unit tests (Vitest), E2E tests (Playwright), Accessibility tests
- 🔄 **CI/CD**: Automated linting, type-checking, testing, and deployment

## 📁 Project Structure

```
NewSite/
├── .github/
│   ├── workflows/          # CI/CD pipelines
│   └── ISSUE_TEMPLATE/     # Issue templates
├── public/
│   ├── images/             # Static images
│   └── robots.txt          # SEO robots file
├── src/
│   ├── app/
│   │   ├── [locale]/       # Internationalized routes
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── experience/
│   │   │   ├── projects/
│   │   │   ├── resume/
│   │   │   ├── skills/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── providers/      # Context providers (Theme)
│   │   ├── layout/         # Header, Footer
│   │   ├── sections/       # Page sections (Hero, Stats, etc.)
│   │   ├── ui/             # Reusable UI primitives
│   │   └── forms/          # Form components
│   ├── content/
│   │   ├── pt/             # Portuguese content
│   │   └── en/             # English content
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utilities, constants, validations
│   └── types/              # TypeScript types
├── i18n.ts                 # i18n configuration
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── SPEC.md                 # Project specification
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/heberthsilva/newsite.git
cd newsite

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📜 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production (static export)
npm run start        # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run test:e2e     # Run E2E tests
```

## 🌐 Internationalization

The site supports two languages:

- **Portuguese (PT-BR)** - Default: `/pt/...`
- **English (EN-US)**: `/en/...`

Content is stored in JSON files under `src/content/{pt,en}/`:

- `common.json` - Shared translations (navigation, buttons, etc.)
- `home.json` - Home page content
- `about.json` - About page content
- `projects.json` - Projects page content
- `skills.json` - Skills page content
- `experience.json` - Experience page content
- `contact.json` - Contact page content
- `resume.json` - Resume page content

## 🎨 Theming

The site supports three theme modes:

- **Light** - Light color scheme
- **Dark** - Dark color scheme (default)
- **System** - Follows OS preference

Theme preference is persisted in localStorage.

## 🚀 Deployment

### Cloudflare Pages (Recommended)

1. Connect your GitHub repository to Cloudflare Pages
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `out`
   - Node version: 20
3. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL`: Your production URL
4. Deploy!

### GitHub Pages (Alternative)

1. Enable GitHub Pages in repository settings
2. Set source to "GitHub Actions"
3. The deploy workflow will handle the rest

## 📋 Development Workflow

### Issue → PR → Approval Flow

1. **Create Issue** using one of the templates:

   - Feature Request
   - Bug Report
   - Improvement/Refactor

2. **Develop** on a feature branch:

   ```bash
   git checkout -b feature/issue-number-description
   ```

3. **Open PR** referencing the issue:

   ```bash
   git push origin feature/issue-number-description
   # Open PR on GitHub
   ```

4. **CI Checks** run automatically:

   - Lint & Type Check
   - Unit Tests
   - Build
   - E2E Tests
   - Accessibility Audit

5. **Review & Approve** - Human review required

6. **Merge** → Auto-deploys to Cloudflare Pages

### Branch Protection

- `main` branch is protected
- PR reviews required
- CI checks must pass
- No direct pushes to main

## 🧪 Testing

### Unit Tests (Vitest + React Testing Library)

```bash
npm run test
```

### E2E Tests (Playwright)

```bash
npm run test:e2e
```

### Accessibility Tests

```bash
npm run test:e2e -- --project=accessibility
```

## ♿ Accessibility

This project follows WCAG 2.1 AA guidelines:

- Semantic HTML5
- Proper heading hierarchy
- Focus management
- ARIA labels where needed
- Color contrast ratios (4.5:1 minimum)
- Keyboard navigation
- Reduced motion support
- Screen reader friendly

## 🔍 SEO

- Semantic HTML structure
- Meta tags (title, description, keywords)
- Open Graph tags
- Twitter Card tags
- JSON-LD structured data (Person, WebSite, ProfessionalService)
- Sitemap.xml generation
- robots.txt
- Canonical URLs
- Hreflang tags for i18n

## 📊 Performance Targets

- Lighthouse Performance > 90
- Lighthouse Accessibility > 95
- Lighthouse SEO > 95
- Core Web Vitals:
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1

## 🤝 Contributing

1. Fork the repository
2. Create an issue describing your change
3. Create a feature branch
4. Make your changes
5. Run tests and linting
6. Open a PR
7. Wait for review and approval

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: heberth.silva@live.com
- **LinkedIn**: [linkedin.com/in/heberthsilva](https://linkedin.com/in/heberthsilva)
- **GitHub**: [github.com/heberthsilva](https://github.com/heberthsilva)
- **Website**: [heberthsilva.com](https://heberthsilva.com)

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
�
�
