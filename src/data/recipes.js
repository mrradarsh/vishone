import saladImg from '../assets/images/fresh_vegetable_salad.png';
import sandwichImg from '../assets/images/grilled_veg_sandwich.png';
import omeletImg from '../assets/images/onion_omelet.png';
import chillaImg from '../assets/images/besan_chilla.png';
import soyaSaladImg from '../assets/images/soya_chunks_salad.png';
import paneerImg from '../assets/images/paneer_bhurji.png';
import chickenEggFryImg from '../assets/images/chicken_egg_fry.png';
import sproutsBhelImg from '../assets/images/sprouts_bhel.png';
import masalaMakhanaImg from '../assets/images/masala_makhana.png';
import sproutsChillaImg from '../assets/images/sprouts_chilla.png';
import paneerParathaImg from '../assets/images/paneer_paratha.png';

export const APP_DATA = {
    "appMeta": {
        "appName": "Recipeze",
        "description": "A smart recipe platform focused on healthy, easy-to-cook meals tailored to different lifestyles and time constraints.",
        "purpose": "Help users discover nutritious recipes based on time, diet, and cuisine while promoting healthy eating habits.",
        "supportedDevices": ["desktop", "tablet", "mobile"],
        "version": "1.0.0"
    },
    "filters": {
        "cookingTimeRanges": [
            { "label": "Under 15 minutes", "maxMinutes": 15 },
            { "label": "15–30 minutes", "minMinutes": 15, "maxMinutes": 30 },
            { "label": "30+ minutes", "minMinutes": 30 }
        ],
        "dietTypes": [
            "vegetarian",
            "high-protein",
            "low-calorie",
            "balanced",
            "protein-rich"
        ],
        "cuisineTypes": [
            "Indian",
            "Continental",
            "Fusion",
            "Healthy"
        ],
        "difficultyLevels": [
            "easy",
            "medium",
            "hard"
        ]
    },
    "categories": {
        "salads": {
            "label": "Salads",
            "description": "Fresh, light, and healthy meal options"
        },
        "sandwiches": {
            "label": "Sandwiches",
            "description": "Quick and filling sandwich recipes"
        },
        "breakfast": {
            "label": "Breakfast",
            "description": "Healthy recipes to start your day"
        },
        "main_course": {
            "label": "Main Course",
            "description": "Hearty meals suitable for lunch or dinner"
        },
        "quick_meals": {
            "label": "Quick Meals",
            "description": "Recipes that can be prepared quickly"
        }
    },
    "recipes": [
        {
            "id": "rec_001",
            "name": "Fresh Vegetable Salad",
            "category": "salads",
            "cuisine": "Healthy",
            "dietType": "low-calorie",
            "difficulty": "easy",
            "prepTime": 10,
            "cookTime": 0,
            "totalTime": 10,
            "servings": 2,
            "description": "A refreshing mix of fresh vegetables tossed with light seasoning, perfect for a quick healthy meal.",
            "ingredients": [
                { "name": "Cucumber", "quantity": 1, "unit": "cup" },
                { "name": "Tomato", "quantity": 1, "unit": "cup" },
                { "name": "Onion", "quantity": 0.5, "unit": "cup" },
                { "name": "Lemon juice", "quantity": 1, "unit": "tbsp" },
                { "name": "Salt", "quantity": 1, "unit": "pinch" }
            ],
            "steps": [
                "Chop all vegetables into small pieces.",
                "Add them to a bowl.",
                "Add salt and lemon juice.",
                "Mix well and serve fresh."
            ],
            "nutrition": {
                "calories": 120,
                "protein": 3,
                "carbs": 18,
                "fats": 2,
                "fiber": 4
            },
            "tags": ["salad", "quick", "healthy"],
            "suitableFor": "weight loss",
            "image": saladImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=fresh+vegetable+salad+recipe",
            "createdAt": "2026-01-01T10:00:00Z"
        },
        {
            "id": "rec_002",
            "name": "Grilled Veg Sandwich",
            "category": "sandwiches",
            "cuisine": "Continental",
            "dietType": "vegetarian",
            "difficulty": "easy",
            "prepTime": 10,
            "cookTime": 10,
            "totalTime": 20,
            "servings": 1,
            "description": "A crispy and filling vegetable sandwich grilled to perfection.",
            "ingredients": [
                { "name": "Bread slices", "quantity": 2, "unit": "pieces" },
                { "name": "Boiled potato", "quantity": 0.5, "unit": "cup" },
                { "name": "Onion", "quantity": 0.25, "unit": "cup" },
                { "name": "Capsicum", "quantity": 0.25, "unit": "cup" },
                { "name": "Butter", "quantity": 1, "unit": "tsp" }
            ],
            "steps": [
                "Mash vegetables lightly and season.",
                "Spread mixture between bread slices.",
                "Apply butter on outer sides.",
                "Grill until golden brown."
            ],
            "nutrition": {
                "calories": 280,
                "protein": 7,
                "carbs": 38,
                "fats": 10,
                "fiber": 5
            },
            "tags": ["sandwich", "quick", "snack"],
            "suitableFor": "balanced diet",
            "image": sandwichImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=grilled+veg+sandwich+recipe",
            "createdAt": "2026-01-01T10:05:00Z"
        },
        {
            "id": "rec_003",
            "name": "Onion Omelet",
            "category": "breakfast",
            "cuisine": "Indian",
            "dietType": "high-protein",
            "difficulty": "easy",
            "prepTime": 5,
            "cookTime": 8,
            "totalTime": 13,
            "servings": 1,
            "description": "A protein-rich omelet made with eggs and fresh onions, ideal for breakfast.",
            "ingredients": [
                { "name": "Eggs", "quantity": 2, "unit": "pieces" },
                { "name": "Onion", "quantity": 0.25, "unit": "cup" },
                { "name": "Salt", "quantity": 1, "unit": "pinch" },
                { "name": "Oil", "quantity": 1, "unit": "tsp" }
            ],
            "steps": [
                "Beat eggs in a bowl.",
                "Add chopped onion and salt.",
                "Heat oil in a pan.",
                "Pour mixture and cook until set."
            ],
            "nutrition": {
                "calories": 210,
                "protein": 14,
                "carbs": 3,
                "fats": 15,
                "fiber": 1
            },
            "tags": ["breakfast", "protein"],
            "suitableFor": "muscle gain",
            "image": omeletImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=onion+omelet+recipe",
            "createdAt": "2026-01-01T10:10:00Z"
        },
        {
            "id": "rec_004",
            "name": "Besan Chilla",
            "category": "breakfast",
            "cuisine": "Indian",
            "dietType": "high-protein",
            "difficulty": "easy",
            "prepTime": 10,
            "cookTime": 10,
            "totalTime": 20,
            "servings": 2,
            "description": "A savory Indian pancake made with gram flour, healthy and filling.",
            "ingredients": [
                { "name": "Besan (gram flour)", "quantity": 1, "unit": "cup" },
                { "name": "Water", "quantity": 0.75, "unit": "cup" },
                { "name": "Onion", "quantity": 0.25, "unit": "cup" },
                { "name": "Spices", "quantity": 1, "unit": "tsp" },
                { "name": "Oil", "quantity": 1, "unit": "tsp" }
            ],
            "steps": [
                "Mix besan with water to form batter.",
                "Add onion and spices.",
                "Heat pan and spread batter.",
                "Cook both sides until golden."
            ],
            "nutrition": {
                "calories": 260,
                "protein": 12,
                "carbs": 32,
                "fats": 9,
                "fiber": 6
            },
            "tags": ["breakfast", "protein", "quick"],
            "suitableFor": "balanced diet",
            "image": chillaImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=besan+chilla+recipe",
            "createdAt": "2026-01-01T10:15:00Z"
        },
        {
            "id": "rec_005",
            "name": "Soya Chunks Salad",
            "category": "salads",
            "cuisine": "Healthy",
            "dietType": "high-protein",
            "difficulty": "easy",
            "prepTime": 15,
            "cookTime": 10,
            "totalTime": 25,
            "servings": 2,
            "description": "Protein-rich salad made using boiled soya chunks and fresh vegetables.",
            "ingredients": [
                { "name": "Soya chunks", "quantity": 1, "unit": "cup" },
                { "name": "Onion", "quantity": 0.25, "unit": "cup" },
                { "name": "Tomato", "quantity": 0.25, "unit": "cup" },
                { "name": "Lemon juice", "quantity": 1, "unit": "tbsp" }
            ],
            "steps": [
                "Boil soya chunks and squeeze excess water.",
                "Chop vegetables.",
                "Mix everything in a bowl.",
                "Add lemon juice and serve."
            ],
            "nutrition": {
                "calories": 240,
                "protein": 20,
                "carbs": 18,
                "fats": 6,
                "fiber": 5
            },
            "tags": ["salad", "protein", "healthy"],
            "suitableFor": "muscle gain",
            "image": soyaSaladImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=soya+chunks+salad+recipe",
            "createdAt": "2026-01-01T10:20:00Z"
        },
        {
            "id": "rec_006",
            "name": "Paneer Bhurji",
            "category": "main_course",
            "cuisine": "Indian",
            "dietType": "high-protein",
            "difficulty": "medium",
            "prepTime": 10,
            "cookTime": 15,
            "totalTime": 25,
            "servings": 2,
            "description": "A flavorful Indian dish made with crumbled paneer and spices.",
            "ingredients": [
                { "name": "Paneer", "quantity": 200, "unit": "g" },
                { "name": "Onion", "quantity": 0.5, "unit": "cup" },
                { "name": "Tomato", "quantity": 0.5, "unit": "cup" },
                { "name": "Spices", "quantity": 1, "unit": "tbsp" },
                { "name": "Oil", "quantity": 1, "unit": "tbsp" }
            ],
            "steps": [
                "Heat oil in a pan.",
                "Sauté onions until golden.",
                "Add tomatoes and spices.",
                "Add crumbled paneer and cook for 5–7 minutes."
            ],
            "nutrition": {
                "calories": 360,
                "protein": 22,
                "carbs": 14,
                "fats": 22,
                "fiber": 3
            },
            "tags": ["main course", "protein", "indian"],
            "suitableFor": "muscle gain",
            "image": paneerImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=paneer+bhurji+recipe",
            "createdAt": "2026-01-01T10:25:00Z"
        },
        {
            "id": "rec_007",
            "name": "Chicken Egg Fry",
            "category": "main_course",
            "cuisine": "Indian",
            "dietType": "high-protein",
            "difficulty": "medium",
            "prepTime": 10,
            "cookTime": 15,
            "totalTime": 25,
            "servings": 2,
            "description": "A spicy and protein-packed dish made with chicken chunks and scrambled eggs.",
            "ingredients": [
                { "name": "Chicken breast", "quantity": 200, "unit": "g" },
                { "name": "Eggs", "quantity": 2, "unit": "pieces" },
                { "name": "Onion", "quantity": 0.5, "unit": "cup" },
                { "name": "Tomato", "quantity": 0.5, "unit": "cup" },
                { "name": "Spices (Chili, Turmeric)", "quantity": 1, "unit": "tbsp" }
            ],
            "steps": [
                "Sauté chicken pieces until cooked.",
                "Add onions and tomatoes.",
                "Break eggs into the pan and scramble.",
                "Mix everything with spices and cook for 5 minutes."
            ],
            "nutrition": {
                "calories": 320,
                "protein": 35,
                "carbs": 8,
                "fats": 15,
                "fiber": 2
            },
            "tags": ["chicken", "egg", "spicy"],
            "suitableFor": "muscle gain",
            "image": chickenEggFryImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=chicken+egg+fry+recipe",
            "createdAt": "2026-01-13T10:00:00Z"
        },
        {
            "id": "rec_008",
            "name": "Sprouts Bhel",
            "category": "salads",
            "cuisine": "Healthy",
            "dietType": "low-calorie",
            "difficulty": "easy",
            "prepTime": 10,
            "cookTime": 0,
            "totalTime": 10,
            "servings": 2,
            "description": "A crunchy and tangy snack made with sprouted moong beans and veggies.",
            "ingredients": [
                { "name": "Moong sprouts", "quantity": 1, "unit": "cup" },
                { "name": "Onion", "quantity": 0.25, "unit": "cup" },
                { "name": "Tomato", "quantity": 0.25, "unit": "cup" },
                { "name": "Tamarind chutney", "quantity": 1, "unit": "tbsp" },
                { "name": "Sev (optional)", "quantity": 1, "unit": "tbsp" }
            ],
            "steps": [
                "Mix sprouts, onions, and tomatoes in a bowl.",
                "Add salt, chaat masala, and chutney.",
                "Toss well and garnish with sev/coriander.",
                "Serve immediately."
            ],
            "nutrition": {
                "calories": 150,
                "protein": 8,
                "carbs": 25,
                "fats": 2,
                "fiber": 6
            },
            "tags": ["snack", "healthy", "vegan"],
            "suitableFor": "weight loss",
            "image": sproutsBhelImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=sprouts+bhel+recipe",
            "createdAt": "2026-01-13T10:05:00Z"
        },
        {
            "id": "rec_009",
            "name": "Masala Makhana",
            "category": "breakfast",
            "cuisine": "Healthy",
            "dietType": "low-calorie",
            "difficulty": "easy",
            "prepTime": 2,
            "cookTime": 8,
            "totalTime": 10,
            "servings": 2,
            "description": "Crunchy roasted fox nuts seasoned with aromatic spices.",
            "ingredients": [
                { "name": "Makhana (Fox nuts)", "quantity": 2, "unit": "cups" },
                { "name": "Ghee", "quantity": 1, "unit": "tsp" },
                { "name": "Turmeric powder", "quantity": 0.25, "unit": "tsp" },
                { "name": "Chaat masala", "quantity": 0.5, "unit": "tsp" },
                { "name": "Black salt", "quantity": 1, "unit": "pinch" }
            ],
            "steps": [
                "Heat ghee in a pan.",
                "Roast makhana on low heat until crisp.",
                "Add spices and toss well.",
                "Cool down and store or serve."
            ],
            "nutrition": {
                "calories": 110,
                "protein": 3,
                "carbs": 20,
                "fats": 2,
                "fiber": 2
            },
            "tags": ["snack", "gluten-free", "light"],
            "suitableFor": "weight loss",
            "image": masalaMakhanaImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=masala+makhana+recipe",
            "createdAt": "2026-01-13T10:10:00Z"
        },
        {
            "id": "rec_010",
            "name": "Sprouts Chilla",
            "category": "breakfast",
            "cuisine": "Indian",
            "dietType": "high-protein",
            "difficulty": "medium",
            "prepTime": 15,
            "cookTime": 10,
            "totalTime": 25,
            "servings": 2,
            "description": "Nutritious green pancakes made from ground moong bean sprouts.",
            "ingredients": [
                { "name": "Moong sprouts", "quantity": 1, "unit": "cup" },
                { "name": "Green chili", "quantity": 2, "unit": "pieces" },
                { "name": "Ginger", "quantity": 0.5, "unit": "inch" },
                { "name": "Rice flour", "quantity": 1, "unit": "tbsp" },
                { "name": "Oil", "quantity": 1, "unit": "tsp" }
            ],
            "steps": [
                "Blend sprouts, chili, and ginger into a paste.",
                "Mix in rice flour and salt.",
                "Spread batter on a hot pan.",
                "Cook with oil until crispy."
            ],
            "nutrition": {
                "calories": 180,
                "protein": 9,
                "carbs": 30,
                "fats": 3,
                "fiber": 7
            },
            "tags": ["breakfast", "vegan", "healthy"],
            "suitableFor": "balanced diet",
            "image": sproutsChillaImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=sprouts+chilla+recipe",
            "createdAt": "2026-01-13T10:15:00Z"
        },
        {
            "id": "rec_011",
            "name": "Paneer Paratha",
            "category": "breakfast",
            "cuisine": "Indian",
            "dietType": "vegetarian",
            "difficulty": "medium",
            "prepTime": 15,
            "cookTime": 15,
            "totalTime": 30,
            "servings": 2,
            "description": "Whole wheat flatbread stuffed with spiced cottage cheese filling.",
            "ingredients": [
                { "name": "Whole wheat flour dough", "quantity": 2, "unit": "balls" },
                { "name": "Paneer (grated)", "quantity": 1, "unit": "cup" },
                { "name": "Green chili", "quantity": 1, "unit": "piece" },
                { "name": "Coriander leaves", "quantity": 1, "unit": "tbsp" },
                { "name": "Butter/Ghee", "quantity": 1, "unit": "tbsp" }
            ],
            "steps": [
                "Mix grated paneer with spices and herbs.",
                "Stuff mixture into dough balls.",
                "Roll out gently into circles.",
                "Cook on tawa with butter/ghee until golden spots appear."
            ],
            "nutrition": {
                "calories": 340,
                "protein": 12,
                "carbs": 40,
                "fats": 14,
                "fiber": 6
            },
            "tags": ["breakfast", "indian", "filling"],
            "suitableFor": "bulk gain",
            "image": paneerParathaImg,
            "youtubeUrl": "https://www.youtube.com/results?search_query=paneer+paratha+recipe",
            "createdAt": "2026-01-13T10:20:00Z"
        }
    ]
};
