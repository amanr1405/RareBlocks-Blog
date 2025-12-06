# RareBlocks Blog - React Blog Application

A modern, responsive blog application built with React and Vite, featuring a dynamic blog listing system with detailed post views, pagination, and error handling.

## 🎯 Features

### Core Features
- **Dynamic Blog Posts** - Fetch and display blog posts from DummyJSON API
- **Single Post View** - View detailed post content with dedicated page
- **Pagination** - Browse posts with 5 posts per page (Previous/Next navigation and page buttons)
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **404 Error Page** - Custom error page for invalid routes
- **Loading States** - Full-screen spinner while data is loading
- **Navigation System** - Multi-page routing with React Router DOM

### Pages & Routes
- **Home** (`/`) - Landing page with hero section and featured content
- **All Posts** (`/allposts`) - Complete blog listing with pagination
- **Single Post** (`/posts/:id`) - Individual post detail page
- **404 Error** (`*`) - Custom error page for undefined routes

### UI Components
- **Navbar** - Responsive navigation with mobile hamburger menu
- **Hero Section** - Eye-catching landing banner with animations
- **Blog Cards** - Stylish card layout for post listings
- **Loader** - Full-screen loading spinner
- **Footer** - Site footer with links
- **Pagination Controls** - Next/Previous buttons and page number navigation

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **React Router DOM 7.10.1** - Client-side routing
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Tailwind CSS Vite 4.1.17** - Vite plugin for Tailwind CSS

### Development Tools
- **ESLint 9.39.1** - Code quality and linting
- **React Content Loader 7.1.1** - Skeleton loading components

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/amanr1405/RareBlocks-Blog
cd blog
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── BlogItem.jsx      # Blog listing with pagination
│   ├── Card.jsx          # Card component
│   ├── Error.jsx         # 404 Error page
│   ├── Heroic.jsx        # Hero section with animation
│   ├── Loader.jsx        # Loading spinner
│   ├── Navbar.jsx        # Navigation bar
│   ├── Viewer.jsx        # Testimonials/viewer section
│   └── components.css    # Component styles
├── App.jsx               # Main app component
├── Home.jsx              # Home page
├── Post.jsx              # Posts wrapper component
├── Singlepost.jsx        # Single post detail page
├── Footer.jsx            # Footer component
├── main.jsx              # App entry point
└── index.css             # Global styles
```

## 🌐 API Integration

The application uses the **DummyJSON API** for fetching blog posts:

```
Base URL: https://dummyjson.com
Endpoint: /posts
Endpoint: /posts/:id
```

**Features:**
- Fetches posts dynamically based on route parameters
- Error handling for failed requests
- Loading states during data fetch

## ✨ Key Features Breakdown

### Pagination System
- Display 5 posts per page
- Previous/Next navigation buttons (hidden on mobile)
- Page number buttons for direct navigation
- Disabled state for boundary pages

### Mobile Responsiveness
- Hamburger menu on mobile navigation
- Responsive grid layouts (1 col mobile → 3 col desktop)
- Hidden/shown elements based on screen size
- Optimized touch interactions

### Error Handling
- 404 Page Not Found component
- Loading spinner during data fetch
- Fallback UI for missing data
- Route-based error boundaries

### Animations
- Image translation animation in hero section
- Smooth transitions and hover effects
- Loading spinner animation

## 🎨 Design System

- **Color Scheme**: Dark theme (gray-900, gray-800) with accent colors
- **Typography**: Font families: `pj` (heading), `inter` (body)
- **Spacing**: Tailwind's standard spacing scale
- **Shadows**: Consistent shadow effects for depth
- **Rounded Corners**: 8px (rounded-lg) to 16px (rounded-xl)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: 1024px+ (lg, xl, 2xl)

## 🔧 Configuration

- **Vite Config**: `vite.config.js`
- **ESLint Config**: `eslint.config.js`
- **Package Config**: `package.json`

## 🚀 Performance Optimizations

- Lazy loading of components
- Optimized image handling
- Responsive image scaling
- Efficient re-renders with React hooks
- CSS-in-JS for dynamic styling

## 📄 License

This project is part of the RareBlocks Blog collection.

## 👤 Author

[amanr1405](https://github.com/amanr1405)

---

**Last Updated**: December 2025
