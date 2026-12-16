import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import Image from 'next/image';
const CustomLoader = ({ isLoading }: any) => {

    return (
        <div>
            {isLoading && <Dialog open={true}>
                <DialogContent>
                    <DialogHeader >
                        <DialogTitle className='flex justify-center'>
                            <Image alt="loader" src={'/magic-hat.gif'} width={300} height={300} className='w-[200px] h-[200px]' />
                        </DialogTitle>
                        <DialogDescription className='flex justify-center'>
                            Please wait... Story Generating...
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>}
        </div>
    )
}

export default CustomLoader