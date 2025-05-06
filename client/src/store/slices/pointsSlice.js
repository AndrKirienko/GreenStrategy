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

export const createPointThunk = createAsyncThunk(
  `${POINT_NAME}/create`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.createPoint(payload);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deletePointThunk = createAsyncThunk(
  `${POINT_NAME}/delete`,
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.deletePoint(payload);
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

    builder.addCase(createPointThunk.pending, state => {
      state.isFetching = true;
    });
    builder.addCase(createPointThunk.fulfilled, (state, { payload }) => {
      state.isFetching = false;
      state.points.push(payload);
    });
    builder.addCase(createPointThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });

    builder.addCase(deletePointThunk.pending, state => {
      state.isFetching = true;
    });
    builder.addCase(
      deletePointThunk.fulfilled,
      (state, { payload: { _id } }) => {
        state.isFetching = false;
        state.points = state.points.filter(point => point._id !== _id);
      }
    );
    builder.addCase(deletePointThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });
  },
});

const { reducer, actions } = pointSlice;

//export {} = actions

export default reducer;
