import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as httpApi from '../../api';

const HOME_ASSISTANTS_SLICE_NAME = 'homeAssistant';

const initialState = {
  isFetching: false,
  error: null,
  homeAssistantData: [],
};

export const getHomeAssistantThunk = createAsyncThunk(
  `${HOME_ASSISTANTS_SLICE_NAME}/get`,
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { data },
      } = await httpApi.getHomeAssistantData();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const homeAssistantSlice = createSlice({
  name: HOME_ASSISTANTS_SLICE_NAME,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getHomeAssistantThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(getHomeAssistantThunk.fulfilled, (state, { payload }) => {
      state.isFetching = false;
      state.homeAssistantData = [...payload];
    });
    builder.addCase(getHomeAssistantThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });
  },
});

const { reducer, actions } = homeAssistantSlice;

//export {} = actions

export default reducer;
