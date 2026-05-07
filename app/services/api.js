import axios from 'axios';

const API = axios.create({
    baseURL: 'https://dummyjson.com'
});

export const getRecipes = () => API.get('/recipes');
export const getSingleRecipe = (id) => API.get(`/recipes/${id}`);
export const addRecipe = (data) => API.post('/recipes/add', data);
export const updateRecipe = (id, data) => API.put(`/recipes/${id}`, data);
export const deleteRecipe = (id) => API.delete(`/recipes/${id}`);