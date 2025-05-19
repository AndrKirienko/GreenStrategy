import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import styles from './LocalMeteorological.module.sass';
import { getLocalMeteorologicalThunk } from '../../store/slices/localMeteorologicalSlice';
import StateWeather from './LocalStateWeather/LocalStateWeather';

function LocalMeteorological ({
  getLocalMeteorologicalData,
  localMeteorologicalData,
}) {
  const { t } = useTranslation();
  useEffect(() => {
    getLocalMeteorologicalData();
  }, []);

  if (localMeteorologicalData.length === 0)
    return (
      <>
        <section className={styles.weatherContainer}>
          <h2 className={styles.weatherTitle}>OpenWeatherMap</h2>
          <p className={styles.notFoundData}>{t('dataNotFound')}</p>
        </section>
      </>
    );
  const {
    state,
    last_updated = null,
    attributes: {
      temperature,
      wind_speed,
      wind_bearing,
      cloud_coverage,
      uv_index,
      dew_point,
      pressure,
    } = {},
  } = localMeteorologicalData || {};

  return (
    <section className={styles.weatherContainer}>
      <h2 className={styles.weatherTitle}>
        {t('localTitle')}
        <p className={styles.weatherState}>
          <StateWeather state={state} isTitle={true} />
        </p>
      </h2>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('temperature')}: </span>
        <span className={styles.weatherItemData}>
          <span>{temperature}</span>
          <span>{t('temperatureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('windSpeed')}: </span>
        <span className={styles.weatherItemData}>
          <span>{wind_speed}</span>
          <span>{t('windSpeedUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('windBearing')}: </span>
        <span className={styles.weatherItemData}>
          <span>{wind_bearing}</span>
          <span>{t('windBearingUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('cloudCoverage')}: </span>
        <span className={styles.weatherItemData}>
          <span>{cloud_coverage}</span>
          <span>{t('cloudCoverageUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('solarRadiation')}: </span>
        <span className={styles.weatherItemData}>
          <span>{(uv_index * 25).toFixed(2)} </span>
          <span>{t('solarRadiationUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('dewPoint')}: </span>
        <span className={styles.weatherItemData}>
          <span>{dew_point} </span>
          <span>{t('dewPointUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('pressure')}: </span>
        <span className={styles.weatherItemData}>
          <span>{pressure} </span>
          <span>{t('pressureUnit')} </span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('lastUpdated')}: </span>
        <span className={styles.weatherItemData}>
          {format(new Date(last_updated), 'dd.MM.yyyy HH:mm')}
        </span>
      </div>
    </section>
  );
}

const mapStateToProps = ({ localMeteorologicalData }) =>
  localMeteorologicalData;

const mapDispatchToProps = dispatch => ({
  getLocalMeteorologicalData: () => dispatch(getLocalMeteorologicalThunk()),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(LocalMeteorological);
