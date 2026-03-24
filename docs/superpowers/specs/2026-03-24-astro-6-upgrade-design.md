# Astro 6 Upgrade Design

**Date:** 2026-03-24
**Status:** Approved

## Overview

Upgrade the offnominal-astro project from Astro 5.16.6 to Astro 6.0.x to stay current with the latest version for security and maintenance purposes.

## Context

- **Current Version:** Astro 5.16.6
- **Target Version:** Astro ~6.0.0 (allowing patch releases 6.0.x)
- **Goal:** Maintain current project for security/maintenance, not driven by specific feature needs
- **Dependencies:** Minimal - Tailwind CSS 4.1.18 (with Vite plugin), Three.js 0.182.0
- **Deployment:** No CI/CD or deployment configurations to update
- **Complexity:** Simple project with basic Astro setup

## Approach: Direct Version Bump

Selected approach is a straightforward version update with verification. This is appropriate because:
- Simple project structure with minimal dependencies
- No third-party Astro integrations beyond Tailwind
- No complex deployment pipelines to update
- Fastest path with minimal disruption

### Alternative Approaches Considered

1. **Clean Reinstall** - Remove node_modules and lock file first. Rejected as unnecessary for this simple project.
2. **Fresh Scaffold Migration** - Create new Astro 6 project and migrate. Rejected as overkill for a simple version bump.

## Upgrade Strategy

### Version Updates

Update `package.json` dependencies:
- `astro`: `^5.16.6` → `~6.0.0` (locks to 6.0.x patch releases only)

Verify compatibility of existing dependencies:
- `@tailwindcss/vite`: `^4.1.18` (verify Astro 6 compatibility)
- `tailwindcss`: `^4.1.18` (verify Astro 6 compatibility)
- `three`: `^0.182.0` (client-side only, should be unaffected)

### Compatibility Verification

1. Review Astro 6.0 release notes for breaking changes, specifically:
   - Changes to `defineConfig` API
   - Changes to Vite plugin integration
   - Changes affecting Tailwind Vite plugin
   - Changes to client-side script handling

2. Verify current usage patterns:
   - `astro.config.mjs` uses standard `defineConfig` and Vite plugin configuration
   - Tailwind integrated via `@tailwindcss/vite` plugin
   - No Astro integrations beyond Tailwind
   - Three.js used client-side in components

## Implementation Steps

1. **Update package.json**
   - Change `"astro": "^5.16.6"` to `"astro": "~6.0.0"`

2. **Review breaking changes**
   - Check Astro 6.0 release notes and migration guide
   - Identify any code patterns that need updating
   - **Decision tree for breaking changes:**
     - If no breaking changes affect our usage → proceed to step 3
     - If minor breaking changes (simple config updates, deprecated API replacements) → document fixes, proceed to step 3
     - If major breaking changes (significant API rewrites, incompatible Tailwind integration) → evaluate rollback or alternative approach with user

3. **Install dependencies**
   - Run `npm install` to update lock file and install Astro 6

4. **Verify development build**
   - Run `npm run dev`
   - Check dev server starts without errors
   - Verify site renders correctly in browser
   - Test LifeHero component with Three.js integration
   - Check browser console for errors/warnings

5. **Verify production build**
   - Run `npm run build`
   - Ensure build completes successfully
   - Run `npm run preview`
   - Test production build in browser

6. **Document issues and remediate**
   - If issues found, apply fixes based on Astro 6 migration guidance
   - Re-test until all verification steps pass

## Testing & Validation

### Success Criteria

- [ ] Dev server starts without errors
- [ ] Site renders correctly in browser
- [ ] LifeHero component with Three.js works as expected
- [ ] No console errors or warnings
- [ ] Production build succeeds
- [ ] Production preview works correctly

### Rollback Plan

If critical issues arise:
1. Revert `package.json` changes to Astro 5.16.6
2. Run `npm install` to restore previous dependency tree
3. Verify site works on Astro 5

## Configuration Changes

Existing configuration should remain valid:

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  }
});
```

No anticipated changes needed unless breaking changes are found in Astro 6 release notes.

## Risk Assessment

**Low Risk** - This is a minor version upgrade with:
- Simple project structure
- Minimal dependencies
- No complex integrations
- Easy rollback path

Potential issues limited to:
- Breaking changes in Astro 6.0 API
- Incompatibility with Tailwind Vite plugin
- Three.js client script handling changes

All can be addressed through standard migration guidance or rollback.
