import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as httpApi from '../../api';

const POINT_NAME = 'points';

const initialState = {
  isFetching: false,
  error: null,
  points: [],
};

export const getPointsThunk = createAsyncThunk(
  `${POINT_NAME}/get`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.getPoints();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const pointSlice = createSlice({
  name: POINT_NAME,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getPointsThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(getPointsThunk.fulfilled, (state, { payload }) => {
      state.isFetching = false;
      state.points = payload;
    });
    builder.addCase(getPointsThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });
  },
});

const { reducer, actions } = pointSlice;

//export {} = actions

export default reducer;
