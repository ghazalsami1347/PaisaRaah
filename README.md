# PaisaRaah

PaisaRaah is a bilingual personal loan enquiry campaign for Indian consumers. The campaign uses violet and marigold poster layouts, an original rupee illustration, campaign photography and a three-step enquiry. An estimate is available through the reducing-balance EMI calculator.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The English homepage is at / and the Hindi homepage is at /hi/. The development form uses a mock adapter and shows a clearly marked simulation result. Use sample information. The mock adapter sends nothing and clears the form after completion. Language preference is the only first-party value saved in local storage.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

Preview serves the production build. Real enquiry intake is closed by default in that build. Use the development server to exercise the mock flow.

## Connect Google Sheets

Follow the [Apps Script setup](integrations/google-apps-script/README.md). Create a private Sheet, run the header setup, and deploy Code.gs as a web app that executes as the owner and accepts anonymous submissions. Set the approved website origin and its base path. The current public /exec URL is set in src/config/site.ts. If you deploy a different web app, set VITE_APPS_SCRIPT_URL to its /exec URL and rebuild. Keep Sheet access restricted to authorised staff.

Copy .env.example to .env.local for a local build. On GitHub, use **Settings › Secrets and variables › Actions › Variables** to configure the corresponding values. These values are public build configuration. Keep the spreadsheet ID and the HMAC secret in Apps Script properties.

## Before opening enquiries

- Confirm the legal operator, authority to use the supplied contact address, monitored privacy inbox, recipients and applicable retention. The public preview uses the contact details in src/config/site.ts. Configure VITE_BUSINESS_ADDRESS and VITE_PRIVACY_EMAIL explicitly for live intake. Review and finalise both languages of the Privacy Policy, Terms, Loan Disclosures and Contact pages. Establish a way to handle correction, deletion and withdrawal requests and apply the retention policy across Sheets, backups and communications.
- Have the operator and, where applicable, the regulated lender confirm the rules for its role, claims, data sharing and contact channels. Review the [RBI Digital Lending Directions](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12848), any applicable consolidated or institution-specific directions, [MeitY’s DPDP Rules materials](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa), the [TRAI commercial communications amendments](https://www.trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf) and the [ASCI Code](https://www.ascionline.in/the-asci-code/). Contact consent here covers this enquiry. Confirm any additional consent registration or telecom requirements before outreach.
- The RBI storage provisions can require India-based storage in covered arrangements. Establish whether the website is part of one and verify the actual storage and processing locations for the proposed Google services and operational copies. Keep collection closed if the arrangement does not meet the applicable requirements.
- Verify any numerical offer before editing the central offer configuration in src/config/site.ts. This configuration covers annual rate, APR, amount range, tenure, and localised fees, eligibility and conditions. Keep the disclosure text with any number. The calculator’s starting values are adjustable examples and do not change with campaign offers.
- Set COLLECTION_APPROVED to true in Apps Script and VITE_COLLECTION_APPROVED to true in the production build only after sign-off. The frontend also checks the Apps Script URL format, final HTTPS site URL, verified operator and address, privacy email, recipients and retention period.
- Run the staging smoke test in the Apps Script guide. To close intake immediately, turn off the server’s COLLECTION_APPROVED flag, then rebuild with the frontend flag turned off.

## Deploy to GitHub Pages

1. Put the contents of this project in the root of a GitHub repository with main as its default branch. Commit package-lock.json along with the source.
2. In **Settings › Pages**, choose **GitHub Actions** as the source. Set the Actions variables above as required. You can deploy a closed-intake preview while verifying your business configuration.
3. Push to main or run **Verify and deploy PaisaRaah** from Actions. The workflow runs the type check, lint, tests and static build, then uploads and deploys dist. Pull requests run the checks without publishing.
4. Open the Pages URL over HTTPS and refresh the English and Hindi legal pages directly. For a site like https://org.github.io/paisaraah/, set Apps Script SITE_ORIGIN to https://org.github.io and SITE_BASE_PATH to /paisaraah/. For organisation Pages at https://org.github.io/, use /. The same approach supports a custom domain. Configure it in Pages, update VITE_SITE_URL and the script’s allowlist, and enable HTTPS.
5. Leave VITE_SITE_URL unset in the Actions variables to use GitHub Pages’ configured base URL. Set it explicitly if building outside Actions or overriding metadata. Update Search Console with the built sitemap after going live.

The build writes physical HTML files for both homepages, eight legal/contact pages and six guides. All assets and links are relative to the compiled page depth, so refresh works on GitHub Pages without redirects or a server runtime. The build emits canonical, hreflang, social and sitemap URLs when VITE_SITE_URL is set. On repository Pages, the main origin’s robots policy governs the project subdirectory. Submit the project sitemap directly if you do not control root robots.txt. The three guide topics cover personal loan enquiries, EMI calculation and loan interest rates, APR and fees. Each has its own title, description, visible breadcrumb and links to related topics. Canonical URLs, localized alternatives and breadcrumb structured data use the actual Pages URL. After publishing, submit the sitemap in the matching Search Console property and inspect representative English and Hindi URLs. Search indexing and rankings depend on the live site. To add a guide, add a route and both translations, then link the guide where it helps visitors.

## Optional analytics

Set VITE_GA_MEASUREMENT_ID and VITE_ANALYTICS_OPT_IN_ENABLED only after verifying the privacy and consent setup. Visitors choose analytics explicitly in the footer on each document load. Use a dedicated web stream, disable Enhanced Measurement and any automatic collection settings that could capture form activity or unfiltered URLs, and test the actual outbound requests before enabling. The site sends a cleaned page path and predefined interaction data. Enquiry values and campaign parameter values are excluded from GA4 events. Attribution is sent only to the Sheet when a visitor submits with contact consent. Abandonment is best effort on page exit.

## Artwork and assets

The campaign uses an original generated raster brand mark and favicon, a portrait with a sculpted rupee, a percentage illustration and a confirmation stamp. The home renovation, education and wedding photography is delivered locally in responsive WebP variants. Social graphics use the campaign portrait in both languages. Fontsource supplies the local typefaces. Their licences are included in public/assets/fonts. English pages use a separate lightweight Devanagari font subset for the Hindi switch and campaign line.
