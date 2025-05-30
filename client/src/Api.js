import axios from "axios";

export const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const INCORRECT_PASSWORD = "incorrect password";

function logout() {
  API.post("/api/logout");
  window.location.replace("/sign-in");
  localStorage.clear();
}

// export type AxiosCustomError = AxiosError<{
//   message: keyof typeof ERROR_MESSAGES;
// }>;

API.interceptors.request.use(
  function (config) {
    const authToken = localStorage.getItem(
      import.meta.env.VITE_APP_AUTH_HEADER,
    );
    if (authToken) {
      config.headers[import.meta.env.VITE_APP_AUTH_HEADER] =
        `Bearer ${authToken}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

API.interceptors.response.use(
  function (response) {
    if (response.headers[import.meta.env.VITE_APP_AUTH_HEADER]) {
      localStorage.setItem(
        import.meta.env.VITE_APP_AUTH_HEADER,
        response.headers[import.meta.env.VITE_APP_AUTH_HEADER],
      );
    }

    return response;
  },
  function (error) {
    if (
      error.response.status === 401 &&
      error.response.data.message.message !== INCORRECT_PASSWORD
    ) {
      logout();
    }
    return Promise.reject(error);
  },
);
