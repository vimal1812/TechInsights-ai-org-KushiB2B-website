# Beyond Invitation - B2B E-commerce Platform

A modern B2B e-commerce platform for wedding cards and invitation boxes, built with Nuxt.js and designed to integrate with Frappe backend.

## Tech Stack

- **Frontend**: Nuxt.js 3 (Vue 3)
- **State Management**: Pinia
- **Styling**: Vanilla CSS with custom design system
- **Backend**: Frappe Framework (API integration ready)

## Features

- 🎨 Elegant wedding-themed design (maroon, gold, cream color scheme)
- 📱 Fully responsive mobile-first design
- 🛒 E-commerce functionality (cart, favorites, checkout)
- 👥 B2B features (bulk ordering, MOQ display, tier pricing)
- 🔐 Authentication & user management (ready for Frappe integration)
- 🔍 Product search and advanced filtering
- ⭐ Product reviews and ratings
- 📦 Order management and tracking
- 💳 Multi-step checkout process
- 📧 Newsletter subscription

## Project Structure

```
beyond-invitation/
├── assets/
│   └── css/
│       └── main.css          # Design system & utilities
├── components/
│   ├── Header.vue            # Sticky header with navigation
│   └── Footer.vue            # Footer with links & newsletter
├── layouts/
│   └── default.vue           # Main layout
├── pages/
│   └── index.vue             # Home page
├── stores/                   # Pinia stores (to be added)
├── composables/              # Composable functions (to be added)
├── app.vue                   # Root component
├── nuxt.config.ts            # Nuxt configuration
└── package.json

```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your Frappe backend URL and API credentials

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Configuration

### Environment Variables

- `FRAPPE_API_URL`: Your Frappe backend API URL
- `FRAPPE_API_SECRET`: API secret for authentication
- `APP_URL`: Your application URL

### Frappe Integration

The application is designed to integrate with Frappe Framework for:
- User authentication & management
- Product catalog
- Order processing
- Customer management
- Inventory sync

API endpoints will be configured in the composables/stores.

## Design System

### Colors
- **Primary**: Deep Maroon (#8B4366) - Main brand color
- **Secondary**: Soft Cream (#F5F1ED) - Background accents
- **Accent**: Gold (#D4AF37) - CTAs and highlights
- **Neutral**: Gray scale for text and UI elements

### Typography
- **Headings**: Playfair Display (serif) - Elegant wedding aesthetic
- **Body**: Inter (sans-serif) - Clean readability

### Components
- Buttons (primary, secondary, accent, outline variants)
- Cards with hover effects
- Form inputs with focus states
- Badges and labels
- Responsive grid system

## Next Steps

1. **API Integration**: Create composables for Frappe API calls
2. **State Management**: Set up Pinia stores for cart, auth, products
3. **Authentication**: Implement login/register pages
4. **Product Pages**: Build product listing and detail pages
5. **Cart & Checkout**: Complete e-commerce flow
6. **User Dashboard**: Customer account management
7. **Testing**: Add unit and E2E tests
8. **Performance**: Optimize images and code splitting

## Contributing

This is a B2B platform for Beyond Invitation. Please follow the existing code style and design patterns.

## License

Proprietary - TechInsight AI © 2024

