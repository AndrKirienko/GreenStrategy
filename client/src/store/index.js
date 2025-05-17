import { configureStore } from '@reduxjs/toolkit';
import localMeteorologicalReducer from './slices/localMeteorologicalSlice';
import openWeatherMapReducer from './slices/openWeatherMapSlice';
import pointReducer from './slices/pointsSlice';

const store = configureStore({
  reducer: {
    localMeteorologicalData: localMeteorologicalReducer,
    openWeatherMapData: openWeatherMapReducer,
    points: pointReducer,
  },
});

export default store;
