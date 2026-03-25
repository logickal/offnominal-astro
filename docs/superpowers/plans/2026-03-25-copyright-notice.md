# Copyright Notice Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers-extended-cc:subagent-driven-development (if subagents available) or superpowers-extended-cc:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a copyright notice (`© 2026 Offnominal`) in the bottom-right corner of the home page banner section.

**Architecture:** Create a simple Copyright component with absolute positioning, import it into the home page, and add the `relative` class to the banner container to establish the positioning context.

**Tech Stack:** Astro, Tailwind CSS v4

---

## Task 0: Create Copyright Component

**Files:**
- Create: `src/components/Copyright.astro`

- [ ] **Step 1: Create Copyright component file**

Create `src/components/Copyright.astro` with the following content:

```astro
<small class="absolute bottom-4 right-4 text-xs text-white/30">
	© 2026 Offnominal
</small>
```

**Why this structure:**
- Semantic `<small>` element for fine print/copyright
- `absolute bottom-4 right-4` positions in bottom-right corner with 16px padding
- `text-xs` makes it small (12px) and unobtrusive
- `text-white/30` very subtle (30% opacity) to blend into background

- [ ] **Step 2: Verify file was created**

Run: `ls -la src/components/Copyright.astro`
Expected: File exists with correct content

- [ ] **Step 3: Commit the component**

```bash
git add src/components/Copyright.astro
git commit -m "feat: create Copyright component with bottom-right positioning

Add copyright notice component for home page banner.
Uses absolute positioning with subtle styling.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 1: Integrate Copyright into Home Page

**Files:**
- Modify: `src/pages/index.astro:4` (add import)
- Modify: `src/pages/index.astro:21` (add `relative` class to banner div)
- Modify: `src/pages/index.astro:34` (add component at end of banner)

- [ ] **Step 1: Add import statement**

At the top of `src/pages/index.astro`, after line 4 (after existing imports), add:

```astro
import Copyright from "../components/Copyright.astro";
```

The imports section should look like:
```astro
---
import Layout from "../layouts/Layout.astro";
import LifeHero from "../components/LifeHero.astro";
import NavLinks from "../components/NavLinks.astro";
import Copyright from "../components/Copyright.astro";
---
```

- [ ] **Step 2: Add `relative` class to banner div**

On line 21, add `relative` to the banner div's class list. The div opening should change from:

```astro
<div
	class="h-[33.4%] w-full bg-offblack flex flex-col items-center px-4 text-center border-t border-primary/20"
>
```

To:

```astro
<div
	class="h-[33.4%] w-full bg-offblack flex flex-col items-center px-4 text-center border-t border-primary/20 relative"
>
```

**Why:** The `relative` class makes the banner div the positioning context for the absolutely positioned copyright component.

- [ ] **Step 3: Add Copyright component to banner section**

Insert `<Copyright />` at the end of the banner div, after the `<h3>` tagline (before the closing `</div>`):

```astro
		<h3
			class="text-white/70 text-xl md:text-3xl font-light tracking-wide uppercase"
		>
			Adventurous electronic music
		</h3>
		<Copyright />
	</div>
```

**Note:** Because Copyright uses absolute positioning, the order doesn't affect layout - it's positioned relative to the banner container regardless of where it appears in the DOM.

- [ ] **Step 4: Verify the changes**

Run: `cat src/pages/index.astro | grep -A 1 "import Copyright"`
Expected: Import statement is present

Run: `cat src/pages/index.astro | grep "relative"`
Expected: Banner div includes `relative` class

Run: `cat src/pages/index.astro | grep "<Copyright />"`
Expected: Component is present in banner section

- [ ] **Step 5: Commit the integration**

```bash
git add src/pages/index.astro
git commit -m "feat: integrate Copyright component into home page banner

Add copyright notice to bottom-right corner of banner section.
Add relative positioning to banner container.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 2: Visual Verification

**Files:**
- Test: Visual inspection in browser at multiple breakpoints

- [ ] **Step 1: Start dev server (if not already running)**

Run: `npm run dev`
Expected: Dev server starts or is already running on http://localhost:4321

- [ ] **Step 2: Visual inspection - Desktop (1024px+)**

Open: http://localhost:4321

**Check:**
- [ ] Copyright appears in bottom-right corner of banner section
- [ ] Text is small (12px) and subtle (30% opacity)
- [ ] 16px padding from bottom and right edges
- [ ] No overlap with existing content (heading, tagline, navigation)
- [ ] Text is readable but unobtrusive

- [ ] **Step 3: Visual inspection - Tablet (768px)**

Resize browser to 768px width and verify:
- [ ] Copyright remains in bottom-right corner
- [ ] Text is still readable
- [ ] No content overlap
- [ ] Positioning is correct

- [ ] **Step 4: Visual inspection - Mobile (375px-430px)**

Resize browser to 375px width and verify:
- [ ] Copyright remains in bottom-right corner
- [ ] Text is small but readable
- [ ] No overlap with other elements
- [ ] Sufficient padding from edges

- [ ] **Step 5: Visual inspection - Small mobile (320px)**

Resize browser to 320px width and verify:
- [ ] Copyright is still visible
- [ ] Text doesn't overflow container
- [ ] Positioning remains correct

**If issues at 320px:** The copyright is very small and should fit, but if there are any issues with very narrow screens, note them for potential adjustment.

- [ ] **Step 6: Stop dev server (if you started it)**

If you started the dev server in Step 1, press `Ctrl+C` to stop it.

---

## Summary

**Created:**
- `src/components/Copyright.astro` - Copyright component with absolute positioning

**Modified:**
- `src/pages/index.astro` - Added Copyright import, `relative` class to banner, and component usage

**Testing Strategy:**
- Visual inspection at desktop (1024px+), tablet (768px), and mobile (320px-430px) breakpoints
- Verify positioning, readability, and no content overlap

**Design Principles Applied:**
- **DRY:** Component encapsulates copyright for reusability
- **YAGNI:** Minimal implementation - just what's needed
- **Frequent commits:** Each logical change committed separately

**Success Criteria:**
✓ Copyright displays `© 2026 Offnominal` in bottom-right corner
✓ Small text (12px) with subtle opacity (30%)
✓ Proper positioning at all breakpoints
✓ No interference with existing content
✓ Clean component architecture
