# NxtGen Properties - Real Estate Platform

A modern, responsive real estate website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🏠 Modern, responsive design matching the mobile app aesthetic
- 🎨 Custom orange/coral color scheme
- ⚡ Built with Next.js 14 App Router
- 💅 Styled with Tailwind CSS
- 🖼️ Images from Unsplash
- 📱 Mobile-first responsive design
- ✨ Smooth animations and transitions
- 🎯 Clean, professional UI/UX

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Extract the project files
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
nxtgen-properties/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section with search
│   ├── PopularCities.tsx    # City listings
│   ├── FeaturedProperties.tsx  # Property cards
│   ├── ProjectLaunches.tsx  # New projects
│   ├── MarketTrends.tsx     # Market insights
│   ├── Tools.tsx            # Helpful tools
│   ├── CallToAction.tsx     # CTA section
│   └── Footer.tsx           # Footer
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors

The primary color scheme is defined in `tailwind.config.js`:
- Primary: Orange/Coral (#FF6B35)
- Dark: Navy Blue (#1A2332)

### Images

All images are loaded from Unsplash. Replace the URLs in component files to use your own images.

### Content

Update the data arrays in each component file to modify:
- Cities list
- Property listings
- Project launches
- Tools and features

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (icons)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for demonstration purposes.

## Author

Created with Claude AI
