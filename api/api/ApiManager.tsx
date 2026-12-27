import axios from 'axios';

const ApiManager = axios.create({
  baseURL: 'https://reqres.in/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default ApiManager;
