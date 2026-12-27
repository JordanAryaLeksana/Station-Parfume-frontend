# Station Parfume · Frontend

Built by Jordan, aiming to make my mom happy.

This is the online shop of **Station Parfume**, a perfume blending atelier in Karawang. Buyers pick a scent, a size (20, 30, or 50 ml), and a blend: _murni_ (pure perfume oil) or _campur_ (perfume oil mixed with solvent). Each bottle is blended after the order is paid.

- Product context: [`PRODUCT.md`](PRODUCT.md)
- Visual design system: [`DESIGN.md`](DESIGN.md), with token and component data in `.impeccable/design.json`
- The backend is a separate Go API in the `Station-parfume-backend` repository. Its contract is `api/openapi.yaml` in that repository, also served at `http://localhost:8080/docs` while the backend runs.

## Stack

- Next.js 16 (App Router, Turbopack) and React 19
- TypeScript, Tailwind CSS 4, shadcn/ui
- TanStack Query for server state, Axios for HTTP
- React Hook Form and Zod for forms
- Zustand for client state
- Storybook for the component guide

## Requirements

- Node.js 22.18 or newer
- npm
- The Station Parfume backend running locally (see that repository for database setup)

## Getting started

1. Start the backend first (its default address is `http://localhost:8080`). In the backend folder:

   ```bash
   docker compose up -d                  # PostgreSQL on 5433, Redis on 6380
   go run ./cmd/migrate up && go run ./seed
   go run .                              # the API; keep it running
   ```

   The seed is an upsert, so running it again is safe. In the backend `.env`, `CORS_ALLOWED_ORIGINS` must list the address this app runs on, e.g. `http://localhost:3000,http://localhost:3001` (Next.js moves to 3001 when 3000 is taken). The catalog pages fetch on the server and don't need CORS, but the bag and sign-in do.

2. Install dependencies and create the local env file:

   ```bash
   npm install
   cp .env.example .env.local
   ```

3. Fill in `.env.local` (see Environment below), then start the dev server:

   ```bash
   npm run dev
   ```

Open `http://localhost:3000` (or the port `npm run dev` prints). `npm run storybook` opens the guide to the components and patterns.

## Environment

| Variable                      | Purpose                                                                                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL`    | Base URL of the backend API, without a trailing slash, e.g. `http://localhost:8080/api/v1`                                                                                                  |
| `NEXT_PUBLIC_CLIENT_CODE`     | Keep empty. The Station Parfume backend does not allow the `X-Client-Code` header in CORS, so setting it breaks every request                                                               |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | The shop's WhatsApp number in international format without `+` or spaces, e.g. `6281234567890`. Empty hides the WhatsApp buttons                                                            |
| `NEXT_PUBLIC_SITE_URL`        | This site's public address, without a trailing slash, e.g. `https://www.example.com`. Used in canonical links and the sitemap                                                               |
| `API_INTERNAL_BASE_URL`       | Optional, server only. The backend's address as this app's server reaches it, e.g. `http://api:8080/api/v1` in the deploy stack. Empty means the server uses `NEXT_PUBLIC_API_BASE_URL` too |

Variables are checked in `src/lib/env.ts`. A wrong value stops the build with a message that names the variable. Restart `npm run dev` after changing `.env.local`.

Set `NEXT_PUBLIC_SITE_URL` in production. Without it, canonical links, the sitemap, `robots.txt`, and link preview images point to `http://localhost:3000`.

## Scripts

| Command                   | What it does                                            |
| ------------------------- | ------------------------------------------------------- |
| `npm run dev`             | Start the dev server                                    |
| `npm run build`           | Production build                                        |
| `npm run lint`            | ESLint                                                  |
| `npm run typecheck`       | Generate route types, then run TypeScript               |
| `npm run format`          | Format with Prettier                                    |
| `npm run format:check`    | Check formatting                                        |
| `npm run test:auth`       | Check sign in against a mock backend (stop `dev` first) |
| `npm run storybook`       | Open the component guide on port 6006                   |
| `npm run build-storybook` | Build the guide into `storybook-static`                 |

CI runs every check and both builds on every push to `main` and on pull requests (`.github/workflows/ci.yml`).

## Structure

```
src/app                 routes, layouts, and page composition: the shop in src/app/(toko), the staff pages in src/app/admin
src/features/<feature>  feature logic and components (auth, cart, catalog, home, info, order, staff-accounts, staff-orders, staff-overview, staff-products, staff-stock)
src/components/ui       UI primitives (shadcn/ui), each with its stories
src/components/shared   shared UI compositions, each with its stories
src/lib                 shared infrastructure (Axios, query client, env, fonts, WhatsApp link, site address)
docs                    guides shown in Storybook, with their live examples
.storybook              Storybook configuration
.impeccable             design system data used by the impeccable skill
scripts/auth-check      mock backend and checks behind `npm run test:auth`
scripts/product-photos  cuts the owner's product posters into the images in public/products
public/products         product photos: poster/<slug>.jpg, <poster>-scene.jpg and <poster>-detail.jpg
```

## Roadmap

The storefront is built in six stages:

1. **Foundation**: identity, fonts and colors, light and dark modes, PRODUCT.md and DESIGN.md, and the site shell (header, footer, WhatsApp button). _Done._
2. **Catalog**: home page, `/koleksi` with filters (aroma, grade, category, search), and `/produk/[slug]` with scent, size, and blend choices. _Done._
3. **Account and bag**: sign in and sign up, the bag at `/tas`, and the account page at `/akun`. Buyers sign in before using the bag. _Done._
4. **Checkout and orders**: `/checkout` with the delivery choice, DOKU payment, the payment result at `/pembayaran`, the buyer's orders at `/pesanan`, and the staff orders at `/admin/pesanan`. Shipping is free or paid to the courier, never through DOKU. _Done (see "Checkout and orders" below)._
5. **Info pages and SEO**: about, contact, FAQ, shipping, returns, terms, and privacy pages, plus the sitemap and metadata. _Done (see "Info pages and SEO" below). The texts are drafts until the owner has reviewed them._
6. **3D hero**: the Station bottle in Three.js, with a still-image fallback.

## Component guide

`npm run storybook` opens Storybook. It has two parts:

- **Guides** (`docs/*.mdx`): how to build a form, fetch data, share client state, and use the signed-in user. Live examples are in `docs/*.stories.tsx`.
- **Components**: one page per component in `src/components`, built from the `<name>.stories.tsx` file next to it.

A new component gets a stories file; copy `src/components/ui/button.stories.tsx`. Stories cover components that render from their props. Components that call the backend are checked in the running app, because Storybook has no backend.

Storybook runs on Vite, not on Next.js. It loads Tailwind through `@tailwindcss/vite` (`.storybook/main.ts`) and the fonts and global styles through `.storybook/preview.ts`, so both follow `src/lib/fonts.ts` and `src/app/globals.css`.

Tailwind's reset removes the numbers of ordered lists. `.storybook/docs.css` puts them back on the guide pages, and leaves the component previews alone.

## Product photos

The backend has no product images yet, so the site uses images made from the owner's posters, in `public/products`:

- `poster/<slug>.jpg`: one per perfume, square: the bottles on the tray, with the perfume's own name above them. Used on the product card, as the first gallery image, and as the link preview of the product page.
- `<poster>-scene.jpg`: the same photo without a name, one per poster. Used where a photo stands for many perfumes or is too small to read: the perfume lanes of the home page, the bag, and the picker of the home journey.
- `<poster>-detail.jpg`: square close-up of the bottles. Used for the card hover, in the gallery, and in the home hero.

Several perfumes share one poster, which keeps the name of its old group. `src/features/catalog/product-posters.json` says which poster each perfume uses. The site (`product-photos.ts`) and the script below both read it. A perfume that is not listed there, such as one added on the admin page, shows the scene and the close-up of one poster without a name (`STAND_IN_POSTER` in `product-photos.ts`). A general product without a photo shows the name of its category on a cream tile.

The cut deliberately stops above the poster's coloured name band and stays in the middle. On about half of the posters the edges and the band show another brand's bottle and an "Inspired by ..." caption, which the site writes in its own type instead (see below). The raw posters are not kept in this repository (`src/assets/gambar-parfum/` is ignored by git for the same reason).

`scripts/product-photos/make.py` makes all three kinds:

1. It removes the poster's own title, "STATION PERFUME" in the old spelling, by continuing the wall behind it.
2. It cuts the scene and the close-up.
3. It sets each perfume's name where the title was: Fraunces capitals, with "Station Parfume" under it, and "Exclusive" for that grade. The letters are dark on a light wall and cream on a blue one. DESIGN.md (Product card) has the sizes.

The name and the grade come from the backend's `seed/wangian.csv` (`group` and `grade`, found by `group_code`), so a poster always carries the name the product has there.

The owner's poster files are named after other brands, so the list of which file each poster comes from is kept out of git, in the backend's `seed/internal/poster.csv` (columns `poster,file`). Make the photos again when the owner sends new posters, a perfume is added, or a name changes:

1. Put new posters in `~/Documents/gambar-parfum` and add their rows to `poster.csv`.
2. Add new perfumes to `product-posters.json`.
3. Run the script:

```bash
python3 -I scripts/product-photos/make.py ../Station-parfume-backend/seed/internal/poster.csv ../Station-parfume-backend/seed/wangian.csv ~/Documents/gambar-parfum public/products
```

The script needs Python 3 with Pillow, Google Chrome as `google-chrome` (it draws the letters), and a connection, because the fonts come from Google Fonts, like the site's own (`src/lib/fonts.ts`). It stops when a name does not fit above the bottles, and it lists active perfumes that have no poster yet.

A perfume that was added on the admin page (`/admin/produk`) has no row in `wangian.csv`, so the script does not know its name. To give it a poster:

1. Add its row to `wangian.csv`, with `group_code` and `code` equal to the address of its page (`/produk/melati-putih` is `melati-putih`).
2. Seed the backend. The seeder takes the product over and says so; the backend's `seed/README.md` explains what that changes.
3. Add it to `product-posters.json`, run the script, and deploy.

Then check the images. Two things to know:

- `/public/products` is in `.gitignore`, so a new file needs `git add -f`.
- Next.js keeps its resized copy of an image for four hours, and with `next start` the browser keeps it for four hours too. After changing a file that keeps its name, delete `.next/cache/images` (and `.next/dev/cache/images` for `next dev`) and reload without the browser's cache to see the new one at once. On the live site a visitor can still see the old one for up to four hours.

Once photos are uploaded through the admin panel, the API returns `image_url`, and the site should prefer it over these files.

### General products

A general product (spray bottle, souvenir, car perfume, Arabian oil) has one photo of its own: `public/products/general/<slug>.jpg`, square, 800×800. `GENERAL_PHOTOS` in `product-photos.ts` lists the slugs that have one. It is used on the card, as the only gallery photo, in the bag, and as the link preview of the product page. There is no close-up, so the card does not change its photo on hover.

The sixteen files there now, one for every general product in the seed, are the cover photos of the shop's own Shopee listings, cut square around the product.

To add one: put the file in that folder and add the slug to `GENERAL_PHOTOS`. Like the other photos, a new file needs `git add -f`, and a slug listed without its file shows a broken image.

### "Inspired by" (since 7 Dec 2026)

The catalog is back on the old product names, which carry the name of the perfume a scent is inspired by, and the backend returns `inspired_by` again. The old names are an experiment; "Inspired by" stays for good (decided 10 Dec 2026). PRODUCT.md (Positioning, Brand Commitments) has the rule and the way back to the brand-free names.

- A perfume with `inspired_by` shows "Inspired by …" on a plate over its photo (`product-card.tsx`, `product-gallery.tsx`), as the first row of "Tentang wangi ini" (`product-info.tsx`), and in its page description. The site adds no "not the original" wording (PRODUCT.md, Positioning).
- The text comes from the `inspired_by` column of the backend's `seed/wangian.csv`. An empty cell shows nothing.
- `public/products/inspired/<name>.jpg` holds a photo of the other perfume for the plate, on the card and on the product page: portrait 2:3, at least 320×480. `INSPIRED_PHOTO_OF` in `product-photos.ts` says which products use which file. The 22 files there now are cut from the "Inspired" corner of the owner's posters.
- List a product only when the bottle in the photo is the perfume its text names, or when its text names the brand only. A plate must not show one perfume's bottle beside another perfume's name, so a perfume without a matching photo shows the text alone.
- To add one: put the file in that folder and add the product's slug to `INSPIRED_PHOTO_OF`. Use only photos the shop may publish. `/public/products` is in `.gitignore`, so a new file needs `git add -f`; a slug listed without its file shows a broken image.

### Shop bottle photos

A perfume can have a photo of the shop's own bottle with its name on the label: `public/products/botol/<slug>.jpg`, square, 800×800. `BOTTLE_PHOTOS` in `product-photos.ts` lists the slugs that have one. It is the second photo of the product page gallery, after the poster; the card, the bag and the link preview keep the poster.

The four files there now (Annasui Sweet Dream, Bvlgari Extream, Cuddle, Strawberry) come from the shop's own Shopee listings (11 Dec 2026). They are the only listings whose photo is that perfume's labelled bottle.

To add one:

1. Photograph the bottle on a plain, light background, with the label to the camera and room above and below the bottle. A square photo is best.
2. Run the script with the photo and the product's slug. It writes `public/products/botol/<slug>.jpg`:

   ```bash
   python3 -I scripts/product-photos/botol.py ~/Downloads/foto-botol.jpg melati-putih
   ```

   It turns the photo upright, cuts off white bars like those around a Shopee photo, and makes it square: a wide photo is cut in the middle, and a tall one gets its sides filled with a blurred copy of its own background, so the bottle is never cropped.

3. Add the slug to `BOTTLE_PHOTOS`, and add the file with `git add -f`.

## Data fetching

Each feature keeps its server communication in `src/features/<feature>/api.ts`. Every endpoint has a request function, query options (for queries), and a hook. Pages and components use the hook and do not import TanStack Query themselves.

The Data Fetching guide in Storybook (`docs/data-fetching.mdx`) shows a query and a mutation in full. `src/features/auth/api.ts` is the same pattern in running code.

## Checkout and orders

- `/checkout`: recipient, delivery choice (Wahana, J&T, JNE, Diantar toko, or Ambil di toko, filtered by province and city from `GET /shipping/options`), COD consent for J&T and JNE, and a note. Paying creates the order with `expected_total` and opens `/pesanan/SP…?bayar=1`.
- `/pesanan/[no]`: with `?bayar=1` it removes the parameter, calls `POST /orders/:id/pay` once and sends the buyer to DOKU. Back returns to the order without looping. Unpaid orders can be paid or cancelled here.
- `/pembayaran?order=SP…`: where DOKU sends the buyer back (the backend's `CHECKOUT_SUCCESS_URL`). It calls `POST /orders/:id/pay/check` once, then reloads the order every 3 seconds for 2 minutes. Paid orders get "Konfirmasi ke WhatsApp toko".
- `/admin/pesanan`: the staff orders ("Pesanan masuk") with tabs, search and the actions the server allows for the role (process, ship with tracking number, fix it, parcel returned, complete, cancel, refund, switch to pickup). From 1180px the list is a table, and an order shows its items and payments in a column beside the work.
- Order code lives in `src/features/order` (buyer) and `src/features/staff-orders` (staff). The report of stage 4, with every flow explained, is the "Laporan/Tahap 4" page in Storybook (`docs/tahap-4-pesanan.mdx`).

## Staff pages

- The staff pages have their own frame instead of the shop's header and footer (`src/app/admin/layout.tsx`): a side menu from 980px, a top bar and a bottom bar on phones (`src/features/auth/staff-nav.tsx`), and the page head with the title (`src/components/shared/staff-page.tsx`). The shop's pages get their header and footer from the `(toko)` route group (`src/app/(toko)/layout.tsx`, `src/app/shop-frame.tsx`); the addresses did not change.
- The areas and the roles that may open each are listed in `src/features/auth/roles.ts`: a new staff page is added there and then appears in the menu. The menu only hides; the backend decides what an account may do.
- Staff who sign in without a `next` page land on `/admin`, buyers on `/akun` (`useFinishLogin` in `src/features/auth/use-finish-login.ts`).
- An area with more than one page shows them as tabs under the title (`src/components/shared/page-tabs.tsx`). The list of tabs sits in the feature (`tabs.ts`).
- A table row that opens a page (orders, perfumes, items) keeps a real link on its first cell; a click anywhere else on the row follows it too, unless it hit another control, text is selected or a modifier key is held (`rowClickIgnored` in `src/lib/row-click.ts`).
- `/admin`: the overview ("Ringkasan") for every staff role. Code: `src/features/staff-overview`.
  - The numbers per step come from `GET /admin/orders/counts`, the five newest orders from the same request as the "Semua" tab of the order list. Both reload every minute.
  - For owner and admin, "Penjualan" reads `GET /admin/stats/sales?from&to`: per WIB day the paid orders (`orders`), the subtotal of the orders paid that day (`gross`), the refunds made that day (`refunds`) and `net`, which is `gross` minus `refunds`. Shipping is not in it. The page asks for twice the chosen range (7, 30 or 90 days, `salesRange` in `sales.ts`) so the sentence can compare it with the range before it; the backend accepts at most 366 days.
  - For owner and admin, "Stok menipis atau habis" reads the same requests as `/admin/stok` (items with 3 or fewer left, `LOW_STOCK` in `watch.ts`) and as `/admin/produk` (perfumes whose oil is marked out), so those pages open without a new wait.
- `/admin/pesanan`: see "Checkout and orders" above.
- `/admin/stok`: the stock of the general products (the ones with `track_stock`), for owner and admin. Code: `src/features/staff-stock`.
  - It reads `GET /admin/products`, then `GET /admin/products/:id` for each counted product, because only the detail carries the stock. With the 16 general products of the seed that is 17 requests per load.
  - A change is saved with `POST /admin/inventory/adjustments`: "Barang masuk" and "Barang keluar" send `mode: "add"` (the server counts from its own latest number), "Hitung ulang" sends `mode: "set"`.
  - The open item shows the last 20 entries of `GET /admin/inventory/movements`.
- `/admin/produk`: the perfumes, for owner and admin. Code: `src/features/staff-products`. Its second tab, `/admin/produk/barang`, is described after it.
  - It reads `GET /admin/products` for the list. Every perfume has its own page, `/admin/produk/[id]` (the product id, with `?wangi=` for the scent when a product has more than one), which reads the same list and `GET /admin/products/:id`, to show the price of every size.
  - "Tambah parfum" sends one `POST /admin/products` with `kind: "perfume"`, the category of the perfumes already in the list, the texts, `status` (`active`, or `draft` when "Tampilkan di website sekarang" is not ticked), and `scent` with the two rates.
    - The backend makes the product, its scent and every default size in both blends in one transaction, and builds the address from the name. A `409` means that address is taken; the form says so under the name.
    - The new perfume is put into the list where the backend sorts it (`sort_order`, then the name), without loading the list again.
    - Such a perfume has `seed_managed: false`. Only then does its page offer "Sembunyikan dari website" and "Tampilkan di website", which send `PATCH /admin/products/:id` with `status` `draft` or `active`. The backend's seeder writes the status of a perfume from its CSV file again at every seed, so those perfumes do not get the buttons.
  - "Tandai bibit habis" and "Bibit sudah ada lagi" send `PATCH /admin/scents/:id` with `out_of_stock`. The perfume stays in the catalog and on its page with "Stok habis", and the backend refuses it in the bag and at checkout.
  - The rates send the same request with `price_per_ml_murni` and `price_per_ml_campur`. "Ubah tarif banyak sekaligus" sends one request per ticked perfume, four at a time, and names the ones that failed so they can be saved again.
  - "Atur harga khusus" sends one `PATCH /admin/variants` with the sizes that changed. An emptied field sends `price: 0`, which removes the special price, so that size follows the rate again.
  - "Ubah harga botol" sends `PATCH /admin/sizes/:id` with `bottle_price`, one request per changed size, and reads the sizes from `GET /admin/sizes`.
  - "Ubah keterangan" sends `PATCH /admin/products/:id` with only the fields that changed: `name`, `description`, `inspired_by`, `note_primary`, `note_secondary`, `audience`, `occasions`. An emptied "Inspired by" or "Untuk" sends an empty string, which clears it.
    - The backend marks the product (`texts_edited_at`). From then on its seeder leaves those texts alone, unless it runs with `-timpa-teks`.
    - The slug stays, so the address of the page, its photos and its poster do not change with the name.
  - A perfume from the backend's `wangian.csv` that is a draft there (`aktif = tidak`) is not on the website, and filling in its rates does not publish it. Publishing it is still done through that file, not on this page.
  - "Hapus parfum", at the end of its page, sends `DELETE /admin/products/:id`. The backend archives the product and marks it (`removed_at`), so the seeder does not bring it back. The perfume leaves the list without a reload, the page says it was deleted, and the storefront cache is cleared when the perfume was on the website.
- `/admin/produk/barang`: the general products, for owner and admin. Same code folder.
  - It reads `GET /admin/products`, then `GET /admin/products/:id` for each general product that is not archived, because only the detail carries the choices and their prices. With the 16 general products of the seed that is 17 requests per load. Every item has its own page, `/admin/produk/barang/[id]`, which reads the same requests, so going back and forth costs no new wait.
  - "Simpan barang" sends one `PATCH /admin/variants` with the choices that changed: `price`, and `is_active` for "Dijual di website". An emptied price sends `price: 0`, which removes it. Then, when the name changed, `PATCH /admin/products/:id`.
  - The choices go first. When the name then fails, the page says that the prices were saved and the name was not.
  - "Tambah barang" sends one `POST /admin/products` with `kind: "general"`, the chosen category (from `GET /categories`), `status: "active"`, and `variant` with `price`, `is_active` and `stock`.
    - The backend records the stock as a movement of the kind `initial`, which `/admin/stok` shows as "Stok awal".
    - The new item is added to the end of the list, and the list of `/admin/stok` is loaded again.
  - "Tambah pilihan", on the page of an item, sends one `POST /admin/products/:id/variants` with `label`, `price`, `is_active` and `stock`.
    - For an item whose only choice has no name, it also sends `existing_label`, the name for that choice. The backend names it in the same transaction and marks the product (`texts_edited_at`), so the seeder keeps that name.
    - A name that another choice of the item has is refused in the form; the backend answers 409 for a name whose code is taken.
    - The backend puts the new choice last and records its stock as `initial`. The item is replaced in the list, and the list of `/admin/stok` is loaded again. The storefront cache is cleared when the choice is sold or the existing choice got a name.
  - "Hapus barang" sends the same `DELETE /admin/products/:id`, then loads the list of `/admin/stok` again.
- `/admin/akun`: the buyers' accounts, for owner and admin. Code: `src/features/staff-accounts`. Its second tab, `/admin/akun/staf`, is for the owner.
  - It reads `GET /users?role=user&limit=50`, with `q` when a search was sent. The search stays in the page's state and is never written into the address.
  - "Buat kata sandi baru" sends `PUT /users/:id/password`. The backend ends every session of that account, and refuses an account that signs in with Google.
  - "Hapus akun" sends `DELETE /users/:id`. It cannot be undone.
    - For a buyer the backend erases the name, email, phone number and picture from the account, deletes the bag and keeps the orders. A staff order of that buyer then shows "Akun dihapus" as its account.
    - For staff the backend only closes the account.
  - `/admin/akun/staf` reads `GET /users?role=owner,admin,warehouse,cs&limit=100`. "Tambah admin" sends `POST /users` with `role: "admin"`; a `409` means the email is in use. The backend refuses every change to the owner's account.
  - The page does not change a name or an email. A buyer who forgot the password can also make a new one at `/lupa-password`, once the backend sends email (see Sign in).
- After a change on `/admin/produk` or `/admin/stok` the page calls `POST /api/catalog/refresh` (`src/app/api/catalog/refresh/route.ts`), which clears the storefront's catalog cache at once (`expireCatalog` in `src/features/catalog/server.ts`). A perfume that is added hidden and an item that is added without "Dijual di website" do not call it, because the storefront does not show them.
  - The route works for staff only. It reads the access token from the session cookie and asks the backend (`GET /admin/sizes`) before it clears anything, because the cookie is not signed and its role cannot be trusted.
  - It never renews the session, and refuses a request from another site.
- Without that call the storefront keeps catalog data for a few minutes (`cacheLife("minutes")`). That is the case when the call fails, and for the stock that a paid order takes. The bag and the checkout always ask the backend.

## Info pages and SEO

- Seven static pages: `/tentang`, `/kontak`, `/faq`, `/pengiriman`, `/pengembalian`, `/syarat-ketentuan`, and `/kebijakan-privasi`. Each page keeps its own text in `src/app/(toko)/<page>/page.tsx` and is built from the components in `src/features/info/components` (`InfoPage`, `InfoDocument`, `InfoFacts`, `InfoAsk`).
- The texts are drafts written from what the code does. The owner still has to review them, and they must change together with the checkout, the delivery choices, and the order rules. PRODUCT.md lists what is still open.
- `src/lib/site.ts` holds the site name, the site address (`NEXT_PUBLIC_SITE_URL`), and the helpers for absolute URLs and JSON-LD.
- Every public page sets `alternates.canonical`. Filtered views of `/koleksi` point to `/koleksi`.
- `src/app/opengraph-image.tsx` draws the default link preview image. A product page uses its own photo when it has one, and adds `Product` JSON-LD with the price range. The home page adds `WebSite` and `OnlineStore` JSON-LD.
- `/robots.txt` (`src/app/robots.ts`) keeps crawlers out of the account, bag, checkout, order, and staff pages. A new private page needs a line there as well as in `src/proxy.ts`.
- `/sitemap.xml` (`src/app/sitemap.ts`) lists the public pages and every product. It is built on request, so it answers 500 while the backend is down. A new public page needs a line in its `PAGES` list.
- The report of stage 5 is the "Laporan/Tahap 5" page in Storybook (`docs/tahap-5-info-seo.mdx`).

## Sign in

- The browser never stores tokens. Both tokens live in an httpOnly cookie managed by `src/app/api/auth/[action]/route.ts`; the browser keeps a copy of the access token in memory only.
- `apiClient` attaches the access token and renews it once when the backend answers 401.
- Email and password sign in, sign up at `/daftar`, and OAuth 2.0 (Google, run by the backend) are supported. After signing in, the buyer returns to the page in `next`, with the item in `add`/`qty` already in the bag (`src/features/auth/return-to.ts`).
- The Google button shows only while the backend has Google set up. `/login` and `/daftar` ask it on the server (`GET /auth/google/status`); when the answer is no or the backend cannot be reached, the button is left out.
- A buyer who forgot the password asks for a link at `/lupa-password` and sets a new one at `/atur-password`. The backend emails the link once its `SMTP_*` settings are filled in; until then `/lupa-password` sends the buyer to the shop's WhatsApp. `src/app/api/auth/[action]/route.ts` passes both requests on as `forgot-password` and `reset-password`.
- `src/proxy.ts` decides which pages need a session. It also answers 404 for a product page whose product the backend does not have: the page itself streams, so it could only show the not-found page with a 200. The check runs on full page loads only (`Sec-Fetch-Dest: document`, or no such header, as from a crawler), not on prefetches, and when the backend fails it lets the page render as before.

Everything specific to the backend is in the "Backend Contract" section of `src/features/auth/session.ts`, mirrored in `scripts/auth-check/mock-backend.mjs`.

What the backend has to provide (all already supported by the Station Parfume backend):

- This app's origin allowed in CORS (`FRONTEND_URL` or `CORS_ALLOWED_ORIGINS`), with the `Authorization` and `Content-Type` headers.
- This server trusted as a proxy (`TRUSTED_PROXIES`), so the `X-Forwarded-For` header it passes on is used for rate limits.
- Its Google OAuth flow redirecting to `FRONTEND_URL/oauth-success`, and `GET /auth/google/status` saying whether that flow is set up.
- For a forgotten password by email: its `SMTP_*` settings, and `FRONTEND_URL` set to this app, because the link points to `FRONTEND_URL/atur-password`. Without them `/lupa-password` falls back to WhatsApp.

Deploy this app behind a reverse proxy that sets `X-Forwarded-For`. Exposed directly, a client could send a fake address in that header.

## Deploy

Production runs on the backend's VPS, next to the API (decided 11 Dec 2026). The VPS builds nothing (decided 15 Dec 2026): after every push to `master` passes `check`, the CI's `publish` job builds this repository's `Dockerfile` and pushes the image to the GitHub Container Registry as `ghcr.io/<owner>/station-parfume-web`, tagged with the first 7 characters of the commit SHA and with `latest`. _Actions → CI → Run workflow_ on `master` builds it again without a new commit. The package is public, so the VPS pulls it without a token. The backend's deploy stack (`deploy/` in `Station-parfume-backend`) runs that image as its `web` service. Its `docs/deploy-vps.md` is the runbook: only the backend repository is cloned on the VPS, and `deploy/update.sh` pulls the new images for every update.

- Caddy serves the site on `WEB_DOMAIN`, sends `www.` there, and sets `X-Forwarded-For` to the buyer's address. Only Caddy is open to the internet.
- `next.config.ts` sets `output: "standalone"`. The image (`node:24-alpine`) runs `node server.js` on port 3000 as the `node` user. Its file system is read-only, except `.next/cache` (a volume) and `/tmp`.
- `next.config.ts` also sends `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Referrer-Policy: strict-origin-when-cross-origin` on every response, without `X-Powered-By`. HSTS (`max-age=31536000`) goes out only when Caddy says the request came over HTTPS (`X-Forwarded-Proto: https`), like the API's, so `next dev` on `http://localhost` never gets it. There is no Content-Security-Policy yet.
- The `NEXT_PUBLIC_*` values are built into the JavaScript, so they are build arguments of the image. The `publish` job takes them from this repository's Actions variables (_Settings → Secrets and variables → Actions → Variables_). `NEXT_PUBLIC_API_BASE_URL` and `NEXT_PUBLIC_SITE_URL` are required, and without them the job stops and names the missing one. `NEXT_PUBLIC_WHATSAPP_NUMBER` may be left out. Changing one means running the workflow again, then `deploy/update.sh` on the VPS. `next build` does not call the backend.
- `API_INTERNAL_BASE_URL` is read by the server when it runs, and never reaches the browser. In the stack it is `http://api:8080/api/v1`, so the server's requests go straight to the API with the buyer's `X-Forwarded-For`. Through the public address, Caddy would replace that header with the server's own address, and every buyer would share one sign-in limit.
- To go back to an earlier site, set `WEB_TAG` in the backend's `deploy/.env.prod` to that version's 7-character SHA and run `deploy/update.sh`. Set it back to `latest` once a fix is published.
- To build the image on its own: `docker build --build-arg NEXT_PUBLIC_API_BASE_URL=… --build-arg NEXT_PUBLIC_SITE_URL=… -t station-parfume-web .`

## Working with coding agents

- `AGENTS.md` holds the project rules. `PRODUCT.md` and `DESIGN.md` are the source of truth for product and visual decisions.
- `.agents/skills` holds the skills, linked into `.claude/skills` for Claude Code: `feature-development`, `new-project`, `impeccable` (design), and `playwright-cli` (browser checks).
- `.mcp.json` and `.codex/config.toml` configure the MCP servers: Next.js DevTools, shadcn, and Context7.
- `playwright-cli` is a global tool: `npm install -g @playwright/cli`.
