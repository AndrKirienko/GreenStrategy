import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
} from 'react-leaflet';
import { connect } from 'react-redux';
import 'leaflet/dist/leaflet.css';
import styles from './Maps.module.sass';
import { getPointsThunk } from '../../store/slices/pointsSlice';

function LocationHandler ({ onSave }) {
  const [tempMarker, setTempMarker] = useState(null);
  const [sensor, setSensor] = useState('');
  const [street, setStreet] = useState('');

  useMapEvents({
    click (e) {
      if (!tempMarker) {
        setTempMarker(e.latlng);
      }
    },
    popupclose () {
      setTempMarker(null);
      setSensor('');
      setStreet('');
    },
  });

  const handleSave = e => {
    e.stopPropagation();
    if (!sensor || !street) {
      alert('Заповніть всі поля');
      return;
    }
    onSave({
      latlng: tempMarker,
      sensor,
      street,
    });
    setTempMarker(null);
    setSensor('');
    setStreet('');
  };

  const handleCancel = e => {
    e.stopPropagation();
    setTempMarker(null);
    setSensor('');
    setStreet('');
  };

  return tempMarker ? (
    <Marker position={tempMarker}>
      <Popup>
        <div className={styles.containerPoint}>
          <p className={styles.titleNewPoint}>Нова точка</p>

          <div className={styles.containerBtnPoint}>
            <input
              className={styles.inputDataPoint}
              type='text'
              placeholder='Тип датчика'
              value={sensor}
              onChange={e => setSensor(e.target.value)}
            />
            <input
              className={styles.inputDataPoint}
              type='text'
              placeholder='Назва вулиці, номер будинку'
              value={street}
              onChange={e => setStreet(e.target.value)}
            />
            <button className={styles.btnSavePoint} onClick={handleSave}>
              Зберегти
            </button>
            <button className={styles.btnDontSavePoint} onClick={handleCancel}>
              Скасувати
            </button>
          </div>
        </div>
      </Popup>
    </Marker>
  ) : null;
}

function Map ({ getPoints, points }) {
  useEffect(() => {
    getPoints();
  }, [getPoints]);

  const addMarker = data => {
    setMarkers(prev => [...prev, data]);
  };

  const center = [47.817702671753224, 35.184226301762976];

  return (
    <MapContainer
      center={center}
      zoom={30}
      scrollWheelZoom={false}
      style={{ height: '500px' }}
    >
      <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
      <LocationHandler onSave={addMarker} />

      {points.map((marker, idx) => (
        <Marker key={idx} position={marker.position}>
          <Popup>
            <div className={styles.containerSavePoint}>
              <div className={styles.valuePoint}>
                <p className={styles.titleValuePoint}>Датчик:</p>{' '}
                {marker.sensor}
              </div>
              <div className={styles.valuePoint}>
                <p className={styles.titleValuePoint}>Вулиця:</p>{' '}
                {marker.street}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

const mapStateToProps = ({ points }) => points;

const mapDispatchToProps = dispatch => ({
  getPoints: () => dispatch(getPointsThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Map);
