# AirTac — Production Website

Premium AC & HVAC landing page with full admin panel for AirTac.ae.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Next.js API Routes
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcrypt + httpOnly cookies

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo>
cd airtac
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/airtac
JWT_SECRET=your_32_char_random_secret_here
```

### 3. Seed the database

```bash
npm run seed
```

This creates:
- Admin user: `admin` / `AirTac@2024!`
- Default site content

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page.  
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the admin panel.

---

## Admin Panel

| URL | Description |
|-----|-------------|
| `/admin` | Login page |
| `/admin/dashboard` | Content management dashboard |

**Default credentials:**
- Username: `admin`
- Password: `AirTac@2024!`

> ⚠️ Change the password immediately after first login in production.

### Admin Features

- Edit all text content (hero, services, why choose us, contact, footer)
- Add/edit/remove services with icons
- Upload and manage banner images
- Change WhatsApp number dynamically
- Toggle sections ON/OFF
- Update SEO meta tags

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `MONGODB_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — Random 32+ char string

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | JWT signing secret (32+ chars) |
| `NEXT_PUBLIC_SITE_URL` | Optional | Production URL |

---

## Project Structure

```
airtac/
├── app/
│   ├── page.tsx              # Landing page (server component)
│   ├── layout.tsx            # Root layout + metadata
│   ├── globals.css           # Global styles
│   ├── admin/
│   │   ├── page.tsx          # Admin login
│   │   └── dashboard/
│   │       └── page.tsx      # Admin dashboard
│   └── api/
│       ├── auth/login/       # POST — authenticate
│       ├── auth/logout/      # POST — clear session
│       ├── auth/me/          # GET — check auth
│       ├── content/          # GET/PATCH — site content
│       └── upload/           # POST — image upload
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── BannerSlider.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── WhatsAppButton.tsx    # Floating WhatsApp button
├── lib/
│   ├── db.ts                 # MongoDB connection
│   ├── auth.ts               # JWT utilities
│   ├── rateLimit.ts          # Login rate limiting
│   ├── sanitize.ts           # Input sanitization
│   ├── seed.ts               # DB seed script
│   └── models/
│       ├── User.ts           # Admin user model
│       └── Content.ts        # Site content model
├── middleware.ts             # Route protection
└── public/
    ├── favicon.svg
    └── uploads/              # Uploaded images (gitignored)
```

---

## Security

- Passwords hashed with bcrypt (12 rounds)
- JWT stored in httpOnly cookies (XSS-safe)
- Login rate limited: 5 attempts / 15 minutes per IP
- All admin inputs sanitized (XSS/injection prevention)
- Admin routes protected by middleware
- File uploads: type + size validated (images only, max 5 MB)

---

## WhatsApp Integration

The floating WhatsApp button and all CTAs open:

```
https://wa.me/971502570017?text=Hi%20AirTac%2C%20I'd%20like%20to%20know%20more.
```

The number and pre-filled message are editable from the admin panel under **Contact Settings**.
