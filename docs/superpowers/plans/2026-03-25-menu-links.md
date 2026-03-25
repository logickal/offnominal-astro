# Menu Links Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers-extended-cc:subagent-driven-development (if subagents available) or superpowers-extended-cc:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add centered navigation links (Bandcamp, Mirlo, Mastodon, Podcast) to the home page banner with subtle hover animations.

**Architecture:** Create a reusable NavLinks component that renders external platform links in a horizontal row. Component will be imported into index.astro and placed above the heading in the banner section. All styling uses Tailwind v4 utilities with smooth color transitions on hover.

**Tech Stack:** Astro, Tailwind CSS v4

---

## Task 0: Create NavLinks Component

**Files:**
- Create: `src/components/NavLinks.astro`

- [ ] **Step 1: Create NavLinks component file**

Create `src/components/NavLinks.astro` with the following content:

```astro
<nav class="mb-6">
	<div class="flex justify-center items-center gap-6">
		<a
			href="https://offnominal.bandcamp.com"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Bandcamp
		</a>
		<a
			href="https://mirlo.space/offnominal/roster"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Mirlo
		</a>
		<a
			href="https://mastodon.social/@offnominal"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Mastodon
		</a>
		<a
			href="https://freearcadia.studio"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Podcast
		</a>
	</div>
</nav>
```

**Why this structure:**
- Semantic `<nav>` element for accessibility
- `target="_blank"` with `rel="noopener noreferrer"` for secure external links
- `text-white/50` base color matches muted aesthetic
- `transition-colors duration-500` for subtle half-second color spread
- `hover:text-primary` transitions to purple (#A56096)
- `gap-6` (24px) provides comfortable spacing
- `mb-6` creates breathing room from heading below

- [ ] **Step 2: Verify file was created**

Run: `ls -la src/components/NavLinks.astro`
Expected: File exists with correct content

- [ ] **Step 3: Commit the component**

```bash
git add src/components/NavLinks.astro
git commit -m "feat: create NavLinks component with platform links

Add navigation component with Bandcamp, Mirlo, Mastodon, and Podcast links.
Includes subtle hover animation transitioning from white/50 to primary purple.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 1: Integrate NavLinks into Home Page

**Files:**
- Modify: `src/pages/index.astro:2` (add import)
- Modify: `src/pages/index.astro:21` (add component before heading)

- [ ] **Step 1: Add import statement**

At the top of `src/pages/index.astro`, after line 2 (after existing imports), add:

```astro
import NavLinks from "../components/NavLinks.astro";
```

The imports section should look like:
```astro
---
import Layout from "../layouts/Layout.astro";
import LifeHero from "../components/LifeHero.astro";
import NavLinks from "../components/NavLinks.astro";
---
```

- [ ] **Step 2: Add NavLinks component to banner section**

Insert the `<NavLinks />` component on line 22 (right after the opening of the banner div, before the `<h1>`):

```astro
<!-- Banner Bar (Bottom 1/3) -->
<div
	class="h-[33.4%] w-full bg-offblack flex flex-col justify-center items-center px-4 text-center border-t border-primary/20"
>
	<NavLinks />
	<h1
		class="text-primary text-6xl md:text-8xl font-brand tracking-tighter mb-2 drop-shadow-lg leading-none"
	>
		øffnøminal
	</h1>
	<h3
		class="text-white/70 text-xl md:text-3xl font-light tracking-wide uppercase"
	>
		Adventurous electronic music
	</h3>
</div>
```

- [ ] **Step 3: Verify the changes**

Run: `cat src/pages/index.astro | grep -A 2 "import NavLinks"`
Expected: Import statement is present

Run: `cat src/pages/index.astro | grep -A 1 "<NavLinks />"`
Expected: Component is placed before the h1

- [ ] **Step 4: Commit the integration**

```bash
git add src/pages/index.astro
git commit -m "feat: integrate NavLinks into home page banner

Add navigation links above the heading in the banner section.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 2: Visual Verification

**Files:**
- Test: Visual inspection in browser at multiple breakpoints

- [ ] **Step 1: Start dev server**

Run: `npm run dev`
Expected: Dev server starts on http://localhost:4321

- [ ] **Step 2: Visual inspection - Desktop**

Open: http://localhost:4321

**Check:**
- [ ] Links are centered horizontally in banner section
- [ ] Links appear above "øffnøminal" heading
- [ ] Text is semi-transparent white (muted appearance)
- [ ] Spacing between links is comfortable (not cramped)
- [ ] Adequate margin between links and heading below

- [ ] **Step 3: Visual inspection - Hover behavior**

Hover over each link and verify:
- [ ] Color transitions smoothly from white/50 to purple
- [ ] Transition takes approximately half a second
- [ ] Animation feels subtle and professional
- [ ] No layout shift occurs on hover

- [ ] **Step 4: Visual inspection - Mobile (768px)**

Resize browser to 768px width and verify:
- [ ] Links remain readable
- [ ] Links still fit on one line
- [ ] Spacing is still comfortable
- [ ] No text overflow or wrapping

- [ ] **Step 5: Visual inspection - Small mobile (320px)**

Resize browser to 320px width and verify:
- [ ] Links are still readable
- [ ] If text wraps, it wraps gracefully
- [ ] If overflow occurs, note for potential enhancement

**If overflow occurs at 320px:** Consider adding responsive classes in a future enhancement:
```astro
class="text-white/50 text-lg sm:text-lg text-base transition-colors duration-500 hover:text-primary"
```

- [ ] **Step 6: Functional verification**

Click each link and verify it:
- [ ] Opens in a new tab
- [ ] Navigates to the correct URL:
  - Bandcamp → https://offnominal.bandcamp.com
  - Mirlo → https://mirlo.space/offnominal/roster
  - Mastodon → https://mastodon.social/@offnominal
  - Podcast → https://freearcadia.studio

- [ ] **Step 7: Stop dev server**

Press `Ctrl+C` to stop the dev server

---

## Task 3: (Optional) Add Separator Dots Enhancement

**Note:** This task implements Option C from the design exploration. Only complete if user requests separators.

**Files:**
- Modify: `src/components/NavLinks.astro`

- [ ] **Step 1: Update NavLinks with separators**

Modify `src/components/NavLinks.astro` to add `·` separators between links:

```astro
<nav class="mb-6">
	<div class="flex justify-center items-center gap-6">
		<a
			href="https://offnominal.bandcamp.com"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Bandcamp
		</a>
		<span class="text-white/20">·</span>
		<a
			href="https://mirlo.space/offnominal/roster"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Mirlo
		</a>
		<span class="text-white/20">·</span>
		<a
			href="https://mastodon.social/@offnominal"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Mastodon
		</a>
		<span class="text-white/20">·</span>
		<a
			href="https://freearcadia.studio"
			target="_blank"
			rel="noopener noreferrer"
			class="text-white/50 text-lg transition-colors duration-500 hover:text-primary"
		>
			Podcast
		</a>
	</div>
</nav>
```

- [ ] **Step 2: Visual verification with separators**

Run: `npm run dev`
Open: http://localhost:4321

Verify:
- [ ] Separator dots appear between links
- [ ] Dots are very subtle (lower opacity than links)
- [ ] Visual rhythm is improved
- [ ] Spacing still feels balanced

- [ ] **Step 3: Commit the enhancement**

```bash
git add src/components/NavLinks.astro
git commit -m "feat: add separator dots between navigation links

Add subtle · separators for improved visual rhythm.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Summary

**Created:**
- `src/components/NavLinks.astro` - Navigation component with external platform links

**Modified:**
- `src/pages/index.astro` - Added NavLinks import and component to banner section

**Testing Strategy:**
- Visual inspection at desktop (1024px+), tablet (768px), and mobile (320px) breakpoints
- Hover interaction verification for smooth color transitions
- Functional link testing to verify all URLs open correctly in new tabs

**Design Principles Applied:**
- **DRY:** Component encapsulates navigation logic for reusability
- **YAGNI:** No over-engineering - simple implementation focused on requirements
- **TDD:** Visual testing at each breakpoint ensures responsive behavior
- **Frequent commits:** Each logical step committed separately for clear history

**Success Criteria:**
✓ Links centered in banner area
✓ Smooth 500ms color transition on hover
✓ All links functional and secure
✓ Responsive across breakpoints
✓ Clean component architecture
