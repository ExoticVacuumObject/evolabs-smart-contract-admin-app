"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2 } from "lucide-react"
import GasPriceDisplay from "./gas-price-display";
import { CHAIN_IDS, CHAIN_NAMES } from "@/constants/data";
import { useRouter } from "next/navigation"

export default function ContractCreator() {
  const [walletAddress, setWalletAddress] = useState("")
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployedContract, setDeployedContract] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    baseURI: "",
    selectedChain: CHAIN_IDS.ETHEREUM,
  })

  useEffect(() => {
    const address = localStorage.getItem("evolabs_cp_wallet_address")
    if (address) {
      setWalletAddress(address)
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleChainSelect = (chainId: string) => {
    setFormData((prev) => ({ ...prev, selectedChain: Number.parseInt(chainId) }))
  }

  const handleDeploy = async () => {
    setIsDeploying(true)

    try {
      // In a real application, you would deploy the contract here
      // For this example, we'll simulate the deployment
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Simulate a deployed contract address
      const contractAddress = "0x1234567890123456789012345678901234567890"
      setDeployedContract(contractAddress)

      // Store the contract address in localStorage
      localStorage.setItem("deployedContract", contractAddress)
      localStorage.setItem("contractName", formData.name)
      localStorage.setItem("contractSymbol", formData.symbol)
      localStorage.setItem("contractChain", formData.selectedChain.toString())
    } catch (error) {
      console.error("Error deploying contract:", error)
    } finally {
      setIsDeploying(false)
    }
  }

  const handleGoToManage = () => {
    router.push("/dashboard/contract/manage")
  }

  const isFormValid = formData.name && formData.symbol && formData.baseURI

  return (
    <div className="max-w-4xl mx-auto">
      {/* <GasPriceDisplay /> */}

      <Card>
        <CardHeader>
          <CardTitle>Create Smart Contract</CardTitle>
          <CardDescription>Deploy a new Smart Token contract that you will own and manage</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Token Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="My Community Token"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="symbol">Token Symbol</Label>
              <Input
                id="symbol"
                name="symbol"
                placeholder="CSBT"
                value={formData.symbol}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="baseURI">Base URI for Token Metadata</Label>
              <Input
                id="baseURI"
                name="baseURI"
                placeholder="https://example.com/metadata/"
                value={formData.baseURI}
                onChange={handleInputChange}
              />
              <p className="text-sm text-muted-foreground">
                This is the base URL for your token metadata. Individual token metadata will be accessed at{" "}
                {formData.baseURI || "https://example.com/metadata/"}
                {"{tokenId}"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Select Blockchain</Label>
            <RadioGroup
              defaultValue={formData.selectedChain.toString()}
              onValueChange={handleChainSelect}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="flex items-center space-x-2 border rounded-md p-4">
                <RadioGroupItem value={CHAIN_IDS.ETHEREUM.toString()} id="ethereum" />
                <Label htmlFor="ethereum" className="cursor-pointer">
                  Ethereum Mainnet
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-md p-4">
                <RadioGroupItem value={CHAIN_IDS.ARBITRUM.toString()} id="arbitrum" />
                <Label htmlFor="arbitrum" className="cursor-pointer">
                  Arbitrum
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-md p-4">
                <RadioGroupItem value={CHAIN_IDS.OPTIMISM.toString()} id="optimism" />
                <Label htmlFor="optimism" className="cursor-pointer">
                  Optimism
                </Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleDeploy} disabled={!isFormValid || isDeploying} className="w-full">
            {isDeploying ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deploying to {CHAIN_NAMES[formData.selectedChain]}...
              </>
            ) : (
              `Deploy to ${CHAIN_NAMES[formData.selectedChain]}`
            )}
          </Button>
        </CardFooter>
      </Card>

      {deployedContract && (
        <Card className="mt-8 mb-8">
          <CardHeader>
            <CardTitle className="text-green-600">Contract Deployed Successfully!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-2">Your SBT contract has been deployed to {CHAIN_NAMES[formData.selectedChain]}:</p>
            <div className="p-3 bg-secondary rounded-md font-mono break-all">{deployedContract}</div>
            <p className="mt-4">You can now manage your SBT contract using the management tools.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleGoToManage}>
              Go to Contract Management
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}

