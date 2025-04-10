import { configureStore } from '@reduxjs/toolkit';
import homeAssistantReducer from './slices/homeAssistantSlice';

const store = configureStore({
  reducer: {
    homeAssistantData: homeAssistantReducer,
  },
});

export default store;
