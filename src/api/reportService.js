// src/api/reportService.js

import axios from 'axios';

const API_BASE_URL = "https://your-api-endpoint.com";

export const submitReport = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/report`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error submitting report:", error);
    throw error;
  }
};
