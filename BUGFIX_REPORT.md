# AA Clipping — Bug-Fix Pass

This project has had a static bug/security review after the original generated project was assembled.

## Fixes applied

- Added a real password-reset completion page at `/reset-password`.
- Fixed the forgot-password flow so the reset email lands on the password-change page instead of the profile page.
- Added internal-path validation to the auth callback so the `next` parameter cannot be used as an external redirect target.
- Normalized username handling at the database level with a case-insensitive unique index.
- Added database validation for username format, full-name length, clip title length, and clip URL length.
- Kept real Supabase authentication and RLS; no localStorage authentication was introduced.

## Static verification completed

- ZIP extracted successfully.
- All local `@/...` imports resolve to files in the project.
- TypeScript parser check completed with no syntax/parse errors. Full type checking requires installing the project's npm dependencies.
- `package.json` is valid JSON.
- `setup.sh` passes shell syntax validation.
- No actual service-role key is included in the project.

## Remaining limitation

A full `npm install` + `npm run build` could not be completed in this environment because dependency installation timed out. Therefore this project is **not honestly certified as 100% bug-free** until the dependencies are installed and the production build is run locally or on CI/Vercel.
