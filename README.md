# TEDx University Website

A beautiful, modern website for TEDx University built with React 19, Vite 7, and Tailwind CSS 4.1. This website embodies the "implexity" theme - simple yet complex, with elegant design and smooth animations.

## 🚀 Features

- **Modern Design**: Clean, responsive design with glass morphism effects
- **Smooth Animations**: Custom CSS animations and transitions
- **Mobile-First**: Fully responsive across all devices
- **Interactive Components**: Dynamic forms, filters, and interactive elements
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Fast loading with Vite build tool
- **Accessibility**: WCAG compliant design

## 🎨 Design Theme

The website follows the "implexity" theme - simple yet complex:
- **Simple**: Clean layouts, intuitive navigation, easy-to-read typography
- **Complex**: Sophisticated animations, layered effects, detailed interactions
- **Color Palette**: Custom purple/blue gradient with accent colors
- **Typography**: Inter for body text, Poppins for headings
- **Animations**: Smooth transitions, hover effects, and scroll animations

## 📁 Project Structure

```
tedx-web-2025/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx      # Navigation bar
│   │   └── Footer.jsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Landing page
│   │   ├── About.jsx       # About page
│   │   ├── Speakers.jsx    # Speakers listing
│   │   ├── Schedule.jsx    # Event schedule
│   │   ├── Tickets.jsx     # Ticket booking
│   │   ├── Sponsors.jsx    # Sponsors showcase
│   │   ├── Team.jsx        # Team members
│   │   ├── Contact.jsx     # Contact form
│   │   └── FAQ.jsx         # FAQ page
│   ├── layouts/            # Layout wrappers
│   │   └── DefaultLayout.jsx
│   ├── routes/             # Routing configuration
│   │   └── index.jsx
│   ├── assets/             # Static assets
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Public assets
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4.1
- **Routing**: React Router DOM
- **Fonts**: Google Fonts (Inter, Poppins, JetBrains Mono)
- **Animations**: Custom CSS animations
- **Deployment**: Vercel, Netlify, or GitHub Pages ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tedx-web-2025
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5174`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Key Pages

### Home Page
- Hero section with animated background
- Statistics showcase
- Feature highlights
- Call-to-action sections

### Speakers Page
- Speaker grid with filtering
- Detailed speaker profiles
- Category-based filtering
- Featured speaker spotlight

### Tickets Page
- Multiple ticket tiers
- Interactive booking form
- Order summary
- Event details

### Schedule Page
- Timeline of events
- Filter by event type
- Event highlights
- Interactive schedule

### About Page
- Mission and values
- Team showcase
- Impact statistics
- Journey timeline

### Contact Page
- Contact form
- Team contacts
- FAQ section
- Multiple contact methods

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- Primary: Purple gradient
- Secondary: Blue gradient  
- Accent: Orange gradient
- Dark: Gray scale

### Fonts
- Inter: Body text
- Poppins: Headings
- JetBrains Mono: Code/monospace

### Animations
Custom animations are defined in `tailwind.config.js`:
- `fade-in`: Fade in effect
- `slide-up`: Slide up from bottom
- `slide-down`: Slide down from top
- `scale-in`: Scale in effect
- `float`: Floating animation

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with one click

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

### GitHub Pages
1. Add `"homepage": "https://username.github.io/repo-name"` to package.json
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deploy script: `"deploy": "gh-pages -d dist"`
4. Run `npm run build && npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- TEDx for the inspiration and guidelines
- React and Vite teams for the amazing tools
- Tailwind CSS for the utility-first framework
- Google Fonts for the beautiful typography

---

Built with ❤️ for TEDx University