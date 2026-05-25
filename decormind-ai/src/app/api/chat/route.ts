import { NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { chatHistory, projectContext, newMessage } = await req.json();

    if (!newMessage) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // -------------------------------------------------------------
    // DEMO CHAT FALLBACK (IF API KEY IS MISSING)
    // -------------------------------------------------------------
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      console.log('Gemini API key is missing. Simulating chat response.');
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const responses = [
        `That is an excellent question! For a ${projectContext.style} styled ${projectContext.roomType}, I highly recommend picking curtains that are 2-3 shades lighter than your earthy colors. Natural cotton or light linen blends will perfectly keep the visual flow clean and open without crowding the space.`,
        `Regarding the modular wooden TV console, you can easily save around ₹10,000 to ₹15,000 by requesting your contractor to use high-grade pre-laminated HDMR sheets with premium PVC edge banding instead of solid plywood with teak veneer. It looks identical and is highly water-resistant!`,
        `For the lighting, if you want a cozy and high-end feel in your budget, I recommend using warm-white (3000K) light sources instead of cold white. Place them inside the false ceiling border to create hidden cove light gradients that reflect softly off your walls.`,
        `Yes! You can definitely fit a dining table or work desk here. Try a sleek wooden console table that mounts flat to the wall and folds out only when needed. That gains back almost 85% of standard table space when not in use!`,
        `For the color scheme, you can copy the hex codes from our palette tab. If you want a bit more vibrant accent, adding a subtle emerald green velvet cushion or a matte brass planters near the corners will bring the Scandinavian styling to life beautifully!`
      ];

      // Pick a random preset response or analyze simple keywords
      let selectedText = responses[Math.floor(Math.random() * responses.length)];
      
      const lowerMsg = newMessage.toLowerCase();
      if (lowerMsg.includes('sofa') || lowerMsg.includes('seating')) {
        selectedText = `For the sofa in your ${projectContext.roomType}, try an L-shape placement pushed against the corner. That opens up the main walkway, making the room look much larger. Using stain-resistant linen fabric in light grey or sand-beige will keep it highly low-maintenance!`;
      } else if (lowerMsg.includes('wood') || lowerMsg.includes('woodwork') || lowerMsg.includes('carpentry')) {
        selectedText = `For carpentry, standard commercial plywood (BWR grade) is great for dry areas. To optimize budget, you can use modular pre-laminated MDF board for shelves and focus your teak veneer sheets only on the main TV backdrop board where they are highly visible!`;
      } else if (lowerMsg.includes('paint') || lowerMsg.includes('color') || lowerMsg.includes('wall')) {
        selectedText = `For the walls, I suggest using anti-dust matte acrylic paint in Off-White or Soft Cream. For the single accent focus wall, a warm Terracotta or Sage green shade is perfect. Avoid high-gloss paint as it reflects glare from your lights and looks outdated.`;
      }

      return NextResponse.json({
        text: `[Demo Mode] ${selectedText}`
      });
    }

    // -------------------------------------------------------------
    // LIVE GEMINI CHAT CONSULTANT
    // -------------------------------------------------------------
    const client = getGeminiClient();
    const model = client.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: `
        You are an elite, highly warm, professional interior designer and architectural space planning consultant.
        The user has designed a room with you called "DecorMind AI". You have access to their designed project details as context.
        You must help the user refine their layout, find cheaper material options, match curtains, explain budgets, and give space-saving architectural advice.
        Keep your tone encouraging, professional, and practical. Understand Indian household challenges (clutter, dust, family sizes, budget limitations).
        
        ACTIVE SPACE PROJECT CONTEXT:
        - Room Type: ${projectContext.roomType}
        - Style Selected: ${projectContext.style}
        - Estimated Dimensions: ${projectContext.analysis.dimensions}
        - Space Lighting: ${projectContext.analysis.lighting}
        - Recommended Colors: ${JSON.stringify(projectContext.colorPalette)}
        - Budgets in INR: Low Total ${projectContext.budget.lowTotal}, Medium Total ${projectContext.budget.mediumTotal}, Premium Total ${projectContext.budget.premiumTotal}
        - Roadmap Proposed: ${JSON.stringify(projectContext.analysis.roadmap)}
        - Recommended Shopping Items: ${JSON.stringify(projectContext.shopping)}
      `
    });

    // Format chat history for Gemini API
    // Gemini chat system expects roles: 'user' and 'model'
    const formattedHistory = chatHistory.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Start a chat session with history
    const chat = model.startChat({
      history: formattedHistory
    });

    const response = await chat.sendMessage(newMessage);
    const textResult = response.response.text();

    return NextResponse.json({ text: textResult });

  } catch (error: any) {
    console.error('Error in AI designer chat:', error);
    return NextResponse.json({ error: error.message || 'Error occurred during assistant chat.' }, { status: 500 });
  }
}
