import React, { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Line } from 'react-chartjs-2';
import { connect } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CONSTANTS from './../../constants';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  Tooltip,
  Legend,
  ArcElement,
  Title,
  PointElement,
  LineElement,
} from 'chart.js';
import styles from './Graphs.module.sass';
import { getLocalMeteorologicalDataByPeriodThunk } from '../../store/slices/localMeteorologicalSlice';
import { getOpenWeatherMapDataByPeriodThunk } from '../../store/slices/openWeatherMapSlice';

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
  PointElement,
  LineElement
);

const {
  PERIOD: { THIRTY_DAYS },
} = CONSTANTS;

function Graphs ({
  localMeteorologicalDataByPeriod,
  getLocalMeteorologicalDataByPeriod,
  openWeatherMapDataByPeriod,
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

  const local = localMeteorologicalDataByPeriod.data;
  const open = openWeatherMapDataByPeriod.data;

  const formatDateArray = data => {
    return data.map(item => {
      const day = String(item._id?.day).padStart(2, '0');
      const month = String(item._id?.month).padStart(2, '0');
      return `${day}.${month}`;
    });
  };

  const parametersToCompare = [
    'temperature',
    'windSpeed',
    'windBearing',
    'cloudCoverage',
    'pressure',
  ];

  const comparison = {};

  parametersToCompare.forEach(param => {
    comparison[param] = {
      label: param,
      local: local.map(item => item[param]),
      open: open.map(item => item[param]),
    };
  });

  comparison.dates = {
    label: 'dates',
    local: formatDateArray(local),
    open: formatDateArray(open),
  };

  const createDataset = ({ id, data, label, color }) => ({
    id,
    label,
    data,
    borderColor: color,
    backgroundColor: color,
    pointHoverRadius: 5,
    cubicInterpolationMode: 'monotone',
  });

  return (
    <>
      <div className={styles.graphsContainer}>
        <div>
          <Line
            data={{
              labels: comparison.dates.local,
              datasets: [
                createDataset({
                  id: uuidv4(),
                  label: t('local'),
                  data: comparison.temperature.local,
                  color: '#18bcf2',
                }),
                createDataset({
                  id: uuidv4(),
                  label: t('openWeatherMap'),
                  data: comparison.temperature.open,
                  color: '#eb6e4b',
                }),
              ],
            }}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: t('temperature'),
                  font: {
                    size: 18,
                    color: 'black',
                  },
                },
              },
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels: comparison.dates.local,
              datasets: [
                createDataset({
                  id: uuidv4(),
                  label: t('local'),
                  data: comparison.windSpeed.local,
                  color: '#18bcf2',
                }),
                createDataset({
                  id: uuidv4(),
                  label: t('openWeatherMap'),
                  data: comparison.windSpeed.open,
                  color: '#eb6e4b',
                }),
              ],
            }}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: t('windSpeed'),
                  font: {
                    size: 18,
                    color: 'black',
                  },
                },
              },
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels: comparison.dates.local,
              datasets: [
                createDataset({
                  id: uuidv4(),
                  label: t('local'),
                  data: comparison.windBearing.local,
                  color: '#18bcf2',
                }),
                createDataset({
                  id: uuidv4(),
                  label: t('openWeatherMap'),
                  data: comparison.windBearing.open,
                  color: '#eb6e4b',
                }),
              ],
            }}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: t('windBearing'),
                  font: {
                    size: 18,
                    color: 'black',
                  },
                },
              },
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels: comparison.dates.local,
              datasets: [
                createDataset({
                  id: uuidv4(),
                  label: t('local'),
                  data: comparison.cloudCoverage.local,
                  color: '#18bcf2',
                }),
                createDataset({
                  id: uuidv4(),
                  label: t('openWeatherMap'),
                  data: comparison.cloudCoverage.open,
                  color: '#eb6e4b',
                }),
              ],
            }}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: t('cloudCoverage'),
                  font: {
                    size: 18,
                    color: 'black',
                  },
                },
              },
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels: comparison.dates.local,
              datasets: [
                createDataset({
                  id: uuidv4(),
                  label: t('local'),
                  data: comparison.pressure.local,
                  color: '#18bcf2',
                }),
                createDataset({
                  id: uuidv4(),
                  label: t('openWeatherMap'),
                  data: comparison.pressure.open,
                  color: '#eb6e4b',
                }),
              ],
            }}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: t('pressure'),
                  font: {
                    size: 18,
                    color: 'black',
                  },
                },
              },
            }}
          />
        </div>
      </div>
    </>
  );
}
const mapStateToProps = state => ({
  localMeteorologicalDataByPeriod:
    state.localMeteorologicalData.localMeteorologicalDataByPeriod,
  openWeatherMapDataByPeriod:
    state.openWeatherMapData.openWeatherMapDataByPeriod,
});

const mapDispatchToProps = dispatch => ({
  getLocalMeteorologicalDataByPeriod: payload =>
    dispatch(getLocalMeteorologicalDataByPeriodThunk(payload)),

  getOpenWeatherMapDataByPeriod: payload => {
    dispatch(getOpenWeatherMapDataByPeriodThunk(payload));
  },
});

export default connect(mapStateToProps, mapDispatchToProps)(Graphs);
