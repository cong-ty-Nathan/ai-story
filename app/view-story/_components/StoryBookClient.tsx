'use client';

import React, { useMemo } from 'react';
import HTMLFlipBook from 'react-pageflip';
import BookCoverPage from './BookCoverPage';
import StoryPages from './StoryPages';
import LastPage from './LastPage';



export default function StoryBookClient({ story }: any) {
    const output = useMemo(() => {
        if (!story?.output) return { book_title: '', chapters: [] as any[] };

        if (typeof story.output === 'string') {
            try {
                return JSON.parse(story.output);
            } catch {
                return { book_title: '', chapters: [] as any[] };
            }
        }

        return story.output;
    }, [story?.output]);

    const chapters = Array.isArray(output?.chapters) ? output.chapters : [];

    return (
        <div className="p-10 md:px-20 lg:px-40 overflow-hidden">
            <h2 className="font-bold text-4xl text-center p-10 bg-primary text-white">
                {output?.book_title ?? ''}
            </h2>

            <div className="mt-10 w-full flex justify-center py-2 overflow-hidden">
                {/* @ts-ignore */}
                <HTMLFlipBook showCover={true} className="mt-10 mx-auto" width={500} height={500}>
                    <div>
                        <BookCoverPage imageUrl={story.coverImage} />
                    </div>

                    {chapters.map((chapter: any, index: any) => (
                        <div key={index} className="bg-white p-10 border">
                            <StoryPages storyChapter={chapter} />
                        </div>
                    ))}

                    <div>
                        <LastPage />
                    </div>
                </HTMLFlipBook>
            </div>
        </div>
    );
}