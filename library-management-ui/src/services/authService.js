import axios from "axios";

const BASE_URL = "http://localhost:8080/rest/api";

export const registerUser = (data) => {
    return axios.post(`${BASE_URL}/new-user`, data);
};

export const loginUser = (data) => {
    return axios.post(`${BASE_URL}/login`, data);
};