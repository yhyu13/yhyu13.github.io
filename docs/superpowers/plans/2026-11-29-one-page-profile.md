# One-page profile PDF publish plan (Refs #48)

- [ ] After the specification merges, create an isolated implementation worktree from `origin/master` and run the existing build.
- [ ] Copy only the approved PDF to `public/profile/hang-yu-one-page.pdf`. Verify the staged bytes against the SHA-256 in the design.
- [ ] Add the static URL and native download to Identity. Extend the existing profile tests for exact bytes, narrow-screen control bounds and keyboard order.
- [ ] Run `npm run build` and `npx playwright test tests/identity-profile.spec.ts`; record results, obtain independent review at the exact head SHA, and squash merge.
- [ ] On GitHub Pages, open Identity, confirm the new and existing actions render, and check the HTTP PDF response against the approved SHA-256.
