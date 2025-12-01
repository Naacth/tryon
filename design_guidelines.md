# AI Virtual Fashion Try-On - Design Guidelines

## Design Approach
**Reference-Based Design** drawing from modern fashion e-commerce leaders (Instagram's visual-first interface, Pinterest's discovery model, Zalora's product showcase) combined with contemporary SaaS clarity. This creates a premium, trust-building experience essential for AI-powered fashion technology.

## Core Design Principles
1. **Visual Supremacy**: Product imagery and try-on results are the hero
2. **Confidence Through Clarity**: Streamlined workflows reduce friction in the try-on process
3. **Premium Simplicity**: Clean, spacious layouts that let fashion shine
4. **Trust Signals**: Professional presentation builds credibility for AI technology

---

## Typography

**Font Stack**: 
- **Primary**: Inter (headings, UI elements) - via Google Fonts
- **Secondary**: DM Sans (body text, descriptions) - via Google Fonts

**Hierarchy**:
- Hero Headlines: 4xl-6xl, font-bold (48-60px desktop)
- Section Titles: 3xl-4xl, font-semibold (36-48px)
- Card Titles: xl-2xl, font-medium (20-30px)
- Body Text: base-lg, font-normal (16-18px)
- Labels/Metadata: sm-base, font-medium (14-16px)
- Buttons: base, font-semibold, uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 8, 12, 16, 24** for consistent rhythm
- Component padding: p-4, p-8
- Section spacing: py-16, py-24 (desktop), py-12 (mobile)
- Card gaps: gap-8, gap-12
- Element margins: mb-4, mb-8, mb-12

**Grid Structure**:
- Container: max-w-7xl mx-auto px-4
- Product grids: 4 columns desktop (grid-cols-4), 2 columns tablet (md:grid-cols-2), 1 column mobile
- Try-on interface: 2-column split (50/50) for upload/preview on desktop, stacked mobile

**Responsive Breakpoints**: 
- Mobile-first approach
- Tablet: md (768px)
- Desktop: lg (1024px)
- Wide: xl (1280px)

---

## Component Library

### Navigation
**Main Header** (sticky position):
- Logo left, navigation center, CTA button right
- Height: h-16 to h-20
- Backdrop blur on scroll
- Mobile: Hamburger menu with slide-out drawer

### Hero Section
**Visual-First Hero**:
- Full-width background with fashion model demonstrating try-on
- Centered content overlay with headline + subheadline + dual CTAs
- Height: min-h-screen on landing, min-h-[70vh] on internal pages
- Primary CTA: Large button with backdrop blur background
- Secondary CTA: Ghost button with backdrop blur

### Try-On Interface
**Upload Zone** (left panel):
- Large dotted border drop zone with upload icon (Heroicons)
- "Drag & drop or click to upload" centered text
- Thumbnail preview after upload with remove option
- Recommended image specs displayed below

**Preview Panel** (right panel):
- Live preview area with loading skeleton
- Processing indicator with smooth progress bar
- Result display with zoom functionality
- Action buttons: Save, Share, Try Another below preview

### Product Catalog
**Product Cards**:
- Image top (4:5 aspect ratio)
- Product name (font-medium, text-lg)
- Price (font-bold, text-xl)
- Quick try-on button overlays on hover
- Rounded corners: rounded-lg
- Shadow: hover:shadow-xl transition

**Filters Sidebar**:
- Collapsible sections for Category, Size, Color, Style
- Checkbox groups with counts
- Clear all filters button at top

### Gallery Section
**Saved Results Grid**:
- Masonry layout showcasing saved try-ons
- 3 columns desktop, 2 tablet, 1 mobile
- Each card: Image + product name + timestamp
- Delete and share icons on hover overlay

### Call-to-Action Sections
**Feature Highlights** (3-column grid):
- Icon top (Heroicons outline style)
- Title + description
- Centered alignment
- Spacing: gap-12

**Trust Signals**:
- Stats banner: 4-column grid showing metrics (70% fewer returns, 10k+ users, etc.)
- Large numbers with small labels
- py-24 section spacing

### Forms & Inputs
**Upload Button**:
- Large touch target: min-h-12
- Icon + text label
- Rounded: rounded-full

**Input Fields** (if needed):
- Height: h-12
- Padding: px-4
- Border: rounded-lg with focus ring
- Labels above inputs

### Footer
**Rich Footer**:
- 4-column layout: About, Features, Support, Social
- Newsletter signup: Email input + button
- Logo and tagline at top
- Copyright and links at bottom
- Padding: py-16

---

## Icons
**Library**: Heroicons (via CDN)
- Upload: CloudArrowUpIcon
- Camera: CameraIcon  
- Heart: HeartIcon
- Share: ShareIcon
- Filter: FunnelIcon
- Check: CheckCircleIcon

---

## Images

### Hero Section
**Primary Hero Image**:
- Full-width fashion model photo demonstrating the virtual try-on technology
- Image shows someone in fashionable attire in a modern, well-lit setting
- Aspect ratio: 16:9 on desktop, 4:3 on mobile
- Placement: Background with overlay gradient for text readability

### Product Catalog
**Product Images**:
- High-quality clothing photos on clean white/neutral backgrounds
- Consistent 4:5 aspect ratio for all product cards
- Mix of flat lays and on-model shots

### Feature Section
**Demo Screenshots**:
- Before/after comparison images showing the try-on technology in action
- Screenshots of the mobile app interface
- Placement: Within feature cards and testimonial sections

### Trust Section
**Brand Logos** (if applicable):
- Partner/client logos in grayscale
- Consistent height across all logos

---

## Special Interactions

**Image Upload**: Drag-and-drop with visual feedback (border color change)
**Try-On Processing**: Progress indicator with percentage
**Product Grid**: Infinite scroll with skeleton loaders
**Image Zoom**: Click to expand try-on results in modal

---

## Accessibility
- Focus states: Visible ring on all interactive elements
- Alt text: Descriptive text for all images
- ARIA labels: Proper labeling for icon buttons
- Keyboard navigation: Full support for tab navigation
- Contrast: Ensure text meets WCAG AA standards