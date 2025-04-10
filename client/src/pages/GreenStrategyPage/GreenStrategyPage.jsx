import React from 'react';
import styles from './GreenStrategyPage.module.sass';
import HomeAssistant from '../../components/HomeAssistant/HomeAssistant';

function GreenStrategyPage () {
  return (
    <div className={styles.container}>
      <HomeAssistant />
    </div>
  );
}

export default GreenStrategyPage;
