'use client';

import React, { useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import BookCoverPage from './BookCoverPage';
import StoryPages from './StoryPages';
import LastPage from './LastPage';
import { Button } from '@/components/ui/button';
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
    }, [story?.output]);

    const chapters = Array.isArray(output?.chapters) ? output.chapters : [];

    return (
        <div className="p-10 md:px-20 lg:px-40 overflow-hidden">
            <h2 className="font-bold text-4xl text-center p-10 bg-primary text-white">
                {output?.book_title ?? ''}
            </h2>

            
                <div className="ralative">

                    <HTMLFlipBook ref={bookRef} useMouseEvents={false} showCover={true} className="mt-10 mx-auto" width={500} height={500}>
                        <div>
                            <BookCoverPage imageUrl={story.coverImage} />
                        </div>

                        {chapters.map((chapter, index) => (
                            <div key={index} className="bg-white p-10 border">
                                <StoryPages storyChapter={chapter} />
                            </div>
                        ))}

                        <div>
                            <LastPage />
                        </div>
                    </HTMLFlipBook>
                    {count !== 0 && <div className="absolute left-20 top-[500px]" onClick={() => {
                        bookRef.current.pageFlip().flipPrev();
                        setCount(count - 1)
                    }}>
                        <FaArrowCircleLeft className='text-[40px] text-primary cursor-pointer' />
                    </div>}
                    {count != (chapters.length - 1) && <div className="absolute right-20 top-[500px]" onClick={() => {
                        bookRef.current.pageFlip().flipNext();
                        setCount(count + 1)
                    }}>
                        <FaArrowCircleRight className='text-[40px] text-primary cursor-pointer' />
                    </div>}
                </div>
                {/* @ts-ignore */}

        </div>
    );
}