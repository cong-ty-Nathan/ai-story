import React from 'react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link'
type StoryItemType = {
    story: {
        id: number,
        storyType: string,
        ageGroup: string,
        coverImage: string,
        imageStyle: string,
        userEmail: string,
        userImage: string,
        userName: string,
        output: [] | any,
        storyId: string,
        storySubject: string
    }
}
const StoryItemCard = ({ story }: StoryItemType) => {
    const output = JSON.parse(story.output);
    return (
        <Link href={'/view-story/' + story.storyId}>
            <Card className="relative mx-auto w-full max-w-sm pt-0 hover:scale-105 transition-all">
                <div className="absolute inset-0 z-30 aspect-video " />
                <Image
                    src={story.coverImage}
                    alt="Event cover"
                    className="relative z-20 aspect-video w-full object-cover brightness-60 dark:brightness-40"
                    width={100}
                    height={100}
                />
                <CardHeader>
                    <CardTitle>{output.book_title}</CardTitle>

                </CardHeader>
                <CardFooter>
                    <Button className="w-full">Read More</Button>
                </CardFooter>
            </Card>
        </Link>
    )
}

export default StoryItemCard