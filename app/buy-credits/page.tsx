'use client'
import React, { useContext, useState } from 'react'
import { PayPalButtons } from "@paypal/react-paypal-js/sdk-v5";
import { UserDetailContext } from '../_context/USerDetailContext';
import { db } from '@/config/db';
import { Users } from '@/config/schema';
import { eq } from 'drizzle-orm';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
const BuyCredits = () => {
    const [selectedOption, setSelectedOption] = useState<number>(0);
    const { userDetail, setUserDetail } = useContext<any>(UserDetailContext);
    const router = useRouter();
    const notify = (msg: string) => toast(msg);
    const notifyErr = (msg: string) => toast.error(msg);
    const Options = [
        {
            id: 1,
            price: 1.99,
            credits: 10
        },
        {
            id: 2,
            price: 2.99,
            credits: 30
        },
        {
            id: 3,
            price: 5.99,
            credits: 75
        },
        {
            id: 4,
            price: 9.99,
            credits: 150
        }
    ]

    //update credit after payment successfully! 
    const onPaymentSuccess = async () => {
        const result = await db.update(Users).set({
            credit: Options[selectedOption - 1].credits + userDetail.credit
        }).where(eq(Users.userEmail, userDetail.userEmail));

        if (result) {
            notify("Credit Added!");
            setUserDetail((prev: any) => ({
                ...prev,
                ['credit']: Options[selectedOption - 1].credits + userDetail.credit
            }));
        }

        router.replace('/dashboard');
    }

    return (
        <div className='min-h-screen p-10 md:px-20 lg:px-40 text-center'>
            <h2 className="text-3xl font-bold">Add More Credits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-10 items-center justify-center">
                <div>
                    {Options.map((option, index) => (
                        <div key={index}
                            className={`p-6 my-3 border text-center rounded-lg m-1 text-white cursor-pointer hover:scale-105 transition-all ${selectedOption == option.id ? 'bg-black' : 'bg-blue-500'}`}
                            onClick={() => setSelectedOption(option.id)}>
                            <h2>Get {option.credits} Credits = {option.credits} Story</h2>
                            <h2 className="text-2xl font-bold">${option.price}</h2>
                        </div>
                    ))}
                </div>
                <div>
                    <PayPalButtons style={{ layout: "vertical" }}
                        disabled={!selectedOption || selectedOption == 0}
                        //@ts-ignore
                        onApprove={() => onPaymentSuccess()}
                        onCancel={() => notifyErr('Payment Cancel!')}
                        createOrder={(data, actions) => {
                            const price = Options[selectedOption - 1]?.price ?? 0;
                            return actions.order.create({
                                intent: "CAPTURE", // Thêm nếu bản PayPal SDK mới yêu cầu
                                purchase_units: [
                                    {
                                        amount: {
                                            value: price.toFixed(2),
                                            currency_code: "USD",
                                        },
                                    },
                                ],
                            });
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default BuyCredits