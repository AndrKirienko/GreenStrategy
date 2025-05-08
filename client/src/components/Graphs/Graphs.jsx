import React, { useRef, useEffect, useState } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement,
  Title,
  PointElement,
  LineElement,
} from 'chart.js';
import styles from './Graphs.module.sass';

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

function Graphs () {
  const chartRef = useRef(null);
  const [data, setData] = useState({ datasets: [] });

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const ctx = chart.ctx;
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(255, 99, 132, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 159, 64, 0.2)');

    setData({
      labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'],
      datasets: [
        {
          label: 'Температура (°C)',
          data: [12, 19, 15, 10, 17],
          backgroundColor: gradient,
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1,
        },
      ],
    });
  }, []);

  const options = {
    animation: {
      duration: 5000,
      easing: 'linear',
      animateScale: true,
      animateRotate: true,
    },
    borderRadius: 10,
    hover: {
      mode: 'nearest',
      intersect: true,
      animationDuration: 5000,
    },
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Температура по дням',
      },
      legend: {
        display: true,
        position: 'top',
      },
    },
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

  const labels = [
    '09.04',
    '10.04',
    '11.04',
    '12.04',
    '13.04',
    '14.04',
    '15.04',
    '16.04',
    '17.04',
    '18.04',
    '19.04',
    '20.04',
    '21.04',
    '22.04',
    '23.04',
    '24.04',
    '25.04',
    '26.04',
    '27.04',
    '28.04',
    '29.04',
    '30.04',
    '01.05',
    '02.05',
    '03.05',
    '04.05',
    '05.05',
    '06.05',
    '07.05',
    '08.05',
  ];

  const temperatures = [
    14.2, 15.6, 13.7, 12.5, 11.8, 13.0, 14.5, 16.1, 17.3, 15.2, 14.0, 15.7,
    16.4, 18.0, 19.1, 20.3, 21.0, 19.5, 18.2, 17.0, 16.8, 17.5, 18.1, 19.4,
    20.0, 21.2, 22.4, 23.0, 23.5, 24.1,
  ];

  const dataTempHome = [
    14.2, 15.6, 13.7, 12.5, 11.8, 13.0, 14.5, 16.1, 17.3, 15.2, 14.0, 15.7,
    16.4, 18.0, 19.1, 20.3, 21.0, 19.5, 18.2, 17.0, 16.8, 17.5, 18.1, 19.4,
    20.0, 21.2, 22.4, 23.0, 23.5, 24.1,
  ];

  const dataTempOutdoor = [
    10.1, 11.3, 12.4, 11.2, 10.5, 12.0, 13.8, 14.4, 13.7, 13.0, 13.6, 14.1,
    15.2, 15.0, 14.7, 15.3, 16.8, 17.4, 18.1, 19.0, 20.3, 19.6, 18.5, 18.9,
    19.5, 20.0, 20.5, 21.3, 22.1, 23.2,
  ];

  const dataTempBedroom = [
    18.5, 18.7, 18.6, 18.5, 18.5, 18.4, 18.6, 18.7, 18.8, 18.9, 18.8, 18.7,
    18.6, 18.5, 18.6, 18.7, 18.8, 19.0, 19.1, 19.2, 19.1, 19.0, 18.9, 18.8,
    18.7, 18.6, 18.5, 18.4, 18.3, 18.2,
  ];

  const dataTempKitchen = [
    20.0, 20.1, 19.9, 20.2, 20.4, 20.3, 20.1, 20.0, 20.5, 20.7, 20.6, 20.8,
    20.9, 21.0, 21.2, 21.1, 21.3, 21.5, 21.4, 21.3, 21.2, 21.1, 21.0, 20.8,
    20.7, 20.6, 20.5, 20.3, 20.2, 20.1,
  ];

  return (
    <>
      {/* <Bar ref={chartRef} data={data} options={options} className={styles.g1} /> */}
      <div className={styles.graphsContainer}>
        <div>
          <Line
            data={{
              labels: ['Jun', 'Jul', 'Aug', 'fff'],
              datasets: [
                createDataset({
                  id: 1,
                  label: 'tempHome',
                  data: [9, 6, 7, 3],
                  color: 'red',
                }),
                createDataset({
                  id: 2,
                  label: 'tempOpen',
                  data: [3, 2, 1, 4],
                  color: 'green',
                }),
              ],
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels,
              datasets: [
                createDataset({
                  id: 1,
                  label: 'Температура',
                  data: temperatures,
                  color: 'orange',
                }),
              ],
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels,
              datasets: [
                createDataset({
                  id: 1,
                  label: 'Температура',
                  data: dataTempHome,
                  color: 'blue',
                }),
              ],
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels,
              datasets: [
                createDataset({
                  id: 1,
                  label: 'Температура',
                  data: dataTempOutdoor,
                  color: 'green',
                }),
              ],
            }}
          />
        </div>
        <div>
          <Line
            data={{
              labels,
              datasets: [
                createDataset({
                  id: 1,
                  label: 'Температура',
                  data: dataTempBedroom,
                  color: 'red',
                }),
              ],
            }}
          />
        </div>
      </div>

      {/* <Doughnut
        className={styles.graph}
        data={{
          labels: ['Jun', 'Jul', 'Aug'],
          datasets: [
            {
              id: 100,
              label: '',
              data: [5, 6, 7],
              label: 'tempHome',
              borderColor: 'red',
              backgroundColor: 'red',
            },
            {
              id: 200,
              label: '',
              data: [3, 2, 1],
              label: 'tempOpen',
              borderColor: 'green',
              backgroundColor: 'green',
            },
          ],
        }}
      /> */}
    </>
  );
}

export default Graphs;
