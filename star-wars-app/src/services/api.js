
import axios from 'axios';

const BASE_URL = 'https://swapi.dev/api/starships/';

export const getStarships = async (url = BASE_URL) => {
  const response = await axios.get(url);
  return response.data;
};

// Arama yap
export const searchStarships = async (query) => {
  const response = await axios.get(`${BASE_URL}?search=${query}`);
  return response.data;
};

// Tek bir gemi detayını getir (ID ile)
export const getStarshipDetail = async (id) => {
  const response = await axios.get(`${BASE_URL}${id}/`);
  return response.data;
};