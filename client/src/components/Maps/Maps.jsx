import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
  useMap,
} from 'react-leaflet';
import { connect } from 'react-redux';
import 'leaflet/dist/leaflet.css';
import styles from './Maps.module.sass';
import {
  createPointThunk,
  deletePointThunk,
  getPointsThunk,
} from '../../store/slices/pointsSlice';

function LocationHandler ({ createPoint }) {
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
      resetForm();
    },
  });

  const resetForm = () => {
    setTempMarker(null);
    setSensor('');
    setStreet('');
  };

  const handleSave = async e => {
    e.stopPropagation();
    if (!sensor || !street) {
      alert('Заповніть всі поля');
      return;
    }
    const newPoint = {
      position: tempMarker,
      sensor,
      street,
    };

    await createPoint(newPoint);
    resetForm();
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

function Points ({ deletePoint, points }) {
  const map = useMap();

  const handleDelete = async id => {
    map.closePopup();
    await deletePoint(id);
  };
  return (
    <>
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
              <button
                className={styles.btnDontSavePoint}
                onClick={() => handleDelete(marker._id)}
              >
                Видалити
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}
function Map ({ getPoints, points, createPoint, deletePoint }) {
  useEffect(() => {
    getPoints();
  }, [getPoints]);

  const center = [47.817702671753224, 35.184226301762976];

  return (
    <MapContainer
      center={center}
      zoom={30}
      scrollWheelZoom={false}
      style={{ height: '500px' }}
    >
      <TileLayer
        url='https://api.maptiler.com/maps/streets/256/{z}/{x}/{y}.png?key=Pjdz3Qkxjjbu2dSH1vBE'
        // url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      />

      <LocationHandler createPoint={createPoint} />
      <Points deletePoint={deletePoint} points={points} />
    </MapContainer>
  );
}

const mapStateToProps = ({ points }) => points;

const mapDispatchToProps = dispatch => ({
  getPoints: () => dispatch(getPointsThunk()),
  createPoint: payload => dispatch(createPointThunk(payload)),
  deletePoint: payload => dispatch(deletePointThunk(payload)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Map);
