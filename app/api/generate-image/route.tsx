import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";

export async function POST(req: NextRequest) {
    const data = await req.json();
    const { prompt } = data
    const replicate = new Replicate({
        auth: process.env.NEXT_PUBLIC_REPLICATE_API_TOKEN,
    });

    const input = {
        prompt: prompt,
        go_fast: true,
        guidance: 3.5,
        megapixels: "1",
        num_outputs: 1,
        aspect_ratio: "1:1",
        output_format: "png",
        output_quality: 80,
        prompt_strength: 0.8,
        num_inference_steps: 28
    };

    const output: any = await replicate.run("black-forest-labs/flux-dev", { input });

    // To access the file URL:
    console.log(output[0].url()); //=> "http://example.com"

    return NextResponse.json({ "imageUrl": output[0].url() });


}