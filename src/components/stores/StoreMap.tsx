"use client";

import React from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

// Ensure you have this JSON file in your /public folder
const GEO_URL = "/india-states.json";

interface StoreMapProps {
  onRegionHover: (region: string) => void;
}

export default function StoreMap({ onRegionHover }: StoreMapProps) {
  return (
    <div className="w-full border border-gray-800 bg-[#0b1120] rounded-sm overflow-hidden">
      <ComposableMap 
        projection="geoMercator" 
        projectionConfig={{ scale: 1000, center: [80, 22] }}
        width={400}
        height={500}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                onMouseEnter={() => onRegionHover(geo.properties.name)}
                onMouseLeave={() => onRegionHover("All")}
                style={{
                  default: { 
                    fill: "#1e293b", 
                    stroke: "#0b1120", 
                    strokeWidth: 0.5, 
                    outline: "none" 
                  },
                  hover: { 
                    fill: "#ffffff", 
                    stroke: "#0b1120", 
                    strokeWidth: 0.5, 
                    outline: "none", 
                    cursor: "pointer" 
                  },
                }}
              />
            ))
          }
        </Geographies>
      </ComposableMap>
      <div className="p-4 text-center border-t border-gray-800 text-[10px] text-gray-500 uppercase tracking-widest">
        Click or hover on a region to view store availability
      </div>
    </div>
  );
}