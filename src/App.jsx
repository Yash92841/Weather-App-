
import { useState } from 'react'
import './App.css'

export default function App() {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Mock weather data for different cities
  const mockWeatherData = {
    'london': {
      name: 'London',
      sys: { country: 'GB' },
      main: { temp: 15, feels_like: 13, humidity: 78 },
      weather: [{ main: 'Clouds', description: 'overcast clouds', icon: '04d' }],
      wind: { speed: 3.5 }
    },
    'paris': {
      name: 'Paris',
      sys: { country: 'FR' },
      main: { temp: 18, feels_like: 16, humidity: 65 },
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      wind: { speed: 2.1 }
    },
    'tokyo': {
      name: 'Tokyo',
      sys: { country: 'JP' },
      main: { temp: 22, feels_like: 24, humidity: 85 },
      weather: [{ main: 'Rain', description: 'light rain', icon: '10d' }],
      wind: { speed: 1.8 }
    },
    'new york': {
      name: 'New York',
      sys: { country: 'US' },
      main: { temp: 12, feels_like: 8, humidity: 45 },
      weather: [{ main: 'Snow', description: 'light snow', icon: '13d' }],
      wind: { speed: 4.2 }
    },
    'sydney': {
      name: 'Sydney',
      sys: { country: 'AU' },
      main: { temp: 25, feels_like: 27, humidity: 60 },
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      wind: { speed: 3.0 }
    }
  }

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError('')
    
    // Simulate API delay
    setTimeout(() => {
      const cityKey = city.toLowerCase().trim()
      const mockData = mockWeatherData[cityKey]
      
      if (mockData) {
        setWeatherData(mockData)
        setError('')
      } else {
        setError('City not found. Try: London, Paris, Tokyo, New York, or Sydney')
        setWeatherData(null)
      }
      
      setLoading(false)
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetchWeather()
  }

  const availableCities = [
    { name: 'London', country: 'GB', temp: 15, condition: 'Clouds', icon: '04d' },
    { name: 'Paris', country: 'FR', temp: 18, condition: 'Clear', icon: '01d' },
    { name: 'Tokyo', country: 'JP', temp: 22, condition: 'Rain', icon: '10d' },
    { name: 'New York', country: 'US', temp: 12, condition: 'Snow', icon: '13d' },
    { name: 'Sydney', country: 'AU', temp: 25, condition: 'Clear', icon: '01d' }
  ]

  const handleCityClick = (cityName) => {
    setCity(cityName)
    fetchWeather()
  }

  return (
    <div className="weather-app">
      <div className="hero-section">
        <h1>🌤️ Weather App</h1>
        <p className="subtitle">Get instant weather updates for cities around the world</p>
      </div>
      
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="city-input"
        />
        <button type="submit" disabled={loading} className="search-btn">
          {loading ? 'Searching...' : 'Get Weather'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {!weatherData && !loading && (
        <div className="cities-showcase">
          <h3>Popular Cities</h3>
          <p className="showcase-subtitle">Click on any city to see its weather</p>
          <div className="cities-grid">
            {availableCities.map((city) => (
              <div 
                key={city.name} 
                className="city-card" 
                onClick={() => handleCityClick(city.name)}
              >
                <img
                  src={`https://openweathermap.org/img/wn/${city.icon}@2x.png`}
                  alt={city.condition}
                  className="city-icon"
                />
                <div className="city-info">
                  <h4>{city.name}</h4>
                  <span className="city-country">{city.country}</span>
                  <div className="city-temp">{city.temp}°C</div>
                  <div className="city-condition">{city.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {weatherData && (
        <div className="weather-card">
          <h2>{weatherData.name}, {weatherData.sys.country}</h2>
          <div className="weather-info">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt={weatherData.weather[0].description}
              className="weather-icon"
            />
            <div className="temperature">
              {Math.round(weatherData.main.temp)}°C
            </div>
          </div>
          <div className="weather-condition">
            {weatherData.weather[0].main}
          </div>
          <div className="weather-description">
            {weatherData.weather[0].description}
          </div>
          <div className="additional-info">
            <div>Feels like: {Math.round(weatherData.main.feels_like)}°C</div>
            <div>Humidity: {weatherData.main.humidity}%</div>
            <div>Wind: {weatherData.wind.speed} m/s</div>
          </div>
        </div>
      )}
    </div>
  )
}
