/**
 * CAR DATASET FOR RECOMMENDATION SYSTEM
 * 
 * Each car has the following attributes:
 * - name: Car model name
 * - brand: Manufacturer
 * - price: Price in Lakhs (₹)
 * - fuelType: petrol, diesel, or electric
 * - mileage: Fuel efficiency in km/l (or range for electric)
 * - seatingCapacity: Number of seats
 * - usageType: city, highway, or both
 */

const carsData = [
    {
        id: 1,
        name: "Swift",
        brand: "Maruti Suzuki",
        price: 6.5,           // ₹6.5 Lakhs
        fuelType: "petrol",
        mileage: 22,          // 22 km/l
        seatingCapacity: 5,
        usageType: "city"
    },
    {
        id: 2,
        name: "Creta",
        brand: "Hyundai",
        price: 12,            // ₹12 Lakhs
        fuelType: "diesel",
        mileage: 17,          // 17 km/l
        seatingCapacity: 5,
        usageType: "both"
    },
    {
        id: 3,
        name: "Nexon EV",
        brand: "Tata",
        price: 15,            // ₹15 Lakhs
        fuelType: "electric",
        mileage: 312,         // 312 km range
        seatingCapacity: 5,
        usageType: "city"
    },
    {
        id: 4,
        name: "Innova Crysta",
        brand: "Toyota",
        price: 20,            // ₹20 Lakhs
        fuelType: "diesel",
        mileage: 12,          // 12 km/l
        seatingCapacity: 7,
        usageType: "highway"
    },
    {
        id: 5,
        name: "i20",
        brand: "Hyundai",
        price: 8,             // ₹8 Lakhs
        fuelType: "petrol",
        mileage: 20,          // 20 km/l
        seatingCapacity: 5,
        usageType: "city"
    },
    {
        id: 6,
        name: "XUV700",
        brand: "Mahindra",
        price: 18,            // ₹18 Lakhs
        fuelType: "diesel",
        mileage: 14,          // 14 km/l
        seatingCapacity: 7,
        usageType: "both"
    },
    {
        id: 7,
        name: "Baleno",
        brand: "Maruti Suzuki",
        price: 7.5,           // ₹7.5 Lakhs
        fuelType: "petrol",
        mileage: 21,          // 21 km/l
        seatingCapacity: 5,
        usageType: "both"
    }
];

// Export for use in main script
console.log("Cars Dataset Loaded: " + carsData.length + " cars");
