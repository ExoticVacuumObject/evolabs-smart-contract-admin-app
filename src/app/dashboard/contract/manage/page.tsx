import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import type { Metadata } from "next"
import ContractManager from "./components/contract-manager";
import WalletRequired from "./../components/wallet-required";

export const metadata: Metadata = {
  title: "Dashboard: Manage Contract",
}

export default function ManagePage() {
  return (
    <PageContainer scrollable={false}>
      <div className='flex flex-1 flex-col space-y-4'>
        <div className='flex items-start justify-between'>
          <Heading
            title='Manage Contract'
            description=' Manage your Smart Token contract, including admin settings, whitelist, and blacklist.'
          />
        </div>
        <Separator />
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <WalletRequired>
              <ContractManager />
            </WalletRequired>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

