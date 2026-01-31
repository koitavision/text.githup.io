
import { GoogleGenAI, Type } from "@google/genai";
import { SiteContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSiteStructure = async (prompt: string): Promise<SiteContent> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Crée une structure de site web complète pour le projet suivant : ${prompt}. Réponds exclusivement en JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          tagline: { type: Type.STRING },
          primaryColor: { type: Type.STRING, description: "Un code couleur hexadécimal (ex: #4F46E5)" },
          secondaryColor: { type: Type.STRING, description: "Un code couleur hexadécimal secondaire" },
          hero: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              cta: { type: Type.STRING }
            },
            required: ["title", "subtitle", "cta"]
          },
          features: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                icon: { type: Type.STRING, description: "Nom d'icône Lucide (ex: Zap, Shield, Heart)" }
              }
            }
          },
          about: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING }
            }
          },
          testimonials: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                text: { type: Type.STRING },
                role: { type: Type.STRING }
              }
            }
          },
          contact: {
            type: Type.OBJECT,
            properties: {
              email: { type: Type.STRING },
              address: { type: Type.STRING },
              phone: { type: Type.STRING }
            }
          }
        },
        required: ["name", "tagline", "primaryColor", "hero", "features", "about", "contact"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as SiteContent;
};

export const generateHeroImage = async (siteName: string, tagline: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: `High-quality, professional, minimalist hero background for a website named "${siteName}" with tagline "${tagline}". Modern SaaS aesthetic, clean composition, professional lighting.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Failed to generate image:", error);
    return `https://picsum.photos/1200/600?grayscale`;
  }
};
