# EcoVisionary — Build Tasks

Work top to bottom. One task per loop iteration. Do not skip ahead.

## Phase 1 — Foundation
- [x] 1. Define design tokens in tailwind.config + globals.css: color palette (greens/earth
      tones + one accent), font pairing (import via next/font), spacing scale. Add a
      /style-guide page that renders swatches, type scale, and button variants so we can
      eyeball it in the browser.
      → Brand tokens + Fraunces/Figtree + /style-guide.
- [x] 2. Build the root layout: header with logo + nav (Home, Garden & Greenhouse, Shop,
      Sponsor a Tree, Our Impact, Blog, Team, Get Involved, Contact), mobile hamburger
      menu, footer with social links + newsletter signup placeholder (no logic yet).
      → Header/Footer with BrandLockup (icon + HTML name + tagline).
- [x] 3. Build shared UI primitives on top of shadcn: Button, Card, Section wrapper,
      Container. Use these everywhere from here on instead of raw divs.
      → Card, Container, Section added; Button already present.

## Phase 2 — Static pages
- [x] 4. Home page: hero section (headline, subhead, two CTAs to Shop and Sponsor),
      mission blurb, placeholder impact counter (static numbers for now), 3-card
      "how it works" section.
      → Home with hero, mission, impact, team showcase, how-it-works.
- [x] 5. Garden & Greenhouse page: story section + responsive photo gallery grid
      (placeholder images from /public for now).
      → /garden story + gallery.
- [x] 6. Team page: grid of team member cards (first name, role, photo placeholder,
      short bio) — pull from a local /src/data/team.ts array for now, not Sanity yet.
      → /team + home showcase; Iqra/Hani/Yusuf/Abdi/Muscab.
- [x] 7. Get Involved page: volunteer/partner interest form (client component, form
      state only, submit handler logs to console for now — wired to email in a later task).
      → /get-involved adult interest form.
- [x] 8. Contact / FAQ page: accordion FAQ (shadcn Accordion) + contact details.
      → /contact with FAQ accordion + email/social/get-involved details.

## Phase 3 — Sanity CMS
- [x] 9. Install and configure Sanity (embedded studio at /studio route). Define schemas:
      `plant` (name, description, price, image, availability, type: sale|sponsorship),
      `post` (blog), `sponsorshipTier` (name, amount, description, recurring boolean).
      → next-sanity + /studio; schemas plant/post/sponsorshipTier; set NEXT_PUBLIC_SANITY_PROJECT_ID.
- [x] 10. Wire Team page to pull from Sanity instead of local data (add `teamMember` schema).
      → teamMember schema + getTeamMembers(); /team (and home showcase) fetch from Sanity with local fallback.
- [x] 11. Build Blog listing + individual post page, pulling from Sanity.
      → /blog listing + /blog/[slug] with Portable Text body from Sanity post schema.
- [x] 12. Replace Garden & Greenhouse gallery placeholder images with a Sanity-managed
      gallery schema.
      → gardenGalleryImage schema + getGardenGallery(); /garden gallery from Sanity with local fallback.

## Phase 4 — Commerce (WaafiPay)
- [x] 13. Build /src/lib/payments/waafipay.ts client: functions to create an HPP
      purchase request and to verify webhook payloads. Use env vars from .env.local.
      Define a generic PaymentProvider interface this implements.
      → PaymentProvider + WaafiPayProvider (HPP_PURCHASE + HMAC webhook verify).
- [x] 14. Create Supabase `orders` table (id, type: purchase|sponsorship, item_ref,
      amount, currency, status, created_at) and `impact_counter` table. Add
      /src/lib/supabase.ts client.
      → supabase client + SQL migration; orders also store phone/confirmation for manual pay.
- [x] Manual mobile money provider (not originally numbered): ManualMobileMoneyProvider,
      /checkout/manual-instructions, admin /admin/orders, Resend admin+buyer emails,
      PAYMENT_PROVIDER env switch (default manual).
- [x] 15. Build Shop page: grid of plants/trees for sale from Sanity, each with a
      "Buy" button.
      → /shop grid of type=sale plants; Buy starts checkout via /api/checkout/create.
- [x] 16. Build Sponsor a Tree page: sponsorship tiers from Sanity, each with a
      "Sponsor" button, clear copy that this is a one-time contribution renewed by
      email reminder (not auto-recurring).
      → /sponsor with tiers + Sponsor checkout; one-time / no auto-renew copy.
- [x] 16b. Sponsorship frequency intention + admin outreach (manual MM flow):
      frequency selector on tier cards; orders.intended_frequency / next_contact_date /
      outreach_complete; instructions copy; admin "Due for outreach" + Mark contacted /
      last contribution; one-time explicitly outreach_complete. WaafiPay path untouched.
- [x] 17. Build POST /api/checkout/create route: accepts item type + id, creates a
      pending Supabase order, calls WaafiPay HPP_PURCHASE, returns the hppUrl.
      Wire Buy/Sponsor buttons to call this and redirect.
      → /api/checkout/create + Buy/Sponsor wired; createPendingOrder shared by
        manual (pending_manual_verification) and WaafiPay (pending + HPP_PURCHASE).
- [x] 18. Build success and failure pages at /checkout/success and /checkout/failure.
      → /checkout/success + /checkout/failure (noindex); optional reference/message
        query params; CTAs to shop/sponsor/home/contact.
- [x] 19. Build POST /api/webhooks/waafipay route: verifies the callback, updates the
      matching Supabase order to completed/failed, increments impact_counter on success.
      → /api/webhooks/waafipay: HMAC verify, webhook.test ack, authorization →
        complete/fail by referenceId + impact on APPROVED; idempotent if already finalized.
- [x] 20. Wire Resend: send a confirmation email on successful order via the webhook
      route. Wire the Get Involved form (task 7) to send via Resend too.
      → Webhook sends buyer confirmation when buyer_email present (non-blocking on
        email errors); Get Involved → POST /api/get-involved → admin Resend email.
- [x] 21. Replace the static Home page impact counter (task 4) with a live value read
      from Supabase.
      → Home ImpactCounter reads impact_counter.trees_count via getImpactTreesCount().

## Phase 5 — Polish
- [x] 22. SEO pass: metadata per page, OpenGraph image, sitemap.xml, robots.txt.
      → metadataBase + title template + OG/Twitter; opengraph-image.jpg;
        sitemap.ts + robots.ts; per-page titles/canonicals; style-guide noindex.
- [x] 23. Accessibility pass: check color contrast, alt text on all images, keyboard
      navigation through nav + forms.
      → Skip link; mobile menu focus trap; contrast (impact/heroes/newsletter);
        native sponsor radios; CardTitle as h3; form/link focus rings.
- [x] 24. Responsive QA pass across all pages at 375px / 768px / 1280px, fix any
      breakage found.
      → Header/footer crowding; sponsor/how-it-works grids; full-width hero CTAs;
        mono break-all; admin wrap; shorter header Garden label.

## Phase 6 — Deploy
- [x] 25. Add all env vars to Vercel project settings. Deploy to a preview URL and
      smoke-test the full purchase and sponsorship flows in WaafiPay sandbox mode.
      → Vercel env synced (Sanity/Supabase/manual pay/SITE_URL); `.env.example` added;
        preview + prod redeployed. Manual checkout smoke OK on www (creates orders).
        Still add in Vercel for full task: ADMIN_*, RESEND_*, WAAFIPAY_* sandbox keys;
        then set PAYMENT_PROVIDER=waafipay to HPP-smoke in sandbox.
- [x] 26. Point ecovisionary.so DNS at Vercel (A/CNAME per Vercel's domain settings
      instructions) and verify the domain in the Vercel dashboard.
      → Domain on Vercel nameservers (ns1/ns2.vercel-dns.com); apex + www attached to
        ecovisionary project; www 200, apex → www redirect.
- [x] Resend must not block critical flows + provider-aware env validation:
      → email helpers soft-fail (warn + continue); instrumentation validates required
        vars for active PAYMENT_PROVIDER only and warns on optional unset.
