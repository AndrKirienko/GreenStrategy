import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import styles from './HomeAssistant.module.sass';
import { getHomeAssistantThunk } from '../../store/slices/homeAssistantSlice';

function HomeAssistant ({ getHomeAssistantData, homeAssistantData }) {
  useEffect(() => {
    getHomeAssistantData();
  }, []);
  return <div>{JSON.stringify(homeAssistantData)}</div>;
}

const mapStateToProps = ({ homeAssistantData }) => homeAssistantData;

const mapDispatchToProps = dispatch => ({
  getHomeAssistantData: () => dispatch(getHomeAssistantThunk()),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomeAssistant);
