"""
Zero-Point Planner Backend API
FastAPI server for AI-powered zero-waste meal planning
"""

import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import openai

from agent import create_zero_point_prompt, parse_meal_plan_response, validate_meal_plan, enhance_meal_plan_response

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="Zero-Point Planner API",
    description="AI-powered zero-waste meal planning API",
    version="1.0.0",
)

# Configure CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["localhost", "localhost:5173", "http://localhost:5173", "127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize OpenAI client
openai_api_key = os.getenv("OPENAI_API_KEY")
if not openai_api_key:
    print("⚠️  WARNING: OPENAI_API_KEY not found in .env file")
    print("   Set it: export OPENAI_API_KEY=sk-your-key")
    openai_api_key = "sk-test-key-not-set"  # Placeholder for testing

client = openai.OpenAI(api_key=openai_api_key)


# Request/Response Models
class MealPlanRequest(BaseModel):
    """Request model for meal plan generation"""
    expiring_ingredients: str
    pantry_items: str
    dietary_preferences: str = "none"
    servings: int = 2


class MealPlanResponse(BaseModel):
    """Response model for meal plan"""
    days: list
    shopping_list: list
    waste_reduction_percentage: int
    total_cost_estimate: str


# Routes
@app.get("/", tags=["Health"])
async def root():
    """Root health check endpoint"""
    return {
        "status": "ok",
        "message": "🌿 Zero-Point Planner API is running",
        "version": "1.0.0",
        "endpoints": {
            "docs": "/docs",
            "plan": "/plan (POST)",
        },
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Zero-Point Planner Backend",
    }


@app.post("/plan", response_model=dict, tags=["Meal Planning"])
async def generate_meal_plan(request: MealPlanRequest):
    """
    Generate a zero-waste 2-day meal plan.
    
    Prioritizes expiring ingredients and creates practical meal recipes
    with minimal shopping list.
    
    Args:
        request: MealPlanRequest with ingredients and preferences
    
    Returns:
        dict with meal plan for 2 days and shopping list
    
    Raises:
        HTTPException: If API call fails or response is invalid
    """
    
    try:
        # Validate input
        if not request.expiring_ingredients.strip():
            raise HTTPException(
                status_code=400,
                detail="Expiring ingredients are required",
            )
        
        if not request.pantry_items.strip():
            raise HTTPException(
                status_code=400,
                detail="Pantry items are required",
            )
        
        # Create prompt for AI
        prompt = create_zero_point_prompt(
            expiring_ingredients=request.expiring_ingredients,
            pantry_items=request.pantry_items,
            dietary_preferences=request.dietary_preferences,
            servings=request.servings,
        )
        
        # Call OpenAI API
        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": "You are Zero-Point Chef, an AI expert in zero-waste meal planning. Always respond with valid JSON only, no markdown formatting.",
                    },
                    {
                        "role": "user",
                        "content": prompt,
                    },
                ],
                temperature=0.7,
                max_tokens=2000,
            )
        except openai.APIConnectionError as e:
            raise HTTPException(
                status_code=503,
                detail="OpenAI API connection failed. Check your API key and internet connection.",
            )
        except openai.AuthenticationError:
            raise HTTPException(
                status_code=401,
                detail="Invalid OpenAI API key. Set OPENAI_API_KEY in .env",
            )
        except openai.RateLimitError:
            raise HTTPException(
                status_code=429,
                detail="OpenAI API rate limited. Please try again in a moment.",
            )
        
        # Extract and parse response
        response_text = response.choices[0].message.content
        meal_plan = parse_meal_plan_response(response_text)
        
        if not meal_plan:
            raise HTTPException(
                status_code=500,
                detail="Failed to parse meal plan response. AI response format invalid.",
            )
        
        # Validate meal plan structure
        if not validate_meal_plan(meal_plan):
            raise HTTPException(
                status_code=500,
                detail="Generated meal plan failed validation. Please try again.",
            )
        
        # Enhance with formatting
        meal_plan = enhance_meal_plan_response(meal_plan)
        
        return meal_plan
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Unexpected error: {str(e)}",
        )


# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """Custom HTTP exception handler"""
    return {
        "error": exc.detail,
        "status_code": exc.status_code,
    }


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Catch-all exception handler"""
    return {
        "error": str(exc),
        "status_code": 500,
    }


# Startup event
@app.on_event("startup")
async def startup_event():
    """Log startup information"""
    print("🚀 Zero-Point Planner Backend starting...")
    print(f"📌 OpenAI Model: gpt-3.5-turbo")
    print(f"✅ API ready at http://localhost:8000")
    print(f"📚 Docs available at http://localhost:8000/docs")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
