import axios from "axios";

const API_URL = "http://localhost:5000/api/fooditem";

export const getFoods = () => {
  return axios.get(API_URL);
};

export const createFood = (food: any) => {
  return axios.post(API_URL, food);
};

export const deleteFood = (id: number) => {
  return axios.delete(`${API_URL}/${id}`);
};