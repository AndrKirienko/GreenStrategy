import React from 'react';
import styles from './GreenStrategyPage.module.sass';
import HomeAssistant from '../../components/HomeAssistant/HomeAssistant';
import OpenWeatherMap from '../../components/OpenWeatherMap/OpenWeatherMap';

function GreenStrategyPage () {
  return (
    <div className={styles.container}>
      <div className={styles.weatherContainer}>
        <HomeAssistant />
        <OpenWeatherMap />
      </div>
    </div>
  );
}

export default GreenStrategyPage;
