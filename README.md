# Weather CLI

A simple and fast command-line weather application built with Node.js that provides current weather information for any city worldwide.

## Features

- 🌍 Get weather for any city worldwide
- 🆓 Uses free Open-Meteo API (no API key required)
- 🚀 Fast and lightweight
- 📱 Clean, emoji-enhanced output
- ⚡ Comprehensive error handling
- 🔍 Intelligent city name geocoding

## Installation

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Setup

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Basic Usage

```bash
node index.js <city-name>
```

### Examples

```bash
# Get weather for a single word city
node index.js London

# Get weather for multi-word cities
node index.js "New York"
node index.js Los Angeles

# International cities
node index.js Tokyo
node index.js "São Paulo"
```

### Sample Output

```
Getting weather for: London...

📍 London, United Kingdom
🌡️  Temperature: 10.2°C
💨 Wind Speed: 8 km/h
🧭 Wind Direction: 190°
⏰ Time: 2026-01-13T09:45
```

## Global Installation (Optional)

To use the `weather` command globally:

1. Install globally:
```bash
npm install -g .
```

2. Use anywhere:
```bash
weather London
weather "New York"
```

## Error Handling

The app handles various error scenarios gracefully:

- **City not found**: Clear message when the city doesn't exist
- **Network issues**: Informative error for connection problems
- **API errors**: Detailed error messages for service issues
- **Invalid usage**: Usage instructions when no city is provided

## Project Structure

```
weather-cli/
├── index.js           # Main CLI entry point
├── weatherService.js  # Weather API logic
├── package.json       # Project configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## API Information

This app uses the [Open-Meteo API](https://open-meteo.com/), which is:
- Completely free
- No API key required
- No rate limits for reasonable usage
- Provides accurate weather data worldwide

## Development

### Running in Development

```bash
npm start <city-name>
```

### Code Structure

- **index.js**: Handles CLI arguments, user interface, and error display
- **weatherService.js**: Contains all API logic, geocoding, and data processing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for any purpose.

## Troubleshooting

### Common Issues

**"City not found" error**
- Check spelling of the city name
- Try using the full city name
- For cities with common names, try adding the country (e.g., "Paris France")

**Network errors**
- Check your internet connection
- The Open-Meteo API might be temporarily unavailable

**Command not found (global install)**
- Make sure npm global bin directory is in your PATH
- Try reinstalling globally: `npm uninstall -g weather-cli && npm install -g .`

## Support

If you encounter any issues or have suggestions, please create an issue in the repository.

## Submission by Avadhut