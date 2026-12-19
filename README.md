# BAGGATE

BAGGATE is a frontend-only fashion storefront built as a Quickeee Engineering Assignment. It demonstrates a complete shopping journey: browse products, choose a variant, manage a bag, apply a coupon, complete a simulated checkout, and view an order confirmation.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create and run the production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Design and implementation decisions

- **Fashion editorial direction:** BAGGATE uses a warm, high-contrast editorial look with Playfair Display, large typography, a vermilion accent, and fashion photography. The product grid keeps clothing categories grouped so the catalogue is easier to scan.
- **Five connected screens:** the catalogue is at `/`, product variant selection at `/selection/[productId]`, the bag at `/bag`, coupons at `/coupons`, simulated payment at `/checkout`, and the confirmation at `/success`.
- **Frontend-only by design:** products, coupons, addresses, and payments are mock data and browser-side interactions. Checkout never calls a real payment provider and card details/CVV are not persisted.
- **Separation of concerns:** catalogue data lives in `data/`, shared price calculations in `lib/pricing.ts`, persistent bag/order state in `store/`, and reusable UI in `components/`. App Router pages compose those pieces.
- **Motion and accessibility:** GSAP is used for selected transitions. Controls are native where practical, with labels and reduced-motion styling considered in the UI.

## Shopping rules and assumptions

- Money is represented as integer paise for calculations and formatted as Indian rupees for display.
- Percentage coupon calculations round down to the nearest paise. Flat and percentage discounts cannot exceed the eligible merchandise subtotal; percentage coupons also obey their configured cap.
- One coupon may be applied at a time. Coupon eligibility is checked against the merchandise subtotal and the coupon's fixed expiry date.
- Delivery costs ₹49 when the merchandise subtotal is ₹999 or less, and is free when it is above ₹999. The threshold is calculated before coupon discount. The `FREESHIP` mock coupon also removes the delivery fee.
- Cash on delivery is offered only when the payable order amount is below ₹5,000. All payment methods are simulated.
- Bag and order snapshots use Zustand persistence in the browser. Payment card number and CVV are kept in transient form state only.

## Image optimization

Product and hero images are served as WebP from `public/optimized`. Sharp converts source PNGs to WebP, limits their longest dimension to 1600px without enlarging smaller images, and uses quality 82. The 37 project images were reduced from approximately **82.97 MB to 4.13 MB** (about 95% smaller).

Sharp is a development dependency. To optimize new PNG assets:

1. Put the original PNG files in `public/assets` (subfolders are supported).
2. Run `npm run images:optimize`.
3. Point product or page data to the corresponding path under `/optimized`, using the same subfolder and filename with a `.webp` extension.
4. Check the images in the app and run lint/build before removing source files.

The script writes optimized files to `public/optimized` and can be run again to overwrite outputs. Keep a separate backup of original photography if you need the full-resolution source files; WebP conversion is lossy.

## Project structure

```text
app/                 Route pages and global styles
components/          Shared layout, hero, product, and UI components
data/                Mock product and coupon data
lib/                 Shared pricing helpers
store/               Zustand bag and order state
public/optimized/    WebP images used by the app
public/assets/       Incoming source images for optimization
scripts/             Sharp image optimization script
```

## Stack

- Next.js 16 App Router, React 19, and TypeScript
- Zustand for browser-side shopping state
- GSAP for interface animation
- Sharp for image conversion
- CSS Modules and global CSS for styling

## Current scope

The shopping flow and image optimization are implemented. Responsive layouts should still be reviewed at phone, tablet, and desktop widths, especially around 360px and 1440px. This project has no backend, inventory service, account system, or real payment processing.
