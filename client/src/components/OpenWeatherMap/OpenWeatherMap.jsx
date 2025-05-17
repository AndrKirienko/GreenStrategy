import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styles from './OpenWeatherMap.module.sass';
import { getOpenWeatherMapThunk } from '../../store/slices/openWeatherMapSlice';
import OpenStateWeather from './OpenStateWeather/OpenStateWeather';

function OpenWeatherMap ({ getOpenWeatherMapData, openWeatherMapData }) {
  const { t } = useTranslation();
  useEffect(() => {
    getOpenWeatherMapData();
  }, []);

  const formatUnixTime = unix => {
    const date = new Date(unix * 1000);
    const dateStr = date.toLocaleDateString('uk-UA');
    const timeStr = date.toLocaleTimeString('uk-UA', {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `${dateStr} ${timeStr}`;
  };

  if (openWeatherMapData.length === 0)
    return (
      <>
        <section className={styles.weatherContainer}>
          <h2 className={styles.weatherTitle}>OpenWeatherMap</h2>
          <p className={styles.notFoundData}>{t('dataNotFound')}</p>
        </section>
      </>
    );

  const {
    data: {
      visibility,
      dt,
      name,
      clouds: { all: clouds },
      sys: { country },
      wind: { deg, gust, speed },
      weather: {
        0: { main: state },
      },
      main: { temp, feels_like, grnd_level, humidity, pressure, sea_level },
    },
  } = openWeatherMapData;
  return (
    <section className={styles.weatherContainer}>
      <h2 className={styles.weatherTitle}>
        OpenWeatherMap{' '}
        <p>
          {name} {country}
        </p>
        <p className={styles.weatherState}>
          <OpenStateWeather state={state} />
        </p>
      </h2>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('temperature')}: </span>
        <span className={styles.weatherItemData}>
          <span>{temp}</span>
          <span>{t('temperatureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}> {t('tempFeelsLike')}: </span>
        <span className={styles.weatherItemData}>
          <span>{feels_like}</span>
          <span>{t('temperatureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('windSpeed')}: </span>
        <span className={styles.weatherItemData}>
          <span>{(speed * 3.6).toFixed(2)}</span>
          <span>{t('windSpeedUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('windBearing')}: </span>
        <span className={styles.weatherItemData}>
          <span>{deg}</span>
          <span>{t('windBearingUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('windGust')}: </span>
        <span className={styles.weatherItemData}>
          <span>{(gust * 3.6).toFixed(2)}</span>
          <span>{t('windSpeedUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('pressure')}: </span>
        <span className={styles.weatherItemData}>
          <span>{pressure}</span>
          <span>{t('pressureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('grndPressure')}: </span>
        <span className={styles.weatherItemData}>
          <span>{grnd_level}</span>
          <span>{t('pressureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('seaPressure')}: </span>
        <span className={styles.weatherItemData}>
          <span>{sea_level}</span>
          <span>{t('pressureUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('humidity')}: </span>
        <span className={styles.weatherItemData}>
          <span>{humidity}</span>
          <span>{t('humidityUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('cloudCoverage')}: </span>
        <span className={styles.weatherItemData}>
          <span>{clouds}</span>
          <span>{t('cloudCoverageUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('visibility')}: </span>
        <span className={styles.weatherItemData}>
          <span>{visibility}</span>
          <span>{t('visibilityUnit')}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>{t('lastUpdated')}: </span>
        <span className={styles.weatherItemData}>{formatUnixTime(dt)}</span>
      </div>
    </section>
  );
}

const mapStateToProps = ({ openWeatherMapData }) => openWeatherMapData;

const mapDispatchToProps = dispatch => ({
  getOpenWeatherMapData: () => dispatch(getOpenWeatherMapThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(OpenWeatherMap);

// {"data":{"coord":{"lon":35.1183,"lat":47.8508},"weather":[{"id":804,"main":"Clouds","description":"overcast clouds","icon":"04d"}],"base":"stations","main":{"temp":6.86,"feels_like":2.46,"temp_min":6.86,"temp_max":6.86,"pressure":1005,"humidity":83,"sea_level":1005,"grndPressure_level":994},"visibility":10000,"wind":{"speed":8.46,"deg":127,"gust":11.04},"clouds":{"all":100},"dt":1744366189,"sys":{"country":"UA","sunrise":1744340277,"sunset":1744388565},"timezone":10800,"id":687700,"name":"Zaporizhzhia","cod":200}}
