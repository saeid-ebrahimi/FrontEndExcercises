import api from "../../api/apiV2";

const URLS = {
  fetchUsersUrl: "users",
};

export const fetchUsers = () => {
  return api.get(URLS.fetchUsersUrl, {
    baseURL:
      "https://jsonplaceholder.typicode.com/",
  });
};
