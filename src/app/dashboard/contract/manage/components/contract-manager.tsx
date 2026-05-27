"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { CHAIN_NAMES } from "@/constants/data";
import { formatAddress } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function ContractManager() {
  const [walletAddress, setWalletAddress] = useState("")
  const [contractAddress, setContractAddress] = useState("")
  const [contractName, setContractName] = useState("")
  const [contractSymbol, setContractSymbol] = useState("")
  const [contractChain, setContractChain] = useState<number | null>(null)
  const [isContractConnected, setIsContractConnected] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Admin state
  const [admins, setAdmins] = useState<string[]>([])
  const [newAdmin, setNewAdmin] = useState("")

  // Whitelist state
  const [isWhitelistEnabled, setIsWhitelistEnabled] = useState(false)
  const [whitelist, setWhitelist] = useState<string[]>([])
  const [newWhitelistAddress, setNewWhitelistAddress] = useState("")
  const [batchWhitelistAddresses, setBatchWhitelistAddresses] = useState("")

  // Blacklist state
  const [blacklist, setBlacklist] = useState<string[]>([])
  const [newBlacklistAddress, setNewBlacklistAddress] = useState("")
  const [batchBlacklistAddresses, setBatchBlacklistAddresses] = useState("")

  // Minting state
  const [recipientAddress, setRecipientAddress] = useState("")
  const [batchRecipients, setBatchRecipients] = useState("")

  useEffect(() => {
    // Get wallet address from localStorage
    const address = localStorage.getItem("evolabs_cp_wallet_address")
    if (address) {
      setWalletAddress(address)
    }

    // Check if there's a deployed contract in localStorage
    const deployedContract = localStorage.getItem("deployedContract")
    const name = localStorage.getItem("contractName")
    const symbol = localStorage.getItem("contractSymbol")
    const chain = localStorage.getItem("contractChain")

    if (deployedContract) {
      setContractAddress(deployedContract)
      if (name) setContractName(name)
      if (symbol) setContractSymbol(symbol)
      if (chain) setContractChain(Number.parseInt(chain))
    }
  }, [])

  const connectToContract = async () => {
    if (!contractAddress) return

    setIsLoading(true)

    try {
      // In a real application, you would connect to the contract here
      // For this example, we'll simulate the connection
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate loading contract data
      setAdmins([walletAddress, "0x1234567890123456789012345678901234567890"])
      setWhitelist(["0xabcdef1234567890abcdef1234567890abcdef12"])
      setBlacklist([])
      setIsWhitelistEnabled(true)

      // Save contract address to localStorage
      localStorage.setItem("deployedContract", contractAddress)

      setIsContractConnected(true)
    } catch (error) {
      console.error("Error connecting to contract:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addAdmin = async () => {
    if (!newAdmin) return

    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setAdmins((prev) => [...prev, newAdmin])
      setNewAdmin("")
    } catch (error) {
      console.error("Error adding admin:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const removeAdmin = async (adminToRemove: string) => {
    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setAdmins((prev) => prev.filter((admin) => admin !== adminToRemove))
    } catch (error) {
      console.error("Error removing admin:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleWhitelist = async () => {
    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setIsWhitelistEnabled((prev) => !prev)
    } catch (error) {
      console.error("Error toggling whitelist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addToWhitelist = async () => {
    if (!newWhitelistAddress) return

    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setWhitelist((prev) => [...prev, newWhitelistAddress])
      setNewWhitelistAddress("")
    } catch (error) {
      console.error("Error adding to whitelist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const removeFromWhitelist = async (addressToRemove: string) => {
    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setWhitelist((prev) => prev.filter((address) => address !== addressToRemove))
    } catch (error) {
      console.error("Error removing from whitelist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addBatchToWhitelist = async () => {
    if (!batchWhitelistAddresses) return

    setIsLoading(true)

    try {
      // Parse addresses (comma or newline separated)
      const addresses = batchWhitelistAddresses
        .split(/[\n,]/)
        .map((addr) => addr.trim())
        .filter((addr) => addr.length > 0)

      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setWhitelist((prev) => [...prev, ...addresses])
      setBatchWhitelistAddresses("")
    } catch (error) {
      console.error("Error adding batch to whitelist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addToBlacklist = async () => {
    if (!newBlacklistAddress) return

    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Remove from whitelist if present
      setWhitelist((prev) => prev.filter((address) => address !== newBlacklistAddress))

      // Add to blacklist
      setBlacklist((prev) => [...prev, newBlacklistAddress])
      setNewBlacklistAddress("")
    } catch (error) {
      console.error("Error adding to blacklist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const removeFromBlacklist = async (addressToRemove: string) => {
    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setBlacklist((prev) => prev.filter((address) => address !== addressToRemove))
    } catch (error) {
      console.error("Error removing from blacklist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addBatchToBlacklist = async () => {
    if (!batchBlacklistAddresses) return

    setIsLoading(true)

    try {
      // Parse addresses (comma or newline separated)
      const addresses = batchBlacklistAddresses
        .split(/[\n,]/)
        .map((addr) => addr.trim())
        .filter((addr) => addr.length > 0)

      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Remove from whitelist if present
      setWhitelist((prev) => prev.filter((address) => !addresses.includes(address)))

      // Add to blacklist
      setBlacklist((prev) => [...prev, ...addresses])
      setBatchBlacklistAddresses("")
    } catch (error) {
      console.error("Error adding batch to blacklist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const mintToken = async () => {
    if (!recipientAddress) return

    setIsLoading(true)

    try {
      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Reset form
      setRecipientAddress("")

      // Show success message (in a real app)
    } catch (error) {
      console.error("Error minting token:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const batchMintTokens = async () => {
    if (!batchRecipients) return

    setIsLoading(true)

    try {
      // Parse addresses (comma or newline separated)
      const addresses = batchRecipients
        .split(/[\n,]/)
        .map((addr) => addr.trim())
        .filter((addr) => addr.length > 0)

      // In a real application, you would call the contract method here
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Reset form
      setBatchRecipients("")

      // Show success message (in a real app)
    } catch (error) {
      console.error("Error batch minting tokens:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateNew = () => {
    router.push("/dashboard/contract/create")
  }

  return (
    <div className="max-w-4xl mx-auto">
      {!isContractConnected ? (
        <Card>
          <CardHeader>
            <CardTitle>Connect to Your Contract</CardTitle>
            <CardDescription>Enter the address of your SBT contract to manage it</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {contractAddress ? (
              <div className="p-4 bg-muted rounded-lg mb-4">
                <h3 className="font-medium mb-2">Previously Deployed Contract</h3>
                <p className="font-mono text-sm mb-1">{contractAddress}</p>
                {contractName && contractChain && (
                  <p className="text-sm text-muted-foreground">
                    {contractName} ({contractSymbol}) on {CHAIN_NAMES[contractChain]}
                  </p>
                )}
              </div>
            ) : (
              <div className="p-4 bg-muted rounded-lg mb-4">
                <p className="text-sm text-muted-foreground">
                  No previously deployed contracts found. You can create a new contract or connect to an existing one.
                </p>
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="contractAddress">Contract Address</Label>
              <Input
                id="contractAddress"
                placeholder="0x..."
                value={contractAddress}
                onChange={(e) => setContractAddress(e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <Button onClick={connectToContract} disabled={!contractAddress || isLoading} className="flex-1">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Connect to Contract"
                )}
              </Button>

              <Button variant="outline" onClick={handleCreateNew} className="flex-1">
                Create New Contract
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="admin" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="admin">Admin</TabsTrigger>
            <TabsTrigger value="whitelist">Whitelist</TabsTrigger>
            <TabsTrigger value="blacklist">Blacklist</TabsTrigger>
            <TabsTrigger value="mint">Mint Tokens</TabsTrigger>
          </TabsList>

          <TabsContent value="admin" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Admin Management</CardTitle>
                <CardDescription>Add or remove admin wallets that can manage this contract</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="newAdmin">Add New Admin</Label>
                    <div className="flex gap-2">
                      <Input
                        id="newAdmin"
                        placeholder="0x..."
                        value={newAdmin}
                        onChange={(e) => setNewAdmin(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={addAdmin} disabled={!newAdmin || isLoading}>
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2">Current Admins</h3>
                    <div className="space-y-2">
                      {admins.map((admin) => (
                        <div key={admin} className="flex items-center justify-between p-3 bg-secondary rounded-md">
                          <span className="font-mono text-sm">{formatAddress(admin)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeAdmin(admin)}
                            disabled={admin === walletAddress || isLoading}
                          >
                            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="whitelist" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Whitelist Management</CardTitle>
                <CardDescription>Manage addresses that are allowed to receive tokens</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="whitelist-toggle"
                    checked={isWhitelistEnabled}
                    onCheckedChange={toggleWhitelist}
                    disabled={isLoading}
                  />
                  <Label htmlFor="whitelist-toggle">
                    {isWhitelistEnabled ? "Whitelist Enabled" : "Whitelist Disabled"}
                  </Label>
                </div>

                {isWhitelistEnabled && (
                  <>
                    <div className="grid gap-2">
                      <Label htmlFor="newWhitelistAddress">Add Address to Whitelist</Label>
                      <div className="flex gap-2">
                        <Input
                          id="newWhitelistAddress"
                          placeholder="0x..."
                          value={newWhitelistAddress}
                          onChange={(e) => setNewWhitelistAddress(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={addToWhitelist} disabled={!newWhitelistAddress || isLoading}>
                          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="batchWhitelistAddresses">Batch Add Addresses</Label>
                      <Textarea
                        id="batchWhitelistAddresses"
                        placeholder="Enter addresses separated by commas or new lines"
                        value={batchWhitelistAddresses}
                        onChange={(e) => setBatchWhitelistAddresses(e.target.value)}
                        rows={4}
                      />
                      <Button
                        onClick={addBatchToWhitelist}
                        disabled={!batchWhitelistAddresses || isLoading}
                        className="mt-2"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          "Add Batch to Whitelist"
                        )}
                      </Button>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium mb-2">Whitelisted Addresses ({whitelist.length})</h3>
                      <div className="max-h-60 overflow-y-auto space-y-2">
                        {whitelist.length === 0 ? (
                          <p className="text-sm text-muted-foreground">No addresses in whitelist</p>
                        ) : (
                          whitelist.map((address) => (
                            <div
                              key={address}
                              className="flex items-center justify-between p-3 bg-secondary rounded-md"
                            >
                              <span className="font-mono text-sm">{formatAddress(address)}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromWhitelist(address)}
                                disabled={isLoading}
                              >
                                {isLoading ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="blacklist" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Blacklist Management</CardTitle>
                <CardDescription>Manage addresses that are blocked from interacting with the contract</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="newBlacklistAddress">Add Address to Blacklist</Label>
                  <div className="flex gap-2">
                    <Input
                      id="newBlacklistAddress"
                      placeholder="0x..."
                      value={newBlacklistAddress}
                      onChange={(e) => setNewBlacklistAddress(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={addToBlacklist} disabled={!newBlacklistAddress || isLoading}>
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="batchBlacklistAddresses">Batch Add Addresses</Label>
                  <Textarea
                    id="batchBlacklistAddresses"
                    placeholder="Enter addresses separated by commas or new lines"
                    value={batchBlacklistAddresses}
                    onChange={(e) => setBatchBlacklistAddresses(e.target.value)}
                    rows={4}
                  />
                  <Button
                    onClick={addBatchToBlacklist}
                    disabled={!batchBlacklistAddresses || isLoading}
                    className="mt-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Add Batch to Blacklist"
                    )}
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Blacklisted Addresses ({blacklist.length})</h3>
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {blacklist.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No addresses in blacklist</p>
                    ) : (
                      blacklist.map((address) => (
                        <div key={address} className="flex items-center justify-between p-3 bg-secondary rounded-md">
                          <span className="font-mono text-sm">{formatAddress(address)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromBlacklist(address)}
                            disabled={isLoading}
                          >
                            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mint" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Mint Tokens</CardTitle>
                <CardDescription>Mint non-transferable tokens to recipients</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="recipientAddress">Recipient Address</Label>
                  <div className="flex gap-2">
                    <Input
                      id="recipientAddress"
                      placeholder="0x..."
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={mintToken} disabled={!recipientAddress || isLoading}>
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Mint"}
                    </Button>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="batchRecipients">Batch Mint</Label>
                  <Textarea
                    id="batchRecipients"
                    placeholder="Enter recipient addresses separated by commas or new lines"
                    value={batchRecipients}
                    onChange={(e) => setBatchRecipients(e.target.value)}
                    rows={4}
                  />
                  <Button onClick={batchMintTokens} disabled={!batchRecipients || isLoading} className="mt-2">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Batch Mint Tokens"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

