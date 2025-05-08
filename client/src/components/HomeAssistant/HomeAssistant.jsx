import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { format } from 'date-fns';
import styles from './HomeAssistant.module.sass';
import { getHomeAssistantThunk } from '../../store/slices/homeAssistantSlice';

function HomeAssistant ({ getHomeAssistantData, homeAssistantData }) {
  useEffect(() => {
    getHomeAssistantData();
  }, []);

  const {
    state = null,
    last_updated = null,
    attributes: {
      temperature = null,
      temperature_unit = null,
      wind_speed = null,
      wind_bearing = null,
      wind_speed_unit = null,
      cloud_coverage = null,
      uv_index = null,
      dew_point = null,
      precipitation_unit = null,
      pressure = null,
      pressure_unit = null,
    } = {},
  } = homeAssistantData || {};

  return (
    <section className={styles.weatherContainer}>
      <h2 className={styles.weatherTitle}>
        Home Assistant
        <p className={styles.weatherState}>{state}</p>
      </h2>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Temperature: </span>
        <span className={styles.weatherItemData}>
          <span>{temperature}</span>
          <span>{temperature_unit}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Wind speed: </span>
        <span className={styles.weatherItemData}>
          <span>{wind_speed}</span>
          <span>{wind_speed_unit}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Wind bearing: </span>
        <span className={styles.weatherItemData}>
          <span>{wind_bearing}</span>
          <span>°</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Cloud coverage: </span>
        <span className={styles.weatherItemData}>
          <span>{cloud_coverage}</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Solar radiation: </span>
        <span className={styles.weatherItemData}>
          <span>{uv_index * 25} </span>
          <span>W/m2</span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Dew point: </span>
        <span className={styles.weatherItemData}>
          <span>{dew_point} </span>
          <span>{precipitation_unit} </span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Pressure: </span>
        <span className={styles.weatherItemData}>
          <span>{pressure} </span>
          <span>{pressure_unit} </span>
        </span>
      </div>
      <div className={styles.weatherItemContainer}>
        <span className={styles.weatherItemTitle}>Last updated: </span>
        <span className={styles.weatherItemData}>
          {format(new Date(last_updated), 'dd.MM.yyyy HH:mm')}
        </span>
      </div>
    </section>
  );
}

const mapStateToProps = ({ homeAssistantData }) => homeAssistantData;

const mapDispatchToProps = dispatch => ({
  getHomeAssistantData: () => dispatch(getHomeAssistantThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeAssistant);
