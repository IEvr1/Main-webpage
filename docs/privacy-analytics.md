# Privacy and analytics (NexAIpla main site)

## What we use

- **[Vercel Web Analytics](https://vercel.com/docs/analytics)** on all public pages via `@vercel/analytics`. Page views are collected automatically when the analytics component is mounted.
- **Custom server events** (for example `lead_submitted`, `consultation_requested`) are sent from `/api/contact` after a contact email is delivered successfully. No Google Analytics 4 (GA4) or `gtag.js` is loaded on this site.

## Marketing attribution cookie (`mkt_cid`)

On first visit, if the URL includes UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) or a cross-domain `mkt_cid` query parameter, we store a compact campaign id in a first-party cookie named `mkt_cid` (90-day lifetime, `SameSite=Lax`, site-wide path).

- UTMs alone do not identify a person; the cookie is used only to attach campaign context to optional custom events when someone submits a form.
- If there are no UTMs and no `mkt_cid` in the URL, we do **not** set the cookie and do not infer “direct” campaign attribution.

## GDPR / ePrivacy note

Vercel Analytics is designed to be privacy-friendly (no third-party advertising cookies from this integration). The `mkt_cid` cookie is a first-party marketing attribution aid. If you operate this site in the EU/EEA, align cookie/consent messaging on your privacy policy with your legal review—especially if you later add non-essential tracking beyond Vercel Analytics and `mkt_cid`.

## Configuration

- No `VITE_GA_MEASUREMENT_ID` or other GA environment variables are required.
- Enable **Web Analytics** for the Vercel project in the Vercel dashboard so events and page views are recorded.