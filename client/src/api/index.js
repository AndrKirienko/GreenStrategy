import axios from 'axios';

const httpClient = axios.create({ baseURL: 'http://localhost:3000/api' });

export const getLocalMeteorologicalData = () =>
  httpClient.get('/localMeteorological');
export const getOpenWeatherMapData = () => httpClient.get('/openWeatherMap');
export const getPoints = () => httpClient.get('/point');
export const createPoint = payload => httpClient.post('/point', payload);
export const deletePoint = payload => httpClient.delete(`/point/${payload}`);
export const getLocalMeteorologicalDataByPeriod = payload =>
  httpClient.get(`/localMeteorological/period/${payload}`);
export const getOpenWeatherMapDataByPeriod = payload =>
  httpClient.get(`/openWeatherMap/period/${payload}`);
