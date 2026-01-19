// Using OpenWeatherMap API (free tier)
// You'll need to sign up at https://openweathermap.org/api for an API key

export interface WeatherData {
  city: string
  country: string
  temperature: number
  feelsLike: number
  humidity: number
  pressure: number
  windSpeed: number
  weatherMain: string
  weatherDescription: string
  icon: string
  sunrise: number
  sunset: number
  timezone: number
}

export interface ForecastData {
  date: string
  temperature: number
  feelsLike: number
  humidity: number
  pressure: number
  windSpeed: number
  weatherMain: string
  weatherDescription: string
  icon: string
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'demo'

export async function getWeatherByCityName(cityName: string): Promise<WeatherData | null> {
  if (API_KEY === 'demo') {
    // Return mock data for demo
    return getMockWeatherData(cityName)
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
    )
    const data = await response.json()

    if (data.cod !== 200) {
      return null
    }

    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: Math.round(data.wind.speed * 10) / 10,
      weatherMain: data.weather[0].main,
      weatherDescription: data.weather[0].description,
      icon: data.weather[0].icon,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
    }
  } catch (error) {
    console.error('Error fetching weather:', error)
    return null
  }
}

export async function getWeatherForecast(lat: number, lon: number): Promise<ForecastData[] | null> {
  if (API_KEY === 'demo') {
    // Return mock forecast for demo
    return getMockForecastData()
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    )
    const data = await response.json()

    if (data.cod !== '200') {
      return null
    }

    // Process every 8th item (each represents a day at the same time)
    return data.list.filter((_: any, index: number) => index % 8 === 0).map((item: any) => ({
      date: item.dt_txt,
      temperature: Math.round(item.main.temp),
      feelsLike: Math.round(item.main.feels_like),
      humidity: item.main.humidity,
      pressure: item.main.pressure,
      windSpeed: Math.round(item.wind.speed * 10) / 10,
      weatherMain: item.weather[0].main,
      weatherDescription: item.weather[0].description,
      icon: item.weather[0].icon,
    }))
  } catch (error) {
    console.error('Error fetching forecast:', error)
    return null
  }
}

function getMockWeatherData(cityName: string): WeatherData {
  // Simple city to country mapping for demo purposes
  const cityCountryMap: { [key: string]: string } = {
    'london': 'UK',
    'tokyo': 'JP',
    'paris': 'FR',
    'berlin': 'DE',
    'sydney': 'AU',
    'toronto': 'CA',
    'new york': 'US',
    'los angeles': 'US',
    'chicago': 'US',
    'dubai': 'AE',
    'singapore': 'SG',
    'bangkok': 'TH',
    'hong kong': 'HK',
    'mumbai': 'IN',
    'delhi': 'IN',
    'mexico city': 'MX',
    'buenos aires': 'AR',
    'sao paulo': 'BR',
    'moscow': 'RU',
    'phnom penh': 'KH',
    'siem reap': 'KH',
    'cambodia': 'KH',
  }

  const cityLower = cityName.toLowerCase().trim()
  const country = cityCountryMap[cityLower] || 'US'

  return {
    city: cityName,
    country: country,
    temperature: 22,
    feelsLike: 20,
    humidity: 65,
    pressure: 1013,
    windSpeed: 5.5,
    weatherMain: 'Clear',
    weatherDescription: 'clear sky',
    icon: '01d',
    sunrise: Math.floor(Date.now() / 1000) - 3600 * 5,
    sunset: Math.floor(Date.now() / 1000) + 3600 * 7,
    timezone: -18000,
  }
}

function getMockForecastData(): ForecastData[] {
  const baseDate = new Date()
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(baseDate)
    date.setDate(date.getDate() + i)
    return {
      date: date.toISOString().split('T')[0],
      temperature: 20 + Math.random() * 10,
      feelsLike: 18 + Math.random() * 10,
      humidity: 50 + Math.random() * 30,
      pressure: 1010 + Math.random() * 10,
      windSpeed: 3 + Math.random() * 10,
      weatherMain: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
      weatherDescription: ['clear sky', 'few clouds', 'light rain'][Math.floor(Math.random() * 3)],
      icon: ['01d', '02d', '10d'][Math.floor(Math.random() * 3)],
    }
  })
}
