import { createSlice } from '@reduxjs/toolkit';

const HOME_ASSISTANTS_SLICE_NAME = 'homeAssistant';

const initialState = {
  isFetching: false,
  error: null,
  data: [],
};

const homeAssistantSlice = createSlice({
  name: HOME_ASSISTANTS_SLICE_NAME,
  initialState,
  reducers: {},
});

const { reducer, actions } = homeAssistantSlice;

//export {} = actions

export default reducer;
