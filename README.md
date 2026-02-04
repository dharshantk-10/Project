# 🚗 Car Recommendation System

A simple rule-based car recommendation system built for college project demonstration. The system suggests cars based on user preferences like budget, fuel type, mileage, usage type, and family size.

## 📋 Features

- **User-friendly form** to input preferences
- **Smart matching algorithm** with scoring system
- **Top 3 car recommendations** with match percentages
- **Detailed explanations** for why each car is recommended
- **No-match handling** with helpful suggestions
- **Responsive design** with modern dark theme

## 🚀 How to Run

1. Download/clone this project folder
2. Open `index.html` in any web browser (Chrome, Firefox, Edge)
3. That's it! No server or installation required.

## 📁 Project Structure

```
car-recommender/
├── index.html      # Main HTML page with form
├── style.css       # Styling (dark theme, animations)
├── cars_data.js    # Car database (7 sample cars)
├── script.js       # Recommendation algorithm
└── README.md       # This file
```

## 🔧 How the Algorithm Works

The system uses a **scoring-based approach** to match cars with user preferences:

| Criteria | Points | Description |
|----------|--------|-------------|
| Budget | 30 | Car price matches selected budget range |
| Fuel Type | 25 | Car fuel type matches preference |
| Mileage | 20 | Car mileage meets user expectation |
| Usage Type | 15 | Car suits city/highway/both usage |
| Seating | 10 | Car seats enough for family size |

**Maximum Score: 100 points**

### Algorithm Steps:
1. User submits preferences via form
2. Each car in database is scored against preferences
3. Cars are sorted by score (highest first)
4. Top 3 cars are displayed with match percentages

## 📊 Sample Car Database

| Car | Brand | Price | Fuel | Mileage | Seats | Usage |
|-----|-------|-------|------|---------|-------|-------|
| Swift | Maruti Suzuki | ₹6.5L | Petrol | 22 km/l | 5 | City |
| Creta | Hyundai | ₹12L | Diesel | 17 km/l | 5 | Both |
| Nexon EV | Tata | ₹15L | Electric | 312 km | 5 | City |
| Innova Crysta | Toyota | ₹20L | Diesel | 12 km/l | 7 | Highway |
| i20 | Hyundai | ₹8L | Petrol | 20 km/l | 5 | City |
| XUV700 | Mahindra | ₹18L | Diesel | 14 km/l | 7 | Both |
| Baleno | Maruti Suzuki | ₹7.5L | Petrol | 21 km/l | 5 | Both |

## 🎓 For Demo Presentation

### Key Points to Explain:
1. **Input Collection** - Form collects 5 user preferences
2. **Scoring Algorithm** - Each attribute contributes points
3. **Ranking** - Cars sorted by total score
4. **Output Display** - Top 3 with reasons and percentages

### Code Walkthrough:
- `cars_data.js` - Show the data structure
- `calculateScore()` function in `script.js` - Main algorithm
- `generateReason()` function - Creates explanation text

## 💻 Technologies Used

- HTML5
- CSS3 (with CSS Variables, Flexbox, Grid)
- Vanilla JavaScript (ES6)
- Google Fonts (Inter)

## 📝 Future Improvements

- Add more cars to database
- Add brand filter
- Add transmission type filter
- Save user preferences
- Compare multiple cars side-by-side

---

**Built for College Project Demo**
