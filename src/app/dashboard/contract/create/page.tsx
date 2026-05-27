import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import type { Metadata } from "next"
import ContractCreator from "./components/contract-creator";
import WalletRequired from "./../components/wallet-required";

export const metadata: Metadata = {
  title: 'Dashboard: Create Contract',
}

export default function CreateContractPage() {
  return (
    <PageContainer scrollable={false}>
      <div className='flex flex-1 flex-col space-y-4 pb-4'>
        <div className='flex items-start justify-between'>
          <Heading
            title='Create Contract'
            description='Deploy a new Smart Token contract that you will own and manage. You will need a connected wallet and some ETH for gas fees.'
          />
        </div>
        <Separator />
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <WalletRequired>
              <ContractCreator />
            </WalletRequired>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

