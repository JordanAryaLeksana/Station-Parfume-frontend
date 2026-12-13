---
name: Station Parfume
description: Atelier racik parfum dari Karawang, setiap botol diracik setelah dipesan.
colors:
  ink: "#141110"
  ink-deep: "#0a0a09"
  ink-raised: "#171513"
  night: "#0f0e0d"
  gold: "#c8a15a"
  gold-light: "#e2c58e"
  gold-dark: "#7e5c24"
  cream: "#f2ebdd"
  cream-deep: "#e9dfcc"
  paper: "#faf6ee"
  white: "#ffffff"
  text-on-ink: "#f4eee3"
  muted-on-ink: "#aaa49a"
  muted-on-paper: "#5e5448"
  danger: "#a23b2e"
  danger-on-ink: "#e58b7b"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(3rem, 6.4vw, 6.125rem)"
    fontWeight: 330
    lineHeight: 1.02
    letterSpacing: "-0.014em"
    fontVariation: "'SOFT' 100"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.375rem, 4.3vw, 4rem)"
    fontWeight: 330
    lineHeight: 1.02
    letterSpacing: "-0.014em"
    fontVariation: "'SOFT' 100"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.6875rem"
    fontWeight: 400
    lineHeight: 1.1
    fontVariation: "'SOFT' 100"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.22em"
  nav:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.71875rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "0.22em"
rounded:
  none: "0px"
  pill: "999px"
spacing:
  gutter: "40px"
  gutter-mobile: "20px"
  grid-gap: "24px"
  section: "130px"
  section-mobile: "86px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  button-primary-on-ink:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  button-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  chip:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 17px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "48px"
  product-card-mat:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "12px 12px 32px"
  nota-racik:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "22px 26px"
  whatsapp-float:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "60px"
---

# Design System: Station Parfume

## Overview

**Creative North Star: "Meja Racik Malam"**

Station Parfume looks like a perfumer's workbench at night: a dark room, warm gold light, and the bottle and scent ingredients at the center. The black sections are the room. The gold is a lamp lighting what matters: a perfume name, a price, the next step. The cream sections are the blend receipt and the open notebook, where the buyer reads and makes choices.

The mood is calm and luxurious. There is plenty of empty space, thin lines, slow motion, and few elements on each screen. Luxury here comes from restraint and precision, not ornament. Every motif comes from the blending process: ml measuring ticks ("garis takar", a ruler of tick marks), numbered scents, the nota racik (blend receipt), and gold flakes. One local touch is used sparingly: the kawung batik pattern on the WhatsApp band.

This direction replaced four earlier prototypes the owner rejected:

- v1 (ivory/ink with Cormorant)
- v2 (espresso and brass with Bodoni and arched frames)
- v3 (a copy of Creed with Cinzel)
- v4 (warm cream, terracotta, and sage)

The owner did not want the arches, did not want an outright copy of another brand, and found the pastel-warm palette not elegant enough.

**Key Characteristics:**

- Two color modes, Gading (light) and Noir (dark), inside a black frame that stays black in both. Gold is the only accent.
- Fraunces with the soft axis for headings, Plus Jakarta Sans (designed in Jakarta) for text.
- Every corner is sharp. Lines are thin and turn gold on dark sections.
- Depth comes from the layers of color, not from shadows.
- Motion is slow and calm.
- The owner's real photos are displayed matted like framed prints.

## Colors

A palette of night black, lamp gold, and paper cream. Gold is rare and meaningful.

### Two Modes

The site has a light mode, **Gading**, and a dark mode, **Noir**. On the first visit it follows the buyer's device setting (`prefers-color-scheme`). The sun/moon toggle in the header and in the phone menu switches it, and the choice is remembered.

- **Gading (light):** ivory surfaces (paper), black text, Paper Muted secondary text, and Aged Gold for numbers, italic accents, and active lines. The primary button is Night Ink.
- **Noir (dark):** deep neutral black (Night #0f0e0d for pages, Deep Ink #0a0a09 for menus, Raised Ink #171513 for cards), bright Night Text, Night Muted secondary text, Prada Gold for numbers and lines, and Lamp Gold for italic accents. The primary button is Prada Gold.
- **Black frame:** the utility bar, header, and footer stay black in both modes (class `dark`). Menus and page content follow the mode. The home hero follows the mode too: its 3D station is a day atelier in Gading and a night atelier in Noir. A panel that hangs from the black header (the aroma menu) uses `theme-page` to follow the mode again.
- **In code:** use the mode tokens instead of fixed colors, so a component works in both modes: `bg-background`, `bg-popover`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-gold-accent` (numbers, labels, lines), and `text-gold-accent-soft` (italic accents, hover).

### Primary

- **Prada Gold** (gold): the only accent. Use it for the primary button on dark sections, active states, measuring ticks, prices on dark backgrounds, and the WhatsApp button.
- **Lamp Gold** (gold-light): gold for small text and italic accents on black backgrounds.
- **Aged Gold** (gold-dark): the only gold allowed for text and lines on light backgrounds (5.1:1 on cream). It is also the focus ring color on light sections.

### Neutral

- **Night Ink** (ink): the main background of dark sections, the text on light sections, and the primary button on light sections.
- **Night** (night): the page background in Noir.
- **Deep Ink** (ink-deep): the darkest layer, used for the utility bar, the footer, the Murni/Campur section, and the menus in Noir.
- **Raised Ink** (ink-raised): surfaces that sit above black in Noir, such as cards and toasts. It is a neutral dark grey, not brown.
- **Paper Cream** (paper): the background of light pages such as the product page, checkout, and orders.
- **Cream** (cream): reading sections on the home page, product photo mats, and selected-state backgrounds on light sections.
- **Deep Cream** (cream-deep): secondary surfaces on light sections.
- **Night Text** (text-on-ink) and **Night Muted** (muted-on-ink): main and secondary text on black (16.7:1 and 8.0:1). Both are neutral, not brown-grey.
- **Paper Muted** (muted-on-paper): secondary text on light backgrounds (6.9:1 on paper).
- **Danger** (danger, danger-on-ink): error messages on light and dark sections. Never use red for decoration.

### Named Rules

**The Single Lamp Rule.** Gold is the only accent color. Gold must not fill a large area except the WhatsApp band. On any one screen it is used for at most one primary button and a few small details.

**The Black Frame Rule.** The utility bar, header, and footer are always black in both modes. Everything else follows the mode, including the home hero, whose 3D station has a day and a night version.

**The Clean Black Rule.** Dark surfaces are neutral black, never brown-tinted, and secondary text on black is a neutral warm grey (#aaa49a), never brown-grey. The first menu build used a brown raised surface (#1f1a16) and brown-grey text, and the owner found it muddy ("butek"). The same happened to the header: a reddish black (#141110, hue 15°) between neutral blacks, with gold ticks at 45% that turned olive brown (#655231). Keep every black in the frame the same neutral Deep Ink, and keep gold at full strength.

**The Gold-on-Paper Rule.** Plain gold (#c8a15a) must never be used for text on cream or paper, because its contrast is only 2.0:1. Text on a light background always uses Aged Gold (the gold-accent tokens do this automatically). Thin decorative lines, such as the top rule of the aroma menu, may use plain gold.

**The Aroma Color Rule.** The 13 aroma-family colors (pastel aura) appear only as dimmed glows inside the aroma panel and as small swatch dots. They are never used for buttons, text, or section backgrounds.

## Typography

**Display Font:** Fraunces (with Georgia, serif), soft axis SOFT 100
**Body Font:** Plus Jakarta Sans (with system-ui, sans-serif)
**Label/Mono Font:** Plus Jakarta Sans in uppercase with wide letter spacing (no mono)

**Character:** Fraunces brings a soft, warm, handcrafted elegance, and its italic carries the brand's emphasis words. Plus Jakarta Sans is clean and modern, and its origin in Jakarta matches the local character.

### Hierarchy

Each role is a `variant` of the `Typography` component (`src/components/shared/typography.tsx`), which sets the font, size, weight, line height and tracking together, for example `<Typography as="h1" variant="headline">`. Colors are passed through `className`.

- **Display** (`display`; 330, clamp 48–98px, 1.02): the home hero headline only.
- **Headline** (`headline`; 330, clamp 38–64px, 1.02): page and section headings, and the product name on the product page.
- **Statement** (`statement`; light, clamp 24–40px, 1.28): the editorial sentence of step 06 of the home journey only. Its key phrases are gold italics.
- **Title** (`title`; 400, 27px, 1.1; 19px and 1.15 below 980px): product names on cards, smaller headings, the nota title (in italic), and the page titles of the admin.
- **Subtitle** (`subtitle`; 400, 20px, 1.25): blend names, aroma names in the menus, and small serif headings.
- **Body** (`body`; 400, 15px, 1.65, at most 70ch): descriptions, forms, and nota text.
- **Caption** (`caption`; 400, 13px, 1.45): breadcrumbs, product details, price breakdowns, photo captions, and other small supporting text.
- **Label** (`label`; 600, 11px, letter spacing 0.22em, uppercase): small labels, column titles, group legends, atelier numbers, and "Stok habis". Button and chip text uses the same look through its component.
- **Navigation** (`nav`; 300, 11.5px, letter spacing 0.22em, uppercase; 11px and 0.16em below 1180px so it fits): the header menu (`navLinkClass` builds on it), Cari/Akun/Tas, the utility bar, and the small links in the phone menu. Light and widely spaced, so the black frame feels calm and premium rather than heavy. The owner found the first 600 weight too thick and 12.5px too large.
- **Price** (`price`; 600, 15px, tabular) and **Large price** (`price-lg`; 600, 36px, 1, tabular): prices on cards and lists, and the price on the product page.
- **Accent** (`accent`; Fraunces 300 italic, the size of the text around it): one soft italic word inside other text, such as the Indonesian aroma name or "Exclusive".

**The One Source Rule.** Every block of text in the shop (headings, paragraphs, labels, prices, captions) goes through `Typography` with one of these roles. Don't write font sizes, weights or tracking by hand. A role's size may be overridden with `className` only where a space is too tight for it, and the override is noted in a comment. Text inside buttons, chips, inputs and menu links is styled by those components.

### Named Rules

**The One Italic Rule.** At most one italic word or phrase in each heading, set in gold (gold-light on black, gold-dark on cream), for example "Wangimu, _diracik_ setelah kamu memilih." Never italicize a whole heading.

**The Tabular Price Rule.** Every price and nota number uses tabular numerals, so animated price changes don't shift.

**The Price Format Rule.** Prices are written the Indonesian way, with no space after "Rp", a dot between thousands and ",00" at the end: Rp35.000,00. Always format them with `formatRupiah` (`src/lib/format.ts`), never by hand.

## Layout

- **Container:** maximum 1320px, with a 40px gutter (20px below 980px).
- **Section spacing:** 130px vertically (86px on mobile).
- **Product grid:** 4 columns on desktop, 3 at ≤1180px, 2 on mobile, with a 24px gap. Next to the filter sidebar on /koleksi there is room for one column less: 3 columns from 1180px and 2 below, so the cards stay about 290px wide.
- **Catalog page (/koleksi):**
  - From 980px, the filter sidebar (14–15.5rem) sits on the left of the products. It is sticky 112px from the top, just under the sticky header (87px), and scrolls on its own when taller than the screen.
  - Above the products is one row with the search box and the result count. The active-filter chips sit under it.
  - Below 980px the sidebar is hidden, and a "Filter" button opens the same panel instead (see Catalog Filters).
- **Product page:** two columns, 7 to 5 (gallery and buy panel), with the related products full width below. The gallery is sticky on desktop when the screen is at least 768px tall, and stacks above the panel on mobile. See Product Page.
- **Section headers:** the heading on the left and a short description or filters on the right, aligned to the bottom edge.
- **Breakpoints:** 980px (mobile layout) and 1180px (compact navigation).

## Elevation & Depth

Flat and layered. Depth comes from the black frame against the page, menus that sit one step deeper (Deep Ink in Noir, ivory in Gading), and thin gold lines. At rest there are no permanent shadows. A shadow appears only as a response: a product card lifts about 6px on hover with a soft shadow, and the toast and mega menu use a diffuse shadow so they read as floating.

### Shadow Vocabulary

- **Hover lift** (`box-shadow: 0 30px 50px -28px rgba(0,0,0,0.6)`): product cards on hover, together with `translateY(-6px)`.
- **Floating panel** (`box-shadow: 0 40px 60px -30px rgba(0,0,0,0.6)`): the aroma mega menu, toasts, and the cart panel.

### Named Rules

**The Flat-at-Rest Rule.** Surfaces are flat when idle. Shadows only answer an interaction (hover) or a floating element.

## Shapes

All corners are sharp (0px) on buttons, inputs, chips, cards, photos, and panels. The only circles are functional: the floating WhatsApp button, aroma swatch dots, the round previous/next buttons in the hero, and the count badge on the bag icon.

Recurring motifs:

- **Measuring ticks** (garis takar): a ruler of thin gold ticks, a short tick every 12px (45% of the height) and a long tick every 60px (full height). Always full gold, never transparent: transparent gold over black turns olive brown. It sits under the header and at the bottom edge of the hero.
- **Matted photos:** a 12px mat around each product photo, 32px at the bottom, where the atelier number (and the Exclusive label) sits like the edition line under a print.
- **Torn receipt edge:** a scalloped edge at the top and bottom of the nota racik.

## Components

### Buttons

- **Shape:** sharp (0px), 54px tall, 0 28px padding, uppercase label text.
- **Primary:** Night Ink with cream text on light sections, Prada Gold with ink text on dark sections.
- **Hover / Focus:** a slow shimmer of light sweeps across the button (about 1s) and the arrow shifts 5px. Focus is a ring in the section's ring color.
- **Ghost:** transparent with a thin 1px line in the text color, which turns gold on hover.

### Chips

- **Style:** a thin outline, 40px tall, uppercase label text.
- **State:** selected chips use a solid fill (Night Ink on light, gold on dark).
- **Choice boxes** (product page): the same idea for the variant choices, as a hidden radio and a box (`CHOICE` in `purchase-parts.tsx`): a thin line on the card surface, solid in the mode's primary color when picked, a focus ring when reached by keyboard. Their text is caption or subtitle in normal case, not label text. See Product Page.
- **Active-filter chip** (/koleksi): 36px tall, a thin outline on the card surface, the label in uppercase label text and an × icon. A search chip keeps the buyer's own words in normal case: “bunga” ×.

### Catalog Filters

The filters on /koleksi (`src/features/catalog/components/`), shaped after the shop sidebars buyers know (e.g. rumahparfum.com) without their clutter.

- **Groups:**
  - **Abjad:** 26 letter boxes in 7 columns.
  - **Aroma:** 13 rows, each with its swatch dot, the English name and the Indonesian name in italic.
  - **Grade**, **Jenis** (Parfum / Mobil & souvenir), and **Ketersediaan** ("Hanya yang tersedia").

  Each group is a `<fieldset>` with a `<legend>` in label style, under a thin rule. Price and size are not filters: every perfume comes in 20/30/50 ml, and every Regular perfume starts at the same price.

- **Choices:**
  - Each choice is a sharp square checkbox: a thin line on the card surface, filled with Night Ink in Gading and gold in Noir when checked, with a check mark.
  - The count sits on the right in tabular numerals. It shows how many products that choice would show, with the other groups applied.
  - A choice with 0 is faded and disabled, unless it is checked.
  - Rows are 36px on desktop and 44px on phones.
  - Letter boxes show their count as a tooltip and to screen readers.
- **Applying:**
  - A change applies at once, without an "apply" button. Every filter lives in the URL (`?letter=b&note=floral…`), so a result can be shared and Back undoes it.
  - Inside a group any choice may match; every group must match.
- **A–Z:** a name is filed under its first letter, skipping digits and symbols, so "1000 Bunga" goes under B.
- **Search:** the box searches while typing, 300ms after the last key, without adding a history entry for every letter. Enter also works. The search keeps the other filters.
- **Phone panel:**
  - Below 980px a "Filter" button (with the number of active filters) opens the same panel from the right; the site menu opens from the left.
  - The choices scroll under a fixed header ("Filter", ×) and a fixed footer: "Hapus semua" (keeps the search) and the primary "Lihat N produk", which closes the panel.
  - The panel stays open while filters change.
- **Empty result:** "Belum ada wangi yang _cocok_." The way out depends on the cause:
  - search plus filters: "Cari “…” tanpa filter"
  - filters only: "Hapus semua filter"
  - search only: "Lihat semua koleksi"

  "Tanya peracik" (WhatsApp) is always there too. After a search, the line suggests another spelling or the blender ("Kalau “…” parfum favoritmu, coba ejaan lain, atau tanya peracik kami…"), and the WhatsApp button becomes "Tanya yang mirip", with the search words already in the message, because buyers often search for another brand's perfume.

### Cards / Containers

- **Product card** (`src/features/catalog/components/product-card.tsx`):
  - **Mat:** the square photo sits in a mat, white with a thin line in Gading and cream in Noir. The mat is light in both modes, so text on it uses fixed dark colors (Aged Gold, Night Ink).
  - **Mat's bottom margin** (the edition line under a print; never above the name, because a label above a heading is an eyebrow, which is banned):
    - right: the atelier number "No. 158" in Aged Gold
    - left, Exclusive perfumes only: "Exclusive" in italic Fraunces (13px, Night Ink), like a pencil inscription under a print. A small Aged Gold diamond sits before it when the row has room (container query, at least 136px wide), so it is hidden on a 360px phone. At 320px the number drops to a second line inside the margin.
    - The label is `aria-hidden`. The name link carries a visually hidden ", Exclusive" instead, so a Regular and an Exclusive perfume with the same name have different link names for screen readers.
  - **Below the mat:**
    - the name in title style (19px on phones, 27px from 980px)
    - the aroma families, plus "· N varian" if a product ever holds more than one scent (since 20 Nov 2026 every perfume is its own product)
    - "Mulai" with the lowest price, or just the price when there is one
    - "Stok habis" in label style when nothing can be bought
  - **Perfume poster** (`public/products/poster/<slug>.jpg`, made by `scripts/product-photos/make.py`): the owner's bottles on the tray, with the perfume's own name where the poster's title was.
    - The name in Fraunces capitals (weight 430, SOFT 100, letter spacing 0.14em): on one line at 58 to 70px of the 800px photo, or balanced over two lines at 44 to 60px.
    - Under it, between two short rules, "STATION PARFUME" in label type (14px, letter spacing 0.32em). It is label text, not a logo. An Exclusive perfume adds a small diamond and "Exclusive" in italic Fraunces.
    - One ink per poster: a dark ink multiplied onto a light wall (olive, tan, pink), so the wall's colour and light show through, and cream on the blue wall. No gold: it turns muddy on these walls.
    - The lettering is centred 122px from the top and ends above the bottles, so it never meets the "Inspired by" plate at the bottom left.
    - On a card the small line is too small to read and works as a fine rule under the name. It reads on the product page and in a link preview.
  - **"Inspired by" plate** (since 7 Dec 2026, only for a perfume with `inspired_by`): a Night Ink plate at the bottom left of the photo, as wide as its content, like the corner of the owner's posters.
    - "Inspired by" in Lamp Gold, then the name in cream, in caption text: 13px, or 11px when the photo is narrower than 200px (a container query). At most three lines.
    - When `public/products/inspired` has a photo of that perfume (`getInspiredPhoto`), the plate shows its bottle too:
      - from 200px the photo stands at the left of the plate, 48px wide and as tall as the plate (72px at least), with "Inspired by" on its own line above the name (four lines at most);
      - below 200px it stands on top of the text instead, 32px wide and 2:3 in a thin Night Ink frame, so the name keeps the full width of the photo.
    - It sits above both photos, so it stays when the photo cross-fades on hover.
  - **General product:** its own photo from `public/products/general`, cut square. It has no close-up.
  - **Perfume without a poster of its own** (one added on the admin page, until its poster is made): the photo of the bottles without a name (`<poster>-scene.jpg` of the poster named by `STAND_IN_POSTER`), with the same close-up on hover.
  - **No photo yet** (a general product): the photo is replaced by a cream tile with the category name in italic over a measuring-tick ruler.
  - **Hover and keyboard focus:** the photo cross-fades to the close-up of the bottles (a perfume only), the mat lifts, and the name turns gold. Keyboard focus also draws a ring around the whole card.
  - **No add-to-bag button:** a perfume needs its scent, size, and blend chosen first, so the whole card links to the product page.
- **Shadow strategy:** see Elevation & Depth.
- **Border:** thin lines only. Never a thick colored border on one side.

### Product Page

The page of one product (`src/app/(toko)/produk/[slug]/page.tsx`, parts in `src/features/catalog/components/`). Top to bottom on a phone; on desktop the gallery is the left column and everything from the name to the info is the right.

- **Breadcrumb** (caption): Koleksi / the main aroma family (or "Mobil & souvenir") / the product name, which truncates.
- **Gallery** (`product-gallery.tsx`):
  - The photo matted like on the card (white in Gading, cream in Noir, a deeper bottom margin).
  - Up to four photos: the perfume's poster (the bottles under its name), the shop's own bottle with the perfume's name on its label where there is one (since 11 Dec 2026), the close-up of the bottles, and the ingredient photo of the main aroma (or the second when the main has none). The atelier photo is left out, because it repeats the posters. The poster's `alt` starts with "Poster" and the perfume's name. A perfume without a poster of its own shows the bottles without a name first, with the `alt` "Botol-botol Station Parfume di atas nampan kayu".
  - **Shop bottle photo** (`public/products/botol/<slug>.jpg`, made by `scripts/product-photos/botol.py`): 800px square like the posters, on the shop's own light backdrop. A Shopee photo's white side bars are cut off, and a tall photo gets its sides filled with a blurred copy of its own background, blended in over 60px, so the bottle is never cropped. Its `alt` is "Botol Station Parfume berlabel" and the perfume's name, and its thumbnail is named "Botol berlabel". Product page only: the card, the bag and the link preview keep the poster.
  - A general product has one photo, its own from `public/products/general`, so no thumbnails. Its `alt` is "Foto" and the product name.
  - Thumbnails sit in a column on the left from 980px and in a row of four below the photo on phones. They are buttons with `aria-pressed` and a name such as "Foto 2 dari 3: Close-up botol".
  - With a mouse, hovering the photo zooms it about 1.9× and follows the pointer. There is no zoom on touch.
  - No photo yet: the cream tile with the name in italic over a measuring-tick ruler, like the card.
  - **"Inspired by" plate** (since 7 Dec 2026): the card's plate, larger. "Inspired by" in Lamp Gold above the name in semibold cream (caption, 15px from 980px). When `public/products/inspired` has a photo of that perfume (`getInspiredPhoto`), it stands at the left of the plate, 56px wide (72px from 980px) and 2:3. The plate fades out while the photo is zoomed.
- **Name** (headline, `h1`), then one row: "Exclusive" (accent, 15px, with the Aged Gold diamond), "No. 162" (label, gold) and the aroma families (label, muted).
- **Buy panel, perfume** (`product-purchase.tsx`):
  - **Price** (`price-lg`, gold, announced politely when it changes) and under it the formula in caption: "Rp2.000,00 per ml × 30 ml + botol Rp5.000,00".
  - **Ukuran:** three choice boxes in a row, each with a small bottle drawing that grows with the size and the size in caption.
  - **Racikan:** two cards, each with the blend name and its alias in subtitle (Campur _parfum_, Murni _bibit_), a one-line description, and the rate per ml at the bottom.
  - Each group starts with its label on the left and the chosen value in gold italic subtitle on the right ("UKURAN ··· 30 ml"). The visible line is `aria-hidden`; a hidden legend names the group.
  - **Nota racik**, then the action row.
  - **Bibit habis** (the shop marked the perfume's oil as run out, so no variant is `in_stock`): the price turns to the text color with "Stok habis" in label text beside it, as in the general panel. Size and blend can still be chosen and the nota keeps the price, so the buyer still sees what a bottle costs. The stepper and the bag button are switched off, and the WhatsApp link asks whether the perfume is available again.
- **Buy panel, general product** (`general-purchase.tsx`): no size, blend or nota.
  - **Price** (`price-lg`, gold; in the text color with "Stok habis" in label text beside it when sold out, as on the card).
  - **Pilihan** (only when there is more than one variant and each has a label, e.g. the twelve car perfume scents): wrapping choice boxes, 40px tall, with the label in semibold caption. A box shows its own price only when the prices differ, and "habis" in italic only when some labels are in stock and others are not; when everything is sold out a hidden "(stok habis)" is read out instead.
  - The panel opens on the first label in stock. One order line takes at most 20 and never more than the stock left (`available`); switching to a label with less stock brings the quantity down.
- **Action row** (`purchase-parts.tsx`, shared by both panels):
  - **Quantity stepper:** − n +, 54px tall, 44px-wide buttons that switch off at 1 and at the maximum (and both when sold out).
  - **Bag button:** the primary button filling the rest of the row, "Masukkan ke tas · Rp…" with the total for the quantity. Signed in, it puts the item in the bag ("Memasukkan…" while it sends), and a line under the row says "Sudah masuk tas. Lihat tas" or, in Danger, what went wrong in plain words. A guest goes to sign in first, carrying the chosen variant and quantity (`/login?next=…&add=…&qty=…`), and comes back with the item already in the bag. Sold out or not available, it is a switched-off button that says so ("Stok habis").
  - **WhatsApp link** under the row, with the message already typed: "Tanya peracik soal wangi ini di WhatsApp" for a perfume, "Tanya soal produk ini" for a general product, or "Tanya stok" when sold out ("apakah … tersedia lagi?"). Hidden when the shop number isn't set.
  - **Assurances:** three small promises with line icons above a thin rule: "Diracik" (perfume) or "Dikemas" (general product) "setelah pembayaran diterima", "Dikirim dari Karawang", "Pembayaran aman lewat DOKU".
- **Info** (`product-info.tsx`): native `<details>` rows under thin rules, the summary in label text with a + that turns into ×. "Tentang wangi ini" is open on load: the description, then a short list of terms in semibold and values beside them: Inspired by (the experiment of 7 Dec 2026), Aroma (the families with their Indonesian names), Untuk (Pria, Wanita or Unisex) and Cocok untuk (harian, kantor, santai, olahraga, acara, malam, ibadah, always in that order, joined with "dan"). A row the owner has not filled in is left out. No disclaimer follows the rows: "Inspired by" stands on its own (PRODUCT.md, Positioning); "Murni atau campur?" (perfume only) and "Pengiriman & pembayaran" are closed. The shipping text stays neutral until the ongkir scheme is decided (PRODUCT.md).
- **Related products** (`related-product.tsx`): "Kamu mungkin juga _suka_." (headline) above a thin rule, a body line that names the aromas used, and four cards in the product grid. Perfumes come from the main aroma, topped up from the second aroma when it has fewer than four; general products show other general products. Never the product itself, never a product twice, and the section is left out when nothing is found.

### Home Page

The home page (`src/app/(toko)/page.tsx`, parts in `src/features/home/components/`) follows its own concept, **"Stasiun isi ulang"**: Station Parfume is the station where your bottle is filled per ml. It is informative first, like a real shop: prices, categories, how to order and answers are on the page itself. It uses signage instead of decoration, and only the home page uses this vocabulary:

- black boards with a thin full-gold frame and a gold title bar (label text)
- dotted leader rows like the nota racik, tabular figures
- numbered stations on a gold rail, with diamond markers
- "Jalur 01…" lanes with a "→"

No illustrations, glows, particles, marquees or scroll reveals. Motion is only functional: nota rows flash when a value changes, and the station that was changed last fills gold. The exception is the 3D station (see Stasiun Racik 3D): one world that tells the whole order as you scroll the journey, plus the aroma carousel.

Every number comes from the API. If the catalog can't be loaded, a section falls back to its words (the board says prices are on each perfume's page; the stations explain themselves without the simulator) or is left out.

Top to bottom:

- **Journey** (follows the mode; `journey.tsx` is the static hero, `journey-live.tsx` the steps, `journey-stage.tsx` the sticky 3D layer). One section from the hero to delivery, so the owner's story reads as one piece: the same bottle is chosen, measured, filled, paid for, packed and driven away.
  - **Hero:** "Parfum racik _per ml_." (display, "per ml" on one line), a lede, the primary "Lihat semua wangi" and the line button "Tanya di WhatsApp". The text column is at most min(36rem, 44vw) from 980px. The hero copy is static, so it is in the first HTML and is the page's largest paint.
  - **Scent card** (`hero-scent-card.tsx`): a slim bar at the bottom right of the first screen from 980px, under the stage on phones. It moves to the next featured perfume every 8 seconds and stops while hovered or focused, while a step is being used, and once the hero is scrolled away. It shares its perfume with step 01.
  - **Steps** (an `ol` on a gold rail, one panel about a screen tall each, `li[data-story]`):
    - 01 Pilih wangi: the section heading "Begini cara pesan di _stasiun_ kami." (h2, `#stations-title`), then the picker (photo, number, name, aromas, ← →).
    - 02 Takar ukuran: choice boxes with each size's price, and "Besar botol di stasiun sebanding dengan isinya."
    - 03 Pilih racikan: campur/murni boxes with the rate per ml, then the `NotaRacik`, "Lihat {perfume} →" and the note that size and blend are chosen again there.
    - 04 Bayar: QRIS, virtual account or e-wallet (DOKU), the 24-hour payment window.
    - 05 Kami racik & kemas: blended after payment, closed, packed in a sealed box.
    - 06 Dikirim: the statement "Dikemas, lalu dikirim dari _Karawang_ ke seluruh Indonesia." and "Cari yang mirip parfum favoritmu? Tanya di WhatsApp →" (left out without a shop number).
  - **3D layer:** a sticky stage behind the steps, full height on the right from 980px (a background-colored gradient on the left keeps the text readable and fades out in step 06 so the van can cross the whole width) and the top 42svh on phones, under the header, with the steps scrolling up beneath it. See Stasiun Racik 3D.
  - It replaced a separate hero, an icon strip, a size shelf in the price section, the stations simulator and a delivery strip: five scenes in five worlds that the owner found jerky and disconnected.
- **Prices** ("Harga dihitung _terbuka_.", `home-prices.tsx`): the formula in words on the left (rate per ml × size + bottle; the exact price is on each perfume's page) and the **price board** (`price-board.tsx`) on the right, or below on phones:
  - the per-ml rates per grade (Regular and Exclusive, campur and murni, as ranges) and the bottle price
  - a table of the cheapest bottle per size and blend
  - the formula line

  The rates are worked out in `priceBoard()` (`src/features/home/showcase.ts`) from each perfume's lowest price (20 ml campur) and highest price (50 ml murni) minus the bottle. Results that are not whole numbers, or where campur would cost more than murni, are skipped.

- **Lanes** ("Pilih _jalurmu_.", `home-lanes.tsx`):
  - Six tiles: Parfum Regular, Exclusive, parfum mobil, souvenir pernikahan, reed diffuser, and botol, bibit & kantong. Each shows its count or detail and its lowest price (`lanes()`).
  - Regular and souvenir span two columns. The whole tile links (stretched link); the souvenir tile also has a WhatsApp link for bulk orders.
  - Tiles with a photo show it. The two perfume lanes use a photo without a name (`<poster>-scene.jpg`), because a lane stands for many perfumes. A tile without a photo shows its price large on a cream band until the owner's photo arrives (`HOME_PHOTOS`, `src/features/home/photos.ts`).
- **Pilihan _peracik_**: the eight starters in the product grid, noting that card prices are the smallest size (20 ml campur), and "Lihat semua N wangi".
- **Aroma panel** (`#aroma`): see Aroma Panel.
- **FAQ** ("Yang sering _ditanyakan_.", `home-faq.tsx`): the product page's `<details>` rows (`InfoSection`), with "Lihat semua pertanyaan" under the intro as an underlined link to `/faq`. The rows:
  - murni vs campur
  - how prices are worked out (with a live example)
  - when it is blended and shipped
  - finding a similar scent
  - payment and the 24-hour window
  - shipping costs (the four ways to receive an order)
  - souvenirs and bulk orders (with the souvenir price)
  - picking the order up at the shop
- **Story** ("Meracik sejak _2010_.", muted band): a matted photo (the owner's blending-table photo when it arrives), one paragraph, four facts as large gold figures (2010, 13 aroma families, 3 sizes, 2 blends) and the signature.
- **WhatsApp band** ("Cari yang mirip parfum _favoritmu_?"):
  - The gold band with the kawung pattern and ink text, saying many blends are inspired by perfumes the buyer already knows.
  - Three numbered steps: name your favourite perfume, the blender matches its character, you get the number and link.
  - An ink button "Tanya yang mirip" with gold-light text opens WhatsApp in a new tab with "…yang mirip dengan: " already typed. The band names no brand; the buyer names it in their own message.
  - Left out when the shop number isn't set.

### Bag and Account

- **Bag count** (`bag-count.tsx`): a small gold circle with the number of items on the header's bag icon, in ink, tabular figures, "99+" past 99. Hidden when the bag is empty or nobody is signed in.
- **Bag page** (`/tas`, `bag-view.tsx` and `bag-line.tsx`):
  - The page title in headline, then the lines above thin rules: an 80px crop of the product's photo (for a perfume the one without a name, since letters this small only add noise; a cream tile when there is no photo), the name in subtitle linking back to the product, the variant and the price per bottle in caption, the quantity stepper of the product page, "Hapus" as an underlined link, and the subtotal in price text on the right. A line that can no longer be bought says so in Danger caption and is not counted.
  - The total sits in a card with a thin border: "Total (n barang)" in label text and the amount in price text, a caption about shipping, and the payment button, a link to `/checkout`. From 980px it is a 22rem column on the right, sticky 112px from the top; on phones it follows the list.
  - States in muted body text, each with its way out as an underlined link: "Memuat tas…", "Masuk dulu untuk melihat tas kamu. Masuk", "Tas gagal dimuat. Coba lagi".
  - The empty bag (`BagEmpty`) follows the empty result on `/koleksi`: a thin rule, "Tas kamu masih _kosong_." in title, one muted line, then 48px buttons: "Lihat koleksi" (primary), "Pilih menurut aroma" (outline, to the aroma panel on the home page) and "Tanya peracik" (outline, WhatsApp in a new tab, left out without the shop number). Checkout moves the bag into the order, so a buyer who has ordered gets one more muted line: "Barang yang sudah kamu pesan ada di Pesanan saya.", or "Pesanan … masih menunggu pembayaran. Lanjut bayar" while an order waits for payment.
- **Account page** (`/akun`, `account-view.tsx`), where a buyer lands after signing in when no other page waits (staff land on the admin overview). From 980px the menu is a 22rem column on the right, sticky 112px from the top; on phones it follows the content.
  - "Halo, {name}." in title and "Kamu masuk sebagai {email}." in caption.
  - One next step in a card with a thin border: a subtitle, one muted line and the page's only primary button (atelier), sometimes with an underlined link beside it. The first that applies: paid orders waiting, for staff ("Buka pesanan masuk"); an unpaid order with its deadline ("Lanjut bayar"); a bag with items and its total ("Lanjut ke pembayaran", "Lihat tas"); otherwise the empty bag ("Lihat koleksi", "Pilih menurut aroma").
  - "Pesanan terakhir" in subtitle with the newest order as an order row, and "Semua pesanan (n)" when there are more. Left out when the card already names that order.
  - The menu: rows under thin rules ("Tas belanja" with "n barang" or "Kosong", "Pesanan saya" with "n pesanan" or "Belum ada", "Pesanan masuk" for staff with how many wait, "Lihat koleksi", "Pilih menurut aroma"), each with an arrow that turns gold on hover, then "Keluar" as the ghost button.
  - While the bag and the orders load, one muted line takes the card's place and the rows show no counts, so the page never calls a bag empty before it knows. When they fail, a Danger line asks to reload.
- **Sign in and sign up** (`/login`, `/daftar`): the title in headline and one line of body text, then the form in a 28rem column straight on the page (no card), with 48px fields, the primary button and the ghost "Lanjut dengan Google" button (both 54px, full width) around an "atau" rule. Errors are a Danger line under the form in plain words ("Email atau kata sandi salah."). The primary button looks ready from the first paint but only reacts once the page has hydrated, so the browser never sends the form by itself. Under the form, one line leads to the other page and keeps `next`, `add` and `qty`. After signing in, the page in `next` comes first; without one, buyers go to `/akun` and staff to `/admin`. On the sign-in form, a small underlined link "Lupa kata sandi?" sits between the password field and the primary button.
- **Lupa kata sandi** (`/lupa-password`) and **Kata sandi baru** (`/atur-password`): the same frame as signing in, the title, one line of body text and the 28rem column. Lupa kata sandi ends with one line back to Masuk.
  - While the backend sends email, Lupa kata sandi has one email field and the primary button "Kirim tautan". Once it is sent, a status block takes the place of the form and the focus: the email it went to and how long the link works, a muted line (spam folder, the 2-minute wait, staff ask the owner), and the line button "Kirim lagi", which brings the form back with the focus in the email field.
  - While it does not, the line of body text says that the team makes the password over WhatsApp, and the primary button "Minta lewat WhatsApp" opens WhatsApp in a new tab with a message ready. Without a WhatsApp number it is a link to Kontak. When the backend answers 503 after the form was sent, the same block appears under a Danger line and takes the focus.
  - Kata sandi baru has one password field with "Minimal 8 karakter." under it, and "Simpan kata sandi". A link that is spent or incomplete shows one line and the line button "Minta tautan baru" instead of the form. After saving, a status block says that every device was signed out, with the primary button "Masuk".

### Checkout and Orders

- **Checkout** (`/checkout`, `checkout-form.tsx`): the title in headline, then the form and the summary card. From 980px the summary is a 24rem column on the right, sticky 112px from the top; on phones it follows the form. The form is sections under thin rules, each headed in label text: Penerima, Cara terima, Alamat pengiriman, Kurir, Catatan untuk toko.
  - How the order is received and the courier are choice cards, the `CHOICE` pattern of the product page: a thin line on the card surface, solid in the mode's primary color when picked. Each card has the name in subtitle, the shipping cost in caption semibold, and one line on where it goes.
  - Couriers appear only after the province and city are filled, and only those that serve them. Before that, a muted line says so.
  - J&T and JNE add the COD consent in a thin-bordered box: the checkbox, the refused-parcel policy written out under its label, and "Cek perkiraan ongkir di situs …" as an underlined link.
  - The summary repeats the bag (variant, quantity × price, subtotal), names the shipping cost in words ("Gratis", "Dibayar ke kurir saat tiba", "Gratis, ambil di toko") and the amount paid now, then the 54px primary button "Bayar sekarang". Errors are a Danger caption under it.
  - The floating WhatsApp button is hidden here and on `/kontak` (a page that is itself the way to WhatsApp): it reads the address and leaves itself out on these two (`HIDDEN_ON` in `whatsapp-button.tsx`). A marker inside the page would not do: Next.js keeps a page it has left in the document, hidden, so the marker would hide the button on the next pages too. The admin pages have no shop frame, so they have no button at all.
- **Orders** (`/pesanan`, `order-row.tsx`): rows under thin rules: the number and date in caption, the first item in subtitle ("dan 1 lainnya"), the buyer's status in label text colored by meaning (gold: unpaid; Danger: back at the shop; muted: cancelled, expired or refunded), and the total in price text with an arrow that turns gold on hover.
- **Order detail** (`/pesanan/[no]`, `order-detail.tsx`):
  - A status card with a thin border (gold while unpaid, Danger when the parcel is back at the shop): the status in title and what it means in body. While unpaid it adds "Bayar sebelum …" and two 54px buttons, Bayar sekarang (primary) and Batalkan pesanan (line); the cancel confirmation opens in place.
  - Pengiriman as a term list in two columns from 560px: the tracking number with a Salin button and "Lacak di situs …", the address, the note. Riwayat lists the order's moments with times in tabular figures.
  - On the right, the items card in the style of the checkout summary, ending with how it was paid and "Tanya soal pesanan ini lewat WhatsApp".
- **Payment result** (`/pembayaran`, `payment-result.tsx`): one card, at most 36rem. The title in title text and its explanation sit in a polite live region, so the change from waiting to paid is announced. Then the order number, delivery and total as a term list. Paid: "Konfirmasi ke WhatsApp toko" (primary, message prefilled). Unpaid: "Bayar sekarang", plus "Cek lagi" after 2 minutes of checking.

### Admin Frame and Overview (Ringkasan)

The admin is a space of its own in the same app. The shop's pages sit in the `(toko)` route group, whose layout adds the utility bar, header, footer and WhatsApp button (`app/shop-frame.tsx`, also used by the 404 page); `/admin` has its own frame (`app/admin/layout.tsx`). Every admin page follows the Operate rules of the staff orders below.

- **Admin frame** (`features/auth/staff-nav.tsx`): dark in both modes, the Black Frame of the shop header (Deep Ink with the `dark` class, a faint cream hairline along its edge).
  - From 980px, a 15rem side menu, sticky at full height: the logo lockup, the gold ruler, the order search, then the areas as 44px rows, each an icon and a name. The current area sits on a faint cream surface, in semibold, with a gold icon and a short gold tick at its left edge. Pesanan carries the number of paid orders waiting in a small gold block. At the foot: "Lihat toko" (the shop in a new tab), the name and role, the mode toggle, and "Keluar" as the line button.
  - Below 980px, a top bar and a bottom bar. The top bar has the logo, a search button that opens the search under the bar with the cursor in it, and an account button that opens a sheet from the right with the name and role, "Lihat toko", the mode toggle and "Keluar". The bottom bar is fixed: one 64px tab per area, the icon above an 11px label, the current one in cream semibold with a gold icon and a short gold tick at its top; Pesanan carries the waiting count in a gold circle ("99+" past 99).
  - `--staff-bar` is the height of the bottom bar (0 from 980px). The page keeps that much room at its foot, and a bar that sticks to the bottom of a page stops above it (the selection bar of the perfume list).
  - The order search (number, name, phone or tracking number) opens the "Semua" tab of the order list with what was typed. The order list leaves it out, since it has its own.
  - The areas and the roles that may open each are listed in `features/auth/roles.ts`: Ringkasan and Pesanan for all staff; Produk, Stok and Akun for owner and admin. An area stays marked on its inner pages (an order, a tab). An account without areas, such as a buyer who opens `/admin`, gets no menu and no search, and the page says it has no access.
- **Staff page** (`components/shared/staff-page.tsx`): the head of every admin page. The title in title text with the page's actions on its right, and above it, on an inner page, a back link in caption with an arrow ("Pesanan masuk" on an order). The content is at most 72rem wide, with 20px sides (40px from 980px). Inside it the product lists keep a 56rem column and the stock and account lists a 64rem one; the order list, an order, a perfume and an item use the full width.
- **Overview** (`/admin`, `features/staff-overview`), where staff land after signing in when no other page waits. Under the title, a caption: "Pesanan diperbarui otomatis tiap menit." and "Muat ulang".
  - **Jalur pesanan** (`order-flow.tsx`, signature): the way an order goes, drawn on the measuring ruler, in four stations: Perlu diproses, Diproses, Dikirim, Selesai. Each station links to its tab of the order list and has a square mark on the ruler (solid gold when orders are there, outlined when none), the number in large tabular figures (gold for Perlu diproses while orders wait), the name in body semibold and what it means in muted caption. Two columns on phones, four from 760px. Parcels back at the shop are off the way, so they get a box of their own under it, a Danger line with an arrow, only when there are any.
  - **Penjualan** (`sales-overview.tsx`, `sales-chart.tsx`, owner and admin), under the order flow. Sales are paid orders, counted on the day of payment in WIB, minus refunds on the day of the refund; shipping is not part of them (`GET /admin/stats/sales`).
    - The heading with three ranges on its right, "7 hari", "30 hari" and "90 hari", as buttons with `aria-pressed` and the 2px primary underline of the tabs. 30 days at first.
    - One body sentence instead of a big number: the net amount in semibold, the paid orders, the refunds when there were any, then the range before it ("Naik 12% dari 30 hari sebelumnya (Rp3.790.000,00).", "… belum ada penjualan."). The page asks for twice the range at once, so the comparison costs no second request.
    - The chart: one column per day in `--gold-accent` (aged gold on Gading, 5.96:1 on the card; gold on Noir, 7.55:1), at most 24px wide with 2px of air, a 4px round end and a square foot on the zero line. A day without sales has no column; a day that lost more to a refund than it sold goes below the zero line. Hairline grid in `--border`, compact Rupiah ticks on the left ("Rp1,5 jt") and dates under it (every day for 7, every 7th for 30, every 15th for 90, ending on today), both in 11px muted text. It measures its own width.
    - Hover, or focus and the arrow keys (Home and End too), marks the day with a faint band and shows a small box with the net amount first, the long date, the orders and any refund; a polite live region reads the same.
    - Under the chart a muted caption says how it is counted, then "Lihat angka per hari" (a `<details>`) opens the same numbers as a table, newest first.
    - While another range loads, the previous one stays at 60% opacity. No paid order in the range: one muted sentence instead of the sentence and the chart ("Belum ada pesanan yang dibayar dalam 30 hari terakhir.", with the range before when it sold).
  - **Stok menipis atau habis** (`stock-watch.tsx`, owner and admin): ready-made items on sale with 3 or fewer on the shelf, the empty ones first ("Habis" in gold label text, otherwise "Sisa n"), and perfumes whose oil is marked out ("Bibit habis"); the name of such a perfume opens its page. Six rows per group at most, then "Dan n lainnya." and a link to the page that fixes it ("Catat stok", "Atur bibit"). When nothing runs out, one muted sentence says what would appear here.
  - **Pesanan terbaru** (`latest-orders.tsx`): the five newest orders of every status, as rows of the order list, with "Semua pesanan".
  - From 1180px the latest orders take the left column and the stock watch a 22rem column on the right, in that reading order; below 1180px the stock watch comes first. Warehouse and CS have only the latest orders, at full width.
  - Each part loads and fails on its own: pulsing bars while it loads, and a line with "Coba lagi" when it fails (Danger caption under the order flow, whose numbers turn to "–"; muted body text for the others).

### Staff Orders (Pesanan masuk)

An Operate surface for the owner's phone: familiar controls, the sans for all data, the display face only for the page title.

- **List** (`/admin/pesanan`, `staff-order-card.tsx`, `staff-order-table.tsx`): tabs as links under a rule, the active one with a 2px primary underline, each with its count; "Perlu diproses" puts its count on gold while orders are waiting. Below them a 48px search field with a line button.
  - Below 1180px, orders are rows under thin rules: the number and the staff status (label text, gold for waiting, Danger for back at the shop), the recipient in body semibold, the delivery summary and the items in caption, then the paid time and the total.
  - From 1180px, a table with column titles in muted label text: Pesanan (the number, with the paid time under it), Penerima, Pengiriman, Isi, Status and a right-aligned Total. The number is the link; a click anywhere else on the row does the same, except while text in it is selected or with a modifier key (`lib/row-click.ts`). The row turns faint on hover and the number gold.
  - Loading shows three bars that pulse (still under reduced motion); an empty tab says what will appear in it.
- **Detail** (`/admin/pesanan/[no]`, `staff-order-detail.tsx`): one column up to 48rem; from 1180px two columns, the work on the left (status, notices, actions, Pengiriman) and, in a 24rem column on the right, the items in a card and the payments. Riwayat runs under the left column.
  - The order number in title, a status card, and notices in thin-bordered boxes (Danger for a double payment).
  - "Aksi": only the buttons the server allows for the role and status, 54px, the next step primary and the rest line. Each form opens in place below the buttons (no overlay), has a "Tutup" ghost button, and closes after saving; the result is a caption under it.
  - WhatsApp links with the message prefilled: "Kirim resi via WA", "Kabari siap diambil via WA", "Chat pembeli".
  - Then Pengiriman with Salin alamat, the items, each payment attempt in a thin-bordered box, and Riwayat with the time, the event and who did it.
- **Copy button** (`components/shared/copy-button.tsx`): a small line button that reads "Tersalin" for 2 seconds and asks to copy by hand when the browser refuses.
- **Page tabs** (`components/shared/page-tabs.tsx`): the parts of one staff area as links under the page title, in the style of the status tabs above (sentence case, 2px primary underline), without counts. Each tab is a page of its own, so the address says where you are. The product area and the account area use it.
- **Form box** (`components/shared/form-box.tsx`): the box every staff form opens in, shared by the order actions, the stock form and the forms of the product and account pages. A thin border on the card surface with 20px padding, the title in body semibold, one muted caption line that says what saving does, then the form. `FormButtons` is its closing row: the 54px submit button (it reads "Menyimpan…" while saving) and a ghost "Tutup"; stacked on phones, side by side from 560px. A form that belongs to its page and stays open, like the rates of a perfume, has no "Tutup".

### Stock (Stok)

The same Operate rules as the staff orders: the sans for all data, rows under thin rules, forms in place.

- **Stock** (`/admin/stok`, `features/staff-stock`): the items whose stock is counted (general products), in one column at most 64rem wide.
  - **Filter:** a 48px search field that filters while typing, and a "Hanya yang habis" checkbox. Under them a caption with the totals and "Muat ulang". Changing the search or the checkbox closes an open form.
  - **List** (`stock-list.tsx`): the column titles in muted label text, then one block per product under a full-width rule. Below 720px the titles are "Barang" and "Stok di toko"; from 720px the rows line up as columns, "Barang", "Ditahan", "Bisa dibeli" and "Stok di toko", all numbers right-aligned. A product with one unnamed choice is a single row with its name in body semibold. A product with several choices has its name as a heading with "n pilihan" in caption, and one row per choice, inset 16px so its rules are shorter than the product's.
  - **Row:** a button that opens and closes. The name, then the number on the shelf in price text, or "Habis" in gold label text when it is 0, then a chevron that turns when open. Below 720px a muted caption under the name says how much is held by unpaid orders and how much can still be bought; from 720px those are the two middle columns. Another muted caption says why the item is not sold on the website (draft, no price, switched off).
  - **Form** (`stock-adjust-form.tsx`): opens in the form box under the row, with the cursor already in the quantity field. Three choice boxes in one row ("Barang masuk", "Barang keluar", "Hitung ulang"; their labels take two lines below 560px), one muted line that explains the chosen one, the quantity (160px wide) with a live line under it ("Stok tercatat 12, jadi 17."), an optional one-line note, then "Simpan stok" and "Tutup".
  - **After saving:** the form closes, focus returns to the row, and a caption with a small gold check under the row says what the stock is now and, for an item that is sold on the website, whether the website has followed (the same two sentences as on the product page). Under "Hanya yang habis" that row stays in view until the next row is opened.
  - **Riwayat** (`stock-history.tsx`), under the form, or beside it from 1180px (two equal columns): the last 20 changes. The time in muted caption (a 10rem column from 560px), what happened in body with the signed amount in price text on the right, then "Stok jadi n", who did it ("oleh kamu" or "oleh staf lain") and the note in muted caption.
  - **States:** loading shows five pulsing bars; a failed load says so with "Coba lagi"; a failed reload turns the totals caption into a Danger line; a search without a result repeats what was searched.

### Staff Products (Produk)

`/admin/produk` and `/admin/produk/barang` (`features/staff-products`), for owner and admin: the perfumes and the ready-made items, each list in one column at most 56rem wide, under the same Operate rules as the stock page. Every perfume and every item has a page of its own (`/admin/produk/[id]`, `/admin/produk/barang/[id]`), where it is changed; the lists keep the tools that work on many at once.

- **Tabs:** the page tabs, "Parfum" and "Barang jadi". The admin menu keeps "Produk" marked on both.
- **Filter** (Parfum): a 48px search field that filters while typing, and a "Hanya yang bibitnya habis" checkbox. Under them a caption with the totals ("92 parfum · 2 bibit habis") and "Muat ulang". The search and the filter are kept when coming back from a perfume's page.
- **List** (`product-list.tsx`): every row opens the perfume's page.
  - From 720px a table: "Parfum", then "Campur per ml" and "Murni per ml" right-aligned in caption ("Belum ada" in muted text), then "Bibit" ("Tersedia" in muted caption, "Habis" in gold label text). Under the name, in muted caption, why the perfume is not on the website: a draft, hidden, or no rates yet. The name is the link; a click anywhere else on the row does the same, as in the order table.
  - Below 720px one row per perfume under a thin rule: the name in body semibold, with "Exclusive" added for that grade, and "Bibit habis" in gold label text at the end of that line; the two rates in a muted caption ("Campur Rp1.500,00 · Murni Rp3.000,00 per ml", or "Belum ada tarif"); the same second caption; and an arrow on the right.
- **Perfume page** (`/admin/produk/[id]`, `perfume-view.tsx`, `perfume-detail.tsx`): the back link "Semua parfum", the name in title text, and, for a product with more than one scent, the scents as links under it (`?wangi=`).
  - From 1180px two columns: the rates, Harga khusus and Nama dan keterangan on the left; on the right a 22rem column with a card on the card surface (Bibit, Tampil di website and, while the perfume is shown, "Lihat halamannya di website"), then the poster note and Hapus parfum. Below 1180px the card comes first and Hapus parfum last; its buttons are full width on a phone.
  - **Bibit:** the label, one body line that says what the website shows now ("Tersedia. Parfum ini bisa dibeli di website." or "Habis. Parfum ini tetap tampil di website dengan tanda “Stok habis” dan tidak bisa dibeli."), and one 54px line button, "Tandai bibit habis" or "Bibit sudah ada lagi". It saves at once, with no confirmation, because the same button undoes it.
  - **Tampil di website:** only for a perfume that was added on the admin pages. The label, one body line ("Ya. Pembeli melihat parfum ini di katalog." or "Tidak. Pembeli tidak melihat parfum ini."), and one 54px line button, "Sembunyikan dari website" or "Tampilkan di website". It saves at once, like Bibit. A hidden perfume says "Disembunyikan dari website" in the list.
  - **Tarif per ml:** the form box with two number fields, side by side from 560px, Campur first (the order of the product page), then the price table and "Simpan tarif". It has no "Tutup": it belongs to the page and stays open, and after saving its fields show what is stored. A rate is a whole number of rupiah from 1 to 100.000, and both are required.
  - **Harga khusus:** under the form box, the label, one body line that says where a special price is used ("Belum ada. Semua ukuran memakai harga normal." or "Dipakai di 30 ml Campur dan 50 ml Murni."), and a 54px line button, "Atur harga khusus". A perfume without a size on sale does not get this block.
  - **Harga khusus form** (`special-price-form.tsx`): takes the place of the Harga khusus block. One group per bottle size, with the size in label text as its legend, and one number field per blend in two columns, Campur first. A filled field is what a buyer pays for that size; an empty one goes back to the normal price, which stands under each field ("Normal Rp50.000,00"). A special price is a whole number of rupiah from 1 to 100.000.000. "Simpan harga khusus" sends only the sizes that changed; "Tutup" brings the block back.
  - **Nama dan keterangan:** under Harga khusus, the label, one body line with the facts the website shows ("Floral dan Fresh · Unisex · Inspired by …"), and a 54px line button, "Ubah keterangan".
  - **Keterangan form** (`texts-form.tsx`): takes the place of the Nama dan keterangan block, like the Harga khusus form.
    - The name, at most 100 characters, with a note that the address of the page does not change and that the poster keeps the old name until it is made again.
    - The description in a textarea ("Kosongkan untuk memakai keterangan dari dua aromanya."), then Inspired by.
    - The two aroma families as native selects, side by side from 560px, each option with its Indonesian word ("Floral (bunga)"). They must differ.
    - "Untuk" as a native select that starts with "Belum diisi", and "Cocok untuk" as checkboxes in two columns, four from 560px.
    - "Simpan keterangan" sends only the fields that changed; "Tutup" brings the block back.
  - A muted caption above Hapus parfum when the perfume has no poster of its own: "Poster dengan nama parfum ini belum dibuat, jadi fotonya di website foto botol Station Parfume."
  - **Hapus parfum:** the last block. The label, one body line that points to the temporary way out ("Sembunyikan dari website" for a perfume added on the admin pages, "Tandai bibit habis" for the others), and a 54px line button, "Hapus parfum".
  - **The question before deleting** (`remove-question.tsx`) takes the place of that block, in place and without an overlay, like the one on the accounts page.
    - The question in body semibold repeats the name and says "Ini tidak bisa dibatalkan."
    - A bulleted list: the perfume disappears from the website and from the Produk page, orders and payments stay, and its name cannot be used for a new perfume.
    - Then "Ya, hapus parfum ini" (line) and "Tidak jadi" (ghost). Focus moves to the question, not to a button.
  - The page body is a `<fieldset>`, switched off as a whole while it saves, and its content sits in one element inside it. Chrome (seen in version 154) stops drawing the fields of a `FieldGroup`, which is a size container, when a new direct child of the fieldset appears in the same update as a change inside the group.
- **Price table** (`price-preview.tsx`): one row per bottle size and one right-aligned column per blend, titled in label text.
  - It shows what a buyer pays and follows the fields as they are typed: a price that will change is in caption semibold with the present price struck through under it, and the title turns from "Harga di website" to "Harga di website setelah disimpan".
  - A size with a special price says "harga khusus" and does not move with the rate. A blend that is not sold in a size shows a dash.
- **Tambah parfum** (`new-perfume-form.tsx`): the first of three 54px line buttons above the list, stacked on a phone and in one row from 560px. It opens the form box above the list, in place of the buttons.
  - The name, at most 100 characters, with a note that the address of the page is made from it and does not change when the name is changed later.
  - "Grade" as two choice boxes, Regular and Exclusive, solid in the primary color when chosen (the choice style of the product page).
  - The two rates per ml, Campur first, side by side from 560px. Both are required. A muted caption under them names the rates most perfumes of the chosen grade have now ("Kebanyakan parfum Regular memakai Campur Rp1.500,00 · Murni Rp3.000,00 per ml."). Once a rate is typed, the price table shows every default bottle size, with "belum diisi" under a blend that is still empty.
  - Then the fields of the Keterangan form, from the same code (`perfume-fact-fields.tsx`): the description, Inspired by, the two aroma families, "Untuk" and "Cocok untuk".
  - A checkbox "Tampilkan di website sekarang", ticked from the start. Its caption says that an unticked perfume is saved first and shown later from its page.
  - "Tambah parfum" saves; "Tutup" closes the form and returns the focus to the button. When the address made from the name belongs to another product, a Danger line under the name says so and the cursor returns to the name.
  - After saving, the form closes, the search and the filter are emptied, and the new perfume stands in its place in the A to Z list. A caption with a small gold check under the buttons says it was added and ends with "Buka halamannya"; the focus returns to "Tambah parfum".
- **Ubah tarif banyak sekaligus** (`bulk-rate-form.tsx`): a 54px line button above the list. It turns the rows into checkboxes and opens the form box above them.
  - **Quick picks:** one box per group of perfumes that have the same rates now ("Campur Rp1.500,00 · Murni Rp3.000,00 per ml", "60 parfum"), solid in the primary color when all of its perfumes are ticked. They are buttons with `aria-pressed`.
  - Then the count of ticked perfumes with up to six names and "Hapus semua centang", one optional field per blend ("Kosongkan kalau tidak diubah."), and "Simpan untuk n parfum". Once a rate is typed, the price table shows the sizes every perfume has, with "tidak berubah" under the blend that is left empty.
  - A bar between thin rules stays at the bottom of the screen while the list scrolls. It repeats the count and has "Isi tarif baru", which brings the first rate field back into view with the cursor in it.
  - While saving it counts ("Menyimpan 12 dari 60…"). When some fail, only those stay ticked and a Danger line says how many were saved, which failed and why.
- **Ubah harga botol** (`bottle-price-form.tsx`): the third 54px line button above the list, beside the others from 560px. It opens the form box above the list.
  - One number field per bottle size, in three columns from 560px, with "Hanya dijual untuk parfum tertentu." under a size that is not one of the default sizes. A bottle price is a whole number of rupiah from 0 to 1.000.000.
  - Then the price table as an example: the prices of the largest group of perfumes with the same rates, which the note under it names ("Untuk parfum bertarif Campur Rp1.500,00 · Murni Rp3.000,00 per ml, kelompok tarif terbanyak (60 parfum)."). It follows the fields like the table of one perfume.
  - "Simpan harga botol" saves only the sizes that changed. When one fails, a Danger line says which were saved and which was not, and why.
- **Barang jadi** (`/admin/produk/barang`, `goods-view.tsx`): the general products that are not archived.
  - **Filter:** a 48px search field that filters while typing, by the name of an item or of one of its choices. Under it a caption with the total ("16 barang") and "Muat ulang".
  - **List** (`goods-list.tsx`): every row opens the item's page.
    - From 720px a table: "Barang", "Pilihan" (the number, or "Tanpa pilihan") and "Harga" (the price, or the range of the prices, "Rp10.000,00 sampai Rp12.000,00", or "Belum ada harga"), both right-aligned. A click anywhere on the row opens it, as in the order table.
    - Below 720px one row per item under a thin rule: the name in body semibold, a muted caption with the price, or the number of choices and their price range ("12 pilihan · Rp10.000,00 sampai Rp12.000,00"), and an arrow on the right.
    - Under the name, in both, a muted caption when the item, or some of its choices, is not on the website: "Tidak dijual di website", "Harga belum diisi, jadi belum dijual di website", or "1 pilihan tidak dijual di website".
  - **Item page** (`/admin/produk/barang/[id]`, `goods-item-view.tsx`, `goods-detail.tsx`): the back link "Semua barang jadi" and the name in title text, laid out like a perfume page. The card says whether the item is on the website ("Dijual. Pembeli bisa membeli semua pilihannya." or why not) with "Lihat halamannya di website" while it is shown; the form and Pilihan take the left column, and Hapus barang sits under the card.
  - **Form** (`goods-form.tsx`), on the item's page: the name, then one row per choice.
    - A choice has a number field labelled with its name ("Lemon, Rp", or "Harga, Rp" for an item without named choices) and a "Dijual di website" checkbox, beside the field from 560px.
    - A price is a whole number of rupiah from 1 to 100.000.000. A ticked choice needs a price ("Isi harganya dulu supaya bisa dijual."); the message sits under the whole row, so the checkbox stays level with its field.
    - A caption under the choices points to the Stok page, where the stock of these items is recorded.
    - "Simpan barang" sends only what changed, and the form has no "Tutup". After saving its fields show what is stored, keeping what was typed and not yet saved. When the prices were saved and the name was not, a Danger line says which part was saved.
  - **Tambah barang** (`new-goods-form.tsx`): one 54px line button above the list. It opens the form box in its place.
    - The name, at most 255 characters, the category as a native select that starts with "Pilih kategori", then "Harga, Rp" and "Stok awal" side by side from 560px, and a "Dijual di website" checkbox, ticked from the start.
    - An item that is sold needs a price. The stock is required and may be 0; a caption says it is the number the shop has now and that it is kept in the stock history.
    - After saving, the form closes, the search is emptied, and the new item is the last row. A caption under the button says how many are in stock, or that the item shows "Stok habis", or that it is not sold yet, and ends with "Buka halamannya"; the focus returns to "Tambah barang".
  - **Pilihan** (`goods-detail.tsx`): under the form, the label, one body line and a 54px line button, "Tambah pilihan", like the blocks of a perfume page.
    - The line counts the choices and says that a new one comes last ("5 pilihan. Pilihan baru tampil paling akhir di halaman barangnya.").
    - For an item sold as one thing, with a single choice without a name, it says that adding a choice also names that one.
  - **Tambah pilihan** (`new-choice-form.tsx`): the form box takes the place of the form of the item. "Tutup" brings that form back, with the focus on the button.
    - The name of the choice, at most 100 characters, then "Harga, Rp" and "Stok awal" side by side from 560px, and "Dijual di website", ticked from the start. Price and stock follow the rules of Tambah barang.
    - A name that another choice of the item already has is refused before sending. A name the backend still refuses (one that only differs in punctuation, for example) gets "Sudah ada pilihan dengan nama ini atau yang hampir sama. Pakai nama lain." under the field, with the focus on it.
    - An item with a single choice without a name first asks a name for that choice ("Nama pilihan yang sudah ada", with its price in the hint). The cursor starts there, and the two names must differ.
    - After saving, the form closes and the Pilihan line counts the new choice. A caption under it says how many are in stock, that the choice cannot be bought without stock, or that it is not sold yet, and the new name of the existing choice when it got one.
  - **Hapus barang:** the last block of the page, with the same question before deleting. Its body line points to unticking "Dijual di website" for a pause, and the list adds that the item leaves the Stok page and that its stock history stays.
- **After saving** on a product page: the page stays, a form that was opened for it closes, and a caption with a small gold check under what was saved says what changed and whether the website has followed ("Website sudah mengikuti.", or "Website mengikuti dalam beberapa menit." when the storefront cache could not be cleared). The focus returns to the button that saved (or that opened the closed form). A failure is a Danger line in the same place. After a change for many perfumes or of the bottle prices the caption sits under the buttons above the list, and the focus returns to the button that opened the form.
- **After deleting:** the page says so in body text ("Kasturi Kijang sudah dihapus. Website sudah mengikuti.") with "Kembali ke daftar parfum" (or "barang"), and the focus moves to that sentence.
- **States:** loading shows five pulsing bars; a failed load says so with "Coba lagi"; a failed reload turns the totals caption (on a product page, a caption under the title) into a Danger line; a search without a result repeats what was searched. A product page for an address that is not a number, or for a product that is gone, says so with a link back to its list.

### Staff Accounts (Akun)

`/admin/akun` and `/admin/akun/staf` (`features/staff-accounts`): the buyers, for owner and admin, and the staff, for the owner. Each in one column at most 64rem wide, under the same Operate rules as the stock page.

- **Tabs:** the page tabs, "Pembeli" and "Staf". The admin menu keeps "Akun" marked on both. An admin who opens "Staf" gets one sentence, that only the owner manages staff accounts, with a link back to the buyers.
- **Search** (Pembeli): a 48px search field with the line button "Cari", like the one of the staff orders.
  - It asks the server, by a part of the name or of the email.
  - It is never written into the address, so an email does not end up in the browser's history.
  - Under it "Hasil untuk “…”. Hapus pencarian", which also puts the cursor back in the field.
- **Count:** a muted caption with the total ("12 pembeli") and "Muat ulang". The page shows the 50 newest accounts. With 50 on screen the caption says how to find the rest ("50 pembeli terbaru. Cari dengan nama atau email untuk menemukan yang lain.").
- **List** (`account-list.tsx`): one row per account under a thin rule, with a chevron that turns when open.
  - From 720px the rows line up as columns under muted label titles: "Nama" in body semibold, "Email", "Pesanan" for buyers ("3 pesanan", with "1 belum selesai" under it) or "Peran" for staff, and "Terdaftar" (the day only).
  - Below 720px the email is a muted caption under the name, and on the staff tab the role is in muted label text at the end of the name line ("Admin", "Pemilik"). Names and emails wrap inside the column, however long they are.
  - A second caption, "Akun kamu", on the row of the signed-in account.
- **Panel** (`account-panel.tsx`), opens in place under the row; from 1180px the facts take a 20rem column on the left and the actions sit beside them:
  - Three facts as a term list, like Pengiriman on a staff order: "Terdaftar", "Masuk dengan" ("Email dan kata sandi" or "Google") and, for a buyer, "Pesanan" ("3 pesanan, 1 belum selesai" or "Belum pernah memesan").
  - **Kata sandi:** the label, one body line that says who it is for, and a 54px line button, "Buat kata sandi baru". An account that signs in with Google gets the line "Akun ini masuk dengan Google, jadi tidak memakai kata sandi." and no button.
  - **Kata sandi form** (`password-form.tsx`): the form box takes the place of that block.
    - One field that shows what is typed, because staff read the password to its owner. It is not offered to the browser's password manager.
    - The line under the title says that every device is signed out.
    - "Simpan kata sandi" and "Tutup".
  - **Hapus akun:** the label, one body line, and a 54px line button, "Hapus akun".
  - **The question before deleting** takes the place of that block, in place and without an overlay.
    - The question in body semibold repeats the email (the name for staff) and says "Ini tidak bisa dibatalkan."
    - A bulleted list says what is erased, what stays and that the email can register again.
    - An account with unfinished orders gets one more semibold sentence.
    - Then "Ya, hapus akun ini" (line) and "Tidak jadi" (ghost).
    - Focus moves to the question, not to a button, so a second Enter deletes nothing.
  - The owner's account shows the facts and one muted sentence: it cannot be changed or deleted here.
- **Tambah admin** (Staf, `new-staff-form.tsx`): a 54px line button above the list, full width on phones. It opens the form box in its place: name, email and a first password in a field that shows what is typed. An email that is already in use comes back as a Danger line above the buttons.
- **After saving:**
  - A new password closes the panel, returns focus to the row and puts the caption with the small gold check under it.
  - A new admin appears as the first row, with that caption and the focus.
  - After a deletion the row is gone, so the caption sits above the list, and focus goes to the search field (to "Tambah admin" on the staff tab).
- **States:** loading shows pulsing bars; a failed load says so with "Coba lagi"; a failed reload turns the count into a Danger line; a search without a result repeats what was searched; without any buyer the page says "Belum ada pembeli yang mendaftar."

### Info Pages

Reading pages: `/tentang`, `/kontak`, `/faq`, `/pengiriman`, `/pengembalian`, `/syarat-ketentuan`, `/kebijakan-privasi`. The frame and the opener carry the atelier; the text itself stays calm, one column, no cards and no decoration.

- **Opener** (`features/info/components/info-page.tsx`): the measuring ruler (`takar`), the page title as the `h1` in headline with one italic word in gold, a lede in muted body text at most 56 characters wide, and for policy pages "Diperbarui …" in caption. No eyebrow label above the title.
- **Document** (`info-document.tsx`), for pages with several sections:
  - From 980px, a contents rail on the left (14rem, 15.5rem from 1180px), sticky 112px from the top: "Isi halaman" in gold label text, then the section links in caption on a thin vertical line with a short gold tick per link, like marks on a measuring scale. It scrolls on its own when it is taller than the screen. Below 980px the same list sits above the text.
  - The sections form one column, at most 48rem wide: the title in title text, the body in muted body text, a thin rule between sections. Anchor jumps stop 112px from the top, clear of the sticky header.
  - Inside a body: links are underlined and semibold in the foreground color, gold on hover; `strong` is semibold in the foreground color; bullets are small gold squares; numbered steps have gold semibold numbers.
  - The rail does not highlight the section being read. It is plain links, with no script.
- **Facts** (`info-facts.tsx`): a term list for short facts (a courier's area, cost and tracking; what data is kept). Two columns from 560px, the term semibold in the foreground color on the left (7.5rem); stacked on phones.
- **Closing row** (`info-ask.tsx`): a thin rule, "Belum ketemu _jawabannya_?" in title text with one line of body text, then the primary button "Tanya di WhatsApp" (left out when the shop number isn't set) and a line button to the next useful page. Buttons are 54px (`size="atelier"`).
- **FAQ page** (`/faq`): the Document layout with one section per topic. Each section holds the product page's `<details>` rows (`InfoSection`) under a thin rule; the last row of a section has no rule of its own, so sections are separated by one line, not two.
- **Contact page** (`/kontak`): two columns from 980px. Left: "WhatsApp" with the shop number in title text in gold (a link), one line of body text, then rows under thin rules, one per topic, each opening WhatsApp with a message already typed (arrow up-right, gold on hover). Right: "Lokasi" as Facts and "Jawaban cepat" as rows to the other info pages (arrow right).
- **About page** (`/tentang`): the opener, then four blocks 86px apart (130px from 980px):
  - a matted photo with a caption beside "Diracik per _pesanan_." and the badge logo as a signature;
  - "Cara kami _meracik_.": four principles as rows under thin rules, the name in title text on the left and one sentence on the right;
  - "Yang kami _racik_.": the 13 aroma families as a grid of links to `/koleksi?note=…` (the name in subtitle, its Indonesian word in the italic accent), then two buttons;
  - a closing row like the one above, with "Tanya peracik".
- **Policy text** is written in the brand voice: "kamu", short sentences, the labels of buttons and statuses quoted exactly as the website shows them. Numbered sections only on the terms and the privacy pages.

### Inputs / Fields

- **Style:** a white background with a thin border (input token), sharp, 48px tall for comfortable tapping. The text is 16px on phones, so the browser does not zoom in on focus, and 15px from 768px.
- **Focus:** the border and ring change to the ring color (gold-dark on light).
- **Error / Disabled:** a Danger-colored message under the field. Disabled fields are faded but still readable.
- **Textarea** (`ui/textarea.tsx`): the same style, at least 96px tall, growing with its text. For the address and the note at checkout.
- **Select** (`ui/native-select.tsx`): the browser's own select in the same 48px style, with a chevron on the right, so phones open their own picker. For long lists such as the 38 provinces. The placeholder option ("Pilih provinsi") is muted while it is selected.
- **Checkbox** (`ui/checkbox.tsx`): a sharp 20px square on the card surface, filled with the mode's primary color with a check mark when ticked, like the filter checkboxes. The label sits on its right; for long text (the COD consent) the row is aligned to the top.

### Logo

The owner's official logo (`src/assets/brand/logo-original.webp`): a sprig, the text "STATION / PAR / FUME" with "EST 2010", a thin circle, "PURE NATURE", and a pink brush stroke. The website uses versions cut from this file, never a redrawing or a substitute typeface.

- **Lockup** (sprig + text, no circle): in the header and anywhere with limited height (about 64px), so the text stays readable.
- **Badge** (the full round logo): in the footer, the about page, and other roomy spots, at 160px or wider.
- **Link:** the logo leads to the home page, and in the admin frame to the overview (`/admin`).
- **On black:** sprig, text, and circle in cream; the pink brush becomes a faint gold (about 30%).
- **On light:** the original colors, black with the pink brush.
- **Icon** (the sprig alone, cut from the top of `sprig-dark.png`): cream on Deep Ink, for the browser tab (`src/app/favicon.ico`, 16, 32 and 48px) and the home screen (`src/app/apple-icon.png`, 180px). The full logo is unreadable at these sizes. The strokes are thickened a little at 16 and 32px so the sprig survives.
- **Link preview** (`src/app/opengraph-image.tsx`, 1200×630): the cream logo centered on Deep Ink, with the gold ruler along the bottom edge. Used for every page that has no photo of its own; a product page with a photo uses its square photo (a perfume's poster with its name, or a general product's own photo).
- Don't put the logo on a busy photo, recolor it outside these two tones, or stretch it.

### Navigation

- **Header:** sticky and solid Deep Ink (#0a0a09) in both modes, the same neutral black as the utility bar, with a faint cream hairline between them. No transparency (it turns grey over a light page) and no warm or reddish black (it clashes with the gold). The logo lockup is on the left, uppercase navigation in the middle, and Cari/Akun/Tas plus the sun/moon mode toggle on the right, with a gold bag badge. A measuring-tick ruler sits under it.
- **Utility bar:** Deep Ink, with three short messages that rotate gently.
- **Admin:** the admin pages have their own frame instead of the header, utility bar and footer. See Admin Frame and Overview.
- **Aroma mega menu:** follows the mode (ivory in Gading, Deep Ink in Noir) under a crisp gold top rule. Three columns: a heading with one italic word, a short line, and "Lihat semua koleksi"; the 13 families as a numbered list (01–13 in gold, the name in Fraunces, the Indonesian name in italics) read top to bottom in three columns; and an ingredient photo in a thin inset frame that changes with the highlighted family (the atelier photo for families without one). No swatch dots here.
- **Mobile:** the navigation becomes a single menu button; the logo and the bag stay visible. The phone menu slides in from the left and follows the mode: the logo, numbered links (01–04) in large Fraunces, the aroma list in two columns (name and italic Indonesian name), then the WhatsApp button (the primary button: black in Gading, gold in Noir), small links, and the mode toggle.

### Nota Racik (signature)

The price breakdown on the product page looks like a white receipt with scalloped edges (`nota-racik.tsx`). It shows the italic title "Nota racik" and the atelier number, then dotted rows in body text: scent, blend, rate × ml, bottle, "Jumlah × n" (from two bottles), and the total in bold. Rows whose value changed flash gold briefly (not under reduced motion). Perfumes only: a general product has nothing blended, so no nota.

### Aroma Panel (signature)

On the left, the list of 13 aroma families. On the right, a black panel framed by a thin gold line, with a still, soft glow in the family's color, the large family name with its Indonesian name in italics, example scents, and an ingredient photo on a hanging tag.

On the home page the panel opens with the **aroma carousel** (`aroma-carousel.tsx`, the page's second canvas): the 13 tubes of the station on a round lacquer base, numbered like the list. Choosing a family turns the carousel the short way until its tube is in front, lifts it a little and lights it, while the others dim. The canvas is transparent, so the glow shows through. From 980px the photo tag hangs at the top right beside the carousel; on phones it stays at the bottom. Without WebGL the panel is as before.

Links to `/#aroma` (from the bag and the account page) land on this section. The section streams in after the page arrives, too late for the browser's own jump to the anchor, so the panel scrolls it into view when it mounts.

### Stasiun Racik 3D (signature)

**One world, one story** (`src/features/home/three/`, React Three Fiber). A curved perfume organ in black lacquer and brass: 13 glass tubes of bibit, one per aroma family and numbered 01–13, with liquids from straw to oud. A brass manifold and gooseneck spout stand over a square glass bottle with a gold ball cap (the owner's real shape) on a black turntable, with a meter that counts ml and rupiah. In the same room: a rack with the 20, 30 and 50 ml bottles, a packing spot, a brass rail, and the black van with the official sprig and wordmark. The bottle label carries the sprig, the number, the name, the size and the blend.

- **The story** (`journey-scene.tsx`, a single value `s` from 0 to 6 taken from which step is in the middle of the screen; every motion is a continuous function of `s`, so scrolling back plays it backwards):
  - 0 hero: the featured perfume fills on its own loop (cap lifts, the family's tube glows, the meter counts to its 30 ml campur price).
  - 1: the camera moves to the tubes; the chosen family's tube rises and glows gold; the bottle drains for the new order.
  - 2: the size rack slides in; changing the size sends the bottle back to its slot and brings the chosen one to the turntable.
  - 3: scrolling pours: the stream, the level, and the meter's ml and rupiah rise together and stop on the variant's price, the nota total. Murni is a deeper liquid than campur.
  - 4: the meter is stamped "LUNAS" and the cap goes back on.
  - 5: a tray rides in on the rail, the bottle steps in, the cover lowers and a gold seal appears.
  - 6: the van arrives, its side door slides open, the same box rides the rail into it, the door closes and the van drives off to the left.
- **Smoothness:** scroll only sets a target; `s` follows it with a critically damped spring each frame, so a jerky scroll still moves smoothly. The camera rides one spline through seven shots (with holds while a step is read), at a constant lens, with the hero's off-centre framing on desktop. Wheels turn by the distance travelled and the van's nose dips with its acceleration.
- **Day and night:** Gading is a seamless cream studio in soft daylight; Noir a dark studio with a warm lamp and the organ's back panel lit from within. Switching modes fades between them.
- **Business rules:** text, prices and buttons stay HTML; the canvas is decorative (`aria-hidden`). Its code starts downloading as soon as the page is interactive, and the scene is mounted after the page has loaded, when the browser is idle; it is built in a React transition in small slices, its shaders are compiled off the main thread before it fades in over 0.5 s, and it draws only while on screen with the tab visible. There are two canvases on the page: the journey, and the aroma carousel, built only when it comes within a screen of the viewport. When the journey appears it shows the step on screen at once instead of playing the earlier steps.
- **Measured** (production build, headless Chrome, whole page scrolled): no long task and no frame over 17 ms at normal CPU; no long task and two frames of 33 ms with the CPU slowed 4×.
- **Quality:** one shared level steps down on slower devices (pixel ratio up to 1.5, glass, shadow resolution, bloom), first from the device, then from the measured frame rate. Moving objects use soft blob shadows; still ones a contact shadow drawn once.
- **Fallbacks:** under reduced motion `s` snaps to each step's finished state, without transitions. Without WebGL2, or with Save-Data, the atelier photo is shown and no three.js is loaded; all steps still work.
- **Assets:** labels, plates, the meter, the stamp and the van's livery are drawn on canvases in the site's fonts and from the official logo files. Nothing loads from a CDN.
- **Not everything is 3D:** product cards, lanes and the story stay photographs, because the owner's real photos earn more trust than models.

## Do's and Don'ts

### Do:

- **Do** keep the black frame (utility bar, header, footer) in both modes, build everything else with the mode tokens so it works in Gading and Noir, and let gold be the only accent.
- **Do** use gold-dark for gold text on light surfaces (`text-gold-accent` does this in Gading).
- **Do** display the owner's product photos matted, as the square images in `public/products` (made by `scripts/product-photos/make.py`). They show the bottles and stop above the poster's name banner, which can carry another brand's text. The poster's own "STATION PERFUME" title is removed; a perfume's poster carries its name in the site's own type instead, and the name is also set below the photo.
- **Do** keep all corners at 0px, except the functional circles listed in Shapes.
- **Do** use slow, calm motion: reveals take about 1.1s with an ease-out curve, and every animation stops under `prefers-reduced-motion`.

### Don't:

- **Don't** use arched frames or arch shapes. The owner rejected them in v2.
- **Don't** copy another brand's look, logo, or copy (the owner rejected the Creed-like v3).
- **Don't** use pastel or terracotta-and-sage palettes as the main colors. The owner said v4 was not elegant.
- **Don't** show another perfume brand's name, logo, or bottle anywhere in the UI, except in the "Inspired by" plate and row (see PRODUCT.md, Brand Commitments).
- **Don't** use plain gold (#c8a15a) for text on cream or paper.
- **Don't** put a small uppercase label (eyebrow/kicker) above a heading. Prototype v5 had these, but the impeccable craft floor bans them: the heading carries itself.
- **Don't** tint dark surfaces brown or use brown-grey text on black.
- **Don't** hard-code light or dark colors in a component that should follow the mode.
- **Don't** redraw the logo, set "Station Parfume" in another typeface as a replacement logo, or use the old spelling "Station Perfume".
