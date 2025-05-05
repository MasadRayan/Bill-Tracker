// FindUs.jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const FindUs = () => {
  const position = [22.3752, 91.8349];

  return (
    <div className="p-6  mx-auto">
      <h2 className="text-3xl text-center font-bold mb-8">Find Us</h2>
      <MapContainer center={position} zoom={13} scrollWheelZoom={true} style={{ height: "400px", width: "100%" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={redIcon}>
          <Popup>
            We are here!
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default FindUs;
