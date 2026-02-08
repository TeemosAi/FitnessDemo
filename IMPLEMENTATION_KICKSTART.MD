# IMPLEMENTATION KICKSTART -- The Architect Fitness Studio

## Project: Program-First Landing Page (Prototype)

### Tech Stack
- Vite + React 18 + TypeScript
- Tailwind CSS 3.4
- Framer Motion 11
- Lucide React icons
- Geist Font (Google Fonts CDN)

---

## DESIGN TOKEN DOCUMENT

### Color Palette

| Token Name | Hex Value | Usage |
|---|---|---|
| `bg-primary` | `#09090b` (zinc-950) | Page background, main surface |
| `bg-card` | `rgba(24, 24, 27, 0.6)` (zinc-900/60) | Glass-effect card backgrounds |
| `bg-card-hover` | `rgba(24, 24, 27, 0.8)` (zinc-900/80) | Card hover state |
| `bg-elevated` | `#18181b` (zinc-900) | Nav bar, footer, elevated surfaces |
| `bg-modal-overlay` | `rgba(0, 0, 0, 0.7)` | Modal backdrop |
| `accent` | `#CCFF00` | CTA buttons, highlights, badges, key metrics |
| `accent-hover` | `#b8e600` | CTA hover state |
| `accent-glow` | `rgba(204, 255, 0, 0.35)` | Drop-shadow glow on CTAs |
| `accent-glow-hover` | `rgba(204, 255, 0, 0.55)` | Intensified glow on hover |
| `text-primary` | `#fafafa` (zinc-50) | Headings, primary content |
| `text-body` | `#d4d4d8` (zinc-300) | Body text, descriptions |
| `text-muted` | `#a1a1aa` (zinc-400) | Secondary info, captions, labels |
| `text-on-accent` | `#09090b` (zinc-950) | Text on Electric Lime buttons |
| `border-subtle` | `rgba(63, 63, 70, 0.5)` (zinc-700/50) | Card borders, dividers |
| `border-accent` | `rgba(204, 255, 0, 0.3)` | Accent borders (featured card) |
| `glass-blur` | `blur(16px)` | Backdrop blur for glass cards |
| `glass-border` | `rgba(255, 255, 255, 0.08)` | Glass card border highlight |

### Typography

| Element | Font | Weight | Size (Desktop) | Size (Mobile) | Transform |
|---|---|---|---|---|---|
| H1 (Hero) | Geist Sans | 800 | 5rem / 80px | 2.5rem / 40px | Uppercase, tight tracking |
| H2 (Section) | Geist Sans | 700 | 3rem / 48px | 2rem / 32px | Uppercase |
| H3 (Card Title) | Geist Sans | 600 | 1.5rem / 24px | 1.25rem / 20px | Normal |
| Body | Geist Sans | 400 | 1rem / 16px | 0.9375rem / 15px | Normal |
| CTA Button | Geist Sans | 700 | 1rem / 16px | 0.9375rem / 15px | Uppercase, tracking wide |
| Price | Geist Sans | 800 | 3rem / 48px | 2.25rem / 36px | Normal |

### Spacing
- 8px base grid
- Section padding: py-24 (desktop), py-16 (tablet), py-12 (mobile)
- Container: max-w-7xl mx-auto px-6 (desktop), px-4 (mobile)
- Card padding: p-8 (desktop), p-6 (mobile)

### Effects
- CTA Glow: `drop-shadow(0 0 20px rgba(204,255,0,0.35))`
- Glass Card: `bg-zinc-900/60 backdrop-blur-xl border border-white/[0.08]`
- Featured Card: `border-[#CCFF00]/30 shadow-[0_0_40px_rgba(204,255,0,0.1)]`
- Card Radius: rounded-2xl
- Button Radius: rounded-lg
- Transition: duration-300 ease-out

---

## COMPONENT ARCHITECTURE

```
src/
  components/
    layout/
      Navigation.tsx
      Footer.tsx
      MobileMenu.tsx
    sections/
      Hero.tsx
      Programs.tsx
      SocialProof.tsx
      FAQ.tsx
      FinalCTA.tsx
    ui/
      Button.tsx
      SectionWrapper.tsx
      AccordionItem.tsx
      GlassCard.tsx
      Badge.tsx
      Modal.tsx
      BackToTop.tsx
    pages/
      Contact.tsx
    placeholders/
      AvatarPlaceholder.tsx
      HeroGraphic.tsx
      ProgramIcon.tsx
  App.tsx
  main.tsx
  index.css
```

---

## IMPLEMENTATION ORDER

1. Foundation (config, fonts, global styles, tailwind tokens)
2. UI primitives (Button, GlassCard, Badge, SectionWrapper)
3. Navigation + MobileMenu
4. Hero section + HeroGraphic
5. Modal component
6. Programs section + ProgramIcon
7. Social Proof section + AvatarPlaceholder
8. FAQ section + AccordionItem
9. Final CTA section
10. Footer + BackToTop
11. Contact page + routing
12. Animation pass
13. SEO pass
14. Responsive QA pass

---

## RESPONSIVE BREAKPOINTS

| Breakpoint | Tailwind | Layout |
|---|---|---|
| Mobile | < 640px | Single column, burger menu, compact spacing |
| Tablet | sm: 640px+ | Wider padding, burger menu |
| Tablet landscape | md: 768px+ | 2-column grids where appropriate |
| Desktop | lg: 1024px+ | Full 3-column grids, desktop nav |
| Large desktop | xl: 1280px+ | Max-width container, generous spacing |

---

## CTA PLACEMENTS (minimum 3)

1. Navigation bar (sticky, always visible)
2. Hero section (primary above-fold)
3. Programs section (per-card "SELECT PLAN")
4. Final CTA section ("STOP GUESSING. START BUILDING.")
5. Mobile menu

All CTAs open a Modal overlay (prototype placeholder form).
