# TripBloomsss Travel Website

This is a ready-to-upload static travel booking website.

## Files Included

- `index.html` — main travel booking website
- `contact.html` — contact page
- `privacy.html` — sample Privacy Policy
- `terms.html` — sample Terms and Conditions
- `affiliate-disclosure.html` — sample Affiliate Disclosure
- `assets/styles.css` — website design
- `assets/config.js` — destination data, affiliate links, and form endpoint
- `assets/script.js` — search, filters, packages, and form behavior

## How to Add Your Affiliate Links

Open:

```txt
assets/config.js
```

Find each destination and replace the `affiliateLink` value.

Example:

```js
affiliateLink: "https://your-real-affiliate-link.com"
```

Recommended affiliate programs to apply for:

- Booking.com Affiliate Partner Program
- Agoda Affiliate Program
- Klook Affiliate Program
- Travelpayouts
- Trip.com Affiliate Program
- GetYourGuide Affiliate Program
- Viator Affiliate Program

## How to Receive Booking Requests

The form is currently in demo mode.

To receive real messages:

1. Go to https://formspree.io
2. Create a free account
3. Create a form
4. Copy your endpoint
5. Open `assets/config.js`
6. Paste it here:

```js
const FORM_ENDPOINT = "https://formspree.io/f/yourFormId";
```

## How to Publish on Netlify

1. Go to https://netlify.com
2. Log in or create an account
3. Click **Add new site**
4. Choose **Deploy manually**
5. Drag and drop the whole `tripbloom_travel_website` folder
6. Netlify will give you a free live website link

## How to Publish on Vercel

1. Go to https://vercel.com
2. Create an account
3. Create a new project
4. Upload this folder or connect it to GitHub
5. Deploy as a static website

## Before Launch Checklist

- Replace TripBloomss with your real travel brand name
- Replace contact email and phone number
- Replace affiliate links
- Add your Formspree endpoint
- Review legal pages
- Add your logo
- Buy a domain name
- Connect the domain to Netlify or Vercel


## Latest Update

- Expanded the website into a worldwide travel booking style website with 40+ destinations.
- Removed fixed package prices so pricing matches the live offer on the affiliate booking website.
- All booking buttons use this Trip.com affiliate link: https://trip.tpk.lv/6xyEHHYN
- Visitors can search for listed destinations or request/check deals for custom destinations.


## Travelpayouts White Label Added

The homepage now includes your Travelpayouts Main White Label search widget:

```html
https://tpwgts.com/wl_web/main.js?wl_id=17080
```

Widget container:

```html
<div id="tpwl-search"></div>
```

Results URL:

```txt
https://tripblooms.com
```

Upload this updated folder to your hosting platform after extracting the ZIP.


## Travelpayouts White Label Updated

The website now uses the updated Travelpayouts White Label ID:

```txt
wl_id=17081
```

Included containers:

```html
<div id="tpwl-search"></div>
<div id="tpwl-tickets"></div>
```


## Clean Website Update

The homepage was simplified into a cleaner, more professional travel booking website.

Kept Travelpayouts White Label code:

- Main script: https://tpwgts.com/wl_web/main.js?wl_id=17081
- Search widget: `<div id="tpwl-search"></div>`
- Results widget: `<div id="tpwl-tickets"></div>`


## Premium Visual Redesign

This version updates the website to look more legit and visually polished with:

- Elegant navy, cream, and gold color palette
- Playfair Display headings + Inter body font
- More premium hero section
- Cleaner cards, sections, and spacing
- Travelpayouts White Label code still kept:
  - wl_id=17081
  - <div id="tpwl-search"></div>
  - <div id="tpwl-tickets"></div>


## Logo and Tropical Brand Redesign

This version adds the uploaded TripBlooms logo and updates the website visual identity to match it:

- Warm cream background
- Sunset orange and golden accents
- Ocean blue details
- Deep palm green typography and footer
- Baloo 2 logo-style brand font
- Playfair Display for elegant headings
- Inter for clean professional body text
- Travelpayouts White Label code is still included:
  - wl_id=17081
  - <div id="tpwl-search"></div>
  - <div id="tpwl-tickets"></div>


## Final White Label Layout Update

This version keeps the custom TripBlooms layout outside the Travelpayouts widget:

- Custom TripBlooms Header
- Custom TripBlooms Hero section
- Travelpayouts White Label Search inside the page
- Travelpayouts Results container inside the page
- Custom TripBlooms Footer
- Affiliate backup button added

Travelpayouts White Label:
- wl_id=17081
- <div id="tpwl-search"></div>
- <div id="tpwl-tickets"></div>

Affiliate link included:
https://trip.tpk.lv/6xyEHHYN


## Premium Professional Redesign

This version was redesigned to look more legitimate and less template-like:

- Cleaner editorial-style homepage
- More premium cream/green palette
- Professional Manrope + Playfair Display typography
- Less clutter and fewer loud colors
- Custom header, hero, and footer kept outside the White Label widget
- Travelpayouts White Label kept:
  - wl_id=17081
  - <div id="tpwl-search"></div>
  - <div id="tpwl-tickets"></div>
- Affiliate backup link included:
  https://trip.tpk.lv/6xyEHHYN


## Clean Font + Warm Background Update

Updated to a warm sand/cream professional background and a cleaner font system:

- Plus Jakarta Sans for all text
- Softer headings with cleaner spacing
- Warm sand/cream background instead of plain white
- Travelpayouts White Label remains unchanged
- Affiliate link remains included


## Option 3 Tropical Travel Brand Final

This version uses the Travelpayouts White Label search box as the main hero search area.

Design direction:
- Tropical travel brand
- Sunset orange, ocean blue, palm green, warm sand
- Clean modern fonts: Plus Jakarta Sans + Outfit
- Booking search is placed at the top in the hero section

Kept:
- TripBlooms logo
- Travelpayouts White Label wl_id=17081
- <div id="tpwl-search"></div>
- <div id="tpwl-tickets"></div>
- Affiliate link: https://trip.tpk.lv/6xyEHHYN
- Support email: support@tripblooms.com
