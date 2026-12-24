// Clicking a photo opens it with what it is, where it was taken, and a pin on a world map.
// Each photo link carries that in data-what, data-where, data-when, and data-pin.

let world = ""; // the outline of the land, drawn once and reused

// The map comes from Natural Earth (public domain). This turns its compact format into an SVG path.
fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json")
  .then((r) => r.json())
  .then((topo) => {
    const { scale, translate } = topo.transform;
    const arcs = topo.arcs.map((arc) => {
      let x = 0, y = 0;
      return arc.map(([dx, dy]) => [(x += dx) * scale[0] + translate[0], (y += dy) * scale[1] + translate[1]]);
    });
    const ring = (ids) => {
      const points = ids.flatMap((i) => (i < 0 ? [...arcs[~i]].reverse() : arcs[i]));
      // lift the pen where the land crosses the edge of the map, or it draws a line right across
      return points.map(([lng, lat], i) => `${i && Math.abs(lng - points[i - 1][0]) < 180 ? "L" : "M"}${(lng + 180).toFixed(1)},${(90 - lat).toFixed(1)}`).join("");
    };
    world = topo.objects.land.geometries.flatMap((g) => (g.type === "Polygon" ? [g.arcs] : g.arcs)).flat().map(ring).join("");
  })
  .catch(() => {}); // no map if it can't load; the text still shows

const text = (s) => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

function caption(link) {
  const { what, where, when, pin } = link.dataset;
  let map = "";
  if (pin && world) {
    const [lat, lng] = pin.split(",").map(Number);
    map = `<svg viewBox="0 5 360 145" role="img" aria-label="World map with a pin at ${text(where)}"><path class="land" d="${world}"/><circle class="dot" cx="${lng + 180}" cy="${90 - lat}" r="6"/></svg>`;
  }
  return `<div class="about-photo">${map}<div>${what ? `<b>${text(what)}</b>` : ""}${text(where)}${when ? `<br>${text(when)}` : ""}</div></div>`;
}

Fancybox.bind("[data-fancybox]", {
  caption: (_box, slide) => caption(slide.triggerEl),
  Thumbs: false,
  Toolbar: { display: { left: ["infobar"], middle: [], right: ["close"] } },
});

// Lays the photos out in columns. Each one goes to whichever column is shortest,
// so the first photos on the page are the ones along the top.
function layOut(gallery) {
  const gap = 8;
  const columns = innerWidth <= 480 ? 1 : innerWidth < 1024 ? 2 : 3;
  const width = (gallery.clientWidth - gap * (columns - 1)) / columns;
  const heights = Array(columns).fill(0);
  for (const link of gallery.children) {
    const img = link.querySelector("img");
    const column = heights.indexOf(Math.min(...heights));
    const height = (width * img.getAttribute("height")) / img.getAttribute("width");
    link.style.cssText = `position: absolute; margin: 0; left: ${column * (width + gap)}px; top: ${heights[column]}px; width: ${width}px; height: ${height}px`;
    heights[column] += height + gap;
  }
  gallery.style.height = `${Math.max(...heights) - gap}px`;
}
const layOutAll = () => document.querySelectorAll(".gallery").forEach(layOut);
layOutAll();
addEventListener("load", layOutAll);
addEventListener("resize", layOutAll);
