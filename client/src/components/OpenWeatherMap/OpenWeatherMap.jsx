import React, { useEffect } from 'react';
import { format } from 'date-fns';
import { connect } from 'react-redux';
import styles from './OpenWeatherMap.module.sass';
import { getOpenWeatherMapThunk } from '../../store/slices/openWeatherMapSlice';

function OpenWeatherMap ({ getOpenWeatherMapData, openWeatherMapData }) {
  // useEffect(() => {
  //   getOpenWeatherMapData();
  // }, []);

  return (
    <section className={styles.weatherContainer}>
      <h2 className={styles.weatherTitle}>Open Weather</h2>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Temperature: </span>
        <span className={styles.weatherItemData}>
          <span>7</span>
          <span>°C</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Wind speed: </span>
        <span className={styles.weatherItemData}>
          <span>20.2</span>
          <span>km/h</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>UV-index: </span>
        <span className={styles.weatherItemData}>
          <span>3.3</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Last updated: </span>
        <span className={styles.weatherItemData}>
          {format(
            new Date('2025-04-11T10:01:53.772865+00:00'),
            'dd.MM.yyyy HH:mm'
          )}
        </span>
      </div>
    </section>
  );
}

const mapStateToProps = ({ openWeatherMapData }) => openWeatherMapData;

const mapDispatchToProps = dispatch => ({
  getOpenWeatherMapData: () => dispatch(getOpenWeatherMapThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(OpenWeatherMap);

// {"data":{"coord":{"lon":35.1183,"lat":47.8508},"weather":[{"id":804,"main":"Clouds","description":"overcast clouds","icon":"04d"}],"base":"stations","main":{"temp":6.86,"feels_like":2.46,"temp_min":6.86,"temp_max":6.86,"pressure":1005,"humidity":83,"sea_level":1005,"grnd_level":994},"visibility":10000,"wind":{"speed":8.46,"deg":127,"gust":11.04},"clouds":{"all":100},"dt":1744366189,"sys":{"country":"UA","sunrise":1744340277,"sunset":1744388565},"timezone":10800,"id":687700,"name":"Zaporizhzhia","cod":200}}
