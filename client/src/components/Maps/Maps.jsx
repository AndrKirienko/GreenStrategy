import React, { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './Maps.module.sass';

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
    setTempMarker(null);
  };

  return tempMarker ? (
    <Marker position={tempMarker}>
      <Popup>
        <div>
          <p className={styles.titleNewPoint}>Нова точка</p>
          <div className={styles.containerBtnPoint}>
            <button className={styles.btnSavePoint} onClick={handleSave}>
              Зберегти
            </button>
            <button
              className={styles.btnDontSavePoint}
              onClick={handledontSave}
            >
              Не зберігати
            </button>
          </div>
        </div>
      </Popup>
    </Marker>
  ) : null;
}

function MyMap () {
  const [markers, setMarkers] = useState([]);
  console.log(markers);

  const addMarker = latlng => {
    console.log(latlng);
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
