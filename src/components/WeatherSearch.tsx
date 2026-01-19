import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { getWeatherByCityName, type WeatherData } from '@/lib/weather-api'

interface WeatherSearchProps {
  onWeatherFetch: (data: WeatherData) => void
  loading?: boolean
}

export function WeatherSearch({ onWeatherFetch, loading = false }: WeatherSearchProps) {
  const [cityInput, setCityInput] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!cityInput.trim()) return

    setError('')
    setIsLoading(true)

    const weather = await getWeatherByCityName(cityInput)

    if (weather) {
      onWeatherFetch(weather)
      setCityInput('')
    } else {
      setError(`Could not find weather data for "${cityInput}"`)
    }

    setIsLoading(false)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Search Weather</CardTitle>
        <CardDescription>Enter a city name to see current weather</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter city name..."
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            disabled={isLoading || loading}
          />
          <Button type="submit" disabled={isLoading || loading || !cityInput.trim()}>
            {isLoading || loading ? 'Searching...' : 'Search'}
          </Button>
        </form>
        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
      </CardContent>
    </Card>
  )
}
