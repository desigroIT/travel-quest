# Ceylon Wild Escapes - ස්ථාපන මාර්ගෝපදේශය

## 🚀 ව්‍යාපෘතිය ආරම්භ කිරීම

### 1. පූර්ව අවශ්‍යතා
ඔබගේ පරිගණකයේ මේවා install කර තිබිය යුතුයි:
- Node.js (අනුවාදය 18 හෝ ඊට වැඩි)
- npm හෝ yarn package manager
- VS Code හෝ වෙනත් code editor එකක්

### 2. ව්‍යාපෘතිය ස්ථාපනය කිරීම

```bash
# Dependencies install කරන්න
npm install

# Development server එක ආරම්භ කරන්න
npm run dev
```

වෙබ් අඩවිය මෙතැන විවෘත වෙයි: **http://localhost:3000**

## 📁 ව්‍යාපෘති ව්‍යූහය

```
tin/
├── app/                    # සියලුම පිටු (Pages)
│   ├── page.tsx           # මුල් පිටුව (Home)
│   ├── gallery/           # ගැලරිය
│   ├── tours/             # චාරිකා
│   ├── destinations/      # ගමනාන්ත
│   ├── booking/           # වෙන්කරවා ගැනීම
│   └── ...
├── components/            # නැවත භාවිතා කළ හැකි UI කොටස්
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # මුල් section එක
│   ├── Footer.tsx        # පාද කොටස
│   └── ...
├── lib/                   # උපයෝගී functions සහ data
│   ├── data.ts           # Tours, testimonials ආදිය
│   └── utils.ts          # භාෂා translations
├── types/                 # TypeScript type definitions
└── public/               # Images, videos, audio
```

## 🎨 ඔබේ Content එක එකතු කිරීම

### චාරිකා (Tours) එකතු කිරීම

`lib/data.ts` ගොනුව විවෘත කර `tours` array එකට අලුත් tour එකක් එකතු කරන්න:

```typescript
{
  id: "my-new-tour",
  title: "ඔබේ චාරිකාවේ නම",
  description: "කෙටි විස්තරයක්",
  duration: "3 Days / 2 Nights",
  price: 1000,
  image: "https://your-image-url.jpg",
  category: "Wildlife Safari",
  highlights: [
    "විශේෂාංගය 1",
    "විශේෂාංගය 2"
  ],
  color: "#4A9B7F"
}
```

### රූප (Images) එකතු කිරීම

#### විකල්පය 1: Online URL භාවිතා කිරීම
```typescript
image: "https://your-website.com/image.jpg"
```

#### විකල්පය 2: Local images
1. රූප `public/images/` folder එකට copy කරන්න
2. භාවිතා කරන්න:
```typescript
image: "/images/your-photo.jpg"
```

### සාක්ෂි (Testimonials) එකතු කිරීම

`lib/data.ts` හි `testimonials` array එකට:

```typescript
{
  id: "new-testimonial",
  name: "පාරිභෝගික නම",
  country: "Sri Lanka",
  rating: 5,
  text: "ඔවුන්ගේ review එක මෙතන",
  videoUrl: "optional-video-url"  // අවශ්‍ය නම්
}
```

## 🌐 භාෂාව වෙනස් කිරීම

### සිංහල පරිවර්තන එකතු කිරීම

`lib/utils.ts` ගොනුවේ `translations` object එකේ:

```typescript
si: {
  nav: {
    home: "මුල් පිටුව",
    gallery: "ගැලරිය",
    // ... තවත් පරිවර්තන
  }
}
```

Website එකේ භාෂාව මාරු කිරීමට navbar එකේ ඇති 🌐 icon එක click කරන්න.

## 🎨 වර්ණ (Colors) වෙනස් කිරීම

`tailwind.config.ts` ගොනුවේ:

```typescript
emerald: {
  DEFAULT: '#ඔබේ_වර්ණය',
  light: '#ඔබේ_ලා_වර්ණය',
  dark: '#ඔබේ_තද_වර්ණය',
}
```

## 📝 Forms සම්බන්ධ කිරීම

### Booking Form Email එකක් වෙත යැවීමට

`app/booking/page.tsx` හි `handleSubmit` function එක වෙනස් කරන්න:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // ඔබේ backend API එකට data එක යවන්න
  const response = await fetch('/api/booking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  
  if (response.ok) {
    alert('වෙන්කරවා ගැනීම සාර්ථකයි!');
  }
};
```

## 🖼️ Gallery එකට රූප එකතු කිරීම

`lib/data.ts` හි `galleryImages` array එකට:

```typescript
{
  id: "new-image",
  url: "image-url.jpg",
  title: "රූපයේ නම",
  description: "විස්තරය",
  category: "Big Cats",  // හෝ "Birds", "Elephants"
  location: "Yala"
}
```

## 🔊 Sound Effects එකතු කිරීම

1. Audio files (`.mp3`) `public/audio/` folder එකට දමන්න:
   - `leopard.mp3`
   - `elephant.mp3`
   - `birds.mp3`

2. `components/ToursSection.tsx` හි `playSound` function එක update කරන්න:

```typescript
const playSound = () => {
  if (soundEnabled) {
    const audio = new Audio(`/audio/${tour.category.toLowerCase()}.mp3`);
    audio.volume = 0.3;
    audio.play();
  }
};
```

## 🚀 Production සඳහා Build කිරීම

```bash
# Production build එකක් සාදන්න
npm run build

# Production server එක ආරම්භ කරන්න
npm start
```

## 📱 Mobile View එක පරීක්ෂා කිරීම

1. Browser එකේ Developer Tools විවෘත කරන්න (F12)
2. Device toolbar toggle කරන්න (Ctrl+Shift+M)
3. විවිධ device sizes තෝරන්න

## ⚡ Performance Tips

### රූප Optimize කිරීම
- WebP format භාවිතා කරන්න
- රූප compress කරන්න (TinyPNG.com)
- Next.js Image component භාවිතා කරන්න

### Loading Speed වැඩි කිරීම
```typescript
import Image from 'next/image';

<Image
  src="/images/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  priority  // Hero images සඳහා
/>
```

## 🐛 Common Issues & Solutions

### Issue: Server start නොවෙයි
```bash
# node_modules delete කර නැවත install කරන්න
rm -rf node_modules
npm install
npm run dev
```

### Issue: Styles නොපෙනෙයි
```bash
# Tailwind cache එක clear කරන්න
npm run build
```

### Issue: Images load නොවෙයි
- URL එක නිවැරදි ද බලන්න
- Public folder එකේ path එක නිවැරදි ද බලන්න
- Image file name case-sensitive ද බලන්න

## 📞 තව උදව් අවශ්‍ය නම්

- `PROJECT_OVERVIEW.md` ගොනුව කියවන්න
- Component files පරීක්ෂා කරන්න (`/components/`)
- Data structure එක බලන්න (`/lib/data.ts`)

## ✅ Check List (Launch කිරීමට පෙර)

- [ ] සියලුම පිටු වැඩ කරනවා ද?
- [ ] Mobile view හොඳින් පෙනෙනවා ද?
- [ ] Forms සාර්ථකව submit වෙනවා ද?
- [ ] Images හොඳින් load වෙනවා ද?
- [ ] භාෂා මාරු කිරීම වැඩ කරනවා ද?
- [ ] Animations smooth ද?
- [ ] Contact details නිවැරදි ද?

## 🎉 සාර්ථකයි!

ඔබේ Ceylon Wild Escapes website එක දැන් සම්පූර්ණයෙන්ම ක්‍රියාත්මකයි!

---

**සුභ පැතුම්! 🐆🌿**
