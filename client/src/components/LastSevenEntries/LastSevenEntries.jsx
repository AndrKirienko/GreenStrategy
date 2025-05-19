import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { CiTempHigh } from 'react-icons/ci';
import { LuWind } from 'react-icons/lu';
import { GiWindsock } from 'react-icons/gi';
import { IoIosCloudOutline } from 'react-icons/io';
import { PiSolarPanelThin } from 'react-icons/pi';
import { MdDewPoint } from 'react-icons/md';
import { WiBarometer } from 'react-icons/wi';
import { getLocalMeteorologicalDataByPeriodThunk } from '../../store/slices/localMeteorologicalSlice';
import styles from './LastSevenEntries.module.sass';
import CONSTANTS from './../../constants';
import StateWeather from '../LocalMeteorological/LocalStateWeather/LocalStateWeather';

const {
  PERIOD: { SEVEN_LATEST },
} = CONSTANTS;

function LastSevenEntries ({
  getLocalMeteorologicalDataByPeriod,
  localMeteorologicalDataByPeriod,
}) {
  const { t } = useTranslation();

  useEffect(() => {
    getLocalMeteorologicalDataByPeriod(SEVEN_LATEST);
  }, [getLocalMeteorologicalDataByPeriod]);

  return (
    <div className={styles.lastSevenEntriesContainer}>
      <h2 className={styles.lastSevenEntriesTitle}>{t('lastSevenEntries')}</h2>
      <div className={styles.lastSevenEntriesItemContainer}>
        {localMeteorologicalDataByPeriod?.data?.length ? (
          localMeteorologicalDataByPeriod.data.map((entries, index) => (
            <div className={styles.entriesContainer} key={index}>
              <p className={styles.weatherStateContainer}>
                <StateWeather state={entries.state} isTitle={false} />
              </p>
              <span className={styles.timeContainer}>
                <span>{format(new Date(entries.lastUpdated), 'HH:mm')}</span>
              </span>
              <p className={styles.weatherItemContainer}>
                <CiTempHigh />
                <span className={styles.weatherItemData}>
                  <span>{entries.temperature}</span>
                  <span>{t('temperatureUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <LuWind />
                <span className={styles.weatherItemData}>
                  <span>{entries.windSpeed}</span>
                  <span>{t('windSpeedUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <GiWindsock />
                <span className={styles.weatherItemData}>
                  <span>{entries.windBearing}</span>
                  <span>{t('windBearingUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <IoIosCloudOutline />
                <span className={styles.weatherItemData}>
                  <span>{entries.cloudCoverage}</span>
                  <span>{t('cloudCoverageUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <PiSolarPanelThin />
                <span className={styles.weatherItemData}>
                  <span>{(entries.solarRadiation * 25).toFixed(2)}</span>
                  <span>{t('solarRadiationUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <MdDewPoint />
                <span className={styles.weatherItemData}>
                  <span>{entries.dewPoint}</span>
                  <span>{t('dewPointUnit')}</span>
                </span>
              </p>
              <p className={styles.weatherItemContainer}>
                <WiBarometer />
                <span className={styles.weatherItemData}>
                  <span>{entries.pressure}</span>
                  <span>{t('pressureUnit')}</span>
                </span>
              </p>
            </div>
          ))
        ) : (
          <p className={styles.loading} styles>
            {t('loading')}
          </p>
        )}
      </div>
    </div>
  );
}
const mapStateToProps = state => ({
  localMeteorologicalDataByPeriod:
    state.localMeteorologicalData.localMeteorologicalDataByPeriod[SEVEN_LATEST],
});
const mapDispatchToProps = dispatch => ({
  getLocalMeteorologicalDataByPeriod: payload =>
    dispatch(getLocalMeteorologicalDataByPeriodThunk(payload)),
});
export default connect(mapStateToProps, mapDispatchToProps)(LastSevenEntries);
