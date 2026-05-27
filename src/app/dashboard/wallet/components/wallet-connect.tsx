"use client"

declare global {
  interface Window {
    ethereum?: any;
  }
}

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, ExternalLink } from "lucide-react"
import { formatAddress } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function WalletConnect() {
  const [address, setAddress] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [isDisconnecting, setIsDisconnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // Check for existing wallet connection on component mount
  useEffect(() => {
    checkWalletConnection()
  }, [])

  // Function to check if wallet is already connected
  const checkWalletConnection = async () => {
    // Check if user has explicitly disconnected
    const hasDisconnected = localStorage.getItem("walletDisconnected") === "true"

    // If user has explicitly disconnected, don't auto-connect
    if (hasDisconnected) {
      return
    }

    // First check localStorage for previously connected wallet
    const storedAddress = localStorage.getItem("evolabs_cp_wallet_address")

    if (storedAddress) {
      // Verify the stored address is still connected in MetaMask
      if (typeof window !== "undefined" && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_accounts", // This doesn't trigger approval dialog
          })

          if (accounts.length > 0) {
            // Wallet is still connected
            setAddress(accounts[0])
            return
          } else {
            // Stored address is no longer connected in MetaMask
            localStorage.removeItem("evolabs_cp_wallet_address")
          }
        } catch (err) {
          console.error("Failed to verify wallet connection:", err)
          localStorage.removeItem("evolabs_cp_wallet_address")
        }
      }
    } else if (typeof window !== "undefined" && window.ethereum) {
      // No stored address, but check if MetaMask is already connected
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts", // This doesn't trigger approval dialog
        })

        if (accounts.length > 0) {
          // MetaMask is already connected
          setAddress(accounts[0])
          localStorage.setItem("evolabs_cp_wallet_address", accounts[0])
        }
      } catch (err) {
        console.error("Failed to check accounts:", err)
      }
    }
  }

  // Listen for account changes in MetaMask
  useEffect(() => {
    if (typeof window !== "undefined" && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          // User disconnected their wallet from the site
          setAddress(null)
          localStorage.removeItem("evolabs_cp_wallet_address")
        } else {
          // Account changed, update the stored address
          setAddress(accounts[0])
          localStorage.setItem("evolabs_cp_wallet_address", accounts[0])
          // Clear the disconnected flag since user is connected again
          localStorage.removeItem("walletDisconnected")
        }
      }

      // Add event listener
      window.ethereum.on("accountsChanged", handleAccountsChanged)

      // Clean up event listener
      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged)
      }
    }
  }, [])

  const connectWallet = async () => {
    setIsConnecting(true)
    setError(null)

    try {
      if (typeof window === "undefined" || !window.ethereum) {
        throw new Error("No Ethereum wallet found. Please install MetaMask or another wallet.")
      }

      // Check if user has explicitly disconnected
      const hasDisconnected = localStorage.getItem("walletDisconnected") === "true"

      let accounts: string[]

      // If user has explicitly disconnected, always show the dialog
      if (hasDisconnected) {
        accounts = await window.ethereum.request({
          method: "eth_requestAccounts", // This triggers the approval dialog
        })
        // Clear the disconnected flag
        localStorage.removeItem("walletDisconnected")
      } else {
        // First check if already connected without prompting
        const existingAccounts = await window.ethereum.request({
          method: "eth_accounts",
        })

        if (existingAccounts.length > 0) {
          // Already connected, no need to prompt
          accounts = existingAccounts
        } else {
          // Not connected, prompt for connection
          accounts = await window.ethereum.request({
            method: "eth_requestAccounts", // This triggers the approval dialog
          })
        }
      }

      setAddress(accounts[0])
      localStorage.setItem("evolabs_cp_wallet_address", accounts[0])
    } catch (err: any) {
      console.error("Error connecting wallet:", err)
      setError(err.message || "Failed to connect wallet")
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = async () => {
    setIsDisconnecting(true)

    try {
      // Clear the stored wallet address
      localStorage.removeItem("evolabs_cp_wallet_address")
      // Set flag to indicate user has explicitly disconnected
      localStorage.setItem("walletDisconnected", "true")
      setAddress(null)

      // Note: MetaMask doesn't provide a way to programmatically disconnect
      // We can only remove our app's knowledge of the connection
    } catch (err: any) {
      console.error("Error disconnecting wallet:", err)
    } finally {
      setIsDisconnecting(false)
    }
  }

  const handleContinue = () => {
    router.push("/dashboard/contract/create")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet Connection</CardTitle>
        <CardDescription>Connect your wallet to use the platform</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        {!address ? (
          <>
            <Button size="lg" onClick={connectWallet} disabled={isConnecting} className="font-semibold w-full">
              {isConnecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                "Connect Wallet"
              )}
            </Button>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </>
        ) : (
          <div className="space-y-4 w-full">
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium">{formatAddress(address)}</span>
              </div>
              <a
                href={`https://etherscan.io/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            <Button variant="destructive" onClick={disconnectWallet} disabled={isDisconnecting} className="w-full">
              {isDisconnecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Disconnecting...
                </>
              ) : (
                "Disconnect Wallet"
              )}
            </Button>
          </div>
        )}
      </CardContent>
      {address && (
        <CardFooter>
          <Button onClick={handleContinue} className="w-full">
            Continue to Contract Creation
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

