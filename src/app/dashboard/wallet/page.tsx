import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import type { Metadata } from "next"
import WalletConnect from "./components/wallet-connect"

export const metadata: Metadata = {
  title: 'Dashboard: Wallet Manager',
}

export default function WalletPage() {
  return (
    <PageContainer scrollable={false}>
      <div className='flex flex-1 flex-col space-y-4'>
        <div className='flex items-start justify-between'>
          <Heading
            title='Wallet Manager'
            description='Connect your Ethereum wallet to create and manage Smart Token contracts.'
          />
        </div>
        <Separator />
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto">
            <WalletConnect />
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
