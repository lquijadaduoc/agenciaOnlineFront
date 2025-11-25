const state = {
  getBackendToken: null,
  refreshBackendToken: null,
  onLogout: null
};

export const registerGetBackendToken = (fn) => {
  state.getBackendToken = fn;
};

export const registerRefreshBackendToken = (fn) => {
  state.refreshBackendToken = fn;
};

export const registerOnLogout = (fn) => {
  state.onLogout = fn;
};

export const getBackendToken = () => (state.getBackendToken ? state.getBackendToken() : null);

export const refreshBackendToken = async () => {
  if (!state.refreshBackendToken) throw new Error('No refresh function registered');
  return state.refreshBackendToken();
};

export const callOnLogout = () => {
  if (state.onLogout) state.onLogout();
};

export default {
  registerGetBackendToken,
  registerRefreshBackendToken,
  registerOnLogout,
  getBackendToken,
  refreshBackendToken,
  callOnLogout
};
