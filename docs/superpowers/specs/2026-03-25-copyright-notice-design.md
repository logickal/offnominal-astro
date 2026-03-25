# Copyright Notice Design Specification

**Date:** 2026-03-25
**Status:** Approved
**Context:** Add copyright notice to the home page banner section

## Overview

Add a small copyright notice (`© 2026 Offnominal`) positioned in the bottom-right corner of the banner section. The notice should be subtle and unobtrusive, using small text with low opacity.

## Requirements

### Copyright Text
- Display: `© 2026 Offnominal`
- No additional text (not "All rights reserved" or "Copyright ©")

### Positioning
- Location: Bottom-right corner of the banner section
- Padding: 16px from bottom edge, 16px from right edge
- Uses absolute positioning within the banner container

### Visual Design
- **Text size:** `text-xs` (12px) - small and unobtrusive
- **Color:** `text-white/30` (30% opacity white) - very subtle to blend into background
- **Font:** Inherits site default (Outfit)
- **Position:** `absolute bottom-4 right-4` (bottom-right with 16px padding)

### Responsive Behavior
- Position remains bottom-right on all screen sizes
- Text remains readable but unobtrusive on mobile
- No layout interference with existing content (NavLinks, heading, tagline)

## Architecture

### Component Structure

**New Component: `src/components/Copyright.astro`**
- Self-contained component rendering the copyright text
- Uses absolute positioning classes
- No props needed (static text)

**Modified File: `src/pages/index.astro`**
- Import Copyright component
- Add `relative` class to banner div (required for absolute positioning of copyright)
- Insert `<Copyright />` component inside banner div

### Implementation Details

**Copyright.astro Structure:**
```astro
<small class="absolute bottom-4 right-4 text-xs text-white/30">
  © 2026 Offnominal
</small>
```

**Banner Div Modification:**
- Current: `class="h-[33.4%] w-full bg-offblack flex flex-col items-center px-4 text-center border-t border-primary/20"`
- Add: `relative` to the class list
- This makes the banner div the positioning context for the absolutely positioned copyright

**Page Integration:**
- Import: `import Copyright from "../components/Copyright.astro";`
- Usage: `<Copyright />` anywhere inside the banner div (order doesn't matter due to absolute positioning)

## Why This Approach

**Component-based:** Follows the established pattern (NavLinks, LifeHero) and keeps the page file clean.

**Absolute positioning:** The banner uses flexbox for vertical centering of main content. Absolute positioning takes the copyright out of the flex flow, preventing any layout interference.

**Bottom-right placement:** Common pattern for copyright notices, keeps it visible but unobtrusive.

**Subtle styling:** 30% opacity and small text size ensures it doesn't compete with the main content (heading, tagline, navigation links).

**Semantic HTML:** Uses `<small>` element which is semantically appropriate for fine print/copyright notices.

## Testing

**Visual Verification:**
1. Copyright appears in bottom-right corner of banner
2. Text is small and subtle (not distracting)
3. Positioning is correct at desktop widths (1024px+)
4. Positioning is correct at tablet widths (768px)
5. Positioning is correct at mobile widths (320px-640px)
6. No overlap with existing content (NavLinks, heading, tagline)
7. Text is readable but unobtrusive

**Responsive Behavior:**
- At all breakpoints, copyright remains in bottom-right corner
- Text remains readable on small screens
- No layout shifts or content overlap

## Acceptance Criteria

- [ ] Copyright component created at `src/components/Copyright.astro`
- [ ] Component displays `© 2026 Offnominal` text
- [ ] Component uses `text-xs` for small size
- [ ] Component uses `text-white/30` for subtle appearance
- [ ] Component uses `absolute bottom-4 right-4` for positioning
- [ ] Component uses `<small>` semantic element
- [ ] Copyright imported into `src/pages/index.astro`
- [ ] Banner div has `relative` class added
- [ ] Copyright component placed inside banner div
- [ ] Visual verification confirms bottom-right positioning at all breakpoints
- [ ] No content overlap or layout interference

## Files Modified

- **Created:** `src/components/Copyright.astro`
- **Modified:** `src/pages/index.astro` (add import, add `relative` class to banner, add component)
