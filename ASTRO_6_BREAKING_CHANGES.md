# Astro 6.0 Breaking Changes Analysis

**Date:** 2026-03-24
**Project:** offnominal-astro
**Current Astro Version:** 5.16.6 → Target: ~6.0.0

## Executive Summary

**Decision: ⚠️ PROCEED WITH CAUTION - Minor Breaking Changes Identified**

Astro 6 can be adopted, but there is one significant dependency compatibility concern that needs monitoring during installation and testing.

## Environment Check

**Current Node.js Version:** v22.21.1 ✅
- **Requirement:** Node 22.12.0+ (Astro 6 drops Node 18 and Node 20 support)
- **Status:** COMPATIBLE

## Breaking Changes Assessment

### 1. Node.js Version Requirement ✅
**Impact:** NONE
- **Change:** Minimum Node.js version is now 22.12.0 (drops Node 18 and 20)
- **Our Setup:** Running Node v22.21.1
- **Action Required:** None

### 2. Vite 7.0 Upgrade ⚠️
**Impact:** MODERATE - Requires Monitoring
- **Change:** Astro 6 upgrades from Vite 6 to Vite 7 with Environment API
- **Our Setup:** Uses `@tailwindcss/vite@4.1.18` as a Vite plugin
- **Known Issue:** @tailwindcss/vite versions around 4.1.11+ have had peer dependency constraints causing compatibility issues with Vite 7
- **Action Required:**
  - Monitor installation for peer dependency warnings
  - Test dev and build processes thoroughly
  - May need to update @tailwindcss/vite if compatibility issues arise

### 3. defineConfig API ✅
**Impact:** NONE
- **Change:** No breaking changes to `defineConfig` API
- **Our Setup:** `astro.config.mjs` uses standard `defineConfig` with Vite plugins
- **Action Required:** None

### 4. Vite Plugin Configuration ✅
**Impact:** NONE (for our usage)
- **Change:** Vite's Environment API is now used internally by Astro
- **Our Setup:** Simple `vite.plugins: [tailwindcss()]` configuration
- **Action Required:** None - user-facing plugin config unchanged

### 5. Client-Side Scripts ✅
**Impact:** NONE
- **Change:** No breaking changes to client-side script handling
- **Our Setup:** Uses `<script type="module">` tag in LifeHero.astro to load Three.js
- **Action Required:** None

### 6. Config File Format ✅
**Impact:** NONE
- **Change:** CommonJS config files (.cjs, .cts) no longer supported
- **Our Setup:** Uses `.mjs` format (astro.config.mjs)
- **Action Required:** None

### 7. Zod 4 Upgrade ✅
**Impact:** NONE
- **Change:** Upgraded from Zod 3 to Zod 4
- **Our Setup:** Not using content collections or Zod schemas
- **Action Required:** None

### 8. Shiki 4.0 Upgrade ✅
**Impact:** NONE
- **Change:** Syntax highlighting library upgraded to v4
- **Our Setup:** Not using syntax highlighting features
- **Action Required:** None

### 9. Image Processing Changes ✅
**Impact:** NONE
- **Change:** Default cropping enabled, no upscaling, `getImage()` now server-only
- **Our Setup:** Not using Astro's image optimization features
- **Action Required:** None

### 10. Other Minor Changes ✅
**Impact:** NONE
- Endpoint routing with file extensions (not using)
- i18n routing defaults (not using)
- Static path parameters (not using `getStaticPaths()`)
- Markdown heading IDs (not relevant to our minimal setup)

## Files Affected

### No Changes Required
- `/Users/jeremy.dickens/Dev/pers/offnominal-astro/astro.config.mjs` - Compatible as-is
- `/Users/jeremy.dickens/Dev/pers/offnominal-astro/src/components/LifeHero.astro` - No breaking changes to client scripts
- `/Users/jeremy.dickens/Dev/pers/offnominal-astro/public/scripts/life-hero.js` - Vanilla JS/Three.js, unaffected

### Current Configuration
```javascript
// astro.config.mjs - COMPATIBLE
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  }
});
```

## Testing Requirements

After installation (Task 2), verify:

1. **Development Server:**
   - `npm run dev` starts without errors
   - No peer dependency warnings for @tailwindcss/vite
   - LifeHero component renders correctly with Three.js
   - Tailwind CSS styles applied correctly

2. **Production Build:**
   - `npm run build` completes successfully
   - No Vite plugin errors during build
   - Static assets generated correctly

3. **Specific Areas to Watch:**
   - Tailwind CSS Vite plugin compatibility with Vite 7
   - Three.js module loading in production build
   - Client-side script execution

## Risk Assessment

**Overall Risk Level:** LOW-MODERATE

**Primary Risk:**
- @tailwindcss/vite peer dependency compatibility with Vite 7
- Likelihood: Medium (known issues reported in ecosystem)
- Impact: High (would block development/build)
- Mitigation: May need to update @tailwindcss/vite package if issues occur

**Secondary Risks:**
- None identified for our minimal setup

## Next Steps

1. ✅ **Task 1 Complete:** Breaking changes reviewed and documented
2. **Proceed to Task 2:** Install dependencies with `npm install`
3. Monitor for peer dependency warnings during installation
4. Run comprehensive tests (Tasks 3 & 4)

## References

- [Astro 6.0 Upgrade Guide](https://docs.astro.build/en/guides/upgrade-to/v6/)
- [Astro 6 Beta Announcement](https://astro.build/blog/astro-6-beta/)
- [Vite 7.0 Release Notes](https://vite.dev/blog/announcing-vite7)
- [Vite 7 Migration Guide](https://vite.dev/guide/migration)
- [@tailwindcss/vite Compatibility Issue](https://github.com/vitejs/vite/issues/20284)
- [Tailwind CSS Astro Installation Guide](https://tailwindcss.com/docs/installation/framework-guides/astro)
