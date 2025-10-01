# ch.rentals - Swiss Accommodation Platform

A modern, full-featured accommodation booking platform specifically designed for Switzerland, combining the clean functionality of SBB.ch with the beautiful tourism aesthetics of MySwitzerland.ch.

## 🏔️ Features

### Core Functionality
- **Property Listings**: Browse accommodations across all 26 Swiss cantons
- **Advanced Search**: Filter by location, dates, guests, price, and amenities
- **Booking System**: Complete reservation system with pricing calculations
- **User Reviews**: Rating and review system for properties
- **Host Dashboard**: Property management for hosts
- **Messaging System**: Communication between hosts and guests

### Swiss-Specific Features
- **Canton-based Search**: Filter properties by Swiss cantons
- **Multi-language Support**: German, French, Italian, and English
- **Swiss Payment Integration**: Ready for Swiss payment methods
- **Local Expertise**: Curated Swiss destinations and experiences

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Icons**: Lucide React
- **Package Manager**: Bun

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- PostgreSQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ch-rentals
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/ch_rentals"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   # Create database
   createdb ch_rentals
   
   # Run migrations
   bunx prisma migrate dev
   
   # Seed with sample data
   bun run db:seed
   ```

5. **Start the development server**
   ```bash
   bun dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
ch-rentals/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage
│   ├── properties/        # Properties pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility functions
│   └── db.ts            # Database connection
├── prisma/              # Database schema and migrations
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Sample data
└── public/              # Static assets
```

## 🗄️ Database Schema

### Core Models
- **User**: Authentication and user profiles
- **Property**: Accommodation listings
- **Booking**: Reservation system
- **Review**: Rating and feedback system
- **Message**: Host-guest communication

### Key Features
- Multi-role support (Guest, Host, Admin)
- Swiss-specific location fields (canton, city)
- Comprehensive amenities tracking
- Booking status management

## 🎨 Design System

### Colors
- **Primary**: Swiss Red (#dc2626)
- **Secondary**: Charcoal (#1f2937)
- **Accent**: Gray (#6b7280)

### Typography
- **Primary Font**: Inter (Bold 700)
- **Secondary Font**: Inter (Regular 400)
- **Design Philosophy**: Clean, Swiss-inspired minimalism

## 🌍 Deployment

### Environment Setup
1. Set up production database
2. Configure environment variables
3. Run database migrations
4. Deploy to your preferred platform (Vercel, Railway, etc.)

### Production Checklist
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] SSL certificates installed
- [ ] Domain configured
- [ ] Monitoring set up

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏔️ About Switzerland

This platform celebrates Switzerland's 26 cantons:
- **German-speaking**: Zurich, Bern, Lucerne, Basel, Aargau, St. Gallen, Thurgau, Schaffhausen, Zug, Solothurn, Glarus, Appenzell, Schwyz, Uri, Unterwalden, Graubünden
- **French-speaking**: Vaud, Geneva, Neuchâtel, Jura, Fribourg, Valais
- **Italian-speaking**: Ticino
- **Romansh-speaking**: Graubünden (multilingual)

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Integration with Swiss public transport
- [ ] AI-powered recommendations
- [ ] Virtual property tours
- [ ] Sustainability ratings

## 📞 Support

For support, email support@ch.rentals or create an issue in this repository.

---

**Made with ❤️ in Switzerland** 🇨🇭
