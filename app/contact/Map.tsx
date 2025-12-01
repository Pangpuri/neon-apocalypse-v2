 "use client"; 
// Directive indicating this component runs on the client side, necessary for using browser APIs like the DOM and Leaflet.

// Imports the useEffect hook for running side effects (like map initialization) after render.
import { useEffect } from "react";
// Imports the Leaflet library core functionality.
import L from "leaflet";
// Imports the necessary Leaflet CSS stylesheet for map rendering.
import "leaflet/dist/leaflet.css";

/**
 * @function Map
 * @description A client-side component that initializes and renders a map using the Leaflet library.
 * It sets the default marker icons and displays a marker at a specific location.
 * @returns {JSX.Element} A div element where the map will be mounted.
 */
export default function Map() {
  // useEffect hook runs once after the component mounts (due to the empty dependency array []).
  useEffect(() => {
    // 1. **Prevent Re-initialization**
    // Checks if the map div already contains children (i.e., if Leaflet has already initialized the map).
    // This prevents the map from being created multiple times during re-renders. (ป้องกันการสร้างซ้ำ)
    if (document.getElementById("map")?.children.length) return;

    // 2. **Fix Default Marker Icons**
    // Leaflet often has issues finding default marker icons in modern module bundlers (like Next.js).
    // This merges custom URLs to ensure the standard blue marker icon displays correctly.
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    });

    // 3. **Initialize Map**
    // Creates a new Leaflet map instance, attaches it to the HTML element with id="map", 
    // and sets the initial view: [latitude, longitude] and zoom level (13).
    // Coordinates: [13.7563, 100.5018] corresponds to a location in Bangkok (e.g., Siam area).
    const map = L.map("map").setView([13.7563, 100.5018], 13);

    // 4. **Add Tile Layer (Map Tiles)**
    // Adds a tile layer from CARTO (using a dark theme: `dark_all`) to provide the map background.
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; OpenStreetMap &copy; CARTO', // Required attribution text.
      subdomains: "abcd", // Subdomains for faster tile loading.
      maxZoom: 19,
    }).addTo(map); // Adds the tile layer to the map instance.


    // 5. **Add Marker**
    // Adds a marker at the same coordinates as the map center.
    L.marker([13.7563, 100.5018])
      .addTo(map) // Adds the marker to the map.
      .bindPopup("Neon Apocalypse HQ") // Attaches a popup message.
      .openPopup(); // Automatically opens the popup when the map loads.
  }, []); // Empty dependency array ensures this effect runs only once after the initial render.

  // 6. **Render Map Container**
  // ✅ A div for mounting the map is required
  // Returns a div element with the required id="map" where the Leaflet instance will be injected.
  return <div id="map" className="map-container" />;
}