// Types for the DecorMind AI project structures

export interface ColorPaletteItem {
  name: string;
  hex: string;
  hsl: string;
  role: string; // e.g., 'Primary Accent', 'Wall Base', 'Furniture Accent'
}

export interface BudgetItem {
  category: string; // e.g., 'Paint', 'Carpentry', 'Modular', 'Decor'
  low: number;      // in INR
  medium: number;   // in INR
  premium: number;  // in INR
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  price: number; // in INR
  image: string; // placeholder image URL from Unsplash
  buyUrl: string; // mock Amazon/IKEA/Flipkart link
  dimensions: string; // recommended dimensions
  material: string; // suggested material for low maintenance
}

export interface RoomAnalysis {
  roomType: string;
  dimensions: string;
  lighting: string;
  walls: string;
  furnitureLayout: string;
  colorHarmony: string;
  outdatedElements: string;
  storageIssues: string;
  ceilingOptions: string;
  flooringSuggestions: string;
  spaceSavingIdeas: string;
  roadmap: string[]; // step-by-step renovation guide
}

export interface DesignProject {
  id: string;
  date: string;
  roomType: string;
  style: string;
  originalImage: string; // base64 or Unsplash URL
  redesignedImage: string; // Pollinations.ai generated image URL
  analysis: RoomAnalysis;
  colorPalette: ColorPaletteItem[];
  budget: {
    breakdown: BudgetItem[];
    lowTotal: number;
    mediumTotal: number;
    premiumTotal: number;
  };
  shopping: ShoppingItem[];
  chatHistory: {
    role: 'user' | 'model';
    text: string;
    timestamp: string;
  }[];
}

// ------------------------------------------------------------------------
// BEAUTIFUL PRE-POPULATED MOCK DESIGN FOR INSTANT TRIAL (NO-CONFIG MODE)
// ------------------------------------------------------------------------
export const SAMPLE_PROJECT: DesignProject = {
  id: 'sample-project-1',
  date: new Date(Date.now() - 24 * 60 * 60 * 1000 * 2).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }),
  roomType: 'Living Room',
  style: 'Scandinavian & Japandi Fusion',
  originalImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
  redesignedImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
  analysis: {
    roomType: 'Living Room',
    dimensions: '14ft x 12ft (Approx. 168 sq. ft.)',
    lighting: 'Moderate daylight from North-facing window. Artificial lighting is outdated and creates shadows in corners.',
    walls: 'Dull beige, showing standard wear. Lacks architectural depth or focus wall options.',
    furnitureLayout: 'Overcrowded with an oversized sofa blocking the walkway. TV is mounted too high on an unadorned wall.',
    colorHarmony: 'Out of balance. Contrast between heavy brown woodwork and cold gray floors makes the space feel cramped.',
    outdatedElements: 'Heavy textured paint, bulky ceiling fan, and exposed wiring around the TV console.',
    storageIssues: 'No closed storage. Bookshelves are overflowing, creating visual noise and clutter.',
    ceilingOptions: 'Standard flat ceiling. Suggesting a recessed gypsum border with warm LED strip lights to increase perceived height.',
    flooringSuggestions: 'Replace current grey marble tiles with light oak wood-finish SPC planks for instant warmth and easy cleaning.',
    spaceSavingIdeas: 'Switch to a sleek L-shaped modular sofa, mount a floating TV console, and install wall-to-ceiling vertical open/closed shelves.',
    roadmap: [
      'Declutter the space and clear bulky old furniture.',
      'Rewire electrical ports to enable hidden low-level lighting and TV power.',
      'Install light-oak SPC flooring planks directly over existing flooring.',
      'Construct a minimal gypsum false ceiling border with warm COB downlights.',
      'Apply premium dust-resistant matte-finish Off-White paint with an Earthy Terracotta accent wall.',
      'Install a floating fluted wood panel for the TV backdrop.',
      'Assemble the modular L-shaped sofa and vertical custom bookshelves.',
      'Add micro-details: linen curtains, natural indoor jute planter, and warm brass fixtures.'
    ]
  },
  colorPalette: [
    { name: 'Warm Cream', hex: '#FAF6F0', hsl: 'hsl(36, 40%, 96%)', role: 'Base Walls (60%)' },
    { name: 'Earthy Terracotta', hex: '#C67A5C', hsl: 'hsl(17, 51%, 57%)', role: 'Accent Focal Wall (10%)' },
    { name: 'Light Oak Wood', hex: '#D2B48C', hsl: 'hsl(34, 44%, 68%)', role: 'Woodwork & Flooring (20%)' },
    { name: 'Charcoal Accent', hex: '#2B2D2F', hsl: 'hsl(210, 4%, 17%)', role: 'Hardware & Contrast Details (5%)' },
    { name: 'Sage Leaf Jute', hex: '#8F9779', hsl: 'hsl(77, 13%, 53%)', role: 'Soft Furnishings & Plants (5%)' }
  ],
  budget: {
    breakdown: [
      { category: 'Paint & Textures', low: 18000, medium: 28000, premium: 45000 },
      { category: 'Modular TV & Wall Units', low: 25000, medium: 45000, premium: 85000 },
      { category: 'L-Shaped Premium Sofa', low: 22000, medium: 42000, premium: 85000 },
      { category: 'Gypsum False Ceiling + Lighting', low: 15000, medium: 28000, premium: 52000 },
      { category: 'SPC Oak Flooring Planks', low: 28000, medium: 42000, premium: 70000 },
      { category: 'Linen Curtains & Jute Rugs', low: 8000, medium: 15000, premium: 28000 },
      { category: 'Decor Accessories & Wall Art', low: 5000, medium: 12000, premium: 25000 },
      { category: 'Electrical & Contractor Work', low: 12000, medium: 22000, premium: 40000 }
    ],
    lowTotal: 133000,
    mediumTotal: 234000,
    premiumTotal: 430000
  },
  shopping: [
    {
      id: 'shop-1',
      name: 'Freya Oak Finish L-Shape Sofa (Light Grey)',
      category: 'Sofa & Seating',
      price: 34999,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop',
      buyUrl: 'https://www.ikea.com/in/en/',
      dimensions: '8ft x 5.5ft',
      material: 'Stain-resistant performance linen fabric with premium pine wood internal frame'
    },
    {
      id: 'shop-2',
      name: 'Minimal Floating Oak TV Console',
      category: 'Carpentry & TV Panels',
      price: 18499,
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=400&auto=format&fit=crop',
      buyUrl: 'https://www.amazon.in/',
      dimensions: '6ft W x 1ft D x 1.2ft H',
      material: 'Waterproof high-density MDF with premium scratchproof veneer laminate'
    },
    {
      id: 'shop-3',
      name: 'Fluted Wooden Acoustic Wall Slat Panel',
      category: 'Wall Decoration',
      price: 6800,
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=400&auto=format&fit=crop',
      buyUrl: 'https://www.ikea.com/in/en/',
      dimensions: '9ft H x 1ft W per sheet (4 sheets recommended)',
      material: 'Environment-friendly composite charcoal wood paneling'
    },
    {
      id: 'shop-4',
      name: 'Warm LED Dimmable Arc Floor Lamp',
      category: 'Lighting',
      price: 5299,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop',
      buyUrl: 'https://www.amazon.in/',
      dimensions: '6.2ft height, adjustable angle',
      material: 'Powder-coated brushed brass frame with warm 3000K LED source'
    },
    {
      id: 'shop-5',
      name: 'Organic Jute Woven Area Rug',
      category: 'Soft Furnishings',
      price: 4500,
      image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=400&auto=format&fit=crop',
      buyUrl: 'https://www.ikea.com/in/en/',
      dimensions: '6ft x 9ft',
      material: '100% natural, hand-loomed biological jute fibers'
    }
  ],
  chatHistory: [
    {
      role: 'model',
      text: 'Hello! I have fully analyzed your living room and designed a Scandinavian & Japandi fusion makeover. The plan highlights natural oak floor textures, comfortable spacing, custom floating storage, and an earthy color scheme. How can I assist you with refining this layout or matching specific furniture?',
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
  ]
};

// ------------------------------------------------------------------------
// BROWSER LOCAL STORAGE OPERATIONS
// ------------------------------------------------------------------------
const STORAGE_KEY = 'decormind_projects';

export const storage = {
  // Get all saved projects from local storage
  getAllProjects(): DesignProject[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        // Pre-populate with sample project if empty
        const initialList = [SAMPLE_PROJECT];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialList));
        return initialList;
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Error reading designs from localStorage', e);
      return [SAMPLE_PROJECT];
    }
  },

  // Get a single project by ID
  getProjectById(id: string): DesignProject | null {
    const list = this.getAllProjects();
    return list.find(p => p.id === id) || null;
  },

  // Save or update a project
  saveProject(project: DesignProject): void {
    if (typeof window === 'undefined') return;
    try {
      const list = this.getAllProjects();
      const index = list.findIndex(p => p.id === project.id);
      if (index > -1) {
        list[index] = project;
      } else {
        list.unshift(project); // add at start
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.error('Error saving design to localStorage', e);
    }
  },

  // Delete a project
  deleteProject(id: string): void {
    if (typeof window === 'undefined') return;
    try {
      const list = this.getAllProjects();
      const filtered = list.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.error('Error deleting design from localStorage', e);
    }
  }
};
