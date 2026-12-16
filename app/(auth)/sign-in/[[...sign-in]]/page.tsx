import { SignIn } from '@clerk/nextjs'
import Image from 'next/image'
import { Suspense } from 'react'


export default function Page() {
    return (
        <Suspense>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div>
                    <Image src={'/login.png'} width={700} height={100} className='w-full' alt='login' />
                </div>
                <div className='h-screen flex justify-center items-center order-first md:order-last'>
                    <SignIn />
                </div>
            </div>
        </Suspense>
    )
}