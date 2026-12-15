# Peking Chinese Takeaway website

A one-page website: menu, about, opening hours and directions. No build step and no dependencies.

## Files

| File | What it is |
|---|---|
| `index.html` | The page layout |
| `styles.css` | Colours, fonts and spacing (colours are at the top) |
| `site-data.js` | **All the content**: menu, prices, phone, address, hours, About text, allergy advice |
| `app.js` | Builds the menu, search and "today's hours" from `site-data.js` |

To preview it, open `index.html` in any browser. To put it online, upload all four files to any static host (Netlify, GitHub Pages, Cloudflare Pages and so on).

## Changing prices or dishes

Open `site-data.js` in a text editor. Each dish is one line, like this:

```js
{ no: "36", name: "Chicken with Cashew Nut", price: "6.20" },
```

Change the number in quotes, save, and refresh the page. The instructions at the top of the file explain the other fields.

## Still to confirm with the owner

- **Business name.** The brief says "Pekking", but the shop sign, the menu and Google Maps all say **Peking**, so the site uses "Peking". To change it, edit `name` and `shortName` in `site-data.js`.
- **Phone number, opening hours and Facebook link.** These come from the Google Maps listing, not from the owner.
- **How to order.** Nothing confirms phone orders, delivery, online ordering or payment methods, so the site only says "pop in or give us a ring". Edit `howToOrder`.
- **#130 King Prawn Fried Rice (£6.90).** The price was faint in the photo, so it shows a yellow "Owner to check" flag. Delete the `review:` text once it's checked.
- **#120 Special Curry.** The shop menu says "Kind Prawns". The site says "King Prawns".
- **Set dinners go A, B, C, E.** There is no D on the shop menu, so the site leaves it out too.
- **Prices date from photos taken around April to May 2026.** Check that they're still current.
- **About text** is a neutral placeholder. Replace it with your own words if you'd like.
