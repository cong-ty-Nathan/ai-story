'use client';

import React, { Suspense, use, useEffect, useState } from 'react';
import { db } from '@/config/db';
import { StoryData } from '@/config/schema';
import { eq } from 'drizzle-orm';
import HTMLFlipBook from 'react-pageflip';
import BookCoverPage from '../_components/BookCoverPage';
import StoryPages from '../_components/StoryPages';
import LastPage from '../_components/LastPage';

type ViewStoryProps = {
    params: Promise<{ id: string }>;
};

const ViewStoryContent = ({ params }: ViewStoryProps) => {
    const { id } = use(params);
    const [story, setStory] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const getStory = async () => {
            setLoading(true);
            try {
                const result = await db
                    .select()
                    .from(StoryData)
                    .where(eq(StoryData.storyId, id));
                setStory(result[0] ?? null);
            } finally {
                setLoading(false);
            }
        };

        getStory();
    }, [id]);

    if (loading) {
        return <div className="p-10 text-center">Đang tải truyện...</div>;
    }

    if (!story) {
        return <div className="p-10 text-center">Không tìm thấy truyện.</div>;
    }

    const output = JSON.parse(story.output);

    return (
        <div className="p-10 md:px-20 lg:px-40">
            <h2 className="font-bold text-4xl text-center p-10 bg-primary text-white">
                {output.book_title ?? ''}
            </h2>
            {/* @ts-ignore */}
            <HTMLFlipBook showCover={true} className="mt-10" width={500} height={500}>
                <div>
                    <BookCoverPage imageUrl={story.coverImage} />

                </div>
                {
                    [...Array(output.chapters.length)].map((item, index) => (
                        <div key={index} className="bg-white p-10 border">
                            <StoryPages storyChapter={output.chapters[index]} />
                        </div>
                    ))
                }

                <div>
                    <LastPage />
                </div>
            </HTMLFlipBook>
        </div>
    );
};

const ViewStory = ({ params }: ViewStoryProps) => (
    <Suspense fallback={<div className="p-10 text-center">Đang tải truyện...</div>}>
        <ViewStoryContent params={params} />
    </Suspense>
);

export default ViewStory;