import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import type { ForecastData } from '@/lib/weather-api'
import { Cloud, CloudRain, Sun } from 'lucide-react'

interface WeatherForecastProps {
  forecast: ForecastData[]
}

export function WeatherForecast({ forecast }: WeatherForecastProps) {
  const getWeatherIcon = (main: string, size: number = 24) => {
    const className = `w-${size} h-${size}`
    switch (main.toLowerCase()) {
      case 'clear':
        return <Sun className="text-yellow-400" style={{ width: size, height: size }} />
      case 'clouds':
        return <Cloud className="text-gray-400" style={{ width: size, height: size }} />
      case 'rain':
        return <CloudRain className="text-blue-400" style={{ width: size, height: size }} />
      default:
        return <Cloud className="text-gray-400" style={{ width: size, height: size }} />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>5-Day Forecast</CardTitle>
        <CardDescription>Upcoming weather predictions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {forecast.map((day, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <p className="text-sm font-medium mb-2">{formatDate(day.date)}</p>
              <div className="mb-3">{getWeatherIcon(day.weatherMain, 32)}</div>
              <p className="text-2xl font-bold mb-1">{Math.round(day.temperature)}°C</p>
              <p className="text-xs text-muted-foreground text-center capitalize mb-3">{day.weatherDescription}</p>
              <div className="space-y-1 text-xs w-full">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Humidity:</span>
                  <span className="font-medium">{day.humidity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wind:</span>
                  <span className="font-medium">{day.windSpeed} m/s</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
