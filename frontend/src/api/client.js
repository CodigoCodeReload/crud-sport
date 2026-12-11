const API_BASE = '/api';

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `Error HTTP: ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData.detail) {
        if (typeof errorData.detail === 'string') {
          errorMessage = errorData.detail;
        } else if (Array.isArray(errorData.detail)) {
          errorMessage = errorData.detail.map(err => err.msg || JSON.stringify(err)).join(', ');
        } else {
          errorMessage = JSON.stringify(errorData.detail);
        }
      }
    } catch (e) {
      // Si no se puede parsear JSON, usar el texto o mensaje por defecto
    }
    throw new Error(errorMessage);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export const apiClient = {
  async getTeams() {
    const response = await fetch(`${API_BASE}/teams`);
    return handleResponse(response);
  },

  async getMatches(filters = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.team_id) params.append('team_id', filters.team_id);
    
    const query = params.toString();
    const url = `${API_BASE}/matches${query ? `?${query}` : ''}`;
    
    const response = await fetch(url);
    return handleResponse(response);
  },

  async createMatch(matchData) {
    const response = await fetch(`${API_BASE}/matches`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(matchData),
    });
    return handleResponse(response);
  },

  async updateMatch(matchId, matchData) {
    const response = await fetch(`${API_BASE}/matches/${matchId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(matchData),
    });
    return handleResponse(response);
  },

  async deleteMatch(matchId) {
    const response = await fetch(`${API_BASE}/matches/${matchId}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  async getStats() {
    const response = await fetch(`${API_BASE}/stats`);
    return handleResponse(response);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { apiClient };
}
