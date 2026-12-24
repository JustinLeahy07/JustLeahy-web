// The map on the Photos page. Google Maps calls initMap once it has loaded.
function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    streetViewControl: false, mapTypeControl: false, center: { lat: 43, lng: -97 }, zoom: 4,
  });
  const info = new google.maps.InfoWindow();
  const bounds = new google.maps.LatLngBounds();
  PLACES.forEach((p) => {
    const position = { lat: p.lat, lng: p.lng };
    const icon = p.park ? undefined : {
      path: google.maps.SymbolPath.CIRCLE, scale: p.page ? 6 : 4.5, fillColor: "#1d6fb8", fillOpacity: 1, strokeColor: "#ffffff", strokeWeight: 1.5,
    };
    const marker = new google.maps.Marker({ position, map, icon, title: p.name, zIndex: p.park ? 2 : 1 });
    if (p.lng > -130) bounds.extend(position); // Hawaii is a scroll away
    marker.addListener("click", () => {
      const box = document.createElement("div");
      box.className = "pinbox";
      const name = document.createElement("b");
      name.textContent = p.name;
      box.append(name, document.createElement("br"), p.years);
      if (p.page) {
        const link = document.createElement("a");
        link.href = `trips/${p.page}.html`;
        link.textContent = "See the photos";
        box.append(document.createElement("br"), link);
      }
      info.setContent(box);
      info.open(map, marker);
    });
  });
  map.fitBounds(bounds, 20);
}
