import secret from "././secret.json";

export const CONFIG = {
  API_BASE_URL: secret.development.apiBaseUrl,
  TIMEOUT: secret.development.timeOut,
};
