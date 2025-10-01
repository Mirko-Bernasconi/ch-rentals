import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create sample users
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  const host1 = await prisma.user.create({
    data: {
      name: 'Hans Müller',
      email: 'hans@example.com',
      password: hashedPassword,
      role: 'HOST',
    },
  })

  const host2 = await prisma.user.create({
    data: {
      name: 'Marie Dubois',
      email: 'marie@example.com',
      password: hashedPassword,
      role: 'HOST',
    },
  })

  const guest1 = await prisma.user.create({
    data: {
      name: 'John Smith',
      email: 'john@example.com',
      password: hashedPassword,
      role: 'GUEST',
    },
  })

  // Create sample properties
  const properties = [
    {
      title: 'Alpine Chalet in Grindelwald',
      description: 'Beautiful traditional Swiss chalet with stunning views of the Eiger, Mönch, and Jungfrau mountains. Perfect for families and groups seeking an authentic Alpine experience.',
      price: 280,
      location: 'Grindelwald, Bernese Oberland',
      canton: 'Bern',
      city: 'Grindelwald',
      address: 'Dorfstrasse 123, 3818 Grindelwald',
      latitude: 46.6240,
      longitude: 8.0411,
      bedrooms: 4,
      bathrooms: 2,
      maxGuests: 8,
      amenities: ['Wifi', 'Mountain View', 'Fireplace', 'Kitchen', 'Parking', 'Balcony'],
      images: [
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host1.id,
    },
    {
      title: 'Modern Apartment in Zurich Old Town',
      description: 'Stylish apartment in the heart of Zurich\'s historic old town. Walking distance to major attractions, restaurants, and shopping. Perfect for business travelers and city explorers.',
      price: 195,
      location: 'Zurich, Zurich',
      canton: 'Zurich',
      city: 'Zurich',
      address: 'Niederdorfstrasse 45, 8001 Zurich',
      latitude: 47.3769,
      longitude: 8.5417,
      bedrooms: 2,
      bathrooms: 1,
      maxGuests: 4,
      amenities: ['Wifi', 'City Center', 'Balcony', 'Kitchen', 'Public Transport'],
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host2.id,
    },
    {
      title: 'Lakeside Villa in Montreux',
      description: 'Luxurious villa overlooking Lake Geneva with private garden and dock. Experience the Swiss Riviera in style with panoramic lake and mountain views.',
      price: 450,
      location: 'Montreux, Lake Geneva Region',
      canton: 'Vaud',
      city: 'Montreux',
      address: 'Route de Chillon 78, 1820 Montreux',
      latitude: 46.4312,
      longitude: 6.9123,
      bedrooms: 5,
      bathrooms: 3,
      maxGuests: 10,
      amenities: ['Wifi', 'Lake View', 'Garden', 'Private Dock', 'Kitchen', 'Parking', 'Terrace'],
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host1.id,
    },
    {
      title: 'Cozy Cabin in Zermatt',
      description: 'Traditional wooden cabin with direct views of the iconic Matterhorn. Perfect for skiing in winter and hiking in summer. Authentic Swiss mountain experience.',
      price: 320,
      location: 'Zermatt, Valais',
      canton: 'Valais',
      city: 'Zermatt',
      address: 'Oberdorfstrasse 12, 3920 Zermatt',
      latitude: 46.0207,
      longitude: 7.7491,
      bedrooms: 3,
      bathrooms: 2,
      maxGuests: 6,
      amenities: ['Wifi', 'Matterhorn View', 'Fireplace', 'Kitchen', 'Ski Storage', 'Sauna'],
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host2.id,
    },
    {
      title: 'Historic Townhouse in Basel',
      description: 'Beautifully restored 16th-century townhouse in Basel\'s cultural district. Close to museums, galleries, and the Rhine River. Perfect blend of history and modern comfort.',
      price: 165,
      location: 'Basel, Basel-Stadt',
      canton: 'Basel-Stadt',
      city: 'Basel',
      address: 'Spalenberg 23, 4051 Basel',
      latitude: 47.5596,
      longitude: 7.5886,
      bedrooms: 3,
      bathrooms: 2,
      maxGuests: 6,
      amenities: ['Wifi', 'Historic Building', 'City Center', 'Kitchen', 'Courtyard'],
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host1.id,
    },
    {
      title: 'Mountain Lodge in Davos',
      description: 'Rustic mountain lodge perfect for winter sports enthusiasts and summer hikers. Located in the heart of the Swiss Alps with easy access to ski slopes and hiking trails.',
      price: 240,
      location: 'Davos, Graubünden',
      canton: 'Graubünden',
      city: 'Davos',
      address: 'Bergstrasse 56, 7270 Davos Platz',
      latitude: 46.8043,
      longitude: 9.8307,
      bedrooms: 4,
      bathrooms: 2,
      maxGuests: 8,
      amenities: ['Wifi', 'Mountain View', 'Fireplace', 'Kitchen', 'Ski Storage', 'Parking', 'Terrace'],
      images: [
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ],
      hostId: host2.id,
    }
  ]

  for (const propertyData of properties) {
    await prisma.property.create({
      data: propertyData,
    })
  }

  // Create sample bookings
  const property1 = await prisma.property.findFirst({
    where: { title: 'Alpine Chalet in Grindelwald' }
  })

  if (property1) {
    await prisma.booking.create({
      data: {
        checkIn: new Date('2025-12-15'),
        checkOut: new Date('2025-12-22'),
        guests: 4,
        totalPrice: 1960, // 7 nights * 280 CHF
        status: 'CONFIRMED',
        propertyId: property1.id,
        guestId: guest1.id,
      },
    })

    // Create sample reviews
    await prisma.review.create({
      data: {
        rating: 5,
        comment: 'Absolutely stunning chalet with incredible mountain views! The host was very welcoming and the location is perfect for exploring the Jungfrau region. Highly recommended!',
        propertyId: property1.id,
        reviewerId: guest1.id,
      },
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
