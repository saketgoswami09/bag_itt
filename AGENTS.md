# Quickeee Engineering Assignment

## Goal

Build a polished, frontend-only shopping flow with five screens for Saket Giri Goswami's original online store. Complete the assignment within five days of receipt. Treat the supplied Quickeee Engineering Assignment PDF as the source of truth when available.

## Working approach

- Inspect the repository before changing files and preserve existing work.
- Finish required features before optional enhancements.
- Keep code readable enough for Saket to explain in a review call.
- Choose an original store concept and a coherent visual system for typography, colour, spacing, and motion. No concept has been confirmed yet; propose one or ask when a product decision depends on it.
- AI tools are permitted. Avoid generic dashboard styling and copied interfaces.
- This is a frontend-only project: use mock product data and simulated payments. Do not add a backend, connect a real payment gateway, or collect or persist real card details.
- Keep components, data, state, validation, and pricing logic separated where practical.
- Make incremental, meaningful Git commits only when asked. Never fabricate history. Publish the repository or deployment only with user authorization.
- Prefer the dependencies already installed. Add a dependency only when needed for a requested feature and explain the reason.

## Technology

The repository uses Next.js, TypeScript, Tailwind CSS, Zustand, React Hook Form, Zod, and GSAP. Zustand persistence is available through its built-in `persist` middleware. Use GSAP skills available in the repository when relevant. Keep React components server-rendered by default; use client components only for interactive state, forms, browser APIs, or animation.

## Required screens

### 1. Product listing

- Include at least 12 products. Show image, brand, name, selling price, struck-through MRP, and discount percentage.
- Support sorting by price in both directions and by discount.
- Include at least one category, variant, or price filter.
- Require a variant choice when adding a product, using controls appropriate to the store.
- Show a live bag item count in the header.
- Implement loading and empty states.

### 2. Bag

- Show item image, name, variant, price, quantity stepper, and removal control.
- Allow variants to be changed in the bag.
- Show total MRP, product discount, coupon discount, delivery fee, and amount payable.
- Delivery is free above ₹999 and ₹49 otherwise. Show the additional spend needed for free delivery.
- Provide access to coupons. Show the applied coupon and allow removal.
- Include an empty state with a route back to shopping.

### 3. Coupons

- Include at least five coupons with code, title, description, minimum order, and expiry.
- Include flat discounts and capped percentage discounts.
- Split coupons into Available and Unavailable. Explain each unavailable coupon, including any amount needed to unlock it.
- Allow only one active coupon. Applying one returns to the bag with updated totals.
- Support manual code entry with clear validation errors.

### 4. Checkout and payment

- Display a mock saved delivery address and allow changing it or adding another address.
- Keep the order summary and final amount visible using a sticky mobile summary and desktop side panel.
- UPI includes Google Pay, PhonePe, and Paytm options plus UPI ID entry with format validation.
- Card includes number formatting in groups of four, MM/YY expiry, CVV, and cardholder name. Detect Visa, Mastercard, and RuPay.
- Net banking includes popular bank quick picks and a full mock bank list.
- Cash on delivery is available only for orders under ₹5,000.
- The Pay button displays the exact amount and remains disabled until the selected method is valid.
- Show processing feedback and block duplicate submissions.
- Clearly identify the payment experience as a demo and use synthetic payment values.

### 5. Success

- Provide a clear confirmation with a tasteful animation.
- Display order ID, amount paid, payment method, date and time.
- Include purchased items and an estimated delivery date.
- Continue shopping clears the bag and returns to the catalogue.
- Preserve an order snapshot so the confirmation remains consistent after bag changes.

## Shared behaviour and pricing

- Keep bag contents, coupon eligibility, and totals synchronized across screens.
- Persist the bag through refreshes. Never persist card numbers or CVVs.
- Format money in Indian rupees with Indian digit grouping, such as ₹1,299 and ₹12,499.
- Use integer paise internally and one shared pricing function. Explicitly define discount rounding.
- The delivery-threshold calculation basis is unspecified. Choose and document whether it uses the subtotal before or after coupon discount.
- Treat “above ₹999” and “under ₹5,000” literally unless clarified. Cover exact boundaries in verification.
- Revalidate coupons whenever quantities or variants change and explain when an applied coupon becomes ineligible.
- Prevent negative quantities, negative payable totals, and discounts exceeding eligible merchandise value.
- Merge identical product and variant entries consistently, including after variant changes.
- Guard checkout and payment when the bag is empty.
- Use a fixed mock coupon dataset with explicit expiry dates and verify expiry behaviour.
- Include “Made with ❤️ by Saket Giri Goswami” at the bottom of every screen, visible without obscuring content or controls.

## Responsive design and accessibility

- Support layouts from 360px phones to 1440px desktops.
- Provide labels, visible keyboard focus, suitable tap targets, and sufficient contrast.
- Make dialogs and variant selectors keyboard accessible with correct focus handling.
- Announce important errors and state changes accessibly.
- Respect reduced-motion preferences.

## Verification

- Verify shared pricing and coupon rules, including percentage caps, minimum orders, expiry, rounding, and threshold boundaries.
- Verify refresh persistence, variant merging, quantity changes, coupon removal, and empty states.
- Verify all payment methods, invalid fields, COD eligibility, and repeated Pay clicks.
- Exercise the full listing-to-success flow at mobile and desktop sizes and with a keyboard.
- Run the project's lint, type checks, relevant tests, and production build when implementation work is requested. Report actual results and unresolved issues honestly; never claim checks were run when they were not.

## Optional enhancements

Only after required features work, consider search, wishlist, skeletons, image hover, removal undo, savings highlight, best-offer recommendation, expandable coupon terms, code copying, delivery slots, last-used payment method, a mock failure and retry path, or a downloadable receipt. Saved-card displays must use synthetic masked values.

## Delivery plan

1. Establish the store concept, visual system, data model, and product listing.
2. Build the bag, shared pricing logic, and persistence.
3. Add coupons, address editing, and payment validation.
4. Complete success, responsive layouts, accessibility, and functional checks.
5. Polish, prepare submission materials, and verify the deployed build only when deployment is authorized.

## Submission checklist

- Public GitHub repository with incremental commits.
- Working deployed web URL, or a running-app video for a mobile-only build.
- A 1–2 minute recording covering the complete flow.
- Screenshots of all five screens, on mobile and desktop for a responsive build.
- Short write-up covering design direction, decisions, trade-offs, and improvements with more time.
- README with setup steps, stack choice, demo payment instructions, and documented pricing assumptions.
- Reply to the original assignment message within five days. Sending this reply requires explicit user authorization.

## Review priorities

UI and visual craft account for 30%, functionality and edge cases 25%, code quality 20%, thought process, README, and Git history 15%, and responsiveness and accessibility 10%.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
