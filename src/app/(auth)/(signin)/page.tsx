import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { APP_NAME } from '@/constants/data';
import CredentialsSignInForm from './components/credentials-signin-form';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Sign In',
};

const SignInPage = async (props: {
  searchParams: Promise<{
    callbackUrl: string;
  }>;
}) => {
  const { callbackUrl } = await props.searchParams;

  const session = await auth();

  if (session) {
    return redirect(callbackUrl || '/dashboard/overview');
  }

  return (
    <div className='mx-auto w-full min-w-[320px] space-y-6 py-12 max-w-sm'>
      <Link href='/' className='flex-center text-center'>
        <Image
          src='/images/logo/logo.svg'
          width={200}
          height={200}
          alt={`${APP_NAME} logo`}
          priority={true}
          className='mx-auto py-4'
        />
      </Link>

      <Card className="mt-4">
        <CardHeader className='space-y-4'>
          <CardTitle className='text-center'>Sign in to your account</CardTitle>
          <CardDescription className='text-center'>
            Welcome back! Please sign in to continue.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <CredentialsSignInForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default SignInPage;
