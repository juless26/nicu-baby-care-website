# NICU Baby Care Design System

## Brand Identity

NICU Baby Care is a nonprofit organization dedicated to launching innovative products that improve care for NICU babies. The design system balances professionalism and trustworthiness with warmth and hope, reflecting both the serious nature of neonatal care and the optimism of innovation.

## Aesthetic Direction

**Calm, clinical-grade clarity with human warmth.** A neutral base (white and warm off-white), one muted accent color (deep teal), large real photography of parents and babies in natural light, and type copied from the Goumi Kids preemie page: Georgia at regular weight for headings and Montserrat for body text, with generous spacing. No clip art, no pastels, no decorative shapes. Professional enough for clinicians and purchasers, approachable enough for families.

The homepage offers two clear paths: one for parents (`/for-parents`) and one for clinicians and purchasers (`/evidence`).

**Evidence rule:** every medical or study claim on the site must come from a published source and link to it. Results about the Kangarobe come only from McMillin et al., *Children* 2024;11(11):1392 (doi:10.3390/children11111392).

## Color Palette

### Accent (the only accent color)
```css
--color-primary-deep-teal: #2C5F6F;        /* Buttons, links, small labels, logo */
--color-primary-deep-teal-hover: #224B58;  /* Hover state for teal buttons */
--color-primary-tint: #E3ECEE;             /* Very subtle teal fills, e.g. icon backgrounds */
```

The earlier pastel palette (soft blue, sky, peach, pink, lavender, sage) was retired in November 2026. Do not reintroduce it.

### Neutrals
```css
--color-cream: #FAF7F2;                 /* Canvas background - soft, not harsh white */
--color-warm-gray-50: #F5F3EF;          /* Light surfaces */
--color-warm-gray-100: #E8E5DF;         /* Borders, dividers */
--color-warm-gray-300: #C2BDB4;         /* Subtle text, placeholders */
--color-warm-gray-600: #6B6762;         /* Body text */
--color-warm-gray-900: #2D2A26;         /* Headers, strong emphasis */
```

### Semantic Colors
```css
--color-success: #7BA977;
--color-warning: #E8A956;
--color-error: #D17A6F;
--color-info: #2C5F6F;
```

## Typography

### Font Families
```css
--font-body: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-heading: Georgia, 'Times New Roman', serif;
--font-mono: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
```

### Type Scale
```css
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
--text-5xl: 3rem;        /* 48px */
--text-6xl: 3.75rem;     /* 60px */
```

### Font Weights
```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Line Heights
```css
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
--leading-loose: 2;
```

## Spacing System

```css
--space-1: 0.25rem;    /* 4px */
--space-2: 0.5rem;     /* 8px */
--space-3: 0.75rem;    /* 12px */
--space-4: 1rem;       /* 16px */
--space-5: 1.25rem;    /* 20px */
--space-6: 1.5rem;     /* 24px */
--space-8: 2rem;       /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
--space-32: 8rem;      /* 128px */
```

## Layout Principles

### Grid System
- **Max content width**: 1280px
- **Breakpoints**:
  - Mobile: 320px - 767px
  - Tablet: 768px - 1023px
  - Desktop: 1024px+
- **Columns**: 12-column grid
- **Gutters**: 24px (desktop), 16px (mobile)

### Spacing Guidelines
- Section padding: 80px - 120px (desktop), 48px - 64px (mobile)
- Component spacing: Follow 8px grid (multiples of 8)
- Generous margins between content blocks to create breathing room

### Asymmetric Balance
- Use 60/40 or 2/3 - 1/3 splits for visual interest
- Offset images and text blocks rather than centering everything
- White space is an active design element, not empty space

## Component Patterns

### Buttons

**Primary**: background `--color-primary-deep-teal`, white text, medium weight, 12px 24px padding, 4px radius, hover `--color-primary-deep-teal-hover`.

**Secondary**: transparent, 1px `--color-primary-deep-teal` border and text, 4px radius, hover `--color-primary-tint`.

**Text link**: `--color-primary-deep-teal`, underlined, used for secondary actions next to a primary button.

Use a styled `<Link>` for navigation. Don't put a `<button>` inside a `<Link>`.

### Labels

Small uppercase label above a heading instead of pill badges: 12px, semibold, letter-spacing 0.12em, `--color-primary-deep-teal`.

### Cards

Use sparingly. White background, 1px `--color-warm-gray-100` border, no radius, no shadow, 32 to 40px padding.

### Headers

- H1: Georgia, about 48px (scales down on phones), regular (400), line height 1.12, normal letter-spacing, `--color-warm-gray-900`
- H2: Georgia, about 36px, regular (400)
- H3: Georgia, `--text-2xl`, regular (400)
- H4: Georgia, `--text-xl`, regular (400)

### Body Text

- Default: Montserrat 400, `--text-base`, line height 1.7, `--color-warm-gray-600`
- Large: `--text-lg`
- Small: `--text-sm`

## Imagery Guidelines

### Photography Style
- Large, real photos of parents and babies in natural light
- Square corners, no drop shadows, no decorative shapes behind photos
- Get permission from every family shown
- No clip art, illustrations or pastel overlays

### Iconography
- Line-based icons with 2px stroke
- Rounded corners (1px radius)
- Monochrome, in `--color-primary-deep-teal` or gray
- 24px default size

## Motion & Interaction

### Animation Timing
```css
--duration-fast: 150ms;
--duration-base: 250ms;
--duration-slow: 350ms;
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0.0, 0, 0.2, 1);
```

### Hover States
- Subtle elevation changes
- Smooth color transitions
- Scale transforms (1.02 - 1.05) for cards/images

### Focus States
- 2px outline with `--color-primary-deep-teal`
- 2px offset
- Never remove focus indicators

## Accessibility

- **Color contrast**: Minimum 4.5:1 for body text, 3:1 for large text
- **Focus indicators**: Always visible
- **Touch targets**: Minimum 44x44px
- **Motion**: Respect `prefers-reduced-motion`
- **Screen readers**: Semantic HTML, proper ARIA labels

## Brand Voice

- **Compassionate**: Acknowledge the challenges families face
- **Hopeful**: Emphasize innovation and positive outcomes
- **Professional**: Build trust through expertise
- **Clear**: Use plain language, avoid medical jargon when possible
- **Action-oriented**: Guide users toward involvement and support
