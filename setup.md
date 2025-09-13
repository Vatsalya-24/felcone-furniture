# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   NEXT_PUBLIC_MAX_FILE_SIZE=10485760
   NEXT_PUBLIC_ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features Implemented

✅ **Custom Furniture Service**
- Image upload with drag-and-drop
- Client-side image validation
- Cost estimation with mock logic
- Call booking system

✅ **Buy Furniture Section**
- Product catalog with filtering
- Search functionality
- Grid/List view modes
- Shopping cart integration

✅ **Modern UI/UX**
- Responsive design
- Smooth animations with Framer Motion
- Loading states and skeletons
- Interactive components

✅ **Navigation Updates**
- "Rent" changed to "Custom" throughout
- "Unlimited" references removed
- Updated navigation structure

## Next Steps

1. **Backend Integration**
   - Set up Supabase project
   - Configure database schema
   - Implement API routes

2. **Image Processing**
   - Add server-side validation
   - Implement image optimization
   - Set up cloud storage

3. **Payment Integration**
   - Add Stripe or similar payment processor
   - Implement checkout flow
   - Add order management

4. **Testing**
   - Add unit tests
   - Implement E2E testing
   - Set up CI/CD pipeline

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform
