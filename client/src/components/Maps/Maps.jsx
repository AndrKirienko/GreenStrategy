import React, { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function LocationHandler ({ onSave }) {
  const [tempMarker, setTempMarker] = useState(null);

  useMapEvents({
    click (e) {
      setTempMarker(e.latlng);
    },
    popupclose () {
      setTempMarker(null);
    },
  });

  const handleSave = e => {
    e.stopPropagation();
    if (window.confirm('Зберегти точку?')) {
      onSave(tempMarker);
      setTempMarker(null);
    }
  };

  const handledontSave = e => {
    e.stopPropagation();
    setTempMarker(null); // зникає точка
  };

  return tempMarker ? (
    <Marker position={tempMarker}>
      <Popup>
        <div>
          <p>Нова точка</p>
          <button onClick={handleSave}>Зберегти</button>
          <br />
          <button onClick={handledontSave}>Не зберігати</button>
        </div>
      </Popup>
    </Marker>
  ) : null;
}

function MyMap () {
  const [markers, setMarkers] = useState([]);

  const addMarker = latlng => {
    setMarkers(prev => [...prev, latlng]);
  };

  const center = [47.817702671753224, 35.184226301762976];
  return (
    <MapContainer
      center={center}
      zoom={30}
      style={{ height: '500px' }}
      scrollWheelZoom={false}
    >
      <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
      <LocationHandler onSave={addMarker} />

      {markers.map((pos, idx) => (
        <Marker key={idx} position={pos}>
          <Popup>Збережена точка</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MyMap;
