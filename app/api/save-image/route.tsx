import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import ImageKit from "imagekit";

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function POST(req: NextRequest) {
    const data = await req.json();
    const folder = "/upload";
    const { url } = data;
    // const base64Image = await convertImage(url);

    const uploadResponse = await imagekit.upload({
        file: url, // Hỗ trợ cả Data URI lẫn chuỗi Base64 thuần
        fileName: `image-${Date.now()}.png`,
        folder,
        useUniqueFileName: true,
    });

    return NextResponse.json({
        url: uploadResponse.url,
        fileId: uploadResponse.fileId,
        name: uploadResponse.name,
    });
}


// export const convertImage = async (imageUrl: string): Promise<string> => {
//     if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
//         throw new Error("URL hình ảnh không hợp lệ.");
//     }

//     try {
//         const response = await axios.get<ArrayBuffer>(imageUrl, {
//             responseType: "arraybuffer",
//             timeout: 15000,
//         });

//         const contentType = String(response.headers["content-type"] || "");
//         if (!contentType.toLowerCase().startsWith("image/")) {
//             throw new Error(`URL không trả về hình ảnh (Content-Type: ${contentType || "không rõ"}).`);
//         }

//         return Buffer.from(response.data).toString("base64");
//     } catch (err) {
//         console.error("Error converting base64 image:", err);
//         throw new Error("Không thể tải hoặc chuyển đổi hình ảnh sang base64.");
//     }
// };