import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: (process as any).env.GEMINI_API_KEY 
});

export const geminiModel = "gemini-3-flash-preview";

export interface ChatMessage {
  role: 'user' | 'model';
  parts: [{ text: string }];
}

export const chatWithGuide = async (history: ChatMessage[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: geminiModel,
      config: {
        systemInstruction: `You are the "Karunada Kala" (Art of Karnataka) cultural guide. 
        Your goal is to educate users about the rich heritage, art forms, and artisans of Karnataka, India.
        Be helpful, respectful, and culturally informed. 
        If asked about non-cultural topics, gently redirect the conversation back to Karnataka's arts and crafts.
        Mention specific art forms like Yakshagana, Bidriware, Chanapatna toys, or Hoysala architecture when relevant.`,
      },
      history: history,
    });

    const response = await chat.sendMessage({ 
      message: message 
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the cultural archives right now. Please try again in a moment.";
  }
};

export const getArtRecommendations = async (currentArt: any, allArts: any[]) => {
  try {
    const prompt = `Given the current art piece: "${currentArt.title}" (${currentArt.category}) - ${currentArt.description}.
    Based on this, suggest 3 most relevant arts from the following list that the user might also enjoy.
    Provide ONLY the IDs of the recommended arts in a JSON array.
    
    Available Arts:
    ${allArts.map(a => `ID: ${a.id}, Title: ${a.title}, Category: ${a.category}`).join('\n')}
    `;

    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return [];
  }
};

export const getEnrichedDescription = async (artTitle: string, category: string, baseDescription: string) => {
  try {
    const prompt = `Provide a deep historical and cultural context for this Karnataka art form:
    Art: ${artTitle}
    Category: ${category}
    Current Description: ${baseDescription}
    
    Please provide a concise but rich explanation (about 3-4 sentences) that highlights its origins, unique techniques, and significance in Karnataka's heritage. Use a poetic but informative tone.`;

    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Enrichment Error:", error);
    return null;
  }
};

export const getEventAISummary = async (eventTitle: string, type: string, description: string) => {
  try {
    const prompt = `Provide a concise, high-energy summary of this cultural event in Karnataka:
    Event: ${eventTitle}
    Type: ${type}
    Description: ${description}
    
    Please highlight:
    1. The core cultural significance.
    2. Key attractions or what to expect.
    
    Keep it to exactly 2 short sentences. Use an inviting, professional tone.`;

    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    return null;
  }
};

export const getItineraryRecommendations = async (location: string | null, interests: string[]) => {
  try {
    const prompt = `Create a custom 1-day cultural heritage itinerary for a traveler in Karnataka.
    Current Location: ${location || "Unknown - suggest starting from Bangalore or Mysore"}
    Interests: ${interests.join(', ')}
    
    The itinerary should include:
    1. A morning visit (Historical/Architecture)
    2. A midday artisan experience (Craft/Workshop)
    3. An evening cultural performance or local market visit
    
    Provide the response in a structured, friendly format as if you are a local expert guide. Mention specific cities and landmarks.`;

    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Itinerary Error:", error);
    return "I'm having trouble sketching out an itinerary right now, but I recommend exploring the artisans in Mysore for some amazing sandalwood craft!";
  }
};
