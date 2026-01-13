#!/usr/bin/env node

const { getWeather } = require('./weatherService');

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Usage: weather <city-name>');
  console.log('Example: weather London');
  process.exit(1);
}

const cityName = args.join(' ');

async function main() {
  try {
    console.log(`Getting weather for: ${cityName}...`);
    const weatherData = await getWeather(cityName);
    
    // Display weather information
    console.log(`\n📍 ${weatherData.location.name}, ${weatherData.location.country}`);
    console.log(`🌡️  Temperature: ${weatherData.current.temperature}°C`);
    console.log(`💨 Wind Speed: ${weatherData.current.windspeed} km/h`);
    console.log(`🧭 Wind Direction: ${weatherData.current.winddirection}°`);
    console.log(`⏰ Time: ${weatherData.current.time}`);
    
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();