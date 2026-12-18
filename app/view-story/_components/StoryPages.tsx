import React from 'react'
import { IoPlayCircleSharp } from "react-icons/io5";
const StoryPages = ({ storyChapter }: any) => {
    const playSpeech = (text: string) => {
        const synth = window?.speechSynthesis;
        const textToSpeech = new SpeechSynthesisUtterance(text);
        synth.speak(textToSpeech);
    }
    return (
        <div>
            <h2 className='text-2xl fontbold text-primary flex justify-between'>{storyChapter.title}
                <span className="text-3xl cursor-pointer" onClick={() => playSpeech(storyChapter.story)}><IoPlayCircleSharp /></span>
            </h2>
            <p className='text-xl p-10 mt-3 border rounded-2xl bg-slate-100'>{storyChapter.story}</p>
        </div>
    )
}

export default StoryPages