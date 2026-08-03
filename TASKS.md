# EcoVisionary — Build Tasks

Work top to bottom. One task per loop iteration. Do not skip ahead.

## Phase 1 — Foundation
- [ ] 1. Define design tokens in tailwind.config + globals.css: color palette (greens/earth
      tones + one accent), font pairing (import via next/font), spacing scale. Add a
      /style-guide page that renders swatches, type scale, and button variants so we can
      eyeball it in the browser.
- [ ] 2. Build the root layout: header with logo + nav (Home, Garden & Greenhouse, Shop,
      Sponsor a Tree, Our Impact, Blog, Team, Get Involved, Contact), mobile hamburger
      menu, footer with social links + newsletter signup placeholder (no logic yet).
- [ ] 3. Build shared UI primitives on top of shadcn: Button, Card, Section wrapper,
      Container. Use these everywhere from here on instead of raw divs.

## Phase 2 — Static pages
- [ ] 4. Home page: hero section (headline, subhead, two CTAs to Shop and Sponsor),
      mission blurb, placeholder impact counter (static numbers for now), 3-card
      "how it works" section.
- [ ] 5. Garden & Greenhouse page: story section + responsive photo gallery grid
      (placeholder images from /public for now).
- [ ] 6. Team page: grid of team member cards (first name, role, photo placeholder,
      short bio) — pull from a local /src/data/team.ts array for now, not Sanity yet.
- [ ] 7. Get Involved page: volunteer/partner interest form (client component, form
      state only, submit handler logs to console for now — wired to email in a later task).
- [ ] 8. Contact / FAQ page: accordion FAQ (shadcn Accordion) + contact details.

## Phase 3 — Sanity CMS
- [ ] 9. Install and configure Sanity (embedded studio at /studio route). Define schemas:
      `plant` (name, description, price, image, availability, type: sale|sponsorship),
      `post` (blog), `sponsorshipTier` (name, amount, description, recurring boolean).
- [ ] 10. Wire Team page to pull from Sanity instead of local data (add `teamMember` schema).
- [ ] 11. Build Blog listing + individual post page, pulling from Sanity.
- [ ] 12. Replace Garden & Greenhouse gallery placeholder images with a Sanity-managed
      gallery schema.

## Phase 4 — Commerce (WaafiPay)
- [ ] 13. Build /src/lib/payments/waafipay.ts client: functions to create an HPP
      purchase request and to verify webhook payloads. Use env vars from .env.local.
      Define a generic PaymentProvider interface this implements.
- [ ] 14. Create Supabase `orders` table (id, type: purchase|sponsorship, item_ref,
      amount, currency, status, created_at) and `impact_counter` table. Add
      /src/lib/supabase.ts client.
- [ ] 15. Build Shop page: grid of plants/trees for sale from Sanity, each with a
      "Buy" button.
- [ ] 16. Build Sponsor a Tree page: sponsorship tiers from Sanity, each with a
      "Sponsor" button, clear copy that this is a one-time contribution renewed by
      email reminder (not auto-recurring).
- [ ] 17. Build POST /api/checkout/create route: accepts item type + id, creates a
      pending Supabase order, calls WaafiPay HPP_PURCHASE, returns the hppUrl.
      Wire Buy/Sponsor buttons to call this and redirect.
- [ ] 18. Build success and failure pages at /checkout/success and /checkout/failure.
- [ ] 19. Build POST /api/webhooks/waafipay route: verifies the callback, updates the
      matching Supabase order to completed/failed, increments impact_counter on success.
- [ ] 20. Wire Resend: send a confirmation email on successful order via the webhook
      route. Wire the Get Involved form (task 7) to send via Resend too.
- [ ] 21. Replace the static Home page impact counter (task 4) with a live value read
      from Supabase.

## Phase 5 — Polish
- [ ] 22. SEO pass: metadata per page, OpenGraph image, sitemap.xml, robots.txt.
- [ ] 23. Accessibility pass: check color contrast, alt text on all images, keyboard
      navigation through nav + forms.
- [ ] 24. Responsive QA pass across all pages at 375px / 768px / 1280px, fix any
      breakage found.

## Phase 6 — Deploy
- [ ] 25. Add all env vars to Vercel project settings. Deploy to a preview URL and
      smoke-test the full purchase and sponsorship flows in WaafiPay sandbox mode.
- [ ] 26. Point ecovisionary.so DNS at Vercel (A/CNAME per Vercel's domain settings
      instructions) and verify the domain in the Vercel dashboard.
