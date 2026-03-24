# Astro 6 Upgrade Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers-extended-cc:subagent-driven-development (if subagents available) or superpowers-extended-cc:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade offnominal-astro from Astro 5.16.6 to Astro ~6.0.0 for security/maintenance

**Architecture:** Direct version bump with verification - update package.json, install dependencies, validate dev and production builds work

**Tech Stack:** Astro 6.0.x, Tailwind CSS 4.1.18, Three.js 0.182.0, Vite

---

### Task 0: Update package.json to Astro 6

**Files:**
- Modify: `package.json:11-14`

**Context:** Currently on Astro 5.16.6, upgrading to ~6.0.0 (patch releases only)

- [ ] **Step 1: Update Astro version in package.json**

```bash
# Use Edit tool to change the astro dependency
# Old: "astro": "^5.16.6"
# New: "astro": "~6.0.0"
```

Expected change in `package.json`:
```json
{
  "dependencies": {
    "@tailwindcss/vite": "^4.1.18",
    "astro": "~6.0.0",
    "tailwindcss": "^4.1.18",
    "three": "^0.182.0"
  }
}
```

- [ ] **Step 2: Verify package.json syntax**

```bash
cat package.json
```

Expected: Valid JSON with `"astro": "~6.0.0"`

---

### Task 1: Check Astro 6 Breaking Changes

**Files:**
- Reference: Astro 6.0 release notes/migration guide (external docs)

**Context:** Need to identify if any breaking changes affect our minimal config

- [ ] **Step 1: Review Astro 6.0 release notes**

```bash
# Open Astro 6.0 release notes in browser or fetch documentation
# Focus on: defineConfig API, Vite plugin changes, Tailwind integration, client scripts
```

Check for breaking changes affecting:
- `defineConfig` API syntax
- Vite plugin configuration (impacts `@tailwindcss/vite`)
- Client-side script handling (impacts Three.js usage)
- Config file structure

- [ ] **Step 2: Document findings**

Create a brief note of any breaking changes that affect:
- `astro.config.mjs` (currently uses `defineConfig` with Vite plugins)
- Component files using Three.js client-side (`LifeHero.astro`)
- Build/dev scripts

**Decision tree:**
- ✅ No breaking changes → proceed to Task 2
- ⚠️ Minor breaking changes → document required fixes, proceed to Task 2
- ❌ Major breaking changes → halt and consult user

---

### Task 2: Install Dependencies

**Files:**
- Modify: `package-lock.json` (auto-generated)
- Modify: `node_modules/` (auto-generated)

**Context:** Install Astro 6 and update dependency tree

- [ ] **Step 1: Install dependencies**

```bash
npm install
```

Expected output:
```
added X packages, removed Y packages, changed Z packages in Xs
```

- [ ] **Step 2: Verify Astro 6 installation**

```bash
npm list astro
```

Expected output:
```
offnominal-astro@0.0.1 /Users/jeremy.dickens/Dev/pers/offnominal-astro
└── astro@6.0.x
```

- [ ] **Step 3: Check for npm warnings**

Review npm install output for peer dependency warnings or compatibility issues with:
- `@tailwindcss/vite@4.1.18`
- `tailwindcss@4.1.18`
- `three@0.182.0`

Expected: No critical warnings, only informational messages if any

---

### Task 3: Verify Development Build

**Files:**
- Test: All `.astro` files in `src/`
- Test: `astro.config.mjs`

**Context:** Ensure dev server starts and site renders correctly

- [ ] **Step 1: Start dev server**

```bash
npm run dev
```

Expected output:
```
astro v6.0.x ready in X ms

┃ Local    http://localhost:4321/
┃ Network  use --host to expose
```

Server should start without errors

- [ ] **Step 2: Verify site loads in browser**

Open `http://localhost:4321/` in browser

Expected:
- Page loads successfully
- No visible errors or broken styling
- LifeHero component visible

- [ ] **Step 3: Check browser console**

Open browser DevTools console

Expected:
- No red errors
- Three.js loads correctly
- No deprecation warnings from Astro

- [ ] **Step 4: Test LifeHero/Three.js integration**

Verify the Three.js animation in LifeHero component works:
- Animation renders
- No console errors related to Three.js
- Client-side scripts execute properly

- [ ] **Step 5: Stop dev server**

```bash
# Press Ctrl+C in terminal running dev server
```

---

### Task 4: Verify Production Build

**Files:**
- Test: Production build output in `dist/`
- Test: All source files

**Context:** Ensure production build completes and preview works

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected output:
```
building client (vite)
✓ built in Xs

building server (vite)
✓ built in Xs

@astrojs/... X pages generated in Xs
```

Build should complete without errors

- [ ] **Step 2: Check build output**

```bash
ls -la dist/
```

Expected:
- `dist/` directory exists
- Contains built HTML, JS, CSS files
- No obvious missing files

- [ ] **Step 3: Run preview server**

```bash
npm run preview
```

Expected output:
```
preview v6.0.x

┃ Local    http://localhost:4321/
```

Preview server should start without errors

- [ ] **Step 4: Verify production site in browser**

Open preview URL in browser

Expected:
- Page loads successfully
- Styling works correctly
- LifeHero/Three.js component functions
- No console errors

- [ ] **Step 5: Stop preview server**

```bash
# Press Ctrl+C in terminal
```

---

### Task 5: Commit Upgrade

**Files:**
- Commit: `package.json`
- Commit: `package-lock.json`

**Context:** All tests passed, upgrade is successful

- [ ] **Step 1: Check git status**

```bash
git status
```

Expected changes:
```
modified:   package.json
modified:   package-lock.json
```

- [ ] **Step 2: Review changes**

```bash
git diff package.json
git diff package-lock.json | head -50
```

Verify:
- `package.json` shows Astro version change to ~6.0.0
- `package-lock.json` reflects Astro 6 installation

- [ ] **Step 3: Commit the upgrade**

```bash
git add package.json package-lock.json
git commit -m "$(cat <<'EOF'
chore: upgrade Astro from 5.16.6 to 6.0.x

Upgrade Astro to ~6.0.0 (6.0.x patch releases) for security and
maintenance. All verification tests passed:
- Dev server starts successfully
- Production build completes
- LifeHero/Three.js integration works
- No breaking changes affecting our usage

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
EOF
)"
```

- [ ] **Step 4: Verify commit**

```bash
git log -1 --stat
```

Expected: Commit created with package.json and package-lock.json changes

---

## Rollback Procedure

If critical issues are encountered during Tasks 3-4:

1. **Revert package.json**
   ```bash
   git checkout HEAD -- package.json
   ```

2. **Reinstall Astro 5**
   ```bash
   npm install
   ```

3. **Verify Astro 5 works**
   ```bash
   npm run dev
   # Test in browser
   ```

4. **Report issues**
   Document the specific failure for further investigation

---

## Success Criteria

- [ ] package.json updated to `"astro": "~6.0.0"`
- [ ] npm install completes without critical errors
- [ ] Dev server starts successfully (Task 3)
- [ ] Site renders correctly in browser (Task 3)
- [ ] LifeHero/Three.js component works (Task 3)
- [ ] No browser console errors (Task 3)
- [ ] Production build succeeds (Task 4)
- [ ] Production preview works (Task 4)
- [ ] Changes committed to git (Task 5)

---

## Notes

- **Breaking Changes:** Task 1 is critical - if major breaking changes are found, stop and consult user before proceeding
- **Tailwind Compatibility:** Watch for warnings about `@tailwindcss/vite` during npm install
- **Three.js:** Client-side scripts should be unaffected, but verify in both dev and production
- **Semantic Versioning:** Using `~6.0.0` allows patch releases (6.0.1, 6.0.2...) but not minor versions (6.1.0)
