"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function WalletRequired({ children }: { children: React.ReactNode }) {
  const [walletConnected, setWalletConnected] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const walletAddress = localStorage.getItem("evolabs_cp_wallet_address")
    setWalletConnected(!!walletAddress)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <div className="flex justify-center py-12">Loading...</div>
  }

  if (!walletConnected) {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Wallet Connection Required</CardTitle>
          <CardDescription>You need to connect your wallet to access this page</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            This page requires a connected Ethereum wallet to function. Please connect your wallet to continue.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => router.push("/dashboard/wallet")} className="w-full">
            Connect Wallet
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return <>{children}</>
}

