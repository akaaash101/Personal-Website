# akaashsaini.com

## Local setup
Needs Node.js (LTS).

    npm install
    npm run dev

## Editing content
Change `content.ts`. The case study text is in `app/projects/gradestack/page.tsx`.

## Build
    npm run build

The static site is written to `out/`.

## Deploy (AWS Amplify Hosting)
1. In the Amplify console, create an app from this GitHub repo and the `main` branch.
2. Check that the build settings come from `amplify.yml` (output folder `out`).
3. Deploy, then test the `amplifyapp.com` address before touching the domain.

## Domain (Route 53)
The domain currently points at the old CloudFront distribution. A domain name can only be attached to one distribution,
so remove `akaashsaini.com` and `www.akaashsaini.com` from the old one before adding them under
Amplify, Hosting, Custom domains. Expect some downtime, and keep the old bucket until the new site works.
