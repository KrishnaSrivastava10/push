import { createSlice } from '@reduxjs/toolkit';

const hazardSlice = createSlice({
  name: 'hazard',
  initialState: { current: null, logs: [] },
  reducers: {
    setCurrentHazard(state, action) { state.current = action.payload; },
    addLog(state, action) { state.logs.unshift(action.payload); },
    clearHazard(state) { state.current = null; },
  },
});

export const { setCurrentHazard, addLog, clearHazard } = hazardSlice.actions;
export default hazardSlice.reducer;
