import React from 'react';
import styles from './GreenStrategyPage.module.sass';
import LocalMeteorological from '../../components/LocalMeteorological/LocalMeteorological';
import OpenWeatherMap from '../../components/OpenWeatherMap/OpenWeatherMap';
import Graphs from '../../components/Graphs/Graphs';
import Maps from '../../components/Maps/Maps';

function GreenStrategyPage () {
  return (
    <div className={styles.container}>
      <div className={styles.weatherContainer}>
        <LocalMeteorological />
        {/* <OpenWeatherMap /> */}
      </div>
      <div>
        <Graphs />
      </div>
      <div>
        <Maps />
      </div>
    </div>
  );
}

export default GreenStrategyPage;
