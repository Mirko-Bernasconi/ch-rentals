import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, MapPin, Calendar, Users, Star, Mountain, Wifi, Car, Coffee, Filter, Grid, List } from "lucide-react"
import { prisma } from "@/lib/db"
import Image from "next/image"
import Link from "next/link"

async function getProperties() {
  const properties = await prisma.property.findMany({
    include: {
      host: {
        select: {
          name: true,
          image: true
        }
      },
      reviews: {
        select: {
          rating: true
        }
      },
      _count: {
        select: {
          reviews: true
        }
      }
    },
    where: {
      isActive: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return properties.map(property => ({
    ...property,
    averageRating: property.reviews.length > 0 
      ? property.reviews.reduce((sum, review) => sum + review.rating, 0) / property.reviews.length
      : 0,
    reviewCount: property._count.reviews
  }))
}

export default async function PropertiesPage() {
  const properties = await getProperties()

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
              <Link href="/properties" className="text-red-600 font-medium">Properties</Link>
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

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input 
                  placeholder="Where in Switzerland?" 
                  className="pl-10 h-12 border-gray-200"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input 
                  placeholder="Check-in" 
                  type="date"
                  className="pl-10 h-12 border-gray-200"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input 
                  placeholder="Check-out" 
                  type="date"
                  className="pl-10 h-12 border-gray-200"
                />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <select className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded-md bg-white">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
              <Button className="h-12 bg-red-600 hover:bg-red-700 text-white">
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
            
            {/* Advanced Filters */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Canton" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="zurich">Zurich</SelectItem>
                  <SelectItem value="bern">Bern</SelectItem>
                  <SelectItem value="vaud">Vaud</SelectItem>
                  <SelectItem value="valais">Valais</SelectItem>
                  <SelectItem value="graubunden">Graubünden</SelectItem>
                </SelectContent>
              </Select>
              
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chalet">Chalet</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="cabin">Cabin</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Price: CHF 0 - CHF 500</span>
                <Slider
                  defaultValue={[0, 500]}
                  max={500}
                  step={10}
                  className="w-32"
                />
              </div>
              
              <Button variant="outline" className="flex items-center">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </Card>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Swiss Properties</h1>
            <p className="text-gray-600">{properties.length} properties found</p>
          </div>
          <div className="flex items-center space-x-4">
            <Select defaultValue="newest">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex border border-gray-200 rounded-md">
              <Button variant="ghost" size="sm" className="border-r">
                <Grid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Link key={property.id} href={`/properties/${property.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative h-64">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ 
                      backgroundImage: `url('${property.images[0] || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}')` 
                    }}
                  ></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-900">
                      {property.canton}
                    </Badge>
                  </div>
                  {property.averageRating > 0 && (
                    <div className="absolute top-4 right-4 bg-white/90 rounded-full px-2 py-1 flex items-center">
                      <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                      <span className="text-xs font-medium">{property.averageRating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 flex-1 line-clamp-2">
                      {property.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-3">{property.location}</p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{property.bedrooms} bed</span>
                    <span className="mx-2">•</span>
                    <span>{property.bathrooms} bath</span>
                    <span className="mx-2">•</span>
                    <span>{property.maxGuests} guests</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.amenities.slice(0, 3).map((amenity, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {property.amenities.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{property.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-gray-900">CHF {property.price}</span>
                      <span className="text-gray-600"> / night</span>
                    </div>
                    {property.reviewCount > 0 && (
                      <span className="text-sm text-gray-500">{property.reviewCount} reviews</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="px-8">
            Load More Properties
          </Button>
        </div>
      </div>
    </div>
  )
}
