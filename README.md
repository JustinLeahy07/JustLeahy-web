# justleahy.com

My website: photos, research, and writing.

**[justleahy.com](https://justleahy.com)**

<p>
  <img src="images/photos/small/landscape/moraine-lake-2.jpg" width="32%" alt="Moraine Lake in Banff National Park" />
  <img src="images/photos/small/wildlife/northern-cardinal-2.jpg" width="32%" alt="Northern Cardinal" />
  <img src="images/photos/small/landscape/horseshoe-bend.jpg" width="32%" alt="Horseshoe Bend, Arizona" />
</p>

## What's on the site

| Page | What's there |
| --- | --- |
| Home | `index.html` |
| Photos | `photos.html`: the map and every place, plus `landscape.html` and `wildlife.html` (the life list is at the bottom of that one) |
| Work | `work.html`: research and writing |
| About | `about.html` |
| Contact | `contact.html` |

## Where the files are

```text
├── index.html, photos.html, …  Main pages
├── trips/                      One page for each park or place (acadia.html, zion.html, …)
├── images/
│   ├── photos/small/           What the galleries show, in one folder per page
│   ├── photos/large/           What opens when you click a photo
│   ├── work/                   Pictures on the Work page
│   └── about.jpg, justin.jpg   Pictures of me (cropped.jpg is the tab icon)
├── assets/
│   ├── css/site.css            All the styles
│   ├── js/places.js            Every pin on the map
│   ├── js/lifers.js            Life list map and search
│   ├── js/photos.js            The photo pop-up with the world map
│   └── fonts/                  Gotham
├── archive/                    Old pages the menu no longer links to, with their own pictures and styles
│   └── old-setup/              Leftover setup files from Replit and Tailwind; the site doesn't use them
├── 404.html                    "Not found" page; also sends old addresses to the right place
├── CNAME                       Connects the site to justleahy.com; don't move it
└── .github/workflows/          Publishes the site
```

A few short pages (`map.html`, `now.html`, `ornithology.html`) only send old links to the new ones.

## Making changes

It's plain HTML, CSS, and JavaScript, so there's nothing to install. To see it on your computer, run this in the folder and open <http://localhost:8000>:

```bash
python3 -m http.server 8000
```

Anything that lands on the `main` branch goes live. The **Actions** tab shows progress.

### Adding a photo

1. Save a copy about 1900 pixels wide in `images/photos/large/<page>/` and one about 800 pixels wide in `images/photos/small/<page>/`, with the same name.
2. On the page, copy an existing photo's `<a>…</a>` block and change the file names, `width` and `height`, and what the pop-up says:
   - `data-what`: the species, or leave it empty
   - `data-where`: the place
   - `data-when`: the date
   - `data-pin`: latitude,longitude for the world map

Phone photos carry the exact spot they were taken. Export without location for anything near home.

### Adding a place

1. Copy a page in `trips/`, rename it, and change the title, heading, and photos.
2. Add the place to `assets/js/places.js`.
3. Add a tile to `photos.html`.

## Visitor counts

[GoatCounter](https://www.goatcounter.com) shows visits, top pages, and which sites people come from. The account name is set once, in `assets/js/goatcounter.js`.

## Older versions

Every earlier version is in this repository's history.

Photos and writing © Justin Leahy.
