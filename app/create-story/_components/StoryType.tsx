'use client';
import Image from 'next/image';
import React, { useState } from 'react'

export interface optionType {
    label: string,
    imageUrl: string,
    isFree: boolean

}
const StoryType = ({ userSelection }: { userSelection: any }) => {
    const [selectedOptions, setSelectedOptions] = useState<string>("");
    const storyTypeList = [
        {
            label: "Story Book",
            imageUrl: "/story.png",
            isFree: true
        },
        {
            label: "Bed Story",
            imageUrl: "/bedstory.png",
            isFree: true
        },
        {
            label: "Educational",
            imageUrl: "/educational.png",
            isFree: true
        }
    ];

    const onUserSelect = (item: optionType) => {
        setSelectedOptions(item.label);
        userSelection({
            fieldName: "storytype",
            fieldValue: item.label
        });
    }
    return (
        <div>
            <h2 className="font-extrabold text-xl text-primary">2.Story Type</h2>
            <div className="grid grid-cols-3 gap-5 mt-3">
                {storyTypeList.map((item: optionType, index) => (
                    <div key={index} onClick={() => onUserSelect(item)} className={`${selectedOptions == item.label ? 'grayscale-0 border-2 border-primary rounded-3xl' : 'grayscale'} relative border border-primary rounded-3xl grayscale p-4`}>
                        <h2 className='font-semibold absolute bottom-5 text-white text-center w-full text-xl'>{item.label}</h2>
                        <Image src={item.imageUrl} alt={item.label} width={300} height={500} className='object-cover rounded-3xl h-[260px]' />
                    </div>
                ))}
            </div>
        </div >
    )
}

export default StoryType