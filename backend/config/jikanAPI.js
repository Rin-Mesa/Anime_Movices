const axios = require('axios');

const jikanAPI = axios.create({
  baseURL: 'https://api.jikan.moe/v4',
  headers: {
    'Content-Type': 'application/json'
  }
});

module.exports = jikanAPI;
