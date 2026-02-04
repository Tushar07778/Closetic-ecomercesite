import { GoogleGenerativeAI } from "@google/generative-ai";
import { Product } from "../types";

// Initialize Gemini AI
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error('❌ Gemini API Key not found in environment variables');
} else {
  console.log('✅ Gemini API Key loaded successfully');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

// Fallback responses for common queries
const getFallbackResponse = (userPrompt: string, products: Product[]): string => {
  const prompt = userPrompt.toLowerCase();

  if (prompt.includes('bride') || prompt.includes('bridal') || prompt.includes('lehenga')) {
    const bridalProducts = products.filter(p => p.weddingRole === 'Bride').slice(0, 2);
    if (bridalProducts.length > 0) {
      return `For the bride, I recommend our exquisite ${bridalProducts[0].name} (₹${bridalProducts[0].price.toLocaleString()})${bridalProducts[1] ? ` and ${bridalProducts[1].name} (₹${bridalProducts[1].price.toLocaleString()})` : ''}. These pieces embody timeless elegance perfect for your special day. Visit our Delhi flagship for a personalized fitting.`;
    }
  }

  if (prompt.includes('groom') || prompt.includes('sherwani')) {
    const groomProducts = products.filter(p => p.weddingRole === 'Groom').slice(0, 2);
    if (groomProducts.length > 0) {
      return `For the groom, consider our distinguished ${groomProducts[0].name} (₹${groomProducts[0].price.toLocaleString()}). This piece combines traditional craftsmanship with contemporary style. Book a consultation at DLF Emporio for expert styling.`;
    }
  }

  if (prompt.includes('mother')) {
    const motherProducts = products.filter(p => p.weddingRole === 'Mother').slice(0, 2);
    if (motherProducts.length > 0) {
      return `For the mother of the bride or groom, our ${motherProducts[0].name} (₹${motherProducts[0].price.toLocaleString()}) offers elegant sophistication. Perfect for the wedding festivities while maintaining grace and comfort.`;
    }
  }

  if (prompt.includes('father') || prompt.includes('dad')) {
    const fatherProducts = products.filter(p => p.weddingRole === 'Father').slice(0, 2);
    if (fatherProducts.length > 0) {
      return `For the father, our ${fatherProducts[0].name} (₹${fatherProducts[0].price.toLocaleString()}) provides dignified elegance. Perfect for the wedding celebrations with refined traditional styling.`;
    }
  }

  if (prompt.includes('sister')) {
    const sisterProducts = products.filter(p => p.weddingRole === 'Sister').slice(0, 2);
    if (sisterProducts.length > 0) {
      return `For the sister, explore our ${sisterProducts[0].name} (₹${sisterProducts[0].price.toLocaleString()}). Youthful elegance meets traditional charm, perfect for all wedding festivities.`;
    }
  }

  // General response
  return `Welcome to Closétic! We offer ${products.length} exquisite pieces across Bride, Groom, and Family collections. Our bridal lehengas start from ₹${Math.min(...products.map(p => p.price)).toLocaleString()}. How may I assist you in finding the perfect wedding attire?`;
};

export const getAIStylistResponse = async (userPrompt: string, products: Product[], weatherContext?: string): Promise<string> => {
  // Check if API key is configured
  if (!API_KEY) {
    console.warn('⚠️ Using fallback responses (API key not configured)');
    return getFallbackResponse(userPrompt, products);
  }

  try {
    console.log('🤖 Sending request to Gemini AI...');
    console.log('User prompt:', userPrompt);

    // Use gemini-pro which is stable and widely available
    const model = genAI.getGenerativeModel({
      model: "gemini-pro",
    });

    const systemContext = `You are a luxury Indian wedding stylist for Closétic boutique in Delhi.

Available Products (first 10):
${products.slice(0, 10).map(p => `- ${p.name} for ${p.weddingRole} (₹${p.price.toLocaleString()})`).join('\n')}

Respond warmly and elegantly in 2-3 sentences. Recommend specific products by name with prices. Use Indian wedding terminology.`;

    const fullPrompt = `${systemContext}\n\nCustomer: ${userPrompt}\n\nStylist:`;

    const result = await model.generateContent(fullPrompt);
    const response = result.response;
    const text = response.text();

    console.log('✅ Gemini AI responded successfully');
    console.log('Response preview:', text.substring(0, 100));

    return text || getFallbackResponse(userPrompt, products);

  } catch (error: any) {
    console.error("❌ Gemini API Error:", error.message || error);

    // Use intelligent fallback instead of showing error
    console.log('ℹ️ Using intelligent fallback response');
    return getFallbackResponse(userPrompt, products);
  }
};

export const getLiveFashionTrends = async (): Promise<{ text: string; sources: any[] }> => {
  if (!API_KEY) {
    return {
      text: "Current trends: Pastel bridal lehengas, embroidered sherwanis, and coordinated family ensembles are dominating Indian weddings this season.",
      sources: []
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent("What are the top 3 wedding fashion trends in India right now? Focus on bridal lehengas, groom's sherwanis, and family wedding attire. Keep it concise, 2-3 sentences.");
    const response = result.response;
    const text = response.text() || "Pastel tones, heritage embroidery, and sustainable fabrics are trending in Indian wedding couture.";

    return { text, sources: [] };
  } catch (error) {
    console.error("Fashion Trends Error:", error);
    return {
      text: "This season celebrates timeless Indian handlooms, intricate zardozi work, and coordinated family ensembles.",
      sources: []
    };
  }
};
