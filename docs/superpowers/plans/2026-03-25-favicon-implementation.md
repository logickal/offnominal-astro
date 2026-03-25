# Custom Favicon Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers-extended-cc:subagent-driven-development (if subagents available) or superpowers-extended-cc:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace default Astro favicon with custom O logotype SVG optimized for small icon sizes

**Architecture:** Single optimized SVG file with stroke-based rendering for clarity at 16-32px. Transparent background, brand purple color (#A56096), no additional configuration needed.

**Tech Stack:** SVG, Astro static assets

---

## Task 0: Create Custom Favicon SVG

**Files:**
- Modify: `public/favicon.svg`

**Purpose:** Replace the default Astro favicon with optimized O logotype (circle + diagonal slash)

- [ ] **Step 1: Read existing favicon to establish baseline**

```bash
cat public/favicon.svg
```

Expected: Current Astro logo SVG

- [ ] **Step 2: Replace with custom O logotype SVG**

```bash
cat > public/favicon.svg << 'EOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <circle cx="16" cy="16" r="13" fill="none" stroke="#A56096" stroke-width="2.5"/>
  <line x1="6" y1="6" x2="26" y2="26" stroke="#A56096" stroke-width="2.5"/>
</svg>
EOF
```

**Design rationale:**
- `viewBox="0 0 32 32"`: Optimized for icon rendering
- Circle centered at (16, 16) with radius 13
- Diagonal line from (6, 6) to (26, 26)
- Stroke width 2.5px: visible at 16px without being chunky
- `fill="none"`: Transparent background
- `stroke="#A56096"`: Brand primary color

- [ ] **Step 3: Verify SVG is valid and renders**

```bash
cat public/favicon.svg
```

Expected: Clean SVG with circle and line elements, no syntax errors

- [ ] **Step 4: Open SVG directly in browser to verify visual appearance**

```bash
open public/favicon.svg
```

Expected: Purple circle with diagonal slash visible and clean

- [ ] **Step 5: Commit the new favicon**

```bash
git add public/favicon.svg
git commit -m "feat: replace default favicon with custom O logotype

Replace Astro default with optimized SVG featuring brand O logotype
(circle + diagonal slash) in primary purple (#A56096).

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

**Acceptance Criteria:**
- SVG file is ~200 bytes (minimal, optimized)
- Opens directly in browser showing purple circle with diagonal slash
- No syntax errors or malformed markup

---

## Task 1: Verify Favicon Integration

**Files:**
- Verify: `src/layouts/Layout.astro:10` (no changes needed)
- Test: Browser favicon display

**Purpose:** Ensure favicon displays correctly in browser tabs during development

- [ ] **Step 1: Verify existing favicon configuration**

```bash
grep -n "favicon" src/layouts/Layout.astro
```

Expected: Line 10 contains `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`

- [ ] **Step 2: Start development server**

```bash
npm run dev
```

Expected: Server starts on http://localhost:4321

- [ ] **Step 3: Clear browser cache for localhost**

**Chrome:** DevTools → Application → Clear site data
**Firefox:** DevTools → Storage → Clear All
**Safari:** Develop → Empty Caches

**Why:** Browsers aggressively cache favicons. Must clear cache to see new version.

- [ ] **Step 4: Open site and verify favicon in browser tab**

Navigate to: http://localhost:4321

**Verify:**
- Purple O logotype appears in browser tab
- Icon is clear and recognizable at tab size
- Circle and diagonal line are both visible

- [ ] **Step 5: Test favicon visibility at different zoom levels**

**Test at:**
- 100% zoom (typical browser tab - ~16px)
- 200% zoom (enlarged view)
- Browser bookmarks bar (if applicable)

Expected: Favicon remains clear and recognizable at all sizes

- [ ] **Step 6: (Optional) Test in additional browsers**

**If available, test in:**
- Chrome/Edge
- Firefox
- Safari

Expected: Favicon displays consistently across browsers

- [ ] **Step 7: Stop development server**

```bash
# Press Ctrl+C in terminal running dev server
```

**Acceptance Criteria:**
- Favicon appears in browser tab during development
- Purple color (#A56096) is visible against browser tab background
- Icon maintains clarity at small sizes (16-32px)
- Circle and diagonal slash are both clearly visible

---

## Testing Checklist

From spec (docs/superpowers/specs/2026-03-25-favicon-design.md):

- [ ] SVG renders correctly when opened directly in browser
- [ ] Favicon appears in browser tab during development
- [ ] Visual clarity at 16px size (typical browser tab)
- [ ] Visual clarity at 32px size (bookmarks/favorites)
- [ ] Purple color (#A56096) is visible against light and dark browser tabs
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari

---

## Troubleshooting

**Favicon not updating in browser:**
- Solution: Clear browser cache completely (see Task 1, Step 3)
- Alternative: Try hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Last resort: Open in private/incognito window

**Stroke appears too thick/thin at 16px:**
- Current: 2.5px
- Adjust in `public/favicon.svg` stroke-width attribute
- Test: 2.0px (thinner) or 3.0px (thicker)
- Commit adjustment with updated commit message

**Purple not visible on certain tab backgrounds:**
- Consider adding subtle outline or adjusting color
- Could implement prefers-color-scheme in future enhancement
- Document in commit message if color is adjusted

---

## Success Criteria

1. ✅ Custom O logotype favicon visible in browser tabs
2. ✅ Favicon maintains clarity at 16-32px
3. ✅ Implementation required only SVG file replacement
4. ✅ File size under 500 bytes
5. ✅ Works in modern browsers (Chrome, Firefox, Safari)

---

## Notes

- **No Astro config changes needed**: Layout.astro already references `/favicon.svg`
- **Browser caching**: Most challenging aspect is cache invalidation during testing
- **Future enhancements**: See spec for optional improvements (prefers-color-scheme, apple-touch-icon, etc.)
