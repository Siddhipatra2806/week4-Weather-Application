class UI {
    constructor() {
        // Target Current Weather Elements
        this.locationName = document.getElementById('location-name');
        this.lastUpdated = document.getElementById('last-updated');
        this.currentTemp = document.getElementById('current-temp');
        this.feelsLike = document.getElementById('feels-like');
        this.currentConditions = document.getElementById('current-conditions');
        this.currentHumidity = document.getElementById('current-humidity');
        this.currentWind = document.getElementById('current-wind');
        this.currentPressure = document.getElementById('current-pressure');
        
        // Target Containers and Controls
        this.currentWeatherEl = document.getElementById('current-weather-container');
        this.forecastEl = document.getElementById('forecast-container');
        this.unitToggle = document.getElementById('unit-toggle-text');
        
        // State
        this.currentUnit = 'celsius';
    }

    // Displays the current weather data in the DOM
    paintCurrentWeather(weather) {
        // Update header info
        this.locationName.textContent = `${weather.name}, ${weather.sys.country}`;
        this.lastUpdated.textContent = new Date().toLocaleString();
        
        // Rebuild the current weather HTML container from scratch
        this.currentWeatherEl.innerHTML = `
            <p>🌡️ Temperature: <span id="current-temp">${this.convertTemp(weather.main.temp)}</span>° (Feels like: <span id="feels-like">${this.convertTemp(weather.main.feels_like)}</span>°)</p>
            <p>☁️ Conditions: <span id="current-conditions">${weather.weather[0].description}</span></p>
            <p>💧 Humidity: <span id="current-humidity">${weather.main.humidity}</span>%</p>
            <p>🌬️ Wind: <span id="current-wind">${weather.wind.speed}</span> km/h</p>
            <p>📊 Pressure: <span id="current-pressure">${weather.main.pressure}</span> hPa</p>
        `;
    }

    // Displays the 5-day forecast in the DOM
    paintForecast(forecastData) {
        const dailyForecasts = this.groupForecastByDay(forecastData.list);
        let html = '';

        dailyForecasts.forEach(day => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
            const tempMin = this.convertTemp(day.main.temp_min);
            const tempMax = this.convertTemp(day.main.temp_max);

            // Replicating the HTML injection from your screenshot 1000455937.jpg
            html += `
                <div class="forecast-day" style="display: flex; gap: 15px; margin-bottom: 5px;">
                    <div class="day-name" style="width: 100px;">${dayName}:</div>
                    <i class="wi wi-owm-${day.weather[0].id}"></i>
                    <div class="temps">
                        <span class="temp-max">${tempMax}°</span> / 
                        <span class="temp-min">${tempMin}°</span>
                    </div>
                    <div class="condition">- ${day.weather[0].description}</div>
                </div>
            `;
        });

        this.forecastEl.innerHTML = html;
    }

    // --- Helper Methods from your screenshots ---

    convertTemp(temp) {
        if (this.currentUnit === 'celsius') {
            return Math.round(temp);
        } else {
            // Convert Celsius to Fahrenheit
            return Math.round((temp * 9/5) + 32);
        }
    }

    groupForecastByDay(forecastList) {
        const days = {};
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            if (!days[date]) {
                days[date] = item;
            }
        });
        // Remove the first item if it's today to strictly get the next 5 days, or just slice the first 5
        return Object.values(days).slice(0, 5); 
    }

    showLoading() {
        this.currentWeatherEl.innerHTML = '<div class="loading">Loading weather data...</div>';
        this.forecastEl.innerHTML = '';
    }

    showError(message) {
        this.currentWeatherEl.innerHTML = `
            <div class="error">
                <i class="wi wi-cloud-refresh"></i>
                <p>${message}</p>
                <button onclick="location.reload()">Try Again</button>
            </div>
        `;
    }

    toggleUnit() {
        this.currentUnit = this.currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
        this.unitToggle.textContent = `Units: ${this.currentUnit === 'celsius' ? '°C | °F' : '°F | °C'}`;
    }
}