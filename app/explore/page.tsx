"use client"
import { db } from '@/config/db'
import { StoryData } from '@/config/schema'
import { desc } from 'drizzle-orm'
import React, { useEffect, useState } from 'react'
import { StoryItemType } from '../dashboard/_components/UserStoryList'
import StoryItemCard from '../dashboard/_components/StoryItemCard'
import { Button } from '@/components/ui/button'

const Explore = () => {
    const [offset, setOffset] = useState(0);
    const [storyList, setStoryList] = useState<StoryItemType[]>([]);
    const [hideLoadMore, setHideLoadMore] = useState(false);

    useEffect(() => {
        GetAllStories(0);
    }, [])

    const GetAllStories = async (offset: number) => {

        setOffset(offset);
        const result: any = await db.select().from(StoryData)
            .orderBy(desc(StoryData.id))
            .limit(2)
            .offset(offset)

        if (result.length == 0) {
            setHideLoadMore(true);
        }

        if (result && offset == 0) {
            setStoryList(result);
            setHideLoadMore(false);
        } else {
            setHideLoadMore(false);
            setStoryList((prev) => [...prev, ...result]);

        }
    }

    return (
        <div className="min-h-screen p-10 md:px-20 lg:px-40">
            <h2 className="font-bold text-4xl text-primary text-center">
                Explore More
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 mt-10'>
                {storyList.length > 0 && storyList.map((item: StoryItemType, index: number) => (
                    <div key={index}>
                        <StoryItemCard story={item} />
                    </div>
                ))}
            </div>
            <div className="text-center mt-14">
                {!hideLoadMore && <Button onClick={() => GetAllStories(offset + 2)}>Load More</Button>}

            </div>
        </div>
    )
}

export default Explore