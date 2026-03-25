# Menu Links Design Specification

**Date:** 2026-03-25
**Status:** Approved
**Context:** Add navigation links to the home page banner section

## Overview

Add four external navigation links (Bandcamp, Mirlo, Mastodon, Podcast) to the home page, positioned in the banner area above the "øffnøminal" heading. Links will be simple text with a subtle color transition hover effect.

## Requirements

### Links to Add
1. **Bandcamp** → https://offnominal.bandcamp.com
2. **Mirlo** → https://mirlo.space/offnominal/roster
3. **Mastodon** → https://mastodon.social/@offnominal
4. **Podcast** → https://freearcadia.studio

### Positioning
- Centered in the banner section (highlighted red box in reference image)
- Above the "øffnøminal" heading
- Adequate margin-bottom for visual separation from heading

### Visual Design
- **Layout:** Horizontal row, all links in a single line
- **Link Style:** Simple text (no icons)
- **Base State:**
  - Color: `text-white/50` (semi-transparent white)
  - Font: Site default (Outfit)
  - Size: `text-lg` (18px)
  - Spacing: `gap-6` between links (24px)
- **Hover State:**
  - Color transitions from `white/50` to primary purple (`#A56096`)
  - Transition: `duration-500` for subtle, smooth color spread
  - Uses `transition-colors` utility for targeted color animation

### Security
All external links open in new tabs with:
- `target="_blank"`
- `rel="noopener noreferrer"` (prevents security vulnerabilities)

## Architecture

### Component Structure

**New Component: `src/components/NavLinks.astro`**
- Exports a semantic `<nav>` element
- Contains flex container with horizontal layout
- Houses 4 anchor tags with external URLs
- Self-contained styling via Tailwind classes

**Modified File: `src/pages/index.astro`**
- Import NavLinks component
- Insert between line 21-22 (above the heading, inside the banner div)
- No prop passing required (links are static)

### Implementation Details

**NavLinks.astro Structure:**
```
<nav>
  <div class="flex justify-center items-center gap-6">
    <a href="..." class="..." target="_blank" rel="noopener noreferrer">Text</a>
    <!-- repeat for 4 links -->
  </div>
</nav>
```

**Link Classes:**
- `text-white/50` - base color
- `hover:text-primary` - hover color
- `transition-colors duration-500` - animation timing
- `text-lg` - font size

**Page Integration:**
- Import: `import NavLinks from "../components/NavLinks.astro";`
- Usage: `<NavLinks />` with `mb-6` or similar margin-bottom

## Optional Enhancement (Option C)

If visual separators are desired:
- Add `·` characters between links with `text-white/20` opacity
- Requires minor template adjustment in NavLinks component
- Can be added/removed without structural changes

## Testing

**Visual Verification:**
1. Links appear centered in banner area
2. Spacing between links is comfortable (not cramped)
3. Adequate margin between links and heading below
4. All links open correct URLs in new tabs

**Interaction Testing:**
1. Hover triggers smooth color transition from white/50 to purple
2. Transition takes ~500ms (half-second)
3. Color change is subtle and professional
4. No layout shift on hover

**Responsive Behavior:**
- On mobile, links should remain readable
- If overflow occurs at small sizes, may need to reduce font-size or gap on smaller breakpoints
- Test at 320px, 768px, 1024px widths

## Acceptance Criteria

- [ ] NavLinks component created at `src/components/NavLinks.astro`
- [ ] Component includes all 4 links with correct URLs
- [ ] Links open in new tabs with security attributes
- [ ] Links styled with white/50 base color, text-lg size, gap-6 spacing
- [ ] Hover effect transitions smoothly to primary color over 500ms
- [ ] Component imported and placed in index.astro above heading
- [ ] Visual spacing looks balanced on desktop and mobile
- [ ] All links functional and open correct destinations

## Why This Approach

**Component-based (vs. inline):** Keeps index.astro focused on layout, makes links reusable if needed on other pages, provides clear separation of concerns.

**External links security:** `noopener noreferrer` prevents tab-nabbing vulnerabilities and referrer leakage.

**Subtle hover (500ms):** Matches the understated, artistic aesthetic of the site. Faster transitions feel jarring; slower feels sluggish. Half-second strikes the right balance.

**Static links (no props):** These specific platform links are unlikely to change and don't need configuration. If they become dynamic later, easy to add props.

## Files Modified

- **Created:** `src/components/NavLinks.astro`
- **Modified:** `src/pages/index.astro`
