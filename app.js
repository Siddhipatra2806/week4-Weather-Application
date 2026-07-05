// 1. Initialize Classes
const storage = new Storage();
const weatherService = new WeatherService();
const ui = new UI();

// 2. Get stored location and unit preferences
let currentCity = storage.getLocationData();
ui.currentUnit = storage.getUnitData();
ui.unitToggle.textContent = `Units: ${ui.currentUnit === 'celsius' ? '°C | °F' : '°F | °C'}`;

// 3. Load weather data when the page loads
document.addEventListener('DOMContentLoaded', getWeather);

// 4. Listen for City Search
document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('city-search').value;
    if (city !== '') {
        currentCity = city;
        getWeather();
        document.getElementById('city-search').value = ''; // Clear input
    }
});

// 5. Listen for Unit Toggle (Celsius/Fahrenheit)
document.getElementById('unit-toggle-btn').addEventListener('click', () => {
    ui.toggleUnit();
    storage.setUnitData(ui.currentUnit);
    getWeather(); // Refresh UI with new math
});

// 6. Listen for Location Button (Geolocation)
document.getElementById('location-btn').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                getWeatherByCoords(lat, lon);
            },
            err => ui.showError("Geolocation denied or unavailable.")
        );
    } else {
        ui.showError("Geolocation is not supported by this browser.");
    }
});

// --- Core Application Functions ---

function getWeather() {
    ui.showLoading();
    
    // Fetch and paint Current Weather
    weatherService.getWeather(currentCity)
        .then(results => {
            ui.paintCurrentWeather(results);
            storage.setLocationData(currentCity); // Save successful search
        })
        .catch(err => ui.showError("City not found. Please try again."));

    // Fetch and paint 5-Day Forecast
    weatherService.getForecast(currentCity)
        .then(results => {
            ui.paintForecast(results);
        })
        .catch(err => console.log("Forecast error:", err));
}

function getWeatherByCoords(lat, lon) {
    ui.showLoading();
    
    weatherService.getWeatherByLocation(lat, lon)
        .then(results => {
            ui.paintCurrentWeather(results);
            currentCity = results.name; 
            storage.setLocationData(currentCity); 
        })
        .catch(err => ui.showError("Location weather unavailable."));

    weatherService.getForecastByLocation(lat, lon)
        .then(results => {
            ui.paintForecast(results);
        })
        .catch(err => console.log("Forecast error:", err));
}