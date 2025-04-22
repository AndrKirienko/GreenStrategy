import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function LocationMarker ({ onAddMarker }) {
  useMapEvents({
    click (e) {
      onAddMarker(e.latlng);
    },
  });
  return null;
}

function MyMap () {
  const center = [47.817702671753224, 35.184226301762976];

  const markers = [
    { lat: 47.817702671753224, lng: 35.184226301762976 },
    { lat: 47.817528523479986, lng: 35.18439362109624 },
  ];

  return (
    <>
      <MapContainer center={center} zoom={30} style={{ height: '500px' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />
        {markers.map((marker, idx) => (
          <Marker key={idx} position={[marker.lat, marker.lng]} />
        ))}
      </MapContainer>
    </>
  );
}

export default MyMap;
