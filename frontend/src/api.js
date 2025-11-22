// API service for StarFolk backend
const API_BASE_URL = window.STARFOLK_API_BASE_URL || 'http://127.0.0.1:8000';

class ApiService {
  async getCharacters(params = {}) {
    const searchParams = new URLSearchParams(params);
    const response = await fetch(`${API_BASE_URL}/characters?${searchParams}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }

  async getCharacter(id) {
    const response = await fetch(`${API_BASE_URL}/characters/${id}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }

  async searchCharacters(query) {
    return this.getCharacters({ search: query });
  }

  async getFeaturedCharacters() {
    const response = await fetch(`${API_BASE_URL}/characters/featured`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }
}

export const apiService = new ApiService();
