import React, { useState } from 'react'
import InputForm from './components/InputForm'
import MealPlan from './components/MealPlan'
import './App.css'

/**
 * App - Main component for Zero-Point Planner
 * Manages meal plan generation state and display
 */
function App() {
  const [mealPlan, setMealPlan] = useState(null)
  const [error, setError] = useState(null)

  const handlePlanGenerated = (plan) => {
    setMealPlan(plan)
    setError(null)
    // Scroll to meal plan
    setTimeout(() => {
      document.getElementById('meal-plan-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleError = (errorMessage) => {
    setError(errorMessage)
  }

  const handleNewPlan = () => {
    setMealPlan(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-50">
      {/* Header / Hero Section */}
      <header className="hero-gradient text-white py-12 md:py-20 px-4 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Logo / Icon */}
          <div className="text-center mb-6">
            <div className="inline-block animate-float">
              <span className="text-6xl md:text-8xl">🌿</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black text-center mb-4 leading-tight">
            Zero-Point Planner
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-center text-emerald-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            🍽️ <strong>Use What You Have First</strong>
            <br />
            Transform expiring ingredients into delicious zero-waste meals in seconds
          </p>

          {/* Quick stat */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold">40%</p>
              <p className="text-sm text-emerald-200">Food Waste Saved</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold">2 Days</p>
              <p className="text-sm text-emerald-200">Meal Plan</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold">95%</p>
              <p className="text-sm text-emerald-200">Waste Reduction</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="py-12 md:py-16">
        {/* Input form section */}
        <section className="mb-12">
          <InputForm onPlanGenerated={handlePlanGenerated} onError={handleError} />
        </section>

        {/* Global error message */}
        {error && !mealPlan && (
          <div className="max-w-4xl mx-auto px-4 mb-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
              <h3 className="text-red-900 font-bold mb-2">⚠️ Oops!</h3>
              <p className="text-red-800">{error}</p>
              <p className="text-sm text-red-700 mt-3">
                💡 Make sure your backend is running: <code>uvicorn main:app --reload</code>
              </p>
            </div>
          </div>
        )}

        {/* Meal plan display section */}
        {mealPlan && (
          <section id="meal-plan-section">
            <MealPlan plan={mealPlan} onNewPlan={handleNewPlan} />
          </section>
        )}

        {/* Empty state message */}
        {!mealPlan && !error && (
          <section className="max-w-2xl mx-auto px-4 py-12 text-center">
            <p className="text-gray-600 text-lg mb-6">
              ✨ Start by entering your expiring ingredients and pantry items above
            </p>

            {/* How it works */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 card-shadow">
                  <span className="text-4xl mb-3 block">1️⃣</span>
                  <h4 className="font-bold text-gray-800 mb-2">Add Ingredients</h4>
                  <p className="text-sm text-gray-600">
                    List expiring items and pantry staples
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 card-shadow">
                  <span className="text-4xl mb-3 block">2️⃣</span>
                  <h4 className="font-bold text-gray-800 mb-2">AI Plans Meals</h4>
                  <p className="text-sm text-gray-600">
                    Smart Chef prioritizes expiring items first
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 card-shadow">
                  <span className="text-4xl mb-3 block">3️⃣</span>
                  <h4 className="font-bold text-gray-800 mb-2">Cook & Save</h4>
                  <p className="text-sm text-gray-600">
                    2-day meal plan + minimal shopping list
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 px-4 text-center border-t border-gray-700">
        <p className="mb-2">
          🌿 <strong>Zero-Point Planner v1.0</strong> — Built for Hackathon 2024
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Use what you have first. Plan smarter. Waste nothing.
        </p>
        <p className="text-xs text-gray-600">
          <a
            href="https://github.com/yourusername/zero-point-planner"
            className="text-emerald-400 hover:text-emerald-300"
          >
            GitHub
          </a>
          {' • '}
          <a href="#" className="text-emerald-400 hover:text-emerald-300">
            Docs
          </a>
          {' • '}
          <a href="#" className="text-emerald-400 hover:text-emerald-300">
            Privacy
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
