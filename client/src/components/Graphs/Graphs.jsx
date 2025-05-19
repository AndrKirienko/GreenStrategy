import React, { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Line } from 'react-chartjs-2';
import { connect } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
  PointElement,
  LineElement,
} from 'chart.js';
import styles from './Graphs.module.sass';
import CONSTANTS from './../../constants';
import { getLocalMeteorologicalDataByPeriodThunk } from '../../store/slices/localMeteorologicalSlice';
import { getOpenWeatherMapDataByPeriodThunk } from '../../store/slices/openWeatherMapSlice';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title
);

const {
  PERIOD: { THIRTY_DAYS },
} = CONSTANTS;

const parametersToCompare = [
  'temperature',
  'windSpeed',
  'windBearing',
  'cloudCoverage',
  'pressure',
];

const formatDateArray = (data = []) =>
  data.map(item => {
    const day = String(item._id?.day).padStart(2, '0');
    const month = String(item._id?.month).padStart(2, '0');
    return `${day}.${month}`;
  });

const createDataset = ({ id, data, label, color }) => ({
  id,
  label,
  data,
  borderColor: color,
  backgroundColor: color,
  pointHoverRadius: 5,
  cubicInterpolationMode: 'monotone',
  tension: 0.3,
});

const LineChart = ({ title, localData, openData, labels, t }) => (
  <div className={styles.chartBlock}>
    <Line
      data={{
        labels,
        datasets: [
          createDataset({
            id: uuidv4(),
            label: t('local'),
            data: localData,
            color: '#18bcf2',
          }),
          createDataset({
            id: uuidv4(),
            label: t('openWeatherMap'),
            data: openData,
            color: '#eb6e4b',
          }),
        ],
      }}
      options={{
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: title,
            font: {
              size: 18,
            },
            color: '#333',
          },
          legend: {
            position: 'top',
            labels: {
              color: '#333',
            },
          },
        },
        scales: {
          x: {
            ticks: { color: '#333' },
          },
          y: {
            ticks: { color: '#333' },
          },
        },
      }}
    />
  </div>
);

function Graphs ({
  localMeteorologicalDataByPeriod,
  openWeatherMapDataByPeriod,
  getLocalMeteorologicalDataByPeriod,
  getOpenWeatherMapDataByPeriod,
}) {
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = () => {
      getLocalMeteorologicalDataByPeriod(THIRTY_DAYS);
      getOpenWeatherMapDataByPeriod(THIRTY_DAYS);
    };

    fetchData();

    const intervalId = setInterval(fetchData, 24 * 60 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, [getLocalMeteorologicalDataByPeriod, getOpenWeatherMapDataByPeriod]);

  const local = localMeteorologicalDataByPeriod?.data || [];
  const open = openWeatherMapDataByPeriod.data || [];

  if (!local.length || !open.length) {
    return <div className={styles.loading}>{t('loading')}...</div>;
  }

  const labels = formatDateArray(local);

  const comparison = {};
  parametersToCompare.forEach(param => {
    comparison[param] = {
      local: local.map(item => item[param]),
      open: open.map(item => item[param]),
    };
  });

  return (
    <div className={styles.graphsContainer}>
      {parametersToCompare.map(param => (
        <LineChart
          key={param}
          title={t(param)}
          localData={comparison[param].local}
          openData={comparison[param].open}
          labels={labels}
          t={t}
        />
      ))}
    </div>
  );
}

const mapStateToProps = state => ({
  localMeteorologicalDataByPeriod:
    state.localMeteorologicalData.localMeteorologicalDataByPeriod[THIRTY_DAYS],
  openWeatherMapDataByPeriod:
    state.openWeatherMapData.openWeatherMapDataByPeriod,
});

const mapDispatchToProps = dispatch => ({
  getLocalMeteorologicalDataByPeriod: payload =>
    dispatch(getLocalMeteorologicalDataByPeriodThunk(payload)),
  getOpenWeatherMapDataByPeriod: payload =>
    dispatch(getOpenWeatherMapDataByPeriodThunk(payload)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Graphs);
