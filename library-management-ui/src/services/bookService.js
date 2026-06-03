import axios from "axios";

const BASE_URL = "http://localhost:8080/rest/api";

export const getAllBooks = () => {
    return axios.get(`${BASE_URL}/book`);
};

export const saveBook = (data) => {
  return axios.post(`${BASE_URL}/book`, data);
};

export const deleteBook = (id) => {
  return axios.delete(`${BASE_URL}/book/${id}`);
};

export const borrowBook = (data) => {
    return axios.post(`${BASE_URL}/borrow-book`, data);
};

export const returnBook = (data) => {
    return axios.post(`${BASE_URL}/return-book`, data);
};

export const getAllUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};

export const deleteUser = (id) => {
  return axios.delete(`${BASE_URL}/users/${id}`);
};