# NewSite - Portfolio Website Specification

## Project Overview

Modern, responsive portfolio website for Heberth Silva (FullStack Developer, primarily Backend: C#, .NET, Node.js) replacing the current outdated heberthsilva.com site.

## Current Site Analysis

- **URL**: https://heberthsilva.com
- **Issues**: Visual design outdated, uses FontAwesome 4.7 (old), slider-based skill bars (poor UX), no modern framework, limited SEO, single language (PT-BR)
- **Stack**: Appears to be vanilla HTML/CSS/JS with old dependencies
- **Content**: Profile, skills, projects, contact, resume link

## Target Audience

- Potential employers/clients (Brazil & International)
- Technical recruiters
- Developer community
- Networking contacts

## Technical Requirements

### Core Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **i18n**: next-intl (PT-BR + EN-US initially)
- **Deployment**: Cloudflare Pages (recommended) or GitHub Pages
- **Version Control**: Git + GitHub with PR/Issue workflow

### SEO & Performance

- ✅ Semantic HTML5
- ✅ Meta tags (Open Graph, Twitter Cards, JSON-LD)
- ✅ Sitemap.xml + robots.txt generation
- ✅ Core Web Vitals optimization
- ✅ Image optimization (next/image)
- ✅ Static export for CDN hosting
- ✅ Structured data (Person, WebSite, ProfessionalService)

### Responsiveness

- Mobile-first approach
- Breakpoints: 320px, 640px, 768px, 1024px, 1280px, 1536px
- Touch-friendly interactions
- Fluid typography (clamp)

### Accessibility (WCAG 2.1 AA)

- Semantic landmarks
- Proper heading hierarchy
- Focus management
- ARIA labels where needed
- Color contrast ratios
- Keyboard navigation
- Reduced motion support

### Internationalization

- **Languages**: Portuguese (PT-BR) - default, English (EN-US)
- **Routing**: /pt/..., /en/... (path-based)
- **Content**: All user-facing text translatable
- **Date/Number formatting**: Locale-aware

## Site Structure

### Pages

1. **Home (/)** - Hero, summary, featured projects, skills highlight, CTA
2. **About (/about)** - Detailed bio, experience timeline, education, certifications
3. **Projects (/projects)** - Filterable project grid with case studies
4. **Skills (/skills)** - Categorized technical skills with proficiency
5. **Experience (/experience)** - Detailed work history
6. **Contact (/contact)** - Form + social links
7. **Blog (/blog)** - Technical articles (future phase)
8. **Resume (/resume)** - Downloadable PDF + web version

### Components

- Header/Navigation (sticky, mobile drawer)
- Footer (social, copyright, quick links)
- Hero section
- Project cards (grid/masonry)
- Skill badges/tags
- Timeline component
- Contact form (serverless function)
- Language switcher
- Theme toggle (light/dark/system)
- Scroll animations
- Cookie consent (LGPD/GDPR)

## Content Strategy (from research)

### Professional Profile

- **Name**: Heberth Fernandes da Silva
- **Title**: Engenheiro de Software Sênior / Senior FullStack Developer
- **Location**: Belo Horizonte, MG, Brazil
- **Experience**: 15+ years
- **Current**: NanoCapital (Jan 2024 - present)
- **Specialties**: C#, .NET, ASP.NET, Node.js, SQL, AWS, Azure, Scrum, Kubernetes

### Technical Skills (from LinkedIn + GitHub)

**Backend**: C# (.NET/.NET Framework) Advanced, Node.js Intermediate, NEST JS Basic, TypeScript Intermediate, Java Basic, PHP Basic
**Frontend**: HTML5 Advanced, CSS3 Advanced, JavaScript Advanced, Angular 9 Basic, React Basic, React Native Basic
**Databases**: MySQL Advanced, SQL Advanced, Oracle Intermediate, PostgreSQL Intermediate, MariaDB Basic, MongoDB Basic
**Cloud/DevOps**: Docker Basic, AWS Intermediate, Azure Intermediate
**Methodologies**: Scrum Advanced, Kanban Advanced, ITIL Advanced
**Tools**: Git, GitLab, Azure DevOps, Jira, CI/CD, RESTful APIs, Swagger/OpenAPI

### Featured Projects (from GitHub)

1. **CRUD_CEP_CSharp** - CRUD Imobiliário com busca por CEP
2. **ServicoConfirmaRecargaSpTrans** - SPTRANS service for order verification
3. **sptrans-service** - SPTRANS endpoint consumer & order management
4. **SPTRANS-API** - SPTRANS API integration
5. **DIO---Desenvolvimento-Web-com-Python-e-Django** - Python/Django studies

### Contact Info

- Phone: +55 (31) 9 9788-7263
- Email: heberth.silva@live.com
- LinkedIn: linkedin.com/in/heberthsilva
- GitHub: github.com/heberthsilva
- Website: heberthsilva.com

## Design Direction

### Visual Style

- **Aesthetic**: Clean, professional, developer-focused
- **Color Scheme**: Dark mode default, light mode option
  - Primary: Indigo/Blue tech tones
  - Accent: Emerald/Teal for highlights
  - Neutral: Slate/Zinc grays
- **Typography**:
  - Headings: Geist Sans / Inter
  - Body: Geist Sans / Inter
  - Code: Geist Mono / JetBrains Mono
- **Spacing**: 8px base unit system
- **Border Radius**: 8px (cards), 12px (modals), 4px (buttons)
- **Shadows**: Layered elevation system

### Inspiration References

- Vercel.com (clean, developer-centric)
- Linear.app (dark mode excellence)
- Stripe.com (polished animations)
- GitHub Profile READMEs (developer personality)
- Personal sites: brittanychiang.com, lekoarts.de

## Hosting Recommendation

### Primary: Cloudflare Pages ⭐

**Why**: Unlimited bandwidth, 500 builds/month, global edge network, free custom domain, Workers integration for future dynamic features, no commercial restrictions

### Alternative: GitHub Pages

**Why**: Already on GitHub, simple setup, integrated with repo, good for static export
**Limits**: 100GB bandwidth/month, public repo required on free tier, no commercial use

### Not Recommended for This Use Case

- Vercel Hobby: Non-commercial only
- Netlify Free: 300 credits/month meter

## Development Workflow

### Git Strategy

- **Main branch**: `main` (protected, deployment trigger)
- **Feature branches**: `feature/issue-number-description`
- **PR Required**: All changes via PR with review
- **Issues First**: Every change starts as GitHub Issue

### Issue → PR → Approval Flow

1. Create Issue with spec/requirements
2. Develop on feature branch
3. Open PR referencing Issue
4. CI checks (lint, type-check, build, tests)
5. Human review (Heberth approves)
6. Merge → Auto-deploy to Cloudflare Pages

### CI/CD Pipeline (GitHub Actions)

- Lint: ESLint + Prettier
- Type-check: TypeScript strict mode
- Test: Vitest + Playwright (E2E)
- Build: Next.js static export
- Deploy: Cloudflare Pages (on merge to main)

## Project Structure

```
NewSite/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   └── deploy.yml
│   └── ISSUE_TEMPLATE/
├── public/
│   ├── images/
│   ├── fonts/
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── projects/
│   │   │   ├── skills/
│   │   │   ├── experience/
│   │   │   ├── contact/
│   │   │   └── resume/
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/          # Reusable primitives
│   │   ├── layout/      # Header, Footer, Navigation
│   │   ├── sections/    # Page sections
│   │   └── forms/       # Contact form
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── validations.ts
│   ├── hooks/
│   ├── types/
│   ├── content/
│   │   ├── pt/
│   │   │   ├── common.json
│   │   │   ├── home.json
│   │   │   ├── about.json
│   │   │   ├── projects.json
│   │   │   ├── skills.json
│   │   │   ├── experience.json
│   │   │   └── contact.json
│   │   └── en/
│   │       └── (same structure)
│   └── styles/
├── messages/
│   ├── pt.json
│   └── en.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── SPEC.md
└── README.md
```

## Acceptance Criteria

### Phase 1 - Foundation (Week 1)

- [ ] Next.js 15 + TypeScript + Tailwind v4 setup
- [ ] i18n with next-intl (PT/EN)
- [ ] ESLint, Prettier, Husky configured
- [ ] GitHub repo created with branch protection
- [ ] CI pipeline running
- [ ] Cloudflare Pages connected

### Phase 2 - Core Pages (Week 2)

- [ ] Home page with hero, skills highlight, featured projects
- [ ] About page with timeline
- [ ] Projects page with filtering
- [ ] Skills page with categories
- [ ] Experience page
- [ ] Contact page with form
- [ ] Resume page (web + PDF download)

### Phase 3 - Polish (Week 3)

- [ ] Dark/Light/System theme toggle
- [ ] Framer Motion animations
- [ ] SEO meta tags + JSON-LD
- [ ] Sitemap + robots.txt generation
- [ ] Image optimization
- [ ] Accessibility audit (axe-core)
- [ ] Performance audit (Lighthouse >90)

### Phase 4 - Launch (Week 4)

- [ ] Custom domain configuration
- [ ] Analytics (Plausible/Umami - privacy-friendly)
- [ ] Contact form backend (Cloudflare Workers/EmailJS)
- [ ] Cookie consent banner
- [ ] 404 page
- [ ] Cross-browser testing
- [ ] Production deployment

## Risks & Mitigations

| Risk              | Impact | Mitigation                                            |
| ----------------- | ------ | ----------------------------------------------------- |
| Scope creep       | High   | Strict Issue→PR flow, phase gates                     |
| Content gathering | Medium | Use existing site + LinkedIn + GitHub as source       |
| i18n complexity   | Medium | Start with JSON files, migrate to CMS later if needed |
| Hosting limits    | Low    | Cloudflare Pages generous free tier                   |
| Design decisions  | Medium | Reference established patterns, iterate via PRs       |

## Success Metrics

- Lighthouse Performance > 90
- Lighthouse Accessibility > 95
- Lighthouse SEO > 95
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Mobile usability: 100%
- Zero console errors

## Next Steps

1. ✅ Spec created (this document)
2. ⏳ Initialize Next.js project
3. ⏳ Configure tooling (ESLint, Prettier, TypeScript strict)
4. ⏳ Set up i18n structure
5. ⏳ Create GitHub repo with branch protection
6. ⏳ Configure Cloudflare Pages deployment
7. ⏳ Begin Phase 1 implementation

---

_Spec Version: 1.0_
_Created: 2026-12-11_
_Author: CTO - HSCODE Approval Gatekeeper_
_Status: Ready for Orchestrator Review_
