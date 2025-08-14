"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Heart, Eye, Filter, X } from "lucide-react"
import Link from "next/link"

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [selectedImage, setSelectedImage] = useState<any>(null)

  const categories = [
    { id: "all", label: "All Work", count: 48 },
    { id: "sangeet", label: "Sangeet", count: 18 },
    { id: "corporate", label: "Corporate", count: 15 },
    { id: "school", label: "School", count: 8 },
    { id: "visuals", label: "Visuals & SFX", count: 7 },
  ]

  const galleryItems = [
    {
      id: 1,
      category: "sangeet",
      type: "image",
      title: "Royal Punjabi Wedding",
      description: "Traditional Bhangra choreography for 50+ family members",
      image: "colorful punjabi wedding sangeet dance with dhol players",
      likes: 124,
      views: 2340,
    },
    {
      id: 2,
      category: "corporate",
      type: "video",
      title: "Tech Company Annual Gala",
      description: "Contemporary fusion performance for 500+ employees",
      image: "modern corporate event stage with professional dancers",
      likes: 89,
      views: 1560,
    },
    {
      id: 3,
      category: "visuals",
      type: "image",
      title: "LED Wall Spectacular",
      description: "Custom projection mapping with synchronized choreography",
      image: "dramatic stage with colorful LED walls and fog effects",
      likes: 156,
      views: 3200,
    },
    {
      id: 4,
      category: "sangeet",
      type: "image",
      title: "Bollywood Fusion Sangeet",
      description: "Mix of classical and modern Bollywood hits",
      image: "bollywood style wedding dance with colorful costumes",
      likes: 203,
      views: 4100,
    },
    {
      id: 5,
      category: "school",
      type: "video",
      title: "Annual School Competition",
      description: "Students performing contemporary dance routine",
      image: "school children performing synchronized dance on stage",
      likes: 67,
      views: 890,
    },
    {
      id: 6,
      category: "corporate",
      type: "image",
      title: "Product Launch Event",
      description: "Brand-themed performance with custom costumes",
      image: "corporate product launch with themed dance performance",
      likes: 112,
      views: 2100,
    },
    {
      id: 7,
      category: "visuals",
      type: "image",
      title: "Pyrotechnic Finale",
      description: "Safe indoor fireworks with choreographed timing",
      image: "indoor stage with safe pyrotechnic effects and dancers",
      likes: 189,
      views: 3800,
    },
    {
      id: 8,
      category: "sangeet",
      type: "video",
      title: "South Indian Wedding",
      description: "Classical Bharatanatyam fusion with modern elements",
      image: "south indian wedding dance with traditional costumes",
      likes: 145,
      views: 2700,
    },
    {
      id: 9,
      category: "school",
      type: "image",
      title: "Cultural Festival",
      description: "Multi-cultural dance showcase by students",
      image: "diverse group of students in cultural costumes dancing",
      likes: 78,
      views: 1200,
    },
    {
      id: 10,
      category: "corporate",
      type: "image",
      title: "Awards Ceremony",
      description: "Elegant performance for industry recognition event",
      image: "elegant corporate awards ceremony with professional dancers",
      likes: 134,
      views: 2450,
    },
    {
      id: 11,
      category: "visuals",
      type: "video",
      title: "Holographic Display",
      description: "Cutting-edge hologram technology integration",
      image: "futuristic stage with holographic projections and performers",
      likes: 267,
      views: 5600,
    },
    {
      id: 12,
      category: "sangeet",
      type: "image",
      title: "Destination Wedding",
      description: "Beach-side Sangeet with sunset backdrop",
      image: "beach wedding sangeet dance at sunset with decorations",
      likes: 298,
      views: 6200,
    },
  ]

  const filteredItems =
    activeFilter === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-orange-50 to-purple-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <Badge className="bg-gradient-to-r from-red-500 to-purple-600 text-white px-4 py-2 text-sm">
              Our Portfolio
            </Badge>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Moments That{" "}
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent">
                Take Your Breath Away
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of spectacular performances, from intimate Sangeet celebrations to grand corporate
              shows. Each image tells a story of creativity, passion, and unforgettable moments.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filter by:</span>
            </div>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(category.id)}
                className={
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-red-500 to-purple-600 text-white"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                }
              >
                {category.label}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={`/placeholder.svg?height=400&width=400&query=${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Type indicator */}
                  <div className="absolute top-3 left-3">
                    {item.type === "video" && (
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                        <Play className="h-4 w-4 text-white fill-current" />
                      </div>
                    )}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 text-center">
                      <Eye className="h-6 w-6 text-gray-700 mx-auto mb-2" />
                      <span className="text-sm font-medium text-gray-700">View Details</span>
                    </div>
                  </div>

                  {/* Stats overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
                      <Heart className="h-3 w-3" />
                      <span>{item.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
                      <Eye className="h-3 w-3" />
                      <span>{item.views}</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        item.category === "sangeet"
                          ? "bg-red-100 text-red-700"
                          : item.category === "corporate"
                            ? "bg-orange-100 text-orange-700"
                            : item.category === "school"
                              ? "bg-green-100 text-green-700"
                              : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {categories.find((c) => c.id === item.category)?.label}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-gray-900 line-clamp-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">No items found for this category</div>
            </div>
          )}
        </div>
      </section>

      {/* Load More Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-gray-900">Want to See More?</h2>
            <p className="text-gray-600">
              This is just a glimpse of our work. We have hundreds more performances and events in our portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white px-8">
                Request Full Portfolio
              </Button>
              <Link href="/contact">
                <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 bg-transparent">
                  Discuss Your Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <Button
              variant="ghost"
              size="sm"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>

            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src={`/placeholder.svg?height=600&width=800&query=${selectedImage.image}`}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className={`${
                      selectedImage.category === "sangeet"
                        ? "bg-red-100 text-red-700"
                        : selectedImage.category === "corporate"
                          ? "bg-orange-100 text-orange-700"
                          : selectedImage.category === "school"
                            ? "bg-green-100 text-green-700"
                            : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {categories.find((c) => c.id === selectedImage.category)?.label}
                  </Badge>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{selectedImage.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{selectedImage.views}</span>
                    </div>
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-bold text-gray-900">{selectedImage.title}</h3>
                <p className="text-gray-600 leading-relaxed">{selectedImage.description}</p>

                <div className="flex gap-4">
                  <Button className="bg-gradient-to-r from-red-500 to-purple-600 text-white">Book Similar Event</Button>
                  <Button variant="outline" className="border-gray-300 text-gray-700 bg-transparent">
                    Share This Work
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-orange-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white">
              Ready to Create Your Own Masterpiece?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Let's discuss how we can bring the same level of creativity and excellence to your special event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
                  Plan Your Event
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10 px-8 py-3 bg-transparent"
              >
                Call: +91 98765 43210
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">7</span>
                </div>
                <div>
                  <span className="font-serif text-lg font-bold">7 Colours</span>
                  <span className="block text-xs text-gray-400 -mt-1">ENTERTAINMENT</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Creating unforgettable moments through the magic of movement, music, and memories.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Sangeet Choreography</li>
                <li>Corporate Performance</li>
                <li>School Training</li>
                <li>Visuals & SFX</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+91 98765 43210</li>
                <li>info@7coloursentertainment.com</li>
                <li>Mumbai, India</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 7 Colours Entertainment. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
