import React from "react";
// In a sandbox environment, we need to import packages from a CDN.
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "https://cdn.skypack.dev/react-simple-maps";
import { geoCentroid } from "https://cdn.skypack.dev/d3-geo";

// A reliable URL for a TopoJSON file with North American countries
const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/continents/north-america.json";

const NorthAmericaMap = () => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 980,
        margin: "0 auto",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
      }}
    >
      <h2 style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
        Map of North America
      </h2>
      <ComposableMap
        // A projection suitable for North America
        projection="geoAlbers"
        projectionConfig={{
          // Rotate the map to center on North America
          rotate: [100, 0, 0],
          // Center the map on a specific lat/lon
          center: [0, 60],
          // Zoom level
          scale: 400,
        }}
        // Set the aspect ratio
        width={800}
        height={600}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              // Get the centroid of each country to place a label
              const centroid = geoCentroid(geo);
              return (
                <g key={geo.rsmKey}>
                  <Geography
                    geography={geo}
                    // Basic styling for the countries
                    style={{
                      default: {
                        fill: "#E4E5E6",
                        stroke: "#607D8B",
                        strokeWidth: 0.75,
                        outline: "none",
                      },
                      // Style on hover
                      hover: {
                        fill: "#607D8B",
                        stroke: "#607D8B",
                        strokeWidth: 1,
                        outline: "none",
                        cursor: "pointer",
                      },
                      // Style when pressed
                      pressed: {
                        fill: "#FF5722",
                        stroke: "#607D8B",
                        strokeWidth: 1,
                        outline: "none",
                      },
                    }}
                  />
                  {/* Add country names as markers */}
                  {/* Some smaller countries might not have a name property */}
                  {geo.properties.name && (
                    <Marker coordinates={centroid}>
                      <text
                        y="2"
                        fontSize={10}
                        textAnchor="middle"
                        style={{
                          fontFamily: "Arial, sans-serif",
                          fill: "#5D5A6D",
                          pointerEvents: "none",
                        }}
                      >
                        {geo.properties.name}
                      </text>
                    </Marker>
                  )}
                </g>
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
};

export default NorthAmericaMap;
