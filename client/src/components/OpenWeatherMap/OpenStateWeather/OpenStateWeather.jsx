import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './OpenStateWeather.module.sass';

function OpenStateWeather ({ state }) {
  const { t } = useTranslation();
  const stateWeather = state => {
    switch (state) {
      case 'Clouds':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/03d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('cloudy')}</p>
          </div>
        );
      case 'Clear':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/01d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('clearSky')}</p>
          </div>
        );
      case 'Tornado':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('tornado')}</p>
          </div>
        );
      case 'Squall':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('squall')}</p>
          </div>
        );
      case 'Ash':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('ash')}</p>
          </div>
        );
      case 'Sand':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('sand')}</p>
          </div>
        );
      case 'Fog':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('fog')}</p>
          </div>
        );
      case 'Dust':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('dust')}</p>
          </div>
        );
      case 'Haze':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('haze')}</p>
          </div>
        );
      case 'Smoke':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('smoke')}</p>
          </div>
        );
      case 'Mist':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/50d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('mist')}</p>
          </div>
        );
      case 'Snow':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/13d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('snowy')}</p>
          </div>
        );
      case 'Rain':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/10d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('rainy')}</p>
          </div>
        );
      case 'Drizzle':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/09d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('drizzle')}</p>
          </div>
        );
      case 'Thunderstorm':
        return (
          <div className={styles.openStateWeather}>
            <img
              src='https://openweathermap.org/img/wn/11d@2x.png'
              alt='cloudy icon'
              className={styles.stateWeatherImg}
            />
            <p className={styles.stateWeatherTitle}>{t('thunderstorm')}</p>
          </div>
        );
      default:
        return (
          <div className={styles.openStateWeather}>
            <p className={styles.stateWeatherTitle}>{t('unknown')}</p>
          </div>
        );
    }
  };
  return <>{stateWeather(state)} </>;
}

export default OpenStateWeather;
