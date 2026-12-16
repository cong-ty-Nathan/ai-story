import React from 'react'
import { Field, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

const CreateStoryInput = ({ userSelection }: any) => {
    return (

        <Field data-disabled>
            <FieldLabel className='font-extrabold text-xl text-primary' htmlFor="subject-story">1.Subject Of Story</FieldLabel>
            <Textarea
                id="subject-story"
                onChange={(e) => userSelection({
                    fieldName: 'storyInput',
                    fieldValue: e.target.value
                })}
                placeholder="Type your subject for your story you want create."
                className='max-w-[260px] h-[260px] bg-white mt-3 max-w-lg text-2xl'
            />
        </Field>

    )
}

export default CreateStoryInput