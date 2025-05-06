import axios from 'axios';

const httpClient = axios.create({ baseURL: 'http://localhost:3000/api' });

export const getHomeAssistantData = () => httpClient.get('/homeAssistant');
export const getOpenWeatherMapData = () => httpClient.get('/openWeatherMap');
export const getPoints = () => httpClient.get('/point');
export const createPoint = data => httpClient.post('/point', data);
