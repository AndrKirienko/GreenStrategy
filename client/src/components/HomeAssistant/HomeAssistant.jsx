import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { format } from 'date-fns';
import styles from './HomeAssistant.module.sass';
import { getHomeAssistantThunk } from '../../store/slices/homeAssistantSlice';

function HomeAssistant ({ getHomeAssistantData, homeAssistantData }) {
  useEffect(() => {
    getHomeAssistantData();
  }, []);
  // console.log(homeAssistantData);
  // const {
  //   state,
  //   last_updated,
  //   attributes: {
  //     temperature,
  //     temperature_unit,
  //     wind_speed,
  //     wind_bearing,
  //     wind_speed_util,
  //     cloud_coverage,
  //     uv_index,
  //     dew_point,
  //     precipitation_util,
  //     pressure,
  //     pressure_util,
  //   },
  // } = homeAssistantData;
  const index = 3;

  return (
    <section className={styles.weatherContainer}>
      <h2 className={styles.weatherTitle}>Home Assistant</h2>
      {/* <div>
        <span>Temperature: </span>
        <span>{temperature}</span>
        <span>{temperature_unit}</span>
      </div>
      <div>
        <span>Wind speed: </span>
        <span>{wind_speed}</span>
        <span>{wind_speed_util}</span>
      </div>
      <div>
        <span>UV-index: </span>
        <span>{uv_index}</span>
      </div>
      <div>
        <span>Last updated: </span>
        <span>{format(new Date(last_updated), 'dd.MM.yyyy HH:mm')}</span>
      </div> */}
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
        <span className={styles.weatherItemTitle}>Solar radiation: </span>
        <span className={styles.weatherItemData}>
          <span>{index * 25} </span>
          <span>W/m2</span>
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

const mapStateToProps = ({ homeAssistantData }) => homeAssistantData;

const mapDispatchToProps = dispatch => ({
  getHomeAssistantData: () => dispatch(getHomeAssistantThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeAssistant);
