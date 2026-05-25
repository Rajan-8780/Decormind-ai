import { NextResponse } from 'next/server';
import { getGeminiClient, DESIGN_SYSTEM_INSTRUCTION } from '@/lib/gemini';

// Helper to convert base64 image data to the format Gemini expects
function fileToGenerativePart(base64Data: string, mimeType: string) {
  return {
    inlineData: {
      data: base64Data.replace(/^data:image\/\w+;base64,/, ""),
      mimeType: mimeType
    },
  };
}

export async function POST(req: Request) {
  try {
    const { image, roomType, style } = await req.json();

    if (!image) {
      return NextResponse.json({ error: 'Original room photo is required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // -------------------------------------------------------------
    // DEMO / DEMONSTRATION MODE (IF API KEY IS MISSING OR DEFAULT)
    // -------------------------------------------------------------
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      console.log('Gemini API key is not configured. Running in Demo Mode.');
      
      // Simulate slow AI thinking for realistic premium feel
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const stylesMap: Record<string, { desc: string; colors: any[]; items: any[] }> = {
        Modern: {
          desc: 'sleek straight lines, glossy laminates, hidden LED strips, and dark charcoal panels.',
          colors: [
            { name: 'Charcoal Black', hex: '#1A1C1E', hsl: 'hsl(210, 8%, 11%)', role: 'Focal TV Wall (20%)' },
            { name: 'Off-White', hex: '#F5F5F7', hsl: 'hsl(240, 5%, 96%)', role: 'Main Walls (60%)' },
            { name: 'Brushed Brass', hex: '#D4AF37', hsl: 'hsl(45, 60%, 52%)', role: 'Metal Accents (5%)' },
            { name: 'Warm Oak', hex: '#B58A63', hsl: 'hsl(29, 39%, 55%)', role: 'Flooring / Shelves (15%)' }
          ],
          items: [
            { id: 'm-1', name: 'Minimalist Modular Sofa (Grey)', price: 28999, category: 'Furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.amazon.in/', dimensions: '8ft x 3.5ft', material: 'Linen and Solid Pine' },
            { id: 'm-2', name: 'Smart COB Accent Downlights', price: 2200, category: 'Lighting', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.amazon.in/', dimensions: '15W spotlight', material: 'Rust-resistant Aluminium' }
          ]
        },
        Scandinavian: {
          desc: 'minimal wood elements, pastel cream tones, organic fabrics, and plants for comfort.',
          colors: [
            { name: 'Ash Blonde Wood', hex: '#E2CBA9', hsl: 'hsl(36, 44%, 77%)', role: 'Flooring (30%)' },
            { name: 'Pure White', hex: '#FAF9F6', hsl: 'hsl(40, 23%, 97%)', role: 'Walls & Ceiling (55%)' },
            { name: 'Sage Green', hex: '#8F9B82', hsl: 'hsl(86, 12%, 56%)', role: 'Plants & Textiles (10%)' },
            { name: 'Soft Sand', hex: '#D2B48C', hsl: 'hsl(34, 44%, 68%)', role: 'Sofa Fabric (5%)' }
          ],
          items: [
            { id: 's-1', name: 'Light Oak Wood TV Unit', price: 16499, category: 'Furniture', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.ikea.com/in/en/', dimensions: '6ft W x 1.2ft H', material: 'Natural Veneer Laminate' },
            { id: 's-2', name: 'Handwoven biological Jute Rug', price: 3800, category: 'Soft Furnishings', image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.ikea.com/in/en/', dimensions: '5ft x 8ft', material: '100% Organic Jute' }
          ]
        },
        Traditional: {
          desc: 'rich carved wooden panels, warm brass fixtures, saffron terracotta walls, and ethnic tapestries.',
          colors: [
            { name: 'Royal Teakwood', hex: '#582F0E', hsl: 'hsl(26, 73%, 20%)', role: 'Main Furniture (25%)' },
            { name: 'Earthy Terracotta', hex: '#C67A5C', hsl: 'hsl(17, 51%, 57%)', role: 'Accent Wall (20%)' },
            { name: 'Indian Saffron Cream', hex: '#FFF8E7', hsl: 'hsl(41, 100%, 95%)', role: 'Primary Walls (50%)' },
            { name: 'Marigold Yellow', hex: '#EAA83A', hsl: 'hsl(38, 80%, 57%)', role: 'Cushions & Art (5%)' }
          ],
          items: [
            { id: 't-1', name: 'Sheesham Wood Carved Console Table', price: 21999, category: 'Furniture', image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.amazon.in/', dimensions: '4ft W x 1.5ft D', material: 'Kiln-Dried Sheesham Wood' },
            { id: 't-2', name: 'Earthy Brass Hanging Diya Lamp', price: 4200, category: 'Lighting', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.amazon.in/', dimensions: '3ft adjustable chain', material: '100% Solid Brass' }
          ]
        }
      };

      const selectedStylePreset = stylesMap[style] || stylesMap['Modern'];

      // Construct a premium responsive demo result object
      const demoResult = {
        analysis: {
          roomType: roomType,
          dimensions: '14ft x 12ft (Approx 168 sq ft)',
          lighting: `Outdated bulb setups. In ${style} redesign, we leverage wide-angle cove lights and localized spotlights.`,
          walls: `Standard concrete walls. Suggesting high-grade dust-resistant matte paints and a modern slat accent wall.`,
          furnitureLayout: `Bulky placement blocking standard circulation. Rearranging to open 30% more floor space.`,
          colorHarmony: `Visual elements clash. Introducing a beautifully balanced color palette matching ${style} guidelines.`,
          outdatedElements: 'Bulky fans, visible wires, uneven floor boards, and plain paint coats.',
          storageIssues: 'Visible storage clutter. Recommending vertical space utilization with wall-hung cabinetry.',
          ceilingOptions: 'Recessed false ceiling borders with warm hidden LED strips.',
          flooringSuggestions: 'Wood-finish SPC flooring planks directly over existing flooring.',
          spaceSavingIdeas: 'Multi-functional folding consoles, floating storage, and slender L-shaped seating.',
          roadmap: [
            'De-clutter the current layout and dismantle heavy wooden fittings.',
            'Execute plastering and electrical cabling work.',
            'Install the recessed false ceiling structure with warm COB fixtures.',
            'Apply premium washable interior paints.',
            'Install click-lock wood-finish SPC flooring.',
            'Set up floating modular shelves and minimalist seating.',
            'Add soft lighting, designer planters, and custom wall-art.'
          ]
        },
        colorPalette: selectedStylePreset.colors,
        budget: {
          breakdown: [
            { category: 'Paint & Base Textures', low: 15000, medium: 25000, premium: 45000 },
            { category: 'Modular Carpentry', low: 30000, medium: 55000, premium: 95000 },
            { category: 'Lighting & Gypsum Ceiling', low: 12000, medium: 24000, premium: 45000 },
            { category: 'SPC Wooden Flooring', low: 22000, medium: 35000, premium: 65000 },
            { category: 'Designer Furniture Placements', low: 25000, medium: 50000, premium: 95000 },
            { category: 'Soft Furnishings & Curtains', low: 8000, medium: 14000, premium: 25000 }
          ],
          lowTotal: 112000,
          mediumTotal: 203000,
          premiumTotal: 370000
        },
        shopping: [
          ...selectedStylePreset.items,
          { id: 'd-1', name: 'Indoor Floor Ficus Plant with Jute Basket', price: 1800, category: 'Decor', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=400&auto=format&fit=crop', buyUrl: 'https://www.ikea.com/in/en/', dimensions: '4.5ft height', material: 'Natural organic planter and jute cover' }
        ],
        imageGenerationPrompt: `A gorgeous, highly professional architectural digest interior design photo of a beautiful ${roomType} completely renovated in ${style} style, featuring ${selectedStylePreset.desc} Highly space efficient, premium warm light ambiance, wooden flooring, ultra high resolution, clean, photo realistic, clutter-free.`
      };

      // Construct Free Pollinations.ai image URL
      const seed = Math.floor(Math.random() * 100000);
      const encodedPrompt = encodeURIComponent(demoResult.imageGenerationPrompt);
      const redesignedImageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${seed}`;

      return NextResponse.json({
        id: `demo-${Date.now()}`,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        roomType,
        style,
        originalImage: image,
        redesignedImage: redesignedImageUrl,
        analysis: demoResult.analysis,
        colorPalette: demoResult.colorPalette,
        budget: demoResult.budget,
        shopping: demoResult.shopping,
        chatHistory: [
          {
            role: 'model',
            text: `[Demo Mode] Hello! I have designed a gorgeous, highly optimized ${style} space plan for your ${roomType}. The layout focuses on maximizing natural light, hidden closed storage cabinets, and warm wood textures. How can I help you customize this?`,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
          }
        ]
      });
    }

    // -------------------------------------------------------------
    // ACTUAL GEMINI LIVE DEEP API INTEGRATION
    // -------------------------------------------------------------
    const client = getGeminiClient();
    const model = client.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: DESIGN_SYSTEM_INSTRUCTION
    });

    // Detect file mime type
    let mimeType = 'image/jpeg';
    if (image.startsWith('data:image/png;base64,')) mimeType = 'image/png';
    else if (image.startsWith('data:image/webp;base64,')) mimeType = 'image/webp';

    const imagePart = fileToGenerativePart(image, mimeType);

    const apiPrompt = `
      Deeply analyze the attached room photo. 
      Room Type: ${roomType}
      Target Renovation Style: ${style}
      
      Conduct a comprehensive professional space and architectural review. Make sure to identify Indian home layout specific struggles (like high humidity, limited natural light, heavy ventilation, shoe rack placements, clutter). 
      Format low, medium, and premium budgets in Indian Rupees (INR) matching real-world estimations.
      Provide realistic shopping links and prices.
      Construct a stellar prompt for generating the redesigned "after" room visualization.
    `;

    const result = await model.generateContent({
      contents: [apiPrompt, imagePart],
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const textResponse = result.response.text();
    const parsedData = JSON.parse(textResponse);

    // Dynamic generation of Pollinations image with a random seed to prevent caching
    const seed = Math.floor(Math.random() * 1000000);
    const generationPrompt = parsedData.imageGenerationPrompt || `Beautiful premium redesigned ${roomType} in ${style} style, luxurious lighting, photorealistic, 4k`;
    const redesignedImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(generationPrompt)}?width=1024&height=1024&nologo=true&seed=${seed}`;

    return NextResponse.json({
      id: `proj-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      roomType,
      style,
      originalImage: image,
      redesignedImage: redesignedImageUrl,
      analysis: parsedData.analysis,
      colorPalette: parsedData.colorPalette,
      budget: parsedData.budget || { breakdown: [], lowTotal: 0, mediumTotal: 0, premiumTotal: 0 },
      shopping: parsedData.shopping || [],
      chatHistory: [
        {
          role: 'model',
          text: `Hello! I have completed a deep architectural analysis of your ${roomType} and designed a detailed ${style} renovation concept. I've mapped a low-maintenance color palette, an active budget in INR, and visual space saving suggestions. How can I help you customize this or arrange specific items?`,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
        }
      ]
    });

  } catch (error: any) {
    console.error('Error in room design endpoint:', error);
    return NextResponse.json({ error: error.message || 'An error occurred during space analysis.' }, { status: 500 });
  }
}
