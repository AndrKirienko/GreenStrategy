import { configureStore } from '@reduxjs/toolkit';
import homeAssistantReducer from './slices/homeAssistantSlice';
import openWeatherMapReducer from './slices/openWeatherMapSlice';

const store = configureStore({
  reducer: {
    homeAssistantData: homeAssistantReducer,
    openWeatherMapData: openWeatherMapReducer,
  },
});

export default store;
