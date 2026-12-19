# Weekly note publish plan (Refs #55)

- [ ] After the specification merges, create an isolated implementation worktree from `origin/master` and run `npm ci` plus a baseline `npm run build`.
- [ ] Port the weekly note component to `src/pages/WeeklyPage.tsx`, register the lazy `/weekly` route in `src/App.tsx`, add the `本周周报` link in `src/components/IdentityProfile.tsx`, add `/weekly` to `scripts/check-links.mjs` and a share entry in `src/data/share.ts`, and add the `.weekly-link` and article list spacing rules to `src/styles/site.css`.
- [ ] Extend `tests/identity-profile.spec.ts` to check the link opens `/weekly` and the weekly heading renders; screenshot `/weekly` at 1280x720 and 390x844 to confirm no horizontal overflow.
- [ ] Run `npm run build` and `CI=1 npx playwright test tests/identity-profile.spec.ts`; obtain independent review at the exact head SHA and squash merge.
- [ ] After deploy, verify `/weekly` and `/identity` on GitHub Pages, then point the weekly cron's `workingDir` at a current checkout on `master`.
