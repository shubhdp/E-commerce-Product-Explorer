import axios from "axios";

const API = "https://fakestoreapi.com";

export const fetchProducts = () => axios.get(`${API}/products`);

export const fetchProductById = (id) =>
  axios.get(`${API}/products/${id}`);

export const fetchCategories = () =>
  axios.get(`${API}/products/categories`);