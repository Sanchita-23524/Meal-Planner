import React, { useState } from 'react'
import { generateMealPlan } from '../utils/api'
import LoadingSpinner from './LoadingSpinner'

/**
 * InputForm - Collects expiring ingredients, pantry items, and dietary preferences
 */
export default function InputForm({ onPlanGenerated, onError }) {
  const [expiringIngredients, setExpiringIngredients] = useState('')
  const [pantryItems, setPantryItems] = useState('')
  const [dietaryPreferences, setDietaryPreferences] = useState('none')
  const [servings, setServings] = useState(2)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    // Validation
    if (!expiringIngredients.trim() || !pantryItems.trim()) {
      setError('Please provide both expiring and pantry items')
      setLoading(false)
      return
    }

    try {
      const response = await generateMealPlan({
        expiring_ingredients: expiringIngredients.trim(),
        pantry_items: pantryItems.trim(),
        dietary_preferences: dietaryPreferences,
        servings: parseInt(servings),
      })

      onPlanGenerated(response)
      setError(null)
    } catch (err) {
      const errorMessage = err.message || 'Failed to generate meal plan'
      setError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setExpiringIngredients('')
    setPantryItems('')
    setDietaryPreferences('none')
    setServings(2)
    setError(null)
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 card-shadow">
        {/* Form title */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          🛒 What Do You Have?
        </h2>
        <p className="text-gray-600 mb-6">
          Tell me about your expiring ingredients and pantry. I'll create a zero-waste meal plan.
        </p>

        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            <span className="font-semibold">⚠️ Error:</span> {error}
          </div>
        )}

        <div className="space-y-6">
          {/* Expiring ingredients */}
          <div>
            <label
              htmlFor="expiring"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              🔴 Expiring Ingredients (Priority)
            </label>
            <textarea
              id="expiring"
              value={expiringIngredients}
              onChange={(e) => setExpiringIngredients(e.target.value)}
              placeholder="e.g., potato peels, milk expires tomorrow, spinach wilting, red tomatoes"
              className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              💡 Include expiry dates/urgency. AI prioritizes these first in recipes.
            </p>
          </div>

          {/* Pantry items */}
          <div>
            <label
              htmlFor="pantry"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              🏠 Pantry Items (Available)
            </label>
            <textarea
              id="pantry"
              value={pantryItems}
              onChange={(e) => setPantryItems(e.target.value)}
              placeholder="e.g., eggs, rice, onions, oil, spices, pasta, canned beans"
              className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              💡 Common staples help AI suggest realistic meals with minimal shopping.
            </p>
          </div>

          {/* Dietary preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="dietary"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                🍽️ Dietary Preference
              </label>
              <select
                id="dietary"
                value={dietaryPreferences}
                onChange={(e) => setDietaryPreferences(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              >
                <option value="none">No Restrictions</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="gluten-free">Gluten-Free</option>
                <option value="dairy-free">Dairy-Free</option>
                <option value="indian">Indian Cuisine</option>
                <option value="low-carb">Low-Carb</option>
              </select>
            </div>

            {/* Servings */}
            <div>
              <label
                htmlFor="servings"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                👥 Servings
              </label>
              <input
                id="servings"
                type="number"
                min="1"
                max="10"
                value={servings}
                onChange={(e) => setServings(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 ease-out transform hover:-translate-y-0.5"
            >
              {loading ? '🌿 Generating...' : '✨ Generate Zero-Waste Plan'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
