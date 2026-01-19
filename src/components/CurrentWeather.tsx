import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import type { WeatherData } from '@/lib/weather-api'
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge } from 'lucide-react'

interface CurrentWeatherProps {
  weather: WeatherData
}

export function CurrentWeather({ weather }: CurrentWeatherProps) {
  const getWeatherIcon = (main: string) => {
    switch (main.toLowerCase()) {
      case 'clear':
        return <Sun className="w-16 h-16 text-yellow-400" />
      case 'clouds':
        return <Cloud className="w-16 h-16 text-gray-400" />
      case 'rain':
        return <CloudRain className="w-16 h-16 text-blue-400" />
      default:
        return <Cloud className="w-16 h-16 text-gray-400" />
    }
  }

  const formatTime = (timestamp: number, timezone: number) => {
    const date = new Date((timestamp + timezone) * 1000)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-3xl">
          {weather.city}, {weather.country}
        </CardTitle>
        <CardDescription className="text-lg capitalize">{weather.weatherDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          {/* Temperature Section */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {getWeatherIcon(weather.weatherMain)}
              <div>
                <p className="text-5xl font-bold">{weather.temperature}°C</p>
                <p className="text-muted-foreground">Feels like {weather.feelsLike}°C</p>
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Droplets className="w-4 h-4" />
                <span className="text-sm">Humidity</span>
              </div>
              <p className="text-2xl font-semibold">{weather.humidity}%</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Wind className="w-4 h-4" />
                <span className="text-sm">Wind Speed</span>
              </div>
              <p className="text-2xl font-semibold">{weather.windSpeed} m/s</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Gauge className="w-4 h-4" />
                <span className="text-sm">Pressure</span>
              </div>
              <p className="text-2xl font-semibold">{weather.pressure} hPa</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span className="text-sm">UV Index</span>
              </div>
              <p className="text-2xl font-semibold">-</p>
            </div>
          </div>

          {/* Sunrise/Sunset */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Sunrise</p>
              <p className="text-lg font-semibold">{formatTime(weather.sunrise, weather.timezone)}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Sunset</p>
              <p className="text-lg font-semibold">{formatTime(weather.sunset, weather.timezone)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
