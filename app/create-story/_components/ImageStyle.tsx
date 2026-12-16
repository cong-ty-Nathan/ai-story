'use client';
import Image from 'next/image';
import React, { useState } from 'react'
import { optionType } from './StoryType';

const ImageStyle = ({ userSelection }: { userSelection: any }) => {
    const [selectedOptions, setSelectedOptions] = useState<string>("");
    const ImageStyleList = [
        {
            label: "3D",
            imageUrl: "/3D.png",
            isFree: true
        },
        {
            label: "Paper Cut",
            imageUrl: "/paperCut.png",
            isFree: true
        },
        {
            label: "Pixel",
            imageUrl: "/pixel.png",
            isFree: true
        },
        {
            label: "Water Color",
            imageUrl: "/watercolor.png",
            isFree: true
        }
    ]
    const onUserSelect = (item: optionType) => {
        setSelectedOptions(item.label);
        userSelection({
            fieldName: "imagestyle",
            fieldValue: item.label
        });
    }
    return (
        <div>
            <h2 className="font-extrabold text-xl text-primary">4.Image Style</h2>
            <div className="grid grid-cols-3 gap-5 mt-3">
                {ImageStyleList.map((item: optionType, index) => (
                    <div key={index} onClick={() => onUserSelect(item)} className={`${selectedOptions == item.label ? 'grayscale-0 border-2 border-primary rounded-3xl' : 'grayscale'} relative border border-primary rounded-3xl grayscale p-4`}>
                        <h2 className='font-semibold absolute bottom-5 text-white text-center w-full text-xl'>{item.label}</h2>
                        <Image src={item.imageUrl} alt={item.label} width={300} height={500} className='object-cover rounded-3xl h-[120px]' />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ImageStyle