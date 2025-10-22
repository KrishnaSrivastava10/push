import { createSlice } from '@reduxjs/toolkit';

const tokenKey = 'gh_token';

const initialState = {
  token: localStorage.getItem(tokenKey) || null,
  user: JSON.parse(localStorage.getItem('gh_user') || 'null'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      const { token, user } = action.payload;
      state.token = token; state.user = user;
      localStorage.setItem(tokenKey, token);
      localStorage.setItem('gh_user', JSON.stringify(user));
    },
    logout(state) {
      state.token = null; state.user = null;
      localStorage.removeItem(tokenKey);
      localStorage.removeItem('gh_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
