import React from 'react';
import { useTranslation } from 'react-i18next';
import { IoLanguageOutline } from 'react-icons/io5';
import styles from './GreenStrategyPage.module.sass';
import LocalMeteorological from '../../components/LocalMeteorological/LocalMeteorological';
import OpenWeatherMap from '../../components/OpenWeatherMap/OpenWeatherMap';
import Graphs from '../../components/Graphs/Graphs';
import Maps from '../../components/Maps/Maps';
import LastSevenEntries from '../../components/LastSevenEntries/LastSevenEntries';
import LastSevenDays from '../../components/LastSevenDays/LastSevenDays';

function GreenStrategyPage () {
  const { i18n } = useTranslation();
  return (
    <div className={styles.container}>
      <div className={styles.changeLanguageContainer}>
        <div className={styles.changeLanguage}>
          <IoLanguageOutline />
          <select
            className={styles.changeLanguageSelect}
            name='language'
            value={i18n.language}
            onChange={e => i18n.changeLanguage(e.target.value)}
          >
            <option value='uk'>Українська</option>
            <option value='en'>English</option>
          </select>
        </div>
      </div>
      <div className={styles.weatherContainer}>
        <LocalMeteorological />
        <OpenWeatherMap />
      </div>
      <LastSevenEntries />
      <LastSevenDays />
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
