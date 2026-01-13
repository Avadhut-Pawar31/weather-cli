const axios = require('axios');

/**
 * Fetches weather data for a given city using Open-Meteo API
 * @param {string} cityName - The name of the city
 * @returns {Promise<Object>} Weather data object
 */
async function getWeather(cityName) {
  try {
    // First, get coordinates for the city using geocoding
    const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const geocodeResponse = await axios.get(geocodeUrl);
    
    if (!geocodeResponse.data.results || geocodeResponse.data.results.length === 0) {
      throw new Error(`City "${cityName}" not found`);
    }
    
    const location = geocodeResponse.data.results[0];
    const { latitude, longitude, name, country } = location;
    
    // Get weather data using coordinates
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`;
    const weatherResponse = await axios.get(weatherUrl);
    
    return {
      location: {
        name,
        country,
        latitude,
        longitude
      },
      current: weatherResponse.data.current_weather,
      hourly: weatherResponse.data.hourly
    };
    
  } catch (error) {
    if (error.response) {
      throw new Error(`Weather API error: ${error.response.status} ${error.response.statusText}`);
    } else if (error.request) {
      throw new Error('Network error: Unable to reach weather service');
    } else {
      throw error;
    }
  }
}

module.exports = {
  getWeather
};