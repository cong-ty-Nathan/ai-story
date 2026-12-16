import React from 'react'
import { ClerkProvider } from '@clerk/nextjs'
import Header from '@/components/custom/Header'
import { ToastContainer, toast } from 'react-toastify';
const Provider = ({ children }: { children: React.ReactNode }) => {
    return (
        <ClerkProvider>
            <Header />
            {children}
            <ToastContainer />
        </ClerkProvider>
    )
}

export default Provider