import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Star, Mountain, MapPin, Users, Bed, Bath, Wifi, Car, Coffee, 
  Shield, Heart, Share, ChevronLeft, ChevronRight, Calendar as CalendarIcon,
  MessageCircle, Phone, Mail
} from "lucide-react"
import { prisma } from "@/lib/db"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getProperty(id: string) {
  const property = await prisma.property.findUnique({
    where: { id },
    include: {
      host: {
        select: {
          id: true,
          name: true,
          image: true,
          createdAt: true
        }
      },
      reviews: {
        include: {
          reviewer: {
            select: {
              name: true,
              image: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      },
      _count: {
        select: {
          reviews: true
        }
      }
    }
  })

  if (!property) {
    return null
  }

  const averageRating = property.reviews.length > 0 
    ? property.reviews.reduce((sum, review) => sum + review.rating, 0) / property.reviews.length
    : 0

  return {
    ...property,
    averageRating,
    reviewCount: property._count.reviews
  }
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = await getProperty(params.id)

  if (!property) {
    notFound()
  }

  const amenityIcons: { [key: string]: any } = {
    'Wifi': Wifi,
    'Kitchen': Coffee,
    'Parking': Car,
    'Mountain View': Mountain,
    'Lake View': Mountain,
    'Fireplace': Coffee,
    'Balcony': Coffee,
    'Garden': Coffee,
    'Sauna': Coffee,
    'Terrace': Coffee
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Mountain className="h-8 w-8 text-red-600" />
              <span className="text-2xl font-bold text-gray-900">ch.rentals</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/properties" className="text-gray-700 hover:text-red-600 transition-colors">Properties</Link>
              <a href="#" className="text-gray-700 hover:text-red-600 transition-colors">Experiences</a>
              <a href="#" className="text-gray-700 hover:text-red-600 transition-colors">Host</a>
              <a href="#" className="text-gray-700 hover:text-red-600 transition-colors">Help</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-gray-700">Sign In</Button>
              <Button className="bg-red-600 hover:bg-red-700 text-white">Sign Up</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-red-600">Properties</Link>
          <span>/</span>
          <span className="text-gray-900">{property.city}</span>
        </div>
      </div>

      {/* Property Header */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                <span className="font-medium">{property.averageRating.toFixed(1)}</span>
                <span className="ml-1">({property.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-1" />
                <span>{property.location}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl overflow-hidden">
          <div className="relative h-96 md:h-[500px]">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ 
                backgroundImage: `url('${property.images[0] || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}')` 
              }}
            ></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {property.images.slice(1, 5).map((image, index) => (
              <div key={index} className="relative h-48 md:h-60">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${image}')` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Property Info */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Hosted by {property.host.name}
                    </h2>
                    <div className="flex items-center space-x-4 text-gray-600">
                      <span>{property.maxGuests} guests</span>
                      <span>•</span>
                      <span>{property.bedrooms} bedrooms</span>
                      <span>•</span>
                      <span>{property.bathrooms} bathrooms</span>
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-gray-600" />
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Shield className="h-6 w-6 text-red-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Enhanced Clean</h3>
                      <p className="text-gray-600">This host committed to ch.rentals's enhanced cleaning protocol.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-red-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Great Location</h3>
                      <p className="text-gray-600">90% of recent guests gave the location a 5-star rating.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <CalendarIcon className="h-6 w-6 text-red-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Free Cancellation</h3>
                      <p className="text-gray-600">Cancel before check-in for a full refund.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About this place</h2>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">What this place offers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity, index) => {
                    const IconComponent = amenityIcons[amenity] || Coffee
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <IconComponent className="h-5 w-5 text-gray-600" />
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {property.averageRating.toFixed(1)} · {property.reviewCount} reviews
                  </h2>
                </div>
                
                <div className="space-y-6">
                  {property.reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-semibold text-gray-900">{review.reviewer.name}</h4>
                            <div className="flex items-center">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                          <p className="text-sm text-gray-500 mt-2">
                            {new Date(review.createdAt).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long' 
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {property.reviewCount > 3 && (
                  <Button variant="outline" className="mt-6">
                    Show all {property.reviewCount} reviews
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Where you'll be</h2>
                <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Interactive map would be here</p>
                    <p className="text-sm text-gray-500">{property.address}</p>
                  </div>
                </div>
                <p className="text-gray-700">{property.location}</p>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-3xl font-bold text-gray-900">CHF {property.price}</span>
                    <span className="text-gray-600"> / night</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                    <span className="font-medium">{property.averageRating.toFixed(1)}</span>
                    <span className="text-gray-600 ml-1">({property.reviewCount})</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-gray-200 rounded-lg p-3">
                      <label className="text-xs font-medium text-gray-600 uppercase">Check-in</label>
                      <Input type="date" className="border-0 p-0 text-sm" />
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3">
                      <label className="text-xs font-medium text-gray-600 uppercase">Check-out</label>
                      <Input type="date" className="border-0 p-0 text-sm" />
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3">
                    <label className="text-xs font-medium text-gray-600 uppercase">Guests</label>
                    <select className="w-full border-0 p-0 text-sm bg-transparent">
                      <option>1 guest</option>
                      <option>2 guests</option>
                      <option>3 guests</option>
                      <option>4+ guests</option>
                    </select>
                  </div>
                </div>

                <Button className="w-full h-12 bg-red-600 hover:bg-red-700 text-white text-lg mb-4">
                  Reserve
                </Button>
                
                <p className="text-center text-sm text-gray-600 mb-4">
                  You won't be charged yet
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">CHF {property.price} x 5 nights</span>
                    <span className="text-gray-900">CHF {property.price * 5}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cleaning fee</span>
                    <span className="text-gray-900">CHF 50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service fee</span>
                    <span className="text-gray-900">CHF 75</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>CHF {property.price * 5 + 50 + 75}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Host Info */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{property.host.name}</h3>
                    <p className="text-sm text-gray-600">
                      Host since {new Date(property.host.createdAt).getFullYear()}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Host
                  </Button>
                  <p className="text-xs text-gray-500 text-center">
                    To protect your payment, never transfer money or communicate outside of the ch.rentals website or app.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Mountain className="h-6 w-6 text-red-400" />
                <span className="text-xl font-bold">ch.rentals</span>
              </div>
              <p className="text-gray-400">
                Your gateway to authentic Swiss accommodations across all 26 cantons.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Destinations</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Zurich</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Geneva</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Interlaken</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Zermatt</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Languages</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Deutsch</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Français</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Italiano</a></li>
                <li><a href="#" className="hover:text-white transition-colors">English</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ch.rentals. Made with ❤️ in Switzerland.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
