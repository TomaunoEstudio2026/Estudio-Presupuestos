
// Fix: Added proper error handling and re-authentication prompt for high-quality models
import { GoogleGenAI } from "@google/genai";
import { LogoRequest, ModelQuality } from "../types";

export const generateLogo = async (request: LogoRequest): Promise<string> => {
  // High-Quality image generation (gemini-3-pro-image-preview) requires user-selected API key
  if (request.quality === ModelQuality.HIGH_QUALITY) {
    if (typeof (window as any).aistudio?.hasSelectedApiKey === 'function') {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        // Proceed after selection to handle race conditions as per guidelines
      }
    }
  }

  // Create a new GoogleGenAI instance right before making an API call 
  // to ensure it always uses the most up-to-date API key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const logoPrompt = `
    Crea un logotipo profesional para una marca llamada "${request.brandName}".
    Descripción: ${request.description}.
    Estilo: ${request.style}.
    Colores: ${request.colorPalette}.
    
    INSTRUCCIÓN CRÍTICA DE CONSISTENCIA:
    ${request.referenceImage ? 'Se adjunta una imagen de la marca madre "Tomauno". El nuevo logo DEBE ser una extensión de esta identidad. Mantén el uso de los brackets de encuadre rojos, la tipografía geométrica y el estilo minimalista. El texto debe decir claramente "Tomauno Models".' : 'Crea un diseño icónico, limpio y comercial.'}
    
    Requisitos: Vector-style, fondo plano, alta resolución, centrado.
  `;

  try {
    const config: any = {
      imageConfig: {
        aspectRatio: request.aspectRatio
      }
    };

    if (request.quality === ModelQuality.HIGH_QUALITY) {
      config.imageConfig.imageSize = "1K";
    }

    const parts: any[] = [{ text: logoPrompt }];
    
    if (request.referenceImage) {
      const base64Data = request.referenceImage.split(',')[1];
      parts.push({
        inlineData: {
          mimeType: "image/png",
          data: base64Data
        }
      });
    }

    // Call generateContent to generate images with nano banana series models
    const response = await ai.models.generateContent({
      model: request.quality,
      contents: { parts },
      config: config
    });

    // Iterate through all parts to find the image part as per guidelines
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No se pudo extraer la imagen de la respuesta.");
  } catch (error: any) {
    console.error("Error al generar el logo:", error);
    // If the request fails with "Requested entity was not found.", reset key selection
    if (error.message?.includes("Requested entity was not found") && typeof (window as any).aistudio?.openSelectKey === 'function') {
      await (window as any).aistudio.openSelectKey();
      throw new Error("REAUTH_NEEDED");
    }
    throw error;
  }
};
