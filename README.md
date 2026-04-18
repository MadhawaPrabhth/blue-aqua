# Blue Aqua Fish Farm - Full-Stack Website

A modern, premium, and professional business website for "Blue Aqua Fish Farm".

## Tech Stack
- **Frontend**: Next.js (App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons)
- **Backend**: Python FastAPI
- **Database**: MongoDB (using Motor async driver)

## Project Structure
- `client/`: Next.js frontend application.
- `server/`: FastAPI backend application.
- `server/app/`: Core backend logic (routes, models, schemas).
- `server/seed.py`: Database seeding script.

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.8+
- MongoDB (Running on `localhost:27017`)

### Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Seed the database:
   ```bash
   python seed.py
   ```
5. Start the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features
- **Responsive Navbar**: With glassmorphism and sticky effects.
- **Hero Slider**: Animated carousel for fish farm highlights.
- **Fish Collection**: Categorized listing of fish species with detailed info.
- **E-commerce Store**: Filterable product listing for food, accessories, and medicines.
- **Wholesale Portal**: Specialized inquiry system for bulk buyers.
- **Gallery**: Masonry grid for farm and livestock photos.
- **Contact System**: Inquiry forms and direct contact options.
- **SEO Ready**: Metadata and semantic HTML structure.

## UI/UX Design
- **Color Palette**: Deep Blue, Cyan, Aqua, and White.
- **Aesthetics**: Premium shadows, rounded sections (32px-60px), smooth Framer Motion animations, and elegant typography (Inter).
- **Glassmorphism**: Subtle effects on overlays and cards.
