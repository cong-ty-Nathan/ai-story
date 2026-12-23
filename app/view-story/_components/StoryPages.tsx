import React from 'react'
import { IoPlayCircleSharp } from "react-icons/io5";

type StoryChapter = {
    title: string;
    story: string;
};

const StoryPages = ({ storyChapter }: { storyChapter: StoryChapter }) => {
    const playSpeech = (text: string) => {
        const synth = window?.speechSynthesis;
        const textToSpeech = new SpeechSynthesisUtterance(text);
        synth.speak(textToSpeech);
    }
    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="mb-3 flex shrink-0 items-start justify-between gap-3">
                <h2 className='min-w-0 break-words text-xl font-bold text-primary sm:text-2xl'>{storyChapter.title}</h2>
                <button
                    type="button"
                    className="shrink-0 text-3xl text-primary transition hover:text-primary/75"
                    aria-label={`Read ${storyChapter.title} aloud`}
                    onClick={() => playSpeech(storyChapter.story)}
                >
                    <IoPlayCircleSharp />
                </button>
            </div>
            <p className='min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words rounded-2xl border border-border/70 bg-[#f6f2f7] p-5 text-base leading-relaxed text-foreground sm:p-6 sm:text-lg'>
                {storyChapter.story}
            </p>
        </div>
    )
}

export default StoryPages