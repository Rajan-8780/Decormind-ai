# DecorMind.ai 🎨🤖
### Elite AI-Powered Interior Designer & Space Planner

DecorMind.ai is a premium, production-ready, full-stack interior design web application. Designed to mimic a professional Silicon Valley-grade SaaS product, it enables standard homeowners, new buyers, and budget renovators to obtain deep architectural space planning, low-maintenance materials advice, comprehensive budget calculations in Indian Rupees (INR), and stunning redesigned visual concepts—all completely **for free** using Google's **Gemini 1.5 Flash API** and **Pollinations.ai**.

---

## 🌟 Key Product Features

1. **Multimodal Space Analysis**: Upload photos of any corner, wall, or empty layout. The AI evaluates light angles, standard dimensions, visual clutters, storage blockages, flooring textures, and ceiling options.
2. **Interactive Before vs After Visualizer**: Touch and drag side-by-side comparative sliders rendering real-time redesigned concepts.
3. **INR Modular Budgeting**: Immediate pricing grids comparing Paint, Modular Cabinets, Ceiling lights, Flooring, Curtains, and contracting fees in Indian Rupees (Low, Medium, Premium tiers).
4. **Curated Style Templates**: Toggle between Scandinavia Cozy, Japandi Minimalist, Luxury Hotel Ambiance, Industrial Slate, Modern Sleek, and rich Traditional Indian woodwork.
5. **Contractor-Ready Renovation Roadmaps**: Checkable step-by-step assembly guides optimized to gain 30% more floor space.
6. **Context-Aware AI Consultant Chat**: Discuss custom revisions (e.g., matching curtains, plywood varieties) with an assistant that holds the layout memories of your space.
7. **Hands-free WebSpeech Voice Control**: Simply tap the microphone button to talk directly to your designer, transcribing voice commands in real-time.
8. **Automated PDF Exporters**: Compile all layouts, color hex grids, lists, and budgets into a beautifully organized downloadable PDF report to show local contractors.
9. **Zero-Config Developer / Trial Mode**: Launches immediately with a highly styled, realistic pre-populated Scandinavian Living Room concept even if your API keys are not yet configured!

---

## 🛠️ Premium Tech Stack

- **Frontend**: Next.js 14 (App Router, Serverless architecture), React, Tailwind CSS v3, Framer Motion, and Lucide React.
- **AI Analytics**: Google Gemini 1.5 Flash API (`@google/generative-ai` SDK).
- **AI Rendering**: Pollinations.ai (Free, open-source, unlimited, and zero-auth high-resolution text-to-image engine).
- **Client Helpers**: `html2canvas` and `jspdf` for high-quality client-side PDF document prints.
- **Backend Storage**: Offline LocalStorage database adapters, with ready-to-use hooks for Firebase or Supabase cloud sync.

---

## 📂 Project Directory Structure

```
decormind-ai/
├── package.json              # Scripts & production dependencies
├── tailwind.config.js        # Curated luxury dark palette (Golds, Slates)
├── postcss.config.js         # Autoprefixer & compiler configuration
├── next.config.js            # Image caching and remote domains patterns
├── jsconfig.json             # Root import path aliases (@/*)
├── .env.local                # Local API environment keys (Gemini)
├── README.md                 # Product playbook & operations
└── src/
    ├── app/
    │   ├── layout.tsx        #Outfit/Inter fonts, SEO configurations
    │   ├── page.tsx          # Frosted-glass premium landing page
    │   ├── globals.css       # Animated grid overlays, glass morph panels
    │   ├── dashboard/
    │   │   └── page.tsx      # Main Design Studio studio workspace
    │   ├── chat/
    │   │   └── page.tsx      # Speech-to-Text contextual designer chat
    │   ├── gallery/
    │   │   └── page.tsx      # History catalog & activation triggers
    │   └── api/
    │       ├── analyze/
    │       │   └── route.ts  # Multimodal Gemini processor & image builder
    │       └── chat/
    │           └── route.ts  # Designer chat serverless logic
    ├── components/
    │   ├── Navbar.tsx        # Apple-style frosted-glass floating banner
    │   ├── Footer.tsx        # High-fidelity information & social footer
    │   ├── ImageSlider.tsx   # Touch-supported drag Before/After separator
    │   ├── ColorPalette.tsx  # Dynamic color wheel copy-to-clipboard cards
    │   ├── BudgetPlanner.tsx # Cost comparative charts in INR
    │   ├── ShoppingCard.tsx  # Amazon/IKEA visual product list
    │   └── DesignReport.tsx  # Multisection canvas PDF compiler
    └── lib/
        ├── gemini.ts         # Generative model instantiations & prompts
        └── storage.ts        # Client-side DB models & preset datasets
```

---

## ⚡ Quick Deployment Guide (Works completely FREE)

Since you don't have Node.js installed globally on your local machine, **Vercel** provides the fastest, most reliable way to compile and host your project in the cloud for free in less than 3 minutes.

### Step 1: Initialize Git
Open a terminal in the `decormind-ai` desktop folder and initialize git:
```bash
git init
git add .
git commit -m "feat: release DecorMind AI V1.0"
```

### Step 2: Push to GitHub
1. Log in to your GitHub account (or create one for free at [github.com](https://github.com/)).
2. Click **New Repository** and name it `decormind-ai`. Do not add a README or gitignore.
3. Link your local project and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/decormind-ai.git
git branch -M main
git push -u origin main
```

### Step 3: 1-Click Deploy on Vercel
1. Create a free hosting account at [vercel.com](https://vercel.com/) (select "Sign up with GitHub").
2. Click **Add New** > **Project** and select your `decormind-ai` repository.
3. Under the **Environment Variables** accordion, add your Gemini Key:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: *[Paste your free key from Google AI Studio]*
4. Click **Deploy**. Vercel will spin up a server, compile your Next.js and Tailwind structures, compress all files, and give you a live production URL!

---

## 🛠️ Local Development (Once Node.js is installed)

To run the application on your computer:
1. Download and install Node.js (LTS version) from [nodejs.org](https://nodejs.org/).
2. Open your shell in `decormind-ai` and install dependencies:
   ```bash
   npm install
   ```
3. Open your `.env.local` file and replace `your_gemini_api_key_here` with your live Google AI Studio API key.
4. Launch the local developer server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎯 Architectural Prompts Engineering

To generate the gorgeous "After" images, Gemini analyzes the current room layout and compiles a high-density, cinema-style prompt for **Pollinations.ai**. For example:
> *"A gorgeous, highly professional architectural digest interior design photo of a beautiful Living Room completely renovated in Japandi Fusion style. Features low-slung oak furniture, neutral warm-cream walls, click-lock wooden SPC flooring planks, warm recessed border lighting, single large jute floor rug, and a small green ficus planter in the corner. Highly space-efficient, premium ambiance, clean, photorealistic, 4k."*

---

## 📈 Scaling to Supabase Cloud Database (Optional)

Currently, all makeovers and chat flows save instantly in `localStorage` which keeps the app completely free and requires no backend database setup. 

To scale this to a cloud database with email sign-ups:
1. Install Supabase client: `npm install @supabase/supabase-js`.
2. Configure your cloud tokens in `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL=...`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
3. Swap standard client-saving actions inside `src/lib/storage.ts` to push row models directly into your Supabase database.
