import React, { Suspense } from 'react';
import { db } from '@/config/db';
import { StoryData } from '@/config/schema';
import { eq } from 'drizzle-orm';
import StoryBookClient from '../_components/StoryBookClient';


type ViewStoryProps = {
    params: Promise<{ id: string }>;
};

async function StoryLoader({ params }: ViewStoryProps) {
    const { id } = await params;

    if (!id) {
        return <div className="p-10 text-center">Không tìm thấy truyện.</div>;
    }

    const result = await db
        .select()
        .from(StoryData)
        .where(eq(StoryData.storyId, id));

    const story = result[0] ?? null;

    if (!story) {
        return <div className="p-10 text-center">Không tìm thấy truyện.</div>;
    }

    return <StoryBookClient story={story} />;
}

export default function ViewStoryPage({ params }: ViewStoryProps) {
    return (
        <Suspense fallback={<div className="p-10 text-center">Đang tải truyện...</div>}>
            <StoryLoader params={params} />
        </Suspense>
    );
}