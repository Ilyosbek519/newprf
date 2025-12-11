"use client"

import { useEffect, useState } from "react"

interface ExchangeRates {
  usd: number
  eur: number
  rub: number
  lastUpdate: Date
  loading: boolean
  error?: string
}

export function CurrencyTicker() {
  const [rates, setRates] = useState<ExchangeRates>({
    usd: 1,
    eur: 0.92,
    rub: 102.5,
    lastUpdate: new Date(),
    loading: true,
  })

  const fetchRates = async () => {
    try {
      console.log("[v0] Fetching rates from API...")
      const response = await fetch("/api/rates", {
        cache: "no-store",
      })

      console.log("[v0] Response status:", response.status)

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Rates data received:", data)

      setRates({
        usd: data.usd || 1,
        eur: Number.parseFloat((data.eur || 0.92).toFixed(2)),
        rub: Number.parseFloat((data.rub || 102.5).toFixed(2)),
        lastUpdate: new Date(),
        loading: false,
      })
    } catch (error) {
      console.error("[v0] Currency fetch error:", error)
      setRates((prev) => ({
        ...prev,
        loading: false,
      }))
    }
  }

  useEffect(() => {
    fetchRates()
    const interval = setInterval(fetchRates, 120000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-4 text-xs font-medium">
      <div className="flex items-center gap-1">
        <span className="text-foreground/60">$</span>
        <span className="text-foreground font-semibold">{rates.usd.toFixed(2)}</span>
      </div>
      <div className="hidden sm:flex items-center gap-1">
        <span className="text-foreground/60">€</span>
        <span className="text-foreground font-semibold">{rates.eur.toFixed(2)}</span>
      </div>
      <div className="hidden md:flex items-center gap-1">
        <span className="text-foreground/60">₽</span>
        <span className="text-foreground font-semibold">{rates.rub.toFixed(2)}</span>
      </div>
      {!rates.loading && (
        <div className="text-foreground/30 text-xs ml-2 hidden lg:block">
          {rates.lastUpdate.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </div>
      )}
    </div>
  )
}
