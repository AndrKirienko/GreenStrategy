import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as httpApi from '../../api';

const OPEN_WEATHER_MAP_NAME = 'openWeatherMap';

const initialState = {
  isFetching: false,
  error: null,
  openWeatherMapData: [],
};

export const getOpenWeatherMapThunk = createAsyncThunk(
  `${OPEN_WEATHER_MAP_NAME}/get`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.getOpenWeatherMapData();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const openWeatherMapSlice = createSlice({
  name: OPEN_WEATHER_MAP_NAME,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getOpenWeatherMapThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(getOpenWeatherMapThunk.fulfilled, (state, { payload }) => {
      state.isFetching = false;
      state.openWeatherMapData = payload;
    });
    builder.addCase(getOpenWeatherMapThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });
  },
});

const { reducer, actions } = openWeatherMapSlice;

//export {} = actions

export default reducer;
