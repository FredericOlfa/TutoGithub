# Tuto Github

This is a Github playground repository.

You can do shit here.

Nobody cares.

## Fred's journey

The static website in `site/` follows Fred's journey on an OpenStreetMap map.
It uses Leaflet and map tiles over the Internet; no build step is needed.
To try it locally, run `python -m http.server 8000 --directory site` and open
`http://localhost:8000`.

When a chapter adds a destination, add an entry in story order to `site/places.js`
with its name, chapter, description, `[latitude, longitude]` coordinates and
link to the chapter. The map, dotted route and chapter cards use this list in
order. The route is a straight line between stops, not a road itinerary.
“Lire le chapitre” unfolds the card and displays the chapter without leaving
the site. The text is fetched from the Markdown file on GitHub (the branch named
in the link, `main`), so local previews show the published chapters. Only a
heading, paragraphs and `*italics*` are rendered.
Set `givesGifts: true` on a stop where Fred gives gifts: he will pause there
and gifts will appear around him.

The GitHub Actions workflow deploys `site/` to GitHub Pages after changes are
merged into `main`. The public site is available at
[https://fredericolfa.github.io/TutoGithub/](https://fredericolfa.github.io/TutoGithub/).
In the repository's **Settings → Pages**, select **GitHub Actions** as the
build and deployment source. The workflow can also be started manually from
the Actions tab. Fred's animation respects the visitor's reduced motion
preference and can be paused or started using the button below the map.
The map follows Fred with a zoom adapted to each leg: short journeys are shown
closer and Fred travels more slowly. When Fred leaves a stop, the zoom
progressively adjusts for the next leg. Uncheck “Zoom adaptatif” to set the
radius manually from 10 to 500 km; the slider is disabled while adaptive zoom
is enabled.
Dragging or zooming the map pauses the follow mode; use “Recentrer sur Fred”,
change the zoom mode, or adjust the radius to resume it. Pausing Fred's
animation does not disable map following. Zoom transitions are immediate when
the visitor prefers reduced motion.
