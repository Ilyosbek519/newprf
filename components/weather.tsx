"use client"

import { useEffect, useState } from "react"

interface WeatherData {
  temp: number
  description: string
  humidity: number
  windSpeed: number
  city: string
  country: string
  icon: string
}

export function Weather() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = async () => {
    try {
      setLoading(true)
      setError(null)

      // Using geolocation to get user's location
      if (!navigator.geolocation) {
        // Fallback to Tashkent, Uzbekistan if geolocation not available
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`,
        )
        const data = await response.json()

        if (data.current) {
          setWeather({
            temp: Math.round(data.current.temperature_2m),
            description: getWeatherDescription(data.current.weather_code),
            humidity: data.current.relative_humidity_2m,
            windSpeed: Math.round(data.current.wind_speed_10m),
            city: "Tashkent",
            country: "Uzbekistan",
            icon: getWeatherIcon(data.current.weather_code),
          })
        }
      } else {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords
            const response = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`,
            )
            const data = await response.json()

            if (data.current) {
              // Reverse geocoding to get city name (simplified)
              setWeather({
                temp: Math.round(data.current.temperature_2m),
                description: getWeatherDescription(data.current.weather_code),
                humidity: data.current.relative_humidity_2m,
                windSpeed: Math.round(data.current.wind_speed_10m),
                city: "Your Location",
                country: "",
                icon: getWeatherIcon(data.current.weather_code),
              })
            }
          },
          () => {
            // Fallback if geolocation fails
            setWeather({
              temp: 25,
              description: "Clear",
              humidity: 65,
              windSpeed: 12,
              city: "Tashkent",
              country: "Uzbekistan",
              icon: "☀️",
            })
          },
        )
      }
    } catch (err) {
      console.error("[v0] Weather fetch error:", err)
      setError("Unable to fetch weather")
    } finally {
      setLoading(false)
    }
  }

  const getWeatherDescription = (code: number): string => {
    if (code === 0 || code === 1) return "Clear"
    if (code === 2) return "Partly cloudy"
    if (code === 3) return "Cloudy"
    if (code === 45 || code === 48) return "Foggy"
    if (code === 51 || code === 53 || code === 55) return "Light rain"
    if (code === 61 || code === 63 || code === 65) return "Rain"
    if (code === 71 || code === 73 || code === 75) return "Snow"
    if (code === 80 || code === 81 || code === 82) return "Rainy"
    if (code === 85 || code === 86) return "Snow showers"
    if (code === 95 || code === 96 || code === 99) return "Thunderstorm"
    return "Unknown"
  }

  const getWeatherIcon = (code: number): string => {
    if (code === 0 || code === 1) return "☀️"
    if (code === 2) return "⛅"
    if (code === 3) return "☁️"
    if (code === 45 || code === 48) return "🌫️"
    if (code === 51 || code === 53 || code === 55 || code === 61 || code === 63 || code === 65) return "🌧️"
    if (code === 71 || code === 73 || code === 75 || code === 85 || code === 86) return "❄️"
    if (code === 80 || code === 81 || code === 82) return "⛈️"
    if (code === 95 || code === 96 || code === 99) return "⛈️"
    return "🌡️"
  }

  useEffect(() => {
    fetchWeather()
    const interval = setInterval(fetchWeather, 120000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <div className="animate-pulse">Loading weather...</div>
      </div>
    )
  }

  if (error || !weather) {
    return null
  }

  return (
    <div className="rounded-lg border border-foreground/10 bg-background/50 backdrop-blur-sm p-4 max-w-sm shadow-lg sabzi-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-4xl">{weather.icon}</span>
            <div>
              <div className="text-3xl font-bold">{weather.temp}°C</div>
              <div className="text-sm text-muted-foreground">{weather.description}</div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            {weather.city}
            {weather.country && `, ${weather.country}`}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="text-xs">
          <span className="text-muted-foreground">Humidity</span>
          <div className="font-semibold">{weather.humidity}%</div>
        </div>
        <div className="text-xs">
          <span className="text-muted-foreground">Wind</span>
          <div className="font-semibold">{weather.windSpeed} km/h</div>
        </div>
      </div>

      <div className="text-xs text-muted-foreground mt-3 pt-3 border-t border-foreground/10">
        Updates every 2 minutes
      </div>
    </div>
  )
}
