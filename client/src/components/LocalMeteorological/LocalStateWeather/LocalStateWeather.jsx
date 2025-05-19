import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  IoRainyOutline,
  IoCloudyOutline,
  IoSunnyOutline,
} from 'react-icons/io5';
import { MdOutlineNightlight } from 'react-icons/md';
import {
  WiFog,
  WiHail,
  WiNightLightning,
  WiNightPartlyCloudy,
  WiCloudyWindy,
  WiDayWindy,
} from 'react-icons/wi';
import { TiWeatherDownpour } from 'react-icons/ti';
import { RiSnowyLine } from 'react-icons/ri';
import { BsCloudLightningRain } from 'react-icons/bs';
import { IoMdRainy } from 'react-icons/io';
import styles from './LocalStateWeather.module.sass';

function StateWeather ({ state, isTitle }) {
  const { t } = useTranslation();
  const stateWeather = state => {
    switch (state) {
      case 'rainy':
        return (
          <div className={styles.stateWeather}>
            <IoRainyOutline className={styles.stateWeatherIcon} />
            {isTitle && (
              <p p className={styles.stateWeatherTitle}>
                {t('rainy')}
              </p>
            )}
          </div>
        );
      case 'clear-night':
        return (
          <div className={styles.stateWeather}>
            <MdOutlineNightlight className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('clearNight')}</p>
            )}
          </div>
        );
      case 'cloudy':
        return (
          <div className={styles.stateWeather}>
            <IoCloudyOutline className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('cloudy')}</p>
            )}
          </div>
        );
      case 'exceptional':
        return (
          <div className={styles.stateWeather}>
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('exceptional')}</p>
            )}
          </div>
        );
      case 'fog':
        return (
          <div className={styles.stateWeather}>
            <WiFog className={styles.stateWeatherIcon} />
            {isTitle && <p className={styles.stateWeatherTitle}>{t('fog')}</p>}
          </div>
        );
      case 'hail':
        return (
          <div className={styles.stateWeather}>
            <WiHail className={styles.stateWeatherIcon} />
            {isTitle && <p className={styles.stateWeatherTitle}>{t('hail')}</p>}
          </div>
        );
      case 'lightning':
        return (
          <div className={styles.stateWeather}>
            <WiNightLightning className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('lightning')}</p>
            )}
          </div>
        );
      case 'lightning-rainy':
        return (
          <div className={styles.stateWeather}>
            <BsCloudLightningRain className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('lightningRainy')}</p>
            )}
          </div>
        );
      case 'partlycloudy':
        return (
          <div className={styles.stateWeather}>
            <WiNightPartlyCloudy className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('partlyCloudy')}</p>
            )}
          </div>
        );
      case 'pouring':
        return (
          <div className={styles.stateWeather}>
            <TiWeatherDownpour className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('pouring')}</p>
            )}
          </div>
        );
      case 'snowy':
        return (
          <div className={styles.stateWeather}>
            <RiSnowyLine className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('snowy')}</p>
            )}
          </div>
        );
      case 'snowy-rainy':
        return (
          <div className={styles.stateWeather}>
            <IoMdRainy className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('snowyRainy')}</p>
            )}
          </div>
        );
      case 'sunny':
        return (
          <div className={styles.stateWeather}>
            <IoSunnyOutline className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('sunny')}</p>
            )}
          </div>
        );
      case 'windy':
        return (
          <div className={styles.stateWeather}>
            <WiDayWindy className={styles.stateWeatherIcon} />
            {isTitle && (
              <p className={styles.stateWeatherTitle}>{t('windy')}</p>
            )}
          </div>
        );
      case 'windy-variant':
        return (
          <div className={styles.stateWeather}>
            <WiCloudyWindy className={styles.stateWeatherIcon} />
            <p className={styles.stateWeatherTitle}>{t('windyVariant')}</p>
          </div>
        );
      default:
        return (
          <div className={styles.stateWeather}>
            <p className={styles.stateWeatherTitle}>{t('unknown')}</p>
          </div>
        );
    }
  };

  return <>{stateWeather(state)} </>;
}

export default StateWeather;
