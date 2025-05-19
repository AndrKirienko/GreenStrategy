import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as httpApi from '../../api';

const LOCAL_METEOROLOGICAL_SLICE_NAME = 'localMeteorological';

const initialState = {
  isFetching: false,
  error: null,
  localMeteorologicalData: [],
  localMeteorologicalDataByPeriod: {},
};

export const getLocalMeteorologicalThunk = createAsyncThunk(
  `${LOCAL_METEOROLOGICAL_SLICE_NAME}/get`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.getLocalMeteorologicalData();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const getLocalMeteorologicalDataByPeriodThunk = createAsyncThunk(
  `${LOCAL_METEOROLOGICAL_SLICE_NAME}/getByPeriod`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.getLocalMeteorologicalDataByPeriod(payload);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const localMeteorologicalSlice = createSlice({
  name: LOCAL_METEOROLOGICAL_SLICE_NAME,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getLocalMeteorologicalThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(
      getLocalMeteorologicalThunk.fulfilled,
      (state, { payload }) => {
        state.isFetching = false;
        state.localMeteorologicalData = payload;
      }
    );
    builder.addCase(
      getLocalMeteorologicalThunk.rejected,
      (state, { payload }) => {
        state.isFetching = false;
        state.error = payload;
      }
    );
    builder.addCase(getLocalMeteorologicalDataByPeriodThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(
      getLocalMeteorologicalDataByPeriodThunk.fulfilled,
      (state, { payload, meta }) => {
        state.isFetching = false;
        const period = meta.arg;
        state.localMeteorologicalDataByPeriod[period] = payload;
      }
    );
    builder.addCase(
      getLocalMeteorologicalDataByPeriodThunk.rejected,
      (state, { payload }) => {
        state.isFetching = false;
        state.error = payload;
      }
    );
  },
});

const { reducer, actions } = localMeteorologicalSlice;

//export {} = actions

export default reducer;
