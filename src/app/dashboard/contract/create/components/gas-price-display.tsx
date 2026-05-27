"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { CHAIN_IDS, CHAIN_NAMES, CHAIN_COLORS } from "@/constants/data";

interface GasPrice {
  chainId: number
  gasPrice: string
  estimatedCost: string
  loading: boolean
  error: string | null
}

export default function GasPriceDisplay() {
  const [gasPrices, setGasPrices] = useState<GasPrice[]>([
    {
      chainId: CHAIN_IDS.ETHEREUM,
      gasPrice: "",
      estimatedCost: "",
      loading: true,
      error: null,
    },
    {
      chainId: CHAIN_IDS.ARBITRUM,
      gasPrice: "",
      estimatedCost: "",
      loading: true,
      error: null,
    },
    {
      chainId: CHAIN_IDS.OPTIMISM,
      gasPrice: "",
      estimatedCost: "",
      loading: true,
      error: null,
    },
  ])

  useEffect(() => {
    const fetchGasPrices = async () => {
      try {
        const response = await fetch("/api/gas-prices")
        const data = await response.json()

        if (data.success) {
          const updatedPrices = gasPrices.map((price) => {
            const chainData = data.data[price.chainId]
            return {
              ...price,
              gasPrice: chainData?.gasPrice || "N/A",
              estimatedCost: chainData?.estimatedCost || "N/A",
              loading: false,
              error: null,
            }
          })
          setGasPrices(updatedPrices)
        } else {
          throw new Error("Failed to fetch gas prices")
        }
      } catch (error) {
        const updatedPrices = gasPrices.map((price) => ({
          ...price,
          loading: false,
          error: "Failed to fetch gas price",
        }))
        setGasPrices(updatedPrices)
      }
    }

    fetchGasPrices()

    // In a real app, you might want to refresh gas prices periodically
    const interval = setInterval(fetchGasPrices, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {gasPrices.map((gasData) => (
        <Card key={gasData.chainId} className="overflow-hidden">
          <div className="h-2" style={{ backgroundColor: CHAIN_COLORS[gasData.chainId] }}></div>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{CHAIN_NAMES[gasData.chainId]}</CardTitle>
          </CardHeader>
          <CardContent>
            {gasData.loading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            ) : gasData.error ? (
              <p className="text-red-500 text-sm">{gasData.error}</p>
            ) : (
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Current Gas Price:</p>
                <p className="font-medium">{gasData.gasPrice}</p>
                <p className="text-sm text-muted-foreground mt-2">Estimated Deployment Cost:</p>
                <p className="font-medium">{gasData.estimatedCost}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

