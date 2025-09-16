# Insur. - Professional Insurance Website

A modern, responsive insurance company website built with Next.js 15, TypeScript, and Tailwind CSS. This project showcases professional insurance services with a clean, trustworthy design.

## 🚀 Features

- **Modern Design**: Clean, professional layout inspired by leading insurance websites
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Performance Optimized**: Fast loading with Next.js Image optimization
- **SEO Ready**: Proper meta tags and semantic HTML structure
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **TypeScript**: Full type safety throughout the application
- **Component-Based**: Reusable, maintainable React components

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Homepage
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx       # Custom button component
│   │   └── Card.tsx         # Card component
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── FeatureCards.tsx     # Feature highlights
│   ├── AboutSection.tsx     # About company section
│   ├── ServicesSection.tsx  # Insurance services grid
│   ├── TestimonialsSection.tsx # Customer testimonials
│   ├── CTASection.tsx       # Call-to-action section
│   └── Footer.tsx           # Site footer
```

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - Latest React features
- **ESLint** - Code linting and formatting

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd the-insurance-company
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design Features

### Color Palette
- **Primary Blue**: #2563eb (Professional, trustworthy)
- **Secondary Blue**: #1d4ed8 (Darker accents)
- **Gray Scale**: Various shades for text and backgrounds
- **White**: Clean, minimal backgrounds

### Typography
- **Headings**: Bold, impactful fonts for maximum readability
- **Body Text**: Clean, readable fonts with proper line spacing
- **Hierarchy**: Clear visual hierarchy with consistent sizing

### Layout
- **Grid System**: Responsive grid layouts for all screen sizes
- **Spacing**: Consistent padding and margins throughout
- **Components**: Modular, reusable component architecture

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🚀 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Font Optimization**: Google Fonts with display swap
- **Code Splitting**: Automatic code splitting with Next.js
- **Bundle Optimization**: Tree shaking and minification

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add to `src/app/page.tsx`
3. Follow the existing design patterns

### Styling
- All styles use Tailwind CSS classes
- Custom CSS variables in `globals.css`
- Component-specific styles in individual files

### Content Updates
- Update text content directly in component files
- Replace images by updating the `src` attributes
- Modify colors using Tailwind classes

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: info@insurancecompany.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using Next.js and Tailwind CSS