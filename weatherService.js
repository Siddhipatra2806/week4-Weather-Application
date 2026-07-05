class WeatherService {
    constructor() {
        this.apiKey = config.API_KEY;
        this.baseUrl = config.BASE_URL;
    }

    // Fetch current weather by city name
    async getWeather(city) {
        // We fetch using metric by default, we can handle the math for Fahrenheit in the UI
        const response = await fetch(`${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const responseData = await response.json();
        return responseData;
    }

    // Fetch 5-day forecast by city name
    async getForecast(city) {
        const response = await fetch(`${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Forecast not found');
        }
        
        const responseData = await response.json();
        return responseData;
    }

    // Fetch current weather by Geolocation coordinates
    async getWeatherByLocation(lat, lon) {
        const response = await fetch(`${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Location not found');
        }

        const responseData = await response.json();
        return responseData;
    }
    
    // Fetch 5-day forecast by Geolocation coordinates
    async getForecastByLocation(lat, lon) {
        const response = await fetch(`${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Forecast not found');
        }

        const responseData = await response.json();
        return responseData;
    }
}