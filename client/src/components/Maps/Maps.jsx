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
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
import 'leaflet/dist/leaflet.css';
import styles from './Maps.module.sass';
import {
  createPointThunk,
  deletePointThunk,
  getPointsThunk,
} from '../../store/slices/pointsSlice';
import CONSTANTS from '../../constants';

const { DEFAULT_CENTER_MAP, DEFAULT_ZOOM_MAP, MAP_KEY } = CONSTANTS;

function LocationHandler ({ createPoint }) {
  const [tempMarker, setTempMarker] = useState(null);
  const [sensor, setSensor] = useState('');
  const [street, setStreet] = useState('');
  const { t } = useTranslation();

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
      alert(t('fillInAllFields'));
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
          <p className={styles.titleNewPoint}>{t('newPoint')}</p>

          <div className={styles.containerBtnPoint}>
            <input
              className={styles.inputDataPoint}
              type='text'
              placeholder={t('sensorType')}
              value={sensor}
              onChange={e => setSensor(e.target.value)}
            />
            <input
              className={styles.inputDataPoint}
              type='text'
              placeholder={t('street')}
              value={street}
              onChange={e => setStreet(e.target.value)}
            />
            <button className={styles.btnSavePoint} onClick={handleSave}>
              {t('save')}
            </button>
            <button className={styles.btnDontSavePoint} onClick={handleCancel}>
              {t('cancel')}
            </button>
          </div>
        </div>
      </Popup>
    </Marker>
  ) : null;
}

function Points ({ deletePoint, points }) {
  const map = useMap();
  const { t } = useTranslation();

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
                <p className={styles.titleValuePoint}>{t('sensorTitle')}:</p>{' '}
                {marker.sensor}
              </div>
              <div className={styles.valuePoint}>
                <p className={styles.titleValuePoint}>{t('streetTitle')}:</p>{' '}
                {marker.street}
              </div>
              <button
                className={styles.btnDontSavePoint}
                onClick={() => handleDelete(marker._id)}
              >
                {t('delete')}
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}
function Map ({ getPoints, points, createPoint, deletePoint }) {
  const [language, setLanguage] = useState(i18n.language);

  useEffect(() => {
    getPoints();
  }, [getPoints]);

  useEffect(() => {
    const onLanguageChanged = lng => setLanguage(lng);
    i18n.on('languageChanged', onLanguageChanged);
    return () => {
      i18n.off('languageChanged', onLanguageChanged);
    };
  }, []);

  const mapUrl = () => {
    switch (language) {
      case 'uk':
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      case 'en':
        return `https://api.maptiler.com/maps/streets/256/{z}/{x}/{y}.png?key=${MAP_KEY}`;
      default:
        return `https://api.maptiler.com/maps/streets/256/{z}/{x}/{y}.png?key=${MAP_KEY}`;
    }
  };

  return (
    <MapContainer
      center={DEFAULT_CENTER_MAP}
      zoom={DEFAULT_ZOOM_MAP}
      scrollWheelZoom={false}
      style={{ height: '500px' }}
    >
      <TileLayer url={mapUrl()} />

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
