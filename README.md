# Portfolio Website

A premium portfolio website for Elpi Manafi, Senior Software Engineer, built with React and featuring a VS Code-inspired design.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Features

- 🎨 VS Code/Cursor-inspired design
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive (desktop, tablet, mobile)
- ♿ Accessible with ARIA labels and keyboard navigation
- 🎯 Single page application with smooth transitions
- 🎭 Interactive components with hover effects

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
/src
  /components        # React components
    /ui              # Reusable UI components
  /data              # Content data files
  /styles            # Global styles and Tailwind
  App.jsx            # Main app component
  main.jsx           # Entry point

/public              # Static assets
```

## Customization

### Update Personal Info

Edit the following files:
- `/src/data/experience.js` - Work experience
- `/src/data/projects.js` - Projects
- `/src/data/skills.js` - Skills
- `/src/components/About.jsx` - Hero section
- `/src/components/Contact.jsx` - Contact information

### Add Resume

Place your resume PDF at `/public/resume.pdf`

### Add Company Logos

Add company logos to `/public/logos/` directory

## License

MIT

