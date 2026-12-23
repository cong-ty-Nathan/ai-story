'use client';

import React, { useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import BookCoverPage from './BookCoverPage';
import StoryPages from './StoryPages';
import LastPage from './LastPage';
import { FaArrowCircleRight, FaArrowCircleLeft } from "react-icons/fa";


export default function StoryBookClient({ story }) {
    const [count, setCount] = useState(0);
    const bookRef = useRef();
    const output = useMemo(() => {
        if (!story?.output) return { book_title: '', chapters: [] };

        if (typeof story.output === 'string') {
            try {
                return JSON.parse(story.output);
            } catch {
                return { book_title: '', chapters: [] };
            }
        }

        return story.output;
    }, [story.output]);

    const chapters = Array.isArray(output?.chapters) ? output.chapters : [];

    return (
        <div className="min-h-screen overflow-x-hidden px-4 py-8 sm:px-8 lg:px-16">
            <h2 className="mx-auto max-w-5xl rounded-2xl bg-primary px-5 py-6 text-center text-2xl font-bold text-primary-foreground shadow-sm sm:px-10 sm:py-8 sm:text-4xl">
                {output?.book_title ?? ''}
            </h2>


            <div className="relative mx-auto mt-8 w-full max-w-[1000px]">

                <HTMLFlipBook ref={bookRef} useMouseEvents={false} showCover={true} className="mx-auto" width={500} height={500} minWidth={280} maxWidth={500} minHeight={400} maxHeight={500} size='stretch' mobileScrollSupport={false}>
                    <div>
                        <BookCoverPage imageUrl={story.coverImage} />
                    </div>

                    {chapters.map((chapter, index) => (
                        <div key={index} className="box-border h-full min-h-0 overflow-hidden border border-border bg-card p-5 sm:p-7">
                            <StoryPages storyChapter={chapter} />
                        </div>
                    ))}

                    <div>
                        <LastPage />
                    </div>
                </HTMLFlipBook>
                {count !== 0 && <button type="button" aria-label="Previous page" className="absolute left-1 top-1/2 -translate-y-1/2 text-[32px] text-primary drop-shadow sm:-left-3 sm:text-[40px]" onClick={() => {
                    bookRef.current.pageFlip().flipPrev();
                    setCount(count - 1)
                }}>
                    <FaArrowCircleLeft />
                </button>}
                {count != (chapters.length - 1) && <button type="button" aria-label="Next page" className="absolute right-1 top-1/2 -translate-y-1/2 text-[32px] text-primary drop-shadow sm:-right-3 sm:text-[40px]" onClick={() => {
                    bookRef.current.pageFlip().flipNext();
                    setCount(count + 1)
                }}>
                    <FaArrowCircleRight />
                </button>}
            </div>
        </div>
    );
}