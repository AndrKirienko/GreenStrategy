import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import styles from './OpenWeatherMap.module.sass';
import { getOpenWeatherMapThunk } from '../../store/slices/openWeatherMapSlice';

function OpenWeatherMap ({ getOpenWeatherMapData, openWeatherMapData }) {
  useEffect(() => {
    getOpenWeatherMapData();
  }, []);

  return (
    <div className={styles.container}>{JSON.stringify(openWeatherMapData)}</div>
  );
}

const mapStateToProps = ({ openWeatherMapData }) => openWeatherMapData;

const mapDispatchToProps = dispatch => ({
  getOpenWeatherMapData: () => dispatch(getOpenWeatherMapThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(OpenWeatherMap);
