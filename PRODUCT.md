# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Local buyers in Karawang and nearby areas.** They order online, then pick the order up at the shop or have it delivered by the shop or a courier.
- **Online buyers across Indonesia.** They don't know the shop yet and come in through search, social media, or WhatsApp.
- **Existing Shopee customers.** We invite them to buy directly on this website.

Their job: find a scent they like, choose its size and blend, pay, and receive the perfume.

Not measured yet: which devices visitors use. Treat phones as the main screen (mobile-first), since most visitors come from Shopee and WhatsApp.

## Product Purpose

This is the online shop of Station Parfume, a perfume-blending atelier ("atelier racik") in Karawang. The buyer:

1. Chooses a scent.
2. Chooses a size (20, 30, or 50 ml).
3. Chooses a blend: **murni** (pure perfume oil, "bibit") or **campur** (oil mixed with perfume solvent).
4. Pays through DOKU.

Station Parfume then blends the perfume and ships it, delivers it in Karawang, or hands it over at the shop.

This website is also a requirement for the payment gateway (DOKU) to approve the shop, so the info and legal pages are mandatory.

Success means:

- Buyers can find a scent and understand the per-ml price.
- Buyers can finish paying without having to chat first.
- Shopee customers start buying through the website.

## Positioning

- **Blended after the order is placed.** Nothing comes from old stock in a warehouse.
- **Transparent per-ml pricing.** Price = rate per ml × size + bottle Rp5.000,00. Prices start at Rp35.000,00.
- **Free choice.** The buyer picks the size and the blend: murni (bibit) or campur (parfum).
- **"Inspired by", said openly (since 7 Dec 2026, kept for good since 10 Dec 2026).** Many scents are inspired by famous perfumes (the `inspired_by` column in the backend), and the website says which. The owner is still testing the old product names, which carry the other perfume's name, in production, because buyers know and trust those names.
  - A perfume with `inspired_by` shows "Inspired by …" on its photo (card and product page), in its "Tentang wangi ini" rows, and in its search-engine description. The search on /koleksi matches it too.
  - "Inspired by" stands on its own. Decided on 7 Dec 2026: the site does not use the words "bukan parfum asli", and a product page adds no disclaimer. The FAQ says what the label means in positive words (the scent it refers to, blended by the shop, in the shop's bottle), and the terms add that the shop is not affiliated with the brand.
  - If the test causes problems, the catalog goes back to the brand-free names of 27 Nov 2026 and this rule returns to "never shown" (see Brand Commitments). How to go back is in the backend's `seed/README.md`.
- **"Mirip apa?"** A buyer types the perfume they know into the search. When nothing is found, they name it in their own WhatsApp message, and the blender answers with the atelier number and a link (the home page's "Cari yang mirip parfum favoritmu?" and the empty search result).

## Operating Context

- **Online first, with pickup.** Orders are placed on the website. Buyers can pick up in Karawang ("Ambil di toko"); the address and hours are sent over WhatsApp after payment. Perfumes are blended in Karawang.
- **Backend.** A separate Go API (the `Station-parfume-backend` repo). Its contract is in `api/openapi.yaml` in that repo, and at `http://localhost:8080/docs` while the backend is running.
- **Hosting (decided 11 Dec 2026).** The frontend runs on the backend's VPS.
- **Payment.** DOKU Checkout (QRIS, virtual account, e-wallet). The buyer returns to `/pembayaran`, which asks DOKU once (`POST /orders/:id/pay/check`) and then polls the order status.
- **Shipping (decided with the owner, 30 Nov 2026).** The website charges the goods only; shipping never goes through DOKU (`shipping_fee` stays 0). The buyer chooses at checkout:
  - **Wahana:** free, only for Jabodetabek, Jawa Tengah and Jawa Timur (the owner's cheap Wahana deal; not off Java, where parcels get lost).
  - **J&T or JNE:** all of Indonesia, shipping paid in cash to the courier on delivery (COD), with a consent box at checkout.
  - **Diantar toko:** free, Kab. Karawang only, no tracking number.
  - **Ambil di toko:** free, for anyone.
  - **A refused COD parcel** comes back to the shop. It is re-sent once the buyer pays the shipping over WhatsApp, or the money is refunded minus the round-trip shipping.
- **WhatsApp** is the main channel for questions to the blender, and the shop's WhatsApp Business number carries the order messages (payment confirmation, tracking number, ready for pickup) as prefilled wa.me links. Automatic messages through the WhatsApp Cloud API come later.
- **Staff pages.** The shop uses two staff roles, owner and admin. They do the same work; only the owner manages admin accounts. (The backend also knows `warehouse` and `cs`; the website never offers them.)
  - The staff pages are an admin space of their own, on the same website (decided 12 Dec 2026): their own menu instead of the shop's header (a side menu on a laptop, a bar at the bottom of a phone), the same on both, and "Lihat toko" to open the shop in a new tab.
  - `/admin` ("Ringkasan") is where staff land after signing in: how many orders wait at each step, the parcels back at the shop, what runs out (ready-made items with 3 or fewer left, perfumes whose oil ran out) and the newest orders. For owner and admin it also shows the sales of the last 7, 30 or 90 days: paid orders on the day of payment minus refunds on the day of the refund, without shipping (decided 12 Dec 2026), compared with the range before.
  - `/admin/pesanan` ("Pesanan masuk") is where they handle orders from a phone.
  - `/admin/stok` ("Stok") is where they record the stock of the general products: goods in, goods out, or a recount, each kept in a history with who did it. Perfume has no stock number, because it is blended after the order.
  - `/admin/produk` ("Produk") has two parts.
    - "Parfum" lists the perfumes as a table; each perfume has its own page. There they add a new perfume, mark a perfume whose oil (bibit) has run out, set the rates per ml for one perfume or for many at once, give one size of one perfume a special price, set the bottle price of each size, change what the website says about a perfume (its name, description, "Inspired by", its two aroma families, who it is for and the moments it suits), and delete a perfume the shop no longer sells.
    - "Barang jadi" (`/admin/produk/barang`) is where they add a general product with one price and the stock the shop has, change the name of a general product, the price of each of its choices, and whether a choice is sold on the website. Each product has its own page, where they change it and add a choice to it (a new scent of a car perfume, for example), with its price and the stock the shop has; a product sold as one thing gets a name for its existing choice at the same time. A product the shop no longer sells is deleted there too.
    - Deleting works for every product, the ones from the CSV files included (decided 10 Dec 2026). The product leaves the website and the staff pages at once; orders, payments and stock history that mention it stay intact. Seeding the backend again does not bring it back, even while its row is still in the CSV file, and the seeder says so. There is no button to restore it; its name stays taken, so a new product needs another name.
    - A new name never changes the address of a product page. The poster of a perfume keeps the old name until the posters are made again.
    - A product added on these pages is on the website at once, unless staff save the perfume hidden or leave "Dijual di website" unticked for the item. A perfume added there can be hidden and shown again from its own page; a perfume from the CSV files cannot.
    - Photos stay in this repository (decided 8 Dec 2026). Until a poster with its name is made and the site is deployed again, a new perfume shows the photo of the Station Parfume bottles without a name. A new general product shows the name of its category until its photo is added.
  - A perfume whose oil has run out stays on the website marked "Stok habis" and cannot be bought, so buyers still find it and can ask over WhatsApp (decided with the owner, 8 Dec 2026).
  - The admin pages own the prices. Once a rate, a bottle price, a special price or the price of a general product exists, seeding the backend again from its CSV files never overwrites it; the CSV files only fill prices that are still empty. A draft perfume from the CSV files is still published through those files, not from the admin page (both decided 9 Dec 2026).
  - The admin pages win over the CSV files for texts too (decided 9 Dec 2026). A product whose name or other texts were changed on the admin page keeps them when the backend is seeded again; a product nobody changed there keeps following the CSV files. The seeder names the products it left alone, and its `-timpa-teks` flag puts the CSV texts back, which going back from the old-names experiment needs.
  - A product added on the admin page belongs to the admin page (built 9 Dec 2026; see "Not decided yet"). Seeding the backend again does not archive it and does not touch its texts or prices. Once its code is written into the CSV file, the file takes it over: from then on the file decides whether it is shown, and the page no longer offers to hide it. Making its poster needs that row, because the poster script reads the names from the CSV file.
  - `/admin/akun` ("Akun") has two parts.
    - "Pembeli", for owner and admin, is where they find a buyer by name or email, make a new password for a buyer who forgot theirs, and delete an account when its owner asks for it.
    - "Staf" (`/admin/akun/staf`), for the owner only, is where the owner adds an admin, makes a new password for one, or deletes one. The owner's own account is not changed there.
    - A new password is typed by staff and passed on to the account's owner, over WhatsApp for a buyer. It ends every session of that account. A buyer who forgot the password can also make a new one alone, with "Lupa kata sandi" (`/lupa-password`, built 10 Dec 2026): the backend emails a link that works once, for 30 minutes. That needs an email account for the backend to send from (its `SMTP_*` settings, not set yet); until then the page sends the buyer to the shop's WhatsApp, and staff make the password as above. Staff accounts and accounts that sign in with Google get no link. There is still no way to change the password from `/akun`.
    - Deleting a buyer's account closes it and erases its data (decided 9 Dec 2026). The account can no longer sign in, and its name, email, phone number and picture are erased for good, with the bag. The orders and payments stay as the shop's records, with the recipient and the address they were sent to. It cannot be undone. The same email can register again as a new account, without the old orders.
    - Deleting an admin only closes the account: it can no longer sign in, and the records of what it did stay.
- **Info and legal pages (drafts, 7 Dec 2026).** `/tentang`, `/kontak`, `/faq`, `/pengiriman`, `/pengembalian`, `/syarat-ketentuan` and `/kebijakan-privasi` exist and describe what the website does today. The owner has not reviewed them yet. The rules they state:
  - **Cancelling.** The buyer can cancel only while the order is unpaid. After payment only the shop can cancel, and only while the perfume has not been blended.
  - **Blended perfume.** No exchange or return for a change of mind or a scent that doesn't suit the buyer, because every bottle is blended for one order.
  - **Damaged or wrong goods.** The buyer reports it over WhatsApp with the order number and photos or a video. The shop re-sends the goods or refunds the money.
  - **Refunds.** Sent by the shop as a bank or e-wallet transfer, not automatically through DOKU. In full when the shop can't fulfil the order or a payment was made twice; minus the round-trip shipping when a parcel came back.
  - **Privacy.** The pages name what is stored (name, email, recipient, WhatsApp number, address, orders), who receives it (DOKU, the courier, Google for Google sign in), and that the buyer can ask the shop to correct or delete it.

## Capabilities and Constraints

**Catalog**

- 84 active perfumes, one product each (since 20 Nov 2026; before, a product was one photo with 2–4 scents).
- 13 aroma families (`note`): amber, aromatic, balsamic, citrus, creamy, floral, fresh, fruity, musk, oud, powdery, sweet, woody.
- Two grades, set per perfume: 73 regular and 11 exclusive. A Regular and an Exclusive perfume may share a name; they are two different perfumes.
- General (non-perfume) products: car perfume, souvenirs, spray bottles, Arabian oils. Some come in several labels (e.g. the twelve car perfume scents, or "1pcs" / "12-60pcs"), the rest in one.

**Variants and pricing**

- A perfume variant = size × blend (one scent per product since 20 Nov 2026), so a perfume with three sizes and two blends has six variants. The buyer picks the size and the blend, and the page shows the per-ml formula and the nota racik.
- A general product variant = a label (or none). The buyer picks the label when there are several, with its own price when the prices differ.
- The price and the stock of every variant come from the API. `available` is the stock left, or null when stock isn't counted. One order line takes at most 20, and never more than the stock.

**Accounts**

- The backend requires buyers to log in before using the bag (cart). Login is by email/password or Google.

**Language**

- Indonesian, currency Rupiah.
- Key terms:
  - "racik" (to blend)
  - "murni (bibit)" (pure perfume oil)
  - "campur (parfum)" (oil mixed with solvent)
  - "tas" (the bag; don't use "keranjang", the usual word for cart)
  - "nota racik" (the blend receipt)

**Not decided yet (must be settled before launch)**

- The naming scheme. An audit on 25 Nov 2026 found 64 of 97 names with another brand's, perfume's, or celebrity's name (misspellings included). They were renamed on 27 Nov 2026, and the old names came back on 7 Dec 2026 as an experiment; the owner decides after the test which scheme stays. "Inspired by" stays either way (decided 10 Dec 2026).
- The "Inspired by" texts. They are drafts made from the blender's research notes (the `inspired_by` column of the backend's `seed/wangian.csv`), and the owner has not checked them yet.
- Photos of the perfumes a scent refers to. The 22 files in `public/products/inspired` are cut from the "Inspired" corner of the owner's posters and cover 28 perfumes. A perfume gets one only when the bottle in the poster is the perfume its text names, or when its text names the brand only (decided 10 Dec 2026): a poster's one bottle is not given to the other perfumes of its group, and the bottles of the five perfumes whose text names a brand only were confirmed. Angelina Jolie follows its poster since the same day, with the text "Angelina Jolie" and the poster's bottle. The other perfumes with a text show the text alone until the shop supplies a photo it may publish; on 7 Dec 2026 the owner's side said these can come from the shop's own Shopee listings. Those listings were checked on 11 Dec 2026: their photos show the shop's own bottles, promo scenes, group shots or the supplier's bulk bottles, never the perfume a text names, so they cannot fill this.
- Better photos of the general products (bottles, souvenirs, car perfume). Since 7 Dec 2026 all sixteen show the cover photo of their Shopee listing (`public/products/general`), as the owner decided. These are small phone photos (420 to 640px before enlarging), so they look soft on the product page.
- Scent descriptions. Since 11 Dec 2026 every active perfume has one (the `deskripsi` column of the backend's `seed/wangian.csv`): one or two sentences on its character, its main notes and when to wear it, with no brand names. The last 8 were written that day from the CSV's two aroma families and, where a Shopee listing has one, its "Aroma" tag (6 of the shop's listings do). The listings' own descriptions are one general text for every product, so they say nothing about a scent. The other 76 were checked against those tags, and none contradicted them. The owner and the blender have not checked the texts yet.
- The owner's own poster files still read "STATION PERFUME" (the old spelling) and need updating. The website no longer shows that title: since 7 Dec 2026 its photos are made without it, and each perfume's poster carries "Station Parfume" under the perfume's name. The bottle stickers in the photos still show the old spelling.
- A new bottle label (proposal) or the current pink sticker.
- Contact details: WhatsApp number, email, opening hours.
- How long blending and shipping take after payment. The home FAQ says to ask on WhatsApp until then.
- The pickup address and opening hours. They are sent over WhatsApp for now; the "siap diambil" message leaves room for the owner to add them.
- The minimum order and lead time for souvenir pernikahan (the "12-60pcs" label). The home page sends buyers to WhatsApp for now.
- The owner's review of the info and legal pages (see Operating Context). Open points in those drafts:
  - How soon after delivery a damaged or wrong parcel has to be reported. The pages say "secepatnya", with no number of days.
  - Whether the shop wants the under-18 clause, the product safety notes, and the "hukum Republik Indonesia" clause in the terms as written.
  - Deleting an account on request. The privacy page promises it. Since 9 Dec 2026 staff do it from `/admin/akun` when the buyer asks over WhatsApp; the buyer has no button of their own yet.
  - The business identity to show (the owner's or the business's legal name, address, email). The pages show only "Station Parfume, Karawang, Jawa Barat" and the WhatsApp number.
- The public address of the website (the domain), needed for `WEB_DOMAIN` and `NEXT_PUBLIC_SITE_URL`. The owner buys it on 11 Dec 2026. The deploy stack serves the site on the bare domain and sends `www.` there; the owner has not confirmed that choice.
- Whether a product added on the admin page stays outside the CSV files until its code is written there, as built on 9 Dec 2026. The other choice is that every new product still starts in the CSV files and the admin page adds nothing.
- The email account that sends the "Lupa kata sandi" links (the backend's `SMTP_*` settings). Brevo was chosen on 11 Dec 2026 (free plan, 300 emails a day), sending from an address on the shop's domain once the domain is bought and authenticated in Brevo. Until it is set, buyers who forgot their password ask on WhatsApp.

## Brand Commitments

- **Name.** **Station Parfume** (final spelling, confirmed by the owner and matching the logo). Older posters and bottle stickers still read "Station Perfume"; that is the old spelling, not to be copied.
- **Founded 2010.** The logo carries "EST 2010". The website may say, for example, "Meracik sejak 2010".
- **Tagline.** "Pure Nature" (on the logo) may be used as a slogan.
- **Logo.** The official logo is the owner's (`src/assets/brand/logo-original.webp`): a black sprig, the text "STATION / PAR / FUME" with "EST 2010", a thin circle, "PURE NATURE", and a pink brush stroke. Don't redraw it or swap in another font; the website uses versions cut from this file (see DESIGN.md).
- **Voice.** Warm and polite, and addresses the buyer as "kamu". Explains blending terms simply.
- **Visual direction.** The owner chose it through prototype v5, then approved a light and a dark mode (Gading and Noir) on 2026-11-18 (see DESIGN.md).
- **Other brands (relaxed since 7 Dec 2026).** The standing rule: never show another perfume brand (name, logo, or bottle) on the website. The owner allows two exceptions, for buyer trust:
  - the old product names, as an experiment since 7 Dec 2026;
  - "Inspired by" with the name of the perfume a scent refers to and, where there is one, a small photo of it, for good since 10 Dec 2026.

  The rest of the rule still holds: no other brand's logo as decoration, no copied look or copy, and never a claim that a product is the original.

## Evidence on Hand

- **Owner's product posters.** Stored in `~/Documents/gambar-parfum`, outside this repo.
  - All posters use one bottle composition; only the background color and the product name change.
  - Since 7 Dec 2026 the website shows one poster per perfume (`public/products/poster`): the photo of the perfume's old group, with the perfume's own name set above the bottles. `scripts/product-photos/make.py` composes them from the owner's photos. No new photograph was taken, so the perfumes of one group show the same bottles under different names.
  - Some posters contain another brand's text or bottle and must not be used as they are. Since 7 Dec 2026, the bottle in a poster's "Inspired by" corner is the source of the photos in `public/products/inspired`.
  - The 4 new Exclusive photos are not in that folder yet.
- **The shop's own bottle photos (11 Dec 2026).** Four Shopee listings show a clear photo of the shop's bottle with the perfume's name on its label: Annasui Sweet Dream, Bvlgari Extream, Cuddle and Strawberry. Each is the second photo of its product page (`public/products/botol`), after the poster, which stays first and on the card, as the owner decided. The other listings show a bottle labelled with another perfume (the Angelina Jolie and Swift listings), one promo scene shared by many perfumes, group shots, or the supplier's bulk bottles, so they are not used. The Bvlgari Extream label carries a brand name, so that photo goes if the brand-free names come back. More bottles can be photographed by the shop (README, "Shop bottle photos").
- **Logo.** The original file is `src/assets/brand/logo-original.webp`, with light and dark versions in the same folder.
- **Catalog data.** `seed/wangian.csv` in the backend repo.
- **Not available yet:** testimonials, reviews, sales figures, certifications, or press coverage. Do not make any of them up.
- **Photos requested from the owner (25 Nov 2026).** The home page has places waiting for real photos (`src/features/home/photos.ts`). Phone photos are fine, in good daylight:
  - the blending table with bottles and bibit, landscape 3:2, at least 2000px wide (story)
  - measuring or pouring bibit, portrait 4:5 (station 03)
  - a labelled bottle and the packaging, 4:5 (station 04)
  - souvenir pernikahan, parfum mobil, reed diffuser, one each, 4:5 (lane tiles)
- **Bottle sizes to confirm with the owner (26 Nov 2026).** The size rack in step 02 of the home journey draws the 20, 30 and 50 ml bottles in proportion to what they hold (the same square bottle scaled), so it shows no centimetres. To make it exact: the height, width and depth of each bottle in cm, and whether all three sizes share the square shape with the gold ball cap.

## Product Principles

1. **Buyers can always work out the price.** Show the per-ml formula and the nota racik, with no hidden costs. Shipping is explained separately.
2. **Honest product.** Only true photos, names, and claims. Another brand is named only as "Inspired by" (for good since 10 Dec 2026) and in the old product names of the experiment, never in a way that suggests the product is the original.
3. **Blending is the story.** Every page reinforces that the perfume is blended after the order is placed.
4. **Quick from a phone.** WhatsApp is always one tap away.
5. **Plain Indonesian**, easy for a first-time online shopper to understand.

## Accessibility & Inclusion

- Target WCAG 2.2 AA:
  - Text contrast at least 4.5:1.
  - Focus is always visible.
  - Every flow works with a keyboard.
- Light and dark mode (Gading and Noir). The first visit follows the device setting (`prefers-color-scheme`), and the buyer's own choice is remembered. Both modes meet the contrast targets.
- Respect `prefers-reduced-motion`. Animations stop, and 3D is replaced by a still image.
- Don't depend on WebGL. Every 3D element has a fallback view.
