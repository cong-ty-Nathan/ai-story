// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node

import {
    GoogleGenAI,
    ThinkingLevel,
} from '@google/genai';
import { bookSchema } from './storySchema';


export const ai = new GoogleGenAI({
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});
export const config = {
    thinkingConfig: {
        thinkingLevel: ThinkingLevel.MINIMAL,
    },

    responseMimeType: 'application/json', // Guarantees raw JSON without ```json
    responseSchema: bookSchema,


};
export const model = 'gemini-3.1-flash-lite';
export const contents = [
    {
        role: 'user',
        parts: [
            {
                text: `INSERT_INPUT_HERE`,
            },
        ],
    },
];

// const response = await ai.models.generateContentStream({
//     model,
//     config,
//     contents,
// });
// let fileIndex = 0;
// for await (const chunk of response) {
//     if (chunk.text) {
//         console.log(chunk.text);
//     }
// }



