import React from 'react'

const StoryPages = ({ storyChapter }: any) => {
    return (
        <div>
            <h2 className='text-2xl fontbold text-primary'>{storyChapter.title}</h2>
            <p className='text-xl p-10 mt-3 border rounded-2xl bg-slate-100'>{storyChapter.story}</p>
        </div>
    )
}

export default StoryPages