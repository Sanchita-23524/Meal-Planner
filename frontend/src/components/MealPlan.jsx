import React from 'react'

/**
 * MealPlan - Displays 2-day meal plan and shopping list
 */
export default function MealPlan({ plan, onNewPlan }) {
  if (!plan) return null

  const wasteReductionPercentage = plan.waste_reduction_percentage || 95
  const totalCost = plan.total_cost_estimate || '$15.00'

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-emerald-200 rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Waste Reduction</p>
              <p className="text-3xl font-bold text-emerald-700">
                {wasteReductionPercentage}%
              </p>
            </div>
            <span className="text-5xl">♻️</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Est. Cost</p>
              <p className="text-3xl font-bold text-blue-700">{totalCost}</p>
            </div>
            <span className="text-5xl">💰</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-200 rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Duration</p>
              <p className="text-3xl font-bold text-orange-700">2 Days</p>
            </div>
            <span className="text-5xl">📅</span>
          </div>
        </div>
      </div>

      {/* Meal plan by days */}
      <div className="space-y-8 mb-12">
        {plan.days?.map((dayPlan, dayIndex) => (
          <div key={dayIndex} className="bg-white rounded-xl shadow-lg p-6 md:p-8 card-shadow">
            {/* Day header */}
            <div className="flex items-center mb-6 pb-4 border-b-2 border-emerald-200">
              <span className="text-4xl mr-4">📅</span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
                Day {dayPlan.day || dayIndex + 1}
              </h3>
            </div>

            {/* Meals grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dayPlan.meals?.map((meal, mealIndex) => (
                <div
                  key={mealIndex}
                  className="bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                >
                  {/* Meal type and name */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-1">
                          {meal.meal_type || 'Meal'}
                        </h4>
                        <h5 className="text-lg md:text-xl font-bold text-gray-800">
                          {meal.name}
                        </h5>
                      </div>
                      <span className="text-2xl">🍳</span>
                    </div>
                  </div>

                  {/* Ingredients used (expiring priority) */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                      📌 Key Ingredients (Expiring Priority):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {meal.ingredients_used?.map((ing, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-200 text-emerald-800"
                        >
                          {ing.includes('expiring') ? '🔴 ' : ''}
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Instructions */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-600 mb-1">👨‍🍳 How to Make:</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {meal.instructions}
                    </p>
                  </div>

                  {/* Time and score */}
                  <div className="flex items-center justify-between pt-3 border-t border-emerald-200">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold text-gray-600">
                        ⏱️ {meal.prep_time_mins} mins
                      </span>
                      {meal.expiry_priority_score && (
                        <span className="text-xs font-semibold">
                          <span className="text-emerald-700">
                            ⭐ {(meal.expiry_priority_score * 10).toFixed(0)}%
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Items to buy (if any) */}
                  {meal.ingredients_to_buy?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-emerald-200">
                      <p className="text-xs font-semibold text-orange-700 mb-1">
                        🛒 Need to Buy:
                      </p>
                      <p className="text-xs text-gray-600">
                        {meal.ingredients_to_buy.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Shopping list */}
      {plan.shopping_list && plan.shopping_list.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 card-shadow mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-3">🛒</span>
            Shopping List (Only Essentials)
          </h3>

          {/* Shopping list table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-emerald-100 border-b-2 border-emerald-300">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-900">
                    Item
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-900">
                    Quantity
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-900">
                    Est. Cost
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-900">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody>
                {plan.shopping_list.map((item, idx) => (
                  <tr
                    key={idx}
                    className={
                      idx % 2 === 0
                        ? 'bg-emerald-50 border-b border-emerald-200'
                        : 'bg-white border-b border-emerald-200'
                    }
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">
                      {item.item}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {item.quantity || '—'}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                      {item.estimated_cost || '—'}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          item.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : item.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {item.priority || 'normal'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total cost */}
          <div className="mt-6 pt-6 border-t-2 border-gray-200 flex justify-end">
            <div className="text-right">
              <p className="text-gray-600 text-sm mb-1">Shopping List Total</p>
              <p className="text-3xl font-bold text-emerald-700">
                {totalCost}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pb-8">
        <button
          onClick={onNewPlan}
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 ease-out transform hover:-translate-y-0.5"
        >
          🔄 Generate Another Plan
        </button>
        <button
          onClick={() => window.print()}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-8 rounded-lg transition-colors"
        >
          🖨️ Print Plan
        </button>
      </div>

      {/* Footer note */}
      <div className="text-center text-sm text-gray-500 py-6 border-t border-gray-200">
        <p>
          ✨ <strong>Zero-Point Chef</strong> — Use what you have first. Plan smarter. Waste
          nothing. 🌿
        </p>
      </div>
    </div>
  )
}
