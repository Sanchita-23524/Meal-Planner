// API utility for backend communication
import axios from 'axios'

// Configure API base URL - use backend proxy or direct URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Generate meal plan from expiring and pantry ingredients
 * @param {Object} data - Request data
 * @param {string} data.expiring_ingredients - Comma-separated expiring items
 * @param {string} data.pantry_items - Comma-separated pantry items
 * @param {string} data.dietary_preferences - Dietary restrictions (vegetarian, vegan, etc)
 * @param {number} data.servings - Number of servings
 * @returns {Promise<Object>} Meal plan response with days and shopping list
 */
export const generateMealPlan = async (data) => {
  try {
    const response = await apiClient.post('/plan', data)
    return response.data
  } catch (error) {
    if (error.response?.data?.detail) {
      throw new Error(error.response.data.detail)
    }
    throw new Error(error.message || 'Failed to generate meal plan. Check backend connection.')
  }
}

export default apiClient
