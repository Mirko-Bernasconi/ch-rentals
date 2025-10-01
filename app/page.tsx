import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Calendar, Users, Star, Mountain, Wifi, Car, Coffee } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Mountain className="h-8 w-8 text-red-600" />
              <span className="text-2xl font-bold text-gray-900">ch.rentals</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-red-600 transition-colors">Destinations</a>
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

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Switzerland's<br />
            <span className="text-red-400">Hidden Gems</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            From Alpine chalets to city apartments - find your perfect Swiss getaway
          </p>
          
          {/* Search Bar */}
          <Card className="bg-white/95 backdrop-blur-sm p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
            </div>
            <Button className="w-full mt-4 h-12 bg-red-600 hover:bg-red-700 text-white text-lg">
              <Search className="mr-2 h-5 w-5" />
              Search Properties
            </Button>
          </Card>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Swiss Regions</h2>
            <p className="text-xl text-gray-600">From the Alps to the cities - discover Switzerland's diversity</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Zermatt & Matterhorn",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                properties: "127 properties",
                canton: "Valais"
              },
              {
                name: "Interlaken & Jungfrau",
                image: "https://images.unsplash.com/photo-1527004760525-b9b8b6b0b8b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                properties: "89 properties",
                canton: "Bern"
              },
              {
                name: "Lake Geneva Region",
                image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                properties: "156 properties",
                canton: "Vaud"
              }
            ].map((destination, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${destination.image}')` }}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-white/90 text-gray-900">
                    {destination.canton}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
                  <p className="text-gray-600">{destination.properties}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Handpicked accommodations across Switzerland</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Alpine Chalet in Grindelwald",
                location: "Grindelwald, Bern",
                price: "CHF 280",
                rating: 4.9,
                reviews: 127,
                image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                amenities: ["Wifi", "Mountain View", "Fireplace"]
              },
              {
                title: "Modern Apartment in Zurich",
                location: "Zurich, Zurich",
                price: "CHF 195",
                rating: 4.8,
                reviews: 89,
                image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                amenities: ["Wifi", "City Center", "Balcony"]
              },
              {
                title: "Lakeside Villa in Montreux",
                location: "Montreux, Vaud",
                price: "CHF 450",
                rating: 5.0,
                reviews: 64,
                image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                amenities: ["Wifi", "Lake View", "Garden"]
              }
            ].map((property, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${property.image}')` }}
                  ></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 flex-1">{property.title}</h3>
                    <div className="flex items-center ml-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{property.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-3">{property.location}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.amenities.map((amenity, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">{property.price}</span>
                      <span className="text-gray-600"> / night</span>
                    </div>
                    <span className="text-sm text-gray-500">{property.reviews} reviews</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose ch.rentals */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose ch.rentals?</h2>
            <p className="text-xl text-gray-600">Your trusted partner for Swiss accommodations</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mountain className="h-12 w-12 text-red-600" />,
                title: "Local Expertise",
                description: "Deep knowledge of Swiss destinations, from hidden Alpine gems to vibrant city centers."
              },
              {
                icon: <Star className="h-12 w-12 text-red-600" />,
                title: "Quality Guaranteed",
                description: "Every property is personally verified and meets our high Swiss standards."
              },
              {
                icon: <Coffee className="h-12 w-12 text-red-600" />,
                title: "24/7 Support",
                description: "Multilingual support team available around the clock in German, French, Italian, and English."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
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
