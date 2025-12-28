export const generateNuryResponse = async (userInput, userProfile) => {
    const input = userInput.toLowerCase();
    const goal = userProfile?.goal || 'general_health';
    const healthConditions = userProfile?.healthConditions || [];
    const dietPreference = userProfile?.dietaryPreferences || 'none';
  
    // Rice and Dal specific responses
    if (input.includes('rice') && (input.includes('dal') || input.includes('lentil'))) {
      if (goal === 'weight_loss') {
        return `I see you want to make rice and dal! Since your goal is weight loss, let me suggest some alternatives.
  
  White rice has a high glycemic index (GI of 73), which can spike blood sugar levels and promote fat storage. This quick spike leads to insulin release, which signals your body to store calories as fat.
  
  Here are better alternatives:
  - Brown rice (GI 50) - More fiber, keeps you fuller
  - Quinoa (GI 53) - Complete protein, nutrient-rich
  - Cauliflower rice - Very low calorie, keto-friendly
  
  Your dal choice is excellent! Lentils provide:
  ✓ High protein (18g per cup)
  ✓ Excellent fiber (16g per cup)
  ✓ Low glycemic index (GI 32)
  
  Would you like me to share a recipe for Quinoa Dal Khichdi that supports your weight loss goals?`;
      }
  
      if (healthConditions.includes('diabetes')) {
        return `Rice and dal can work for diabetes management, but let's make it diabetes-friendly!
  
  White rice concerns for diabetes:
  - High GI causes blood sugar spikes
  - Low fiber doesn't slow glucose absorption
  - Can worsen insulin resistance
  
  Better options:
  1. Brown rice or parboiled rice (lower GI)
  2. Mix with vegetables (adds fiber, lowers overall GI)
  3. Smaller portions (½ cup cooked rice)
  
  Dal is perfect for diabetes:
  ✓ Low GI, prevents sugar spikes
  ✓ High fiber slows digestion
  ✓ Protein stabilizes blood sugar
  
  Pro tip: Eat dal first, then rice with vegetables. This sequence reduces blood sugar impact by up to 40%!
  
  Want a diabetes-friendly recipe?`;
      }
  
      return `Rice and dal is a classic, nutritious combination! This complete meal provides:
  
  - Complete protein (rice + dal = all essential amino acids)
  - Balanced carbohydrates
  - Important minerals (iron, folate, magnesium)
  
  Tips to make it healthier:
  1. Use brown rice for more fiber
  2. Add vegetables (spinach, tomatoes)
  3. Temper with minimal oil
  4. Include a side of yogurt for probiotics
  
  Would you like a recipe or cooking tips?`;
    }
  
    // Workout-related queries
    if (input.includes('workout') || input.includes('exercise') || input.includes('fitness')) {
      if (goal === 'weight_loss') {
        return `Based on your weight loss goal, here's what I recommend:
  
  🏃 Cardio (4-5x per week):
  - 30-45 minutes moderate intensity
  - Options: Brisk walking, jogging, cycling, swimming
  - Burns 300-500 calories per session
  
  💪 Strength Training (3x per week):
  - Builds muscle, increases metabolism
  - Bodyweight exercises: Push-ups, squats, lunges
  - Muscle burns calories even at rest!
  
  📅 Sample weekly plan:
  Mon/Wed/Fri: Strength training (30 min)
  Tue/Thu/Sat: Cardio (40 min)
  Sun: Active recovery (yoga, stretching)
  
  Remember: Consistency beats intensity! Start with 20 minutes daily and build up.
  
  Would you like me to create a detailed workout plan?`;
      }
  
      return `Great question! Regular exercise is key to good health.
  
  For general fitness, aim for:
  - 150 minutes moderate cardio weekly
  - 2-3 strength training sessions
  - Daily stretching for flexibility
  
  Your current goal is ${goal}. Let me tailor a specific plan for you. What's your current fitness level: beginner, intermediate, or advanced?`;
    }
  
    // Meal planning queries
    if (input.includes('meal') || input.includes('diet') || input.includes('food') || input.includes('eat')) {
      if (dietPreference === 'vegetarian') {
        return `As a vegetarian aiming for ${goal}, here are excellent protein sources:
  
  🥜 Legumes & Lentils:
  - Dal (18g protein per cup)
  - Chickpeas (15g protein per cup)
  - Black beans, kidney beans
  
  🥛 Dairy (if you consume):
  - Paneer (14g per 100g)
  - Greek yogurt (10g per 100g)
  - Milk
  
  🌰 Nuts & Seeds:
  - Almonds, walnuts, chia seeds
  - Peanut butter (7g per 2 tbsp)
  
  🌾 Grains:
  - Quinoa (8g per cup)
  - Oats (6g per cup)
  
  Daily goal: 0.8-1g protein per kg body weight
  
  Would you like a sample vegetarian meal plan?`;
      }
  
      return `Let's create a personalized meal plan for your ${goal} goal!
  
  What type of cuisine do you prefer? I can suggest:
  - Indian (traditional, regional)
  - Mediterranean
  - Asian
  - Mixed/International
  
  Also, any foods you want to avoid or love?`;
    }
  
    // Health condition queries
    if (input.includes('health') || input.includes('condition') || input.includes('disease')) {
      return `I'm here to provide general nutritional guidance, but for specific health conditions, please consult with your healthcare provider.
  
  That said, I can help with:
  - Diabetes-friendly meal planning
  - Heart-healthy nutrition
  - Food choices for common conditions
  - Understanding nutritional impact
  
  What specific aspect would you like to know about?`;
    }
  
    // Weight/progress queries
    if (input.includes('weight') || input.includes('progress') || input.includes('goal')) {
      const currentWeight = userProfile?.progress?.currentWeight || 0;
      const targetWeight = userProfile?.progress?.targetWeight || 0;
  
      if (currentWeight && targetWeight) {
        const difference = currentWeight - targetWeight;
        return `Let's look at your progress!
  
  Current: ${currentWeight} kg
  Target: ${targetWeight} kg
  Remaining: ${difference} kg
  
  ${difference > 0 ? 
    `You need to lose ${difference} kg. At a healthy rate of 0.5 kg/week, you could reach your goal in ${Math.ceil(difference / 0.5)} weeks!` :
    `You're at or below your target! Great job! 🎉`}
  
  Tips to reach your goal:
  - Calorie deficit of 500 kcal/day
  - Regular exercise (mix cardio + strength)
  - Adequate protein (preserves muscle)
  - Stay hydrated (2-3 liters water)
  
  Want help creating a specific plan?`;
      }
  
      return `I'd love to help you track progress! First, let's set up your profile:
  
  1. Current weight?
  2. Target weight?
  3. Timeframe?
  
  This will help me create a personalized plan!`;
    }
  
    // Default helpful response
    return `I'm NURY, your AI health coach! I can help you with:
  
  🍎 Nutrition advice & meal planning
  💪 Workout routines & fitness tips
  📊 Progress tracking & goal setting
  🥗 Recipe suggestions & alternatives
  🏥 Understanding health conditions (general info)
  
  What would you like to know about? Try asking:
  - "Suggest a healthy breakfast"
  - "What workout should I do today?"
  - "How can I lose weight?"
  - "Is [food] good for [condition]?"`;
  };
  
  export const getMealRecommendations = (userProfile, mealType) => {
    const goal = userProfile?.goal || 'general_health';
  
    const recommendations = {
      weight_loss: {
        breakfast: [
          { name: 'Oats Upma', calories: 250, protein: 8, carbs: 42, fat: 5 },
          { name: 'Moong Dal Cheela', calories: 200, protein: 12, carbs: 28, fat: 4 },
          { name: 'Vegetable Poha', calories: 220, protein: 6, carbs: 38, fat: 5 },
        ],
        lunch: [
          { name: 'Brown Rice + Dal + Veggies', calories: 400, protein: 15, carbs: 65, fat: 8 },
          { name: 'Quinoa Salad Bowl', calories: 350, protein: 12, carbs: 48, fat: 10 },
          { name: 'Roti + Paneer + Salad', calories: 380, protein: 18, carbs: 45, fat: 12 },
        ],
        dinner: [
          { name: 'Grilled Paneer + Soup', calories: 300, protein: 20, carbs: 15, fat: 15 },
          { name: 'Vegetable Khichdi', calories: 280, protein: 10, carbs: 45, fat: 6 },
          { name: 'Dal + Roti + Salad', calories: 320, protein: 14, carbs: 48, fat: 8 },
        ],
      },
    };
  
    return recommendations[goal]?.[mealType] || [];
  };
  
  export const getWorkoutRecommendations = (userProfile) => {
    const goal = userProfile?.goal || 'general_health';
  
    const workouts = {
      weight_loss: [
        {
          name: 'Full Body Circuit',
          duration: '30 min',
          exercises: [
            'Jumping Jacks - 3 sets x 30 sec',
            'Push-ups - 3 sets x 10 reps',
            'Squats - 3 sets x 15 reps',
            'Plank - 3 sets x 30 sec',
            'Mountain Climbers - 3 sets x 20 reps',
          ],
          caloriesBurned: 250,
        },
        {
          name: 'Cardio Blast',
          duration: '40 min',
          exercises: [
            'Warm-up - 5 min walking',
            'Jogging - 20 min',
            'High Knees - 2 min',
            'Burpees - 3 sets x 10 reps',
            'Cool-down - 5 min stretching',
          ],
          caloriesBurned: 400,
        },
      ],
    };
  
    return workouts[goal] || [];
  };