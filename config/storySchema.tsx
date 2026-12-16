
import { Type } from "@google/genai";
export const bookSchema = {
    type: Type.OBJECT,
    properties: {
        book_title: { type: Type.STRING },
        cover_image_prompt: { type: Type.STRING },
        chapters: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    chapter: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    story: { type: Type.STRING },
                    image_prompt: { type: Type.STRING },
                },
                required: ["chapter", "title", "story", "image_prompt"],
            },
        },
    },
    required: ["book_title", "cover_image_prompt", "chapters"],
};