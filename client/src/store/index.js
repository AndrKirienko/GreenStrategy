import { configureStore } from '@reduxjs/toolkit';
import homeAssistantReducer from './slices/homeAssistantSlice';
import openWeatherMapReducer from './slices/openWeatherMapSlice';
import pointReducer from './slices/pointsSlice';

const store = configureStore({
  reducer: {
    homeAssistantData: homeAssistantReducer,
    openWeatherMapData: openWeatherMapReducer,
    points: pointReducer,
  },
});

export default store;
