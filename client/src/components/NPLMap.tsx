import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface NPLFeature {
  type: string;
  properties: {
    name: string;
    npl_percentage: number;
    region: string;
    category: string;
    year: number;
    description: string;
  };
  geometry: {
    type: string;
    coordinates: [number, number];
  };
}

interface NPLData {
  type: string;
  features: NPLFeature[];
}

const NPLMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<NPLFeature | null>(null);
  const [nplData, setNplData] = useState<NPLData | null>(null);

  // Color scale based on NPL percentage
  const getColor = (percentage: number): string => {
    if (percentage >= 30) return '#8B0000'; // Dark red
    if (percentage >= 15) return '#DC143C'; // Crimson
    if (percentage >= 10) return '#FFD700'; // Gold
    if (percentage >= 5) return '#FFA500'; // Orange
    if (percentage >= 0) return '#228B22'; // Forest green
    return '#808080'; // Gray for no data
  };

  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      'Critical': '#8B0000',
      'High': '#DC143C',
      'Moderate-High': '#FFD700',
      'Moderate': '#FFA500',
      'Low-Moderate': '#90EE90',
      'Low': '#228B22',
    };
    return colors[category] || '#808080';
  };

  useEffect(() => {
    // Fetch NPL data
    fetch('/npl-data.json')
      .then(res => res.json())
      .then(data => setNplData(data))
      .catch(err => console.error('Error loading NPL data:', err));
  }, []);

  useEffect(() => {
    if (!mapContainer.current || !nplData) return;

    // Initialize map
    if (!map.current) {
      map.current = L.map(mapContainer.current).setView([20, 0], 2);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map.current);
    }

    // Clear existing markers
    const layersToRemove: L.Layer[] = [];
    map.current.eachLayer((layer: L.Layer) => {
      if (layer instanceof L.Marker || layer instanceof L.CircleMarker) {
        layersToRemove.push(layer);
      }
    });
    layersToRemove.forEach(layer => map.current?.removeLayer(layer));

    // Add markers for each country
    nplData.features.forEach((feature) => {
      const { coordinates } = feature.geometry;
      const { name, npl_percentage, category, description } = feature.properties;

      const color = getCategoryColor(category);
      const radius = Math.max(5, Math.min(25, npl_percentage / 2));

      // Create circle marker
      const marker = L.circleMarker(
        [coordinates[1], coordinates[0]] as L.LatLngExpression,
        {
        radius,
        fillColor: color,
        color: '#000',
        weight: 2,
        opacity: 0.8,
        fillOpacity: 0.7,
      }
      ).addTo(map.current!);

      // Popup content
      const popupContent = `
        <div class="p-3 bg-white rounded-lg shadow-lg">
          <h3 class="font-bold text-lg mb-2">${name}</h3>
          <p class="text-sm mb-1"><strong>NPL Rate:</strong> ${npl_percentage.toFixed(2)}%</p>
          <p class="text-sm mb-1"><strong>Category:</strong> ${category}</p>
          <p class="text-sm mb-2"><strong>Region:</strong> ${feature.properties.region}</p>
          <p class="text-xs text-gray-600">${description}</p>
        </div>
      `;

      marker.bindPopup(L.popup().setContent(popupContent));

      // Hover effect
      marker.on('mouseover', function(this: L.CircleMarker) {
        this.setStyle({ weight: 3, fillOpacity: 0.9 });
        setSelectedCountry(feature);
      });

      marker.on('mouseout', function(this: L.CircleMarker) {
        this.setStyle({ weight: 2, fillOpacity: 0.7 });
        setSelectedCountry(null);
      });

      marker.on('click', function(this: L.CircleMarker) {
        setSelectedCountry(feature);
      });
    });
  }, [nplData]);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Map container */}
      <div
        ref={mapContainer}
        className="flex-1 rounded-lg overflow-hidden border-2 border-gray-300 shadow-md"
        style={{ minHeight: '500px' }}
      />

      {/* Legend */}
      <div className="mt-4 p-4 bg-white rounded-lg border border-gray-300 shadow-md">
        <h3 className="font-bold mb-3 text-sm">Non-Performing Loans (%) 2021</h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#228B22' }}></div>
            <span>0-5% (Low)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FFA500' }}></div>
            <span>5-10% (Moderate)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FFD700' }}></div>
            <span>10-15% (High)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#DC143C' }}></div>
            <span>15-30% (Very High)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#8B0000' }}></div>
            <span>30%+ (Critical)</span>
          </div>
        </div>
      </div>

      {/* Selected country details */}
      {selectedCountry && (
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-l-4 border-blue-500 shadow-md">
          <h4 className="font-bold text-lg mb-2">{selectedCountry.properties.name}</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">NPL Percentage</p>
              <p className="font-bold text-lg text-blue-600">
                {selectedCountry.properties.npl_percentage.toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-gray-600">Category</p>
              <p className="font-bold">{selectedCountry.properties.category}</p>
            </div>
            <div>
              <p className="text-gray-600">Region</p>
              <p className="font-bold">{selectedCountry.properties.region}</p>
            </div>
            <div>
              <p className="text-gray-600">Year</p>
              <p className="font-bold">{selectedCountry.properties.year}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-gray-700">{selectedCountry.properties.description}</p>
        </div>
      )}
    </div>
  );
};

export default NPLMap;
