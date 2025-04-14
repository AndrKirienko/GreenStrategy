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

  return (
    <>
      <Bar ref={chartRef} data={data} options={options} className={styles.g1} />
      <Line
        className={styles.g2}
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
              pointRadius: 6,
              pointHoverRadius: 8,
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
      />
      <Doughnut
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
      />
    </>
  );
}

export default Graphs;
