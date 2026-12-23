'use client'
import React, { useContext, useState } from 'react'
import CreateStoryInput from './_components/CreateStoryInput'
import StoryType from './_components/StoryType'
import AgeGroup from './_components/AgeGroup'
import ImageStyle from './_components/ImageStyle'
import { Button } from '@/components/ui/button'
import { ai } from '@/config/GeiminiAI'
import { model, config } from '@/config/GeiminiAI'
import { v4 as uuidv4 } from 'uuid';
import { db } from '@/config/db'
import { StoryData, Users } from '@/config/schema'
import CustomLoader from '@/components/custom/CustomLoader'
import axios from 'axios';
import { useUser } from '@clerk/nextjs'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { UserDetailContext } from '../_context/USerDetailContext'
import { eq } from 'drizzle-orm'

export interface fieldData {
    fieldName: string,
    fieldValue: string
}
export interface formDataType {
    storyInput: string,
    storytype: string,
    agegroup: string,
    imagestyle: string
}

const CREATE_STORY_PROMPT = process.env.NEXT_PUBLIC_CREATE_STORY_PROMPT;
const CreateStory = (data: fieldData) => {
    const notify = (msg: string) => toast(msg);
    const notifyErr = (msg: string) => toast.error(msg);
    const { userDetail, setUserDetail } = useContext(UserDetailContext);

    const [formData, setFormData] = useState<formDataType>();
    const [loading, setLoading] = useState<boolean>(false);
    const { user } = useUser();
    const router = useRouter();
    //add data to form for generate story
    const onHandleUserSelection = (data: fieldData) => {
        setFormData((prev: any) => (
            { ...prev, [data.fieldName]: data.fieldValue }
        ));
        console.log(formData);
    }

    const generateStory = async () => {
        if(userDetail.credit <= 0) {
            notifyErr("You don't have enought credit!");
            return;
        }
        setLoading(true);
        const FINAL_PROMPT = CREATE_STORY_PROMPT?.replace('{ageGroup}', formData?.agegroup ?? "")
            ?.replace('{storyType}', formData?.storytype ?? "")
            ?.replace('{imageStyle}', formData?.imagestyle ?? "")
            ?.replace('{storySubject}', formData?.storyInput ?? "")
        let contents = [
            {
                role: 'user',
                parts: [
                    {
                        text: FINAL_PROMPT,
                    },
                ],
            },
        ];
        let fullText = "";
        try {
            const response = await ai.models.generateContentStream({
                model,
                config,
                contents,
            });
            let fileIndex = 0;
            for await (const chunk of response) {
                fullText += chunk.text;
            }

            const story = JSON.parse(fullText);
            console.log(story);
            const imageResp = await axios.post('/api/generate-image', {
                prompt: 'Add text with title:' + story?.book_title +
                    " in bold text for book cover " + story?.cover_image_prompt
            })
            let AIImageUrl = imageResp?.data?.imageUrl;
            console.log(AIImageUrl);

            //upload image url to storage imagekit
            const res = await axios.post("/api/save-image", {
                url: AIImageUrl
            });
            let downloadedImage = res?.data?.url

            const resp = await saveInDb(JSON.stringify(fullText), downloadedImage);
            console.log(resp);
            notify("Story Generated Successfully!");
            await updateUserCredit();
            //@ts-ignore
            router.replace('/view-story/' + resp[0]?.storyId);
            setLoading(false);
            // console.log(resp);
        } catch (e) {
            console.log(e);
            notifyErr("Server Error, Please Try Again");
            setLoading(false);
        }
    }

    const saveInDb = async (output: any, imageUrl: string) => {
        setLoading(true);
        const storyId = uuidv4();
        try {
            const result = await db.insert(StoryData).values({
                storyId: storyId,
                storyType: formData?.storytype,
                storySubject: formData?.storyInput,
                imageStyle: formData?.imagestyle,
                coverImage: imageUrl,
                ageGroup: formData?.agegroup,
                output: JSON.parse(output),
                userEmail: user?.primaryEmailAddress?.emailAddress,
                userName: user?.fullName,
                userImage: user?.imageUrl
            }).returning({ storyId: StoryData?.storyId });
            setLoading(false);
            return result;

        } catch (e) {
            setLoading(false);
        }


    }

    //updated user credit
    const updateUserCredit = async () => {
        const result = await db.update(Users).set({
            credit: Number(userDetail.credit - 1)
        }).where(eq(Users.userEmail, user?.primaryEmailAddress?.emailAddress ?? "")).returning({ id: Users.id });
    }

    return (
        <div className="px-4 py-8 sm:px-8 lg:px-20">
            <h2 className="text-center text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">CREATE YOUR STORY</h2>
            <p className='mx-auto max-w-3xl text-center text-lg leading-relaxed text-muted-foreground sm:text-xl'>Turn a simple idea into a personalized story with beautiful illustrations, made for your young reader.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
                {/* Create Story input */}
                <CreateStoryInput userSelection={onHandleUserSelection} />
                {/* Story type */}
                <StoryType userSelection={onHandleUserSelection} />
                {/* Age Group */}
                <AgeGroup userSelection={onHandleUserSelection} />
                {/* Image Style */}
                <ImageStyle userSelection={onHandleUserSelection} />
            </div>
            <div className="flex justify-end mt-10 flex-col items-end">
                <Button disabled={loading} onClick={() => generateStory()} variant={'default'} className="p-10 text-2xl">Generate Story <span>1 Credit will be use</span></Button>
            </div>
            <CustomLoader isLoading={loading} />
        </div>
    )
}

export default CreateStory