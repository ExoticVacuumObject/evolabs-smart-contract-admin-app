"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { formatAddress } from "@/lib/utils"
import { useRouter } from "next/navigation"

export function WalletStatus() {
  const [address, setAddress] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Check if wallet address is stored in localStorage
    const storedAddress = localStorage.getItem("evolabs_cp_wallet_address")
    if (storedAddress) {
      setAddress(storedAddress)
    }

    // Listen for storage events to sync state across components
    const handleStorageChange = () => {
      const currentAddress = localStorage.getItem("evolabs_cp_wallet_address")
      setAddress(currentAddress)
    }

    window.addEventListener("storage", handleStorageChange)

    // Also set up a polling mechanism to check localStorage
    const interval = setInterval(() => {
      const currentAddress = localStorage.getItem("evolabs_cp_wallet_address")
      if (currentAddress !== address) {
        setAddress(currentAddress)
      }
    }, 1000)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      clearInterval(interval)
    }
  }, [address])

  const handleDisconnect = () => {
    localStorage.removeItem("evolabs_cp_wallet_address")
    // Set flag to indicate user has explicitly disconnected
    localStorage.setItem("walletDisconnected", "true")
    setAddress(null)
    // Redirect to wallet page
    router.push("/dashboard/wallet")
  }

  return (
    <div>
      {address ? (
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 bg-secondary py-1 px-3 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium">{formatAddress(address)}</span>
            <a
              href={`https://etherscan.io/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              <ExternalLink size={14} />
            </a>
          </div>
          <Button variant="outline" size="sm" onClick={handleDisconnect}>
            Disconnect
          </Button>
        </div>
      ) : (
        <Button size="sm" onClick={() => router.push("/dashboard/wallet")}>
          Connect Wallet
        </Button>
      )}
    </div>
  )
}

