---
title: Custom Favicon Implementation
date: 2026-03-25
status: approved
---

# Custom Favicon Implementation

## Overview

Replace the default Astro favicon with a custom O logotype favicon that matches the Offnominal brand identity. The implementation uses a simplified, optimized SVG designed for clarity at small icon sizes.

## Requirements

### Functional Requirements
- Display a recognizable O logotype in browser tabs and bookmarks
- Maintain visibility and clarity at 16-32px sizes (typical favicon display sizes)
- Use transparent background to adapt to different browser tab colors
- Support modern browsers (Chrome, Firefox, Safari, Edge)

### Design Requirements
- Match brand identity with the O logotype (circle with diagonal slash)
- Use brand primary color: #A56096 (purple/mauve)
- Simplified geometry optimized for small sizes
- Clean, minimal SVG markup for performance

### Technical Requirements
- SVG format only (modern-only approach)
- Replace existing `public/favicon.svg`
- No changes needed to Astro configuration (already properly set up)

## Design Decisions

### Approach: Hand-Coded Optimized SVG

**Selected Approach:** Create a simplified SVG from scratch based on the O logotype.

**Why:** The O logotype consists of simple geometry (circle + diagonal line), making hand-coding the optimal approach. This gives full control over rendering at small sizes and ensures optimized file size.

**Alternatives Considered:**
- Adaptive color with media queries: Rejected as unnecessary complexity; purple works well in most browser tabs
- Extract from existing assets: Not applicable; need to create optimized version specifically for favicon use

### SVG Structure

**Visual Design:**
- Circle outline with diagonal slash running from upper-left to lower-right
- Transparent background
- Purple stroke color (#A56096)
- Stroke-based rendering (not fills) for better clarity at small sizes

**Technical Specifications:**
- viewBox: `0 0 32 32` (optimized for icon rendering)
- Circle: centered at (16, 16) with radius ~13
- Diagonal line: from approximately (6, 6) to (26, 26)
- Stroke width: ~2.5px (visible at 16px without appearing chunky)
- No embedded styles or complex markup

**Rationale:**
- Stroke-based rendering provides cleaner edges at small sizes compared to filled shapes
- 32x32 viewBox matches common favicon dimensions while allowing browser scaling
- Transparent background adapts to different browser themes and tab colors
- Single color keeps file size minimal and rendering fast

## Implementation Plan

### Phase 1: Create SVG Favicon

**File:** `public/favicon.svg`

**Content:**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <circle cx="16" cy="16" r="13" fill="none" stroke="#A56096" stroke-width="2.5"/>
  <line x1="6" y1="6" x2="26" y2="26" stroke="#A56096" stroke-width="2.5"/>
</svg>
```

**Actions:**
1. Replace existing `public/favicon.svg` with new optimized version
2. Verify SVG renders correctly when opened directly

### Phase 2: Verify Integration

**Existing Configuration:** The favicon is already properly referenced in `src/layouts/Layout.astro:10`:
```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

**No Changes Needed:**
- Link tag correctly points to `/favicon.svg`
- MIME type is properly specified as `image/svg+xml`
- Astro build process automatically serves files from `public/` directory

**Verification Steps:**
1. Run development server and check favicon appears in browser tab
2. Test in multiple browsers (Chrome, Firefox, Safari)
3. Verify rendering at different zoom levels
4. Check that purple color (#A56096) is visible against typical browser tab backgrounds

## Technical Details

### Browser Compatibility

**Supported:** All modern browsers
- Chrome/Edge (Chromium): Full SVG favicon support
- Firefox: Full SVG favicon support
- Safari: Full SVG favicon support (since Safari 9+)

**Not Supported:** Legacy browsers (IE11 and older)
- Acceptable trade-off for modern-only approach
- These browsers represent minimal traffic for modern web applications

### File Size

Expected file size: ~200 bytes (optimized SVG)
- Significantly smaller than multi-format approach with PNG fallbacks
- Fast loading with no impact on page performance

### Astro Integration

The Astro framework handles static assets in the `public/` directory automatically:
- Files are copied to build output without processing
- URLs map directly (e.g., `public/favicon.svg` → `/favicon.svg`)
- No additional configuration or build steps required

## Testing Checklist

- [ ] SVG renders correctly when opened directly in browser
- [ ] Favicon appears in browser tab during development
- [ ] Favicon appears in browser tab in production build
- [ ] Visual clarity at 16px size (typical browser tab)
- [ ] Visual clarity at 32px size (bookmarks/favorites)
- [ ] Purple color (#A56096) is visible against light and dark browser tabs
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari

## Success Criteria

1. Custom O logotype favicon is visible and recognizable in browser tabs
2. Favicon maintains clarity at small sizes (16-32px)
3. Implementation requires only SVG file replacement (no code changes)
4. File size remains minimal (<500 bytes)
5. Works in all modern browsers

## Future Enhancements (Optional)

If needed in future iterations:
- Add `prefers-color-scheme` media query to adapt stroke color for dark/light mode
- Generate PNG fallbacks for broader legacy browser support
- Create apple-touch-icon for iOS home screen bookmarks
- Add web manifest for PWA support

These enhancements are not part of the current implementation but may be considered based on analytics and user feedback.
