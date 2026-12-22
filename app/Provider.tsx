"use client"
import React, { useEffect, useState } from 'react'

import Header from '@/components/custom/Header'
import { ToastContainer, toast } from 'react-toastify';
import { useUser } from '@clerk/nextjs';
import { db } from '@/config/db';
import { Users } from '@/config/schema';
import { eq } from 'drizzle-orm';
import { UserDetailContext } from './_context/USerDetailContext';
import {
    PayPalScriptProvider,
} from "@paypal/react-paypal-js/sdk-v5";
const Provider = ({ children }: { children: React.ReactNode }) => {
    const [userDetail, setUserDetail] = useState<any>();
    const { user } = useUser();

    useEffect(() => {
        user && saveUserIfNotExist();
    }, [user])

    const saveUserIfNotExist = async () => {
        //check if user exist
        const userResp = await db.select().from(Users)
            .where(eq(Users.userEmail, user?.primaryEmailAddress?.emailAddress ?? ""));
        //if user not exist => insert new user
        if (!userResp[0]) {
            const result = await db.insert(Users).values({
                userEmail: user?.primaryEmailAddress?.emailAddress,
                userName: user?.fullName,
                userImage: user?.imageUrl
            }).returning({
                userEmail: Users.userEmail,
                userName: Users.userName,
                userImage: Users.userImage,
                credit: Users.credit
            });
            setUserDetail(result[0]);
        } else {
            setUserDetail(userResp[0])
        }
    }

    return (
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ?? "" }}>
                <Header />
                {children}
                <ToastContainer />
            </PayPalScriptProvider>
        </UserDetailContext.Provider>

    )
}

export default Provider