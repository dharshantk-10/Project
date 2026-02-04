/**
 * CAR RECOMMENDATION SYSTEM - Main Logic
 * 
 * ALGORITHM EXPLANATION (for college demo):
 * 1. User enters preferences through the form
 * 2. We compare each car against user preferences
 * 3. Each matching attribute adds points to the car's score
 * 4. Cars with highest scores are recommended
 */

// ===== RECOMMENDATION ALGORITHM =====

/**
 * Calculate how well a car matches user preferences
 * Returns a score from 0 to 100
 * 
 * SCORING BREAKDOWN:
 * - Budget match: 30 points
 * - Fuel type match: 25 points  
 * - Mileage match: 20 points
 * - Usage type match: 15 points
 * - Seating capacity match: 10 points
 */
function calculateScore(car, preferences) {
    let score = 0;

    // 1. BUDGET CHECK (30 points)
    // Compare car price with user's budget range
    if (checkBudget(car.price, preferences.budget)) {
        score += 30;
    }

    // 2. FUEL TYPE CHECK (25 points)
    // Exact match required
    if (car.fuelType === preferences.fuelType) {
        score += 25;
    }

    // 3. MILEAGE CHECK (20 points)
    // Check if mileage meets user's expectation
    if (checkMileage(car.mileage, car.fuelType, preferences.mileage)) {
        score += 20;
    }

    // 4. USAGE TYPE CHECK (15 points)
    // "both" matches any preference
    if (car.usageType === preferences.usageType || car.usageType === "both") {
        score += 15;
    }

    // 5. SEATING CAPACITY CHECK (10 points)
    // Check if seats are enough for family
    if (checkSeating(car.seatingCapacity, preferences.familySize)) {
        score += 10;
    }

    return score;
}

/**
 * Check if car price is within budget
 */
function checkBudget(carPrice, budgetRange) {
    switch (budgetRange) {
        case "low": return carPrice <= 8;       // Under ₹8 Lakhs
        case "medium": return carPrice > 8 && carPrice <= 15;  // ₹8-15 Lakhs
        case "high": return carPrice > 15 && carPrice <= 30; // ₹15-30 Lakhs
        case "premium": return carPrice > 30;       // Above ₹30 Lakhs
        default: return false;
    }
}

/**
 * Check if mileage meets user preference
 */
function checkMileage(carMileage, fuelType, preference) {
    // Electric cars measured in km range, others in km/l
    if (fuelType === "electric") {
        return preference === "high" ? carMileage >= 300 : true;
    }

    switch (preference) {
        case "high": return carMileage >= 18;  // 18+ km/l
        case "medium": return carMileage >= 12 && carMileage < 18;
        case "low": return carMileage < 12;   // Performance cars
        default: return false;
    }
}

/**
 * Check if seating is sufficient for family
 */
function checkSeating(seats, familySize) {
    switch (familySize) {
        case "single": return seats >= 2;  // 1-2 members
        case "small": return seats >= 4;  // 3-4 members
        case "large": return seats >= 5;  // 5-7 members
        case "joint": return seats >= 7;  // 7+ members
        default: return false;
    }
}

/**
 * MAIN FUNCTION: Get car recommendations
 * Returns top 3 cars sorted by match score
 */
function getRecommendations(preferences) {
    // Step 1: Score each car
    const scoredCars = carsData.map(car => ({
        ...car,
        score: calculateScore(car, preferences)
    }));

    // Step 2: Sort by score (highest first)
    scoredCars.sort((a, b) => b.score - a.score);

    // Step 3: Return top 3
    return scoredCars.slice(0, 3);
}


// ===== USER INTERFACE FUNCTIONS =====

/**
 * Generate reason for recommending this car
 * Based on which attributes matched user preferences
 */
function generateReason(car, preferences) {
    const reasons = [];

    // Check what matched and add to reasons
    if (checkBudget(car.price, preferences.budget)) {
        reasons.push("fits your budget");
    }
    if (car.fuelType === preferences.fuelType) {
        reasons.push(`runs on ${car.fuelType} as you prefer`);
    }
    if (checkMileage(car.mileage, car.fuelType, preferences.mileage)) {
        reasons.push("has good mileage");
    }
    if (car.usageType === preferences.usageType || car.usageType === "both") {
        reasons.push(`is suitable for ${preferences.usageType} usage`);
    }
    if (checkSeating(car.seatingCapacity, preferences.familySize)) {
        reasons.push(`comfortably seats your family`);
    }

    // Format as a complete sentence
    if (reasons.length === 0) {
        return "Recommended as the closest match to your requirements.";
    }

    // Join reasons with proper grammar
    let reasonText;
    if (reasons.length === 1) {
        reasonText = reasons[0];
    } else if (reasons.length === 2) {
        reasonText = reasons.join(" and ");
    } else {
        const lastReason = reasons.pop();
        reasonText = reasons.join(", ") + ", and " + lastReason;
    }

    return "Recommended because it " + reasonText + ".";
}

/**
 * Create HTML card for a recommended car
 * index determines the rank (1st, 2nd, 3rd)
 */
function createCarCard(car, index, preferences) {
    const mileageText = car.fuelType === "electric"
        ? `${car.mileage} km range`
        : `${car.mileage} km/l`;

    const rank = index + 1;
    const isBest = index === 0;
    const reason = generateReason(car, preferences);
    const cardClass = isBest ? "car-card best-match" : "car-card";
    const badge = isBest ? '<span class="best-badge">🏆 TOP PICK</span>' : '';

    // Emoji based on rank
    const rankEmojis = ["🥇", "🥈", "🥉"];
    const carEmoji = isBest ? "🚗" : "🚙";

    return `
        <div class="${cardClass}">
            ${badge}
            <span class="car-rank">${rankEmojis[index] || rank}</span>
            <div class="car-header">
                <span class="car-emoji">${carEmoji}</span>
                <div class="car-info">
                    <h3>${car.name}</h3>
                    <span class="brand">${car.brand}</span>
                </div>
            </div>
            <div class="car-specs">
                <div class="spec">
                    <span class="spec-label">Price</span>
                    <span class="spec-value">₹${car.price} Lakhs</span>
                </div>
                <div class="spec">
                    <span class="spec-label">Mileage</span>
                    <span class="spec-value">${mileageText}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">Seats</span>
                    <span class="spec-value">${car.seatingCapacity} Seater</span>
                </div>
                <div class="spec">
                    <span class="spec-label">Fuel Type</span>
                    <span class="spec-value">${car.fuelType.charAt(0).toUpperCase() + car.fuelType.slice(1)}</span>
                </div>
            </div>
            <div class="recommendation-reason">
                <span class="reason-label">💡 Why This Car?</span>
                <span class="reason-text">${reason}</span>
            </div>
            <div class="match-score">
                <span>${car.score}%</span> Match Score
            </div>
        </div>
    `;
}

/**
 * Display recommendations on screen
 * preferences passed to generate reasons
 */
function showResults(recommendations, preferences) {
    const carList = document.getElementById("car-list");

    // Check if any car has a reasonable match (score > 25)
    const goodMatches = recommendations.filter(car => car.score >= 25);

    if (goodMatches.length === 0) {
        // No good matches - show friendly message
        carList.innerHTML = createNoMatchMessage();
    } else {
        // Show matching cars
        carList.innerHTML = goodMatches
            .map((car, index) => createCarCard(car, index, preferences))
            .join("");
    }

    document.getElementById("preferences-form").classList.add("hidden");
    document.getElementById("results").classList.remove("hidden");
}

/**
 * Create friendly message when no cars match
 */
function createNoMatchMessage() {
    return `
        <div class="no-match-card">
            <div class="no-match-icon">😔</div>
            <h3>No Perfect Match Found</h3>
            <p>Sorry, we couldn't find a car that matches all your requirements.</p>
            <div class="suggestions">
                <p><strong>💡 Suggestions to get better results:</strong></p>
                <ul>
                    <li>Try a different budget range</li>
                    <li>Consider other fuel types</li>
                    <li>Adjust your mileage expectations</li>
                    <li>Try "Both" for usage type</li>
                </ul>
            </div>
            <p class="try-again-text">Click "Start Over" below to try different preferences!</p>
        </div>
    `;
}

/**
 * Reset form and hide results
 */
function resetForm() {
    document.getElementById("preferences-form").reset();
    document.getElementById("preferences-form").classList.remove("hidden");
    document.getElementById("results").classList.add("hidden");
}


// ===== EVENT HANDLERS =====

// Handle form submission
document.getElementById("preferences-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // Collect preferences from form
    const preferences = {
        budget: document.getElementById("budget").value,
        fuelType: document.getElementById("fuel").value,
        mileage: document.getElementById("mileage").value,
        usageType: document.getElementById("usage").value,
        familySize: document.getElementById("family").value
    };

    // Get recommendations and display
    const results = getRecommendations(preferences);
    showResults(results, preferences);

    // Log for debugging
    console.log("User Preferences:", preferences);
    console.log("Recommendations:", results);
});

// Handle reset button
document.getElementById("reset-btn").addEventListener("click", resetForm);

// Startup message
console.log("✅ Car Recommendation System Ready!");
console.log("📊 Cars in database:", carsData.length);
