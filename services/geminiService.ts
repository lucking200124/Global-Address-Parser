import { GoogleGenAI, Type } from "@google/genai";
import { AddressData } from "../types";

const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is not defined in process.env");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

// Helper to convert File to Base64 string (raw data only)
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const parseAddressInfo = async (
  textInput: string,
  imageFile?: File | null
): Promise<AddressData> => {
  try {
    const parts: any[] = [];

    // Add image if present
    if (imageFile) {
      const imagePart = await fileToGenerativePart(imageFile);
      parts.push(imagePart);
    }

    // Add text prompt
    const promptText = `
      You are an expert global address parser and translator. 
      Your task is to extraction address information and **TRANSLATE** it into Chinese.
      
      Analyze the provided ${imageFile ? "image" : "text"}.

      CRITICAL INSTRUCTION FOR TRANSLATION:
      You MUST provide a Chinese translation for every text field. 
      - If the detected text is in English, you MUST translate or transliterate it into Simplified Chinese in the corresponding '_cn' field.
      - If the detected text is already in Chinese, copy it to the '_cn' field.
      - Do NOT return null for '_cn' fields if the original English text exists. You must generate the translation yourself.

      Extract the following structured data:
      
      1. **Personal/Org Info**:
         - **fullName**: The name as it appears (e.g., "John Smith").
         - **fullName_cn**: Transliteration of the name (e.g., "约翰·史密斯").
         - **company**: Company name (e.g., "Apple Inc.").
         - **company_cn**: Translation of company name (e.g., "苹果公司").
         - **phoneNumber**: Format internationally if possible.
         - **email**: Email address.

      2. **Street Address**:
         - **streetAddress**: Full street line (e.g., "1 Infinite Loop").
         - **streetAddress_cn**: Translation of the street address (e.g., "无限循环路1号").
      
      3. **Location Fields**:
         - **city**: English City Name (e.g., "Cupertino").
         - **city_cn**: Chinese City Name (e.g., "库比蒂诺").
         - **stateProvince**: Full State Name (e.g., "California").
         - **stateProvinceCode**: 2-Letter ISO Code or Abbreviation (e.g., "CA").
         - **stateProvince_cn**: Chinese State Name (e.g., "加利福尼亚州").
         - **country**: English Country Name (e.g., "United States").
         - **country_cn**: Chinese Country Name (e.g., "美国").
         - **postalCode**: The zip/postal code.

      Input Context: "${textInput}"
    `;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING, nullable: true },
            fullName_cn: { type: Type.STRING, nullable: true },
            phoneNumber: { type: Type.STRING, nullable: true },
            streetAddress: { type: Type.STRING, nullable: true },
            streetAddress_cn: { type: Type.STRING, nullable: true },
            city: { type: Type.STRING, nullable: true },
            city_cn: { type: Type.STRING, nullable: true },
            stateProvince: { type: Type.STRING, nullable: true },
            stateProvince_cn: { type: Type.STRING, nullable: true },
            stateProvinceCode: { type: Type.STRING, nullable: true },
            postalCode: { type: Type.STRING, nullable: true },
            country: { type: Type.STRING, nullable: true },
            country_cn: { type: Type.STRING, nullable: true },
            company: { type: Type.STRING, nullable: true },
            company_cn: { type: Type.STRING, nullable: true },
            email: { type: Type.STRING, nullable: true },
          },
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(jsonText) as AddressData;

  } catch (error) {
    console.error("Error parsing address:", error);
    throw error;
  }
};