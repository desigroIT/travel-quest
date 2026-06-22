# 🚀 Quick Reference Card - Ceylon Wild Escapes

## 📡 Server Access
```
Local:   http://localhost:3000
Network: http://192.168.1.7:3000
Status:  🟢 RUNNING
```

## 🎯 Key Features Locations

| Feature | File Location |
|---------|--------------|
| **3D Hero Section** | `components/Hero.tsx` |
| **Bento Grid Founder** | `components/BehindTheLens.tsx` |
| **3D Tour Cards** | `components/ToursSection.tsx` |
| **Infinite Marquee** | `components/TestimonialsSection.tsx` |
| **Magnetic Footer** | `components/Footer.tsx` |
| **Booking Form** | `app/booking/page.tsx` |
| **Language Toggle** | `components/Navbar.tsx` |
| **Smooth Scroll** | `components/SmoothScroll.tsx` |

## 🎨 Customization Quick Tips

### Change Accent Color
```typescript
// tailwind.config.ts
emerald: {
  DEFAULT: '#4A9B7F',  // ← Change this
}
```

### Add New Tour
```typescript
// lib/data.ts → tours array
{
  id: "your-tour",
  title: "TOUR NAME",
  description: "Description",
  duration: "X Days / Y Nights",
  price: 1000,
  image: "url",
  category: "Type",
  highlights: ["Feature 1", "Feature 2"],
  color: "#YourColor"
}
```

### Update Translations
```typescript
// lib/utils.ts → translations object
en: { /* English text */ }
si: { /* සිංහල පෙළ */ }
```

### Replace Images
```typescript
// Option 1: Use your own URL
image: "https://your-website.com/photo.jpg"

// Option 2: Local files
// 1. Add to public/images/
// 2. Reference as:
image: "/images/your-photo.jpg"
```

## 📋 Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production

# Cleanup
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Remove packages
npm install          # Reinstall packages
```

## 🌐 Language Toggle

Click the **🌐 Globe icon** in navbar to switch:
- **EN** → English
- **සිං** → Sinhala

## 📱 Pages Overview

| Page | Route | Key Feature |
|------|-------|-------------|
| Home | `/` | Hero + Tours + Testimonials |
| Gallery | `/gallery` | Filterable + Lightbox |
| Tours | `/tours` | All expeditions |
| Destinations | `/destinations` | National parks |
| Prints | `/prints` | Fine art shop |
| Blog | `/blog` | Wildlife stories |
| About | `/about` | Company + Founder |
| Contact | `/contact` | Contact form |
| Booking | `/booking` | Tour reservation ⭐ |

## 🎨 Design System

### Colors
```
Background: #0B0B0B (Obsidian)
Accent:     #4A9B7F (Emerald)
Text:       #EDEDED (Off-white)
```

### Fonts
```
Headings: Playfair Display (serif)
Body:     Inter (sans-serif)
```

### Spacing Scale
```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 2rem (32px)
lg: 4rem (64px)
xl: 8rem (128px)
```

## 🔧 Animation Controls

### Smooth Scroll (Lenis)
```typescript
// components/SmoothScroll.tsx
duration: 1.2  // Scroll speed
```

### Card Tilt Sensitivity
```typescript
// components/ToursSection.tsx
const rotateX = useTransform(mouseY, [-0.5, 0.5], [7, -7])
//                                    ↑ Adjust these numbers
```

### Marquee Speed
```typescript
// components/TestimonialsSection.tsx
animate-marquee  // CSS animation (30s duration)
// Change in tailwind.config.ts → keyframes
```

## 📝 Form Endpoints

### Booking Form
```typescript
// app/booking/page.tsx → handleSubmit
// Currently: console.log (frontend only)
// To connect: Replace with API call

await fetch('/api/booking', {
  method: 'POST',
  body: JSON.stringify(formData),
});
```

### Newsletter
```typescript
// components/Footer.tsx → handleSubscribe
// Same pattern as booking form
```

## 🎯 Performance Tips

### Optimize Images
```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/images/photo.jpg"
  width={800}
  height={600}
  alt="Description"
  priority  // For hero images
/>
```

### Lazy Load Components
```typescript
// For heavy components
const Component = dynamic(() => import('./Component'), {
  loading: () => <p>Loading...</p>
});
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Styles not updating | `rm -rf .next && npm run dev` |
| Port 3000 in use | `pkill -f "next dev"` |
| Images not loading | Check URL/path, verify public folder |
| Animations not smooth | Check browser GPU acceleration |
| Language not switching | Check LanguageContext Provider |

## 📚 Documentation Files

1. **FINAL_SUMMARY.md** - Complete overview
2. **PROJECT_OVERVIEW.md** - Detailed documentation
3. **SETUP_GUIDE_SI.md** - සිංහල ස්ථාපන මාර්ගෝපදේශය
4. **QUICK_REFERENCE.md** - This file

## 🎉 Status: COMPLETE ✅

All features implemented and working perfectly!

**Open browser:** http://localhost:3000

**Enjoy your premium wildlife tourism website!** 🐆🌿

---

*Questions? Check the documentation files or review component code.*
