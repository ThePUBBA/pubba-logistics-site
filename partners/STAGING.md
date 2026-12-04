# Recruiting staging integration

The existing Netlify site is `pubbalogistics`
(`343b5767-cbeb-42a6-9c4d-f77b9dbfde5e`). Verified API settings on
2026-12-04: production branch `main`, allowed branch deployments only `staging`,
and `skip_prs: true`. No branch custom domain is configured. Its staging branch
address is `https://staging--pubbalogistics.netlify.app/partners/`.

The branch address is configured, not evidence of a deployed recruiting build.
This revision must receive explicit deployment approval before publication.
PR #10 stays draft and unmerged; retain `[skip netlify]` in its title and commits.
Do not push this work to `staging` or trigger a build before approval.

Applicant links enable only on that exact HTTPS hostname and on localhost or
127.0.0.1. Hosted links target `https://pubba-os-demo.vercel.app`; local links
retain `http://localhost:3000`. All production and arbitrary preview hosts fail
closed. This client-side marketing gate is not authorization; the applicant app
and backend must enforce staging identity and relationship permissions.

Validation: `node --test tests/partner-page.test.mjs` and `git diff --check`.
Tests preserve quote forms, scripts, confirmation content and analytics, exercise
both permitted origins, and deny production, preview, lookalike and HTTP staging
hosts. No backend, Auth, DNS, production deployment or paid service is changed.
