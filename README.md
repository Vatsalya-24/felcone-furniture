# Custom Furniture Website

A modern, interactive furniture website that allows customers to upload images of any furniture or item they want to create a custom version of. Built with Next.js, React, and Tailwind CSS.

## 🚀 Features

### Main Features
- **Custom Furniture Service**: Upload any furniture image and get a custom quote
- **Image Upload & Validation**: Drag-and-drop image upload with client-side validation
- **Cost Estimation**: AI-powered cost estimation based on uploaded images
- **Call Booking**: Schedule design consultations with experts
- **Buy Furniture**: Browse and purchase from curated furniture collection
- **Responsive Design**: Mobile-first design that works on all devices

### Technical Features
- **Modern UI/UX**: Smooth animations and transitions using Framer Motion
- **Image Processing**: Client-side image validation and preview
- **Form Handling**: React Hook Form for efficient form management
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Component Architecture**: Reusable, modular React components

## 🛠️ Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth interactions
- **React Dropzone**: File upload component
- **React Hook Form**: Form handling and validation
- **Lucide React**: Beautiful icon library

### Backend (Recommended)
- **Supabase**: Database, authentication, and file storage
- **Vercel**: Frontend deployment platform
- **Cloudinary**: Image processing and optimization

## 📁 Project Structure

```
custom-furniture-website/
├── app/                          # Next.js App Router
│   ├── custom/                   # Custom furniture page
│   ├── buy/                      # Buy furniture page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # Reusable components
│   ├── Header.tsx                # Navigation header
│   ├── Footer.tsx                # Site footer
│   ├── Hero.tsx                  # Landing page hero
│   ├── CustomFurnitureSection.tsx # Custom furniture section
│   ├── BuyFurnitureSection.tsx   # Buy furniture section
│   ├── CategoriesSection.tsx     # Product categories
│   ├── TestimonialsSection.tsx   # Customer testimonials
│   ├── LoadingSkeleton.tsx       # Loading states
│   ├── ImageUpload.tsx           # Image upload component
│   ├── CostEstimation.tsx        # Cost estimation component
│   └── CallBooking.tsx           # Call booking component
├── public/                       # Static assets
│   ├── images/                   # Image assets
│   └── fonts/                    # Custom fonts
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── next.config.js                # Next.js configuration
└── README.md                     # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd custom-furniture-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Styling
The project uses Tailwind CSS for styling. Key customization points:

- **Colors**: Update `tailwind.config.js` to change the color scheme
- **Fonts**: Modify font families in the config
- **Animations**: Customize animations in the config file

### Components
All components are modular and can be easily customized:

- **Header**: Update navigation links and branding
- **Hero**: Modify the landing page content
- **Custom Furniture**: Adjust the upload and estimation flow
- **Buy Furniture**: Update product categories and layout

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configuration:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Image Upload Configuration
NEXT_PUBLIC_MAX_FILE_SIZE=10485760  # 10MB
NEXT_PUBLIC_ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
```

### Supabase Setup
1. Create a new Supabase project
2. Set up the database schema for:
   - User uploads
   - Cost estimations
   - Call bookings
   - Product catalog
3. Configure storage buckets for image uploads
4. Set up Row Level Security (RLS) policies

## 📱 Features Overview

### Custom Furniture Flow
1. **Image Upload**: Users drag and drop furniture images
2. **Validation**: Client-side validation for file type, size, and content
3. **Cost Estimation**: AI-powered analysis and pricing
4. **Call Booking**: Schedule consultations with design experts
5. **Project Management**: Track custom orders through completion

### Buy Furniture Flow
1. **Browse**: Filter and search through product catalog
2. **Product Details**: View detailed product information
3. **Add to Cart**: Add items to shopping cart
4. **Checkout**: Complete purchase process
5. **Delivery**: Track order and delivery status

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically on every push

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔒 Security Considerations

### Image Upload Security
- Client-side validation for file types and sizes
- Server-side validation (implement in API routes)
- File type verification using magic numbers
- Size limits to prevent abuse
- Content scanning for inappropriate content

### Data Protection
- Implement proper authentication
- Use HTTPS for all communications
- Sanitize user inputs
- Implement rate limiting
- Regular security audits

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Test Coverage
- Unit tests for components
- Integration tests for user flows
- E2E tests for critical paths
- Image upload validation tests

## 📈 Performance Optimization

### Image Optimization
- Next.js Image component for automatic optimization
- WebP format support
- Lazy loading for better performance
- Responsive images for different screen sizes

### Code Splitting
- Dynamic imports for heavy components
- Route-based code splitting
- Component-level lazy loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

### Planned Features
- **3D Visualization**: 3D models of custom furniture
- **AR Preview**: Augmented reality furniture placement
- **AI Design Assistant**: Chatbot for design recommendations
- **Social Sharing**: Share custom designs on social media
- **Design Gallery**: Showcase of completed custom projects
- **Material Library**: Extensive material and finish options
- **Collaboration Tools**: Share designs with family/friends
- **Progress Tracking**: Real-time updates on custom orders

### Technical Improvements
- **PWA Support**: Progressive Web App capabilities
- **Offline Mode**: Basic functionality without internet
- **Advanced Analytics**: User behavior tracking
- **A/B Testing**: Optimize conversion rates
- **Performance Monitoring**: Real-time performance metrics
- **Error Tracking**: Comprehensive error logging

## 📊 Analytics & Monitoring

### Recommended Tools
- **Google Analytics**: User behavior tracking
- **Hotjar**: User session recordings
- **Sentry**: Error tracking and monitoring
- **Vercel Analytics**: Performance monitoring
- **Supabase Analytics**: Database performance

---

**Built with ❤️ for the future of custom furniture**
