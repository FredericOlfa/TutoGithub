# Tuto Github

This is a Github playground repository.

You can do shit here.

Nobody cares.

## Fred's journey

The static website in `site/` follows Fred's journey on an OpenStreetMap map.
It uses Leaflet and map tiles over the Internet; no build step is needed.
To try it locally, run `python -m http.server 8000` from the repository root
and open `http://localhost:8000/site/`.
The home page welcomes visitors while Fred is on leave. His 2026 journey is
available from the home page's archive link.

When a chapter adds a destination, add an entry in story order to `site/places.js`
with its name, chapter, description, `[latitude, longitude]` coordinates and
link to the chapter. The map, dotted route and chapter cards use this list in
order. The route is a straight line between stops, not a road itinerary.
“Lire le chapitre” unfolds the card and displays the chapter without leaving
the site. The text comes from the Markdown files in `book/`, which the
deployment copies into the site. Only a heading, paragraphs and `*italics*` are
rendered.
Set `givesGifts: true` on a stop where Fred gives gifts: he will pause there
and gifts will appear around him. Set `jokes` to an array of local jokes: Fred
randomly chooses one at each arrival and shows it in a second speech bubble.

The GitHub Actions workflow deploys `site/` to GitHub Pages after changes are
merged into `main`. The public site is available at
[https://fredericolfa.github.io/TutoGithub/](https://fredericolfa.github.io/TutoGithub/).
In the repository's **Settings → Pages**, select **GitHub Actions** as the
build and deployment source. The workflow can also be started manually from
the Actions tab. Fred's animation respects the visitor's reduced motion
preference and can be paused or started using the button below the map.
The site uses GoatCounter to record page views and display the total visitor
count. In the GoatCounter site settings, enable **Allow adding visitor counts
on your website** for the public counter to load.
The map follows Fred with a zoom adapted to each leg: short journeys are shown
closer and Fred travels more slowly. When Fred leaves a stop, the zoom
progressively adjusts for the next leg. Uncheck “Zoom adaptatif” to set the
radius manually from 10 to 500 km; the slider is disabled while adaptive zoom
is enabled.
Dragging or zooming the map pauses the follow mode; use “Recentrer sur Fred”,
change the zoom mode, or adjust the radius to resume it. Pausing Fred's
animation does not disable map following. Zoom transitions are immediate when
the visitor prefers reduced motion.
Visitors can also grab Fred on the map: he panics while being dragged (holding
him near an edge scrolls the map), then
flies magically to the nearest stop when dropped (instantly when reduced
motion is preferred). The map recentres on him and follow mode resumes, even if
it was paused. His journey resumes if it was playing before he was grabbed.

The site plays a quiet rendition of “Jingle Bells” and sound effects for Fred's
changes of state by default. If the browser blocks autoplay, sounds start after
the first click or keyboard interaction. Use the button below the map to turn
both music and effects off or back on.
The panic sounds repeat while Fred is being held and stop when he is released.
