# GlobalTechnoCorp - Enterprise Website

A professional, modern corporate website for GlobalTechnoCorp built with React, TypeScript, and Tailwind CSS. Features clean enterprise design inspired by Microsoft, AWS, and Google Cloud.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Enterprise Design**: Clean, professional UI following corporate standards
- **Fully Responsive**: Mobile-first design with seamless tablet and desktop layouts
- **Performance Optimized**: Fast loading with Vite build system
- **TypeScript Validated**: Type-safe form handling and component props
- **Accessibility Focused**: Semantic HTML and ARIA labels

## 📦 Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next-generation build tool

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
gtc/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components (Button, Card)
│   │   ├── layout/          # Layout components (Header, Footer, Container, Section)
│   │   └── sections/        # Page sections (Hero, CloudServices, etc.)
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── public/                  # Static assets
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

## 🎨 Design Philosophy

- **Clean & Professional**: No flashy animations or neon gradients
- **Enterprise Standards**: Following design patterns from Microsoft, AWS, and Google Cloud
- **Balanced Spacing**: Consistent 8px/10px spacing system
- **Subtle Interactions**: Gentle hover effects and transitions
- **Corporate Color Palette**: Blues, charcoal, and light greys

## 📄 Sections

1. **Header** - Sticky navigation with smooth scroll
2. **Hero** - Compelling headline with world map background
3. **Cloud Services** - Azure, AWS, GCP solutions
4. **Infrastructure** - High availability, DR, networking
5. **Automation & DevOps** - CI/CD, Kubernetes, IaC
6. **Product Development** - Full-stack, API, AI, SaaS
7. **About Us** - Mission, team, certifications
8. **Contact** - Form with TypeScript validation
9. **Footer** - Company info and links

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  'deep-slate': '#0d1117',
  'charcoal': '#1f2937',
  'blue-accent': '#2563eb',
  'light-grey': '#e5e7eb',
}
```

### Content
Each section is a separate component in `src/components/sections/`. Modify the content directly in these files.

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

This is a template project. Feel free to fork and customize for your needs.

---

Built with ❤️ for enterprise excellence
