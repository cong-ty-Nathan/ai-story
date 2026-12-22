'use client';
import Image from 'next/image';
import React, { useState } from 'react'
import { optionType } from './StoryType';

const AgeGroup = ({ userSelection }: { userSelection: any }) => {
    const [selectedOptions, setSelectedOptions] = useState<string>("");
    const AgeGroupList = [
        {
            label: "02 Years",
            imageUrl: "/02Years.png",
            isFree: true
        },
        {
            label: "3 - 5 Years",
            imageUrl: "/35Years.png",
            isFree: true
        },
        {
            label: "5 - 8 Years",
            imageUrl: "/58Years.png",
            isFree: true
        },
        {
            label: "13 - 18 Years",
            imageUrl: "/58Years.png",
            isFree: true
        },
        {
            label: "20 - 40 Years",
            imageUrl: "/58Years.png",
            isFree: true
        }
    ]

    const onUserSelect = (item: optionType) => {
        setSelectedOptions(item.label);
        userSelection({
            fieldName: "agegroup",
            fieldValue: item.label
        });
    }
    return (
        <div>
            <h2 className="font-extrabold text-xl text-primary">3.Age Group</h2>
            <div className="grid grid-cols-3 gap-5 mt-3">
                {AgeGroupList.map((item: optionType, index) => (
                    <div key={index} onClick={() => onUserSelect(item)} className={`${selectedOptions == item.label ? 'grayscale-0 border-2 border-primary rounded-3xl' : 'grayscale'} relative border border-primary rounded-3xl grayscale p-4`}>
                        <h2 className='font-semibold absolute bottom-5 text-white text-center w-full text-xl'>{item.label}</h2>
                        <Image src={item.imageUrl} alt={item.label} width={300} height={500} className='object-cover rounded-3xl h-[260px]' />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AgeGroup