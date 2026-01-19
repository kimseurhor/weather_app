import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { WeatherSearch } from '../components/WeatherSearch'
import { CurrentWeather } from '../components/CurrentWeather'
import { WeatherForecast } from '../components/WeatherForecast'
import { getWeatherForecast, type WeatherData, type ForecastData } from '@/lib/weather-api'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData[] | null>(null)
  const [loading, setLoading] = useState(false)

  const handleWeatherFetch = async (weather: WeatherData) => {
    setCurrentWeather(weather)
    setLoading(true)
    // Note: For demo mode, forecast returns mock data
    // In production with real API key, you'd use coordinates from weather data
    const forecastData = await getWeatherForecast(0, 0)
    setForecast(forecastData)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">Weather Forecast</h1>
          <p className="text-slate-600">Get accurate weather information for any city</p>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <WeatherSearch onWeatherFetch={handleWeatherFetch} loading={loading} />
        </div>

        {/* Current Weather Section */}
        {currentWeather && (
          <div className="mb-8">
            <CurrentWeather weather={currentWeather} />
          </div>
        )}

        {/* Forecast Section */}
        {forecast && forecast.length > 0 && (
          <div className="mb-8">
            <WeatherForecast forecast={forecast} />
          </div>
        )}

        {/* Welcome Message */}
        {!currentWeather && (
          <div className="text-center text-slate-600 mt-16">
            <p className="text-lg">Search for a city to get started</p>
          </div>
        )}
      </div>
    </div>
  )
}
