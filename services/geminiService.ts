
import { GoogleGenAI } from "@google/genai";
import { RoomData, WallpaperStyle } from "../types";

export const generateRoomPreview = async (roomData: RoomData): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `A professional, ultra-realistic 8k photo of a luxurious empty modern living room with plain ${roomData.baseColor} walls. High-end lighting, minimal high-quality furniture, polished floors, and realistic architectural details. Realistic shadows and depth.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating room preview:", error);
    return null;
  }
};

export const applyWallpaper = async (roomData: RoomData, style: WallpaperStyle): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `A professional interior design photo of a luxurious living room with ${style} style wallpaper on the main wall. The room is designed based on ${roomData.width}x${roomData.height} dimensions. The wallpaper features premium textures characteristic of ${style} patterns. Soft natural lighting, 8k resolution, elegant atmosphere.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error applying wallpaper:", error);
    return null;
  }
};
