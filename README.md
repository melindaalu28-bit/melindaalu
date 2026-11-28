# Melinda Lu

Static personal website. The main navigation has four tabs: About me, Research, In Action, and Beyond Work. Art & Design in Beyond Work links to the Melinda Upcycles Linktree.

## Local preview

Open `index.html` in a browser. No build step is required.

## Beyond Work corkboard

The photobooth strips and individual snapshots use images in `img/corkboard/`.
Edit the image paths and alt text in `beyond-work.html` to change the collage.

## Travel map

Edit `visitedPlaces` in `places.js` to add or change a destination. Each entry
uses a `name`, `coordinates` as latitude and longitude, optional `featured: true`
for a star sticker, and an optional `photos` array with `src` and `alt`.
Photos open as polaroids from the map pin without captions. The map uses
Leaflet, Leaflet.markercluster, and OpenStreetMap tiles, and needs an internet
connection.
For a local map preview, serve the directory over HTTP with
`python3 -m http.server 8000`.

## Culture & Curiosity bookshelf

Edit the shelf items in `culture-and-curiosity.html` to update the collection.
Each selectable item uses `data-kind` and a `.shelf-title`; albums also use
`data-artist` (also used for book authors). Styling and selection behavior live in `bookshelf.css` and
`bookshelf.js`.

## Art & Design desk

The desk content and Linktree link live in `creativity.html`; its layout is in
`creative-studio.css`. Images and transparent outfit cutouts are in
`img/creative-studio/`.

## Made at Home cookbook

The cookbook is on the Movement & Wellness page; link directly to it with
`wellness.html#made-at-home`.

The book is an interactive ingredients list. Edit `cookbook-data.js` to update
or add a dish with a unique `id`, a `chapter` matching one of the chapter IDs,
a `title`, optional `photo` and `photoAlt`, and an `ingredients` array. Use
quoted strings for each ingredient. Place personal photos in `img/cookbook/`
and use paths relative to `wellness.html`. Page controls and ingredient
checkboxes are handled by `cookbook.js` and styled in `cookbook.css`; checkbox
selections last until the page is reloaded.

## Movement & Wellness

The weekly workout split, activity overview, personal bests, and gratitude
prompts are on `wellness.html`; edit the split in `wellness.js` and the displayed
records in the page markup. Journal notes stay in the current page and are not
stored or sent.

## Order form

The MelindaUpcycles order section embeds this Google Form:

```text
https://docs.google.com/forms/d/e/1FAIpQLSd_TajrTkskWyVPr92_fwwdVXIuC5BaPI_NsI0eacnYeDd29A/viewform
```

To receive submission notifications:

1. Open the form while signed in as the account that should receive
   notifications, or add that account as a form editor.
2. Go to the form's `Responses` tab.
3. Open the three-dot menu.
4. Turn on `Get email notifications for new responses`.

Google's built-in notifications alert the subscribed editor when a new response
arrives. If the email needs to include every submitted answer in the body, use a
Google Forms notification add-on or an Apps Script connected to the response
sheet.
