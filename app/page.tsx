import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Users, Award, Sparkles, Quote, Calendar, Trophy, CheckCircle, Play, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-orange-50 to-purple-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-serif text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Every Event Deserves the{" "}
                  <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent">
                    Magic of Movement
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  With years of professional experience, we specialize in Sangeet choreography, corporate performances,
                  school dance training, and visual & SFX productions that leave audiences spellbound.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white px-8 py-3"
                >
                  Book Your Event
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-red-500 text-red-600 hover:bg-red-50 px-8 py-3 bg-transparent"
                >
                  View Our Work
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">500+</div>
                  <div className="text-sm text-gray-600">Events Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">100%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-purple-100">
                <img
                  src="/placeholder.svg?height=600&width=600"
                  alt="7 Colours Entertainment Performance"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">4.9/5 Rating</span>
                </div>
                <p className="text-sm text-gray-600">From 200+ Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Performances */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Featured Performances</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Witness the magic we create - from intimate celebrations to grand spectacles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Royal Sangeet Celebration",
                description: "A mesmerizing 3-day wedding celebration with 200+ performers",
                image:
                  "grand indian wedding sangeet with multiple dancers in colorful lehengas and sherwanis performing on decorated stage",
                category: "Wedding",
                views: "2.5M",
              },
              {
                title: "Corporate Gala Night",
                description: "Tech company's annual event featuring fusion dance and LED visuals",
                image:
                  "corporate stage performance with professional dancers in modern costumes with LED screens and dramatic lighting",
                category: "Corporate",
                views: "1.8M",
              },
              {
                title: "School Annual Day",
                description: "500 students performing in a synchronized cultural extravaganza",
                image:
                  "school children in colorful traditional costumes performing synchronized dance on large auditorium stage",
                category: "Educational",
                views: "3.2M",
              },
            ].map((performance, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
              >
                <div className="relative">
                  <div className="aspect-video bg-gray-100">
                    <img
                      src={`/placeholder.svg?height=300&width=400&query=${performance.image}`}
                      alt={performance.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-6 w-6 text-red-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      {performance.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-black/70 text-white px-2 py-1 rounded text-xs">{performance.views} views</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-gray-900 mb-2">{performance.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{performance.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white px-8 py-3"
              >
                View Full Portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Our Entertainment Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intimate celebrations to large-scale corporate shows, we bring creativity, precision, and passion to
              every stage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Sangeet Choreography",
                description: "Make your Sangeet the talk of the town with our creative choreography",
                icon: Sparkles,
                color: "from-red-500 to-pink-500",
                image:
                  "indian wedding dance performance with bride groom and family members in colorful traditional outfits",
              },
              {
                title: "Corporate Performance",
                description: "Energize your corporate events with professional entertainment",
                icon: Users,
                color: "from-orange-500 to-red-500",
                image:
                  "corporate event stage performance with professional dancers in business casual attire with company branding",
              },
              {
                title: "School Training",
                description: "Inspire the next generation with comprehensive dance education",
                icon: Award,
                color: "from-green-500 to-blue-500",
                image:
                  "children learning various dance forms in bright school dance studio with mirrors and instructor",
              },
              {
                title: "Visuals & SFX",
                description: "Cinematic stage visuals that turn performances into experiences",
                icon: Star,
                color: "from-purple-500 to-blue-500",
                image: "dramatic stage setup with colorful LED lighting fog machines and special effects equipment",
              },
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center`}
                  >
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={`/placeholder.svg?height=200&width=300&query=${service.image}`}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-gray-900">{service.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-red-500 text-red-600 hover:bg-red-50 px-8 py-3 bg-transparent"
              >
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">
                  Why Choose 7 Colours Entertainment?
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We don't just perform - we create experiences that resonate with hearts and minds, leaving lasting
                  impressions.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "15+ Years of Excellence",
                    description: "Proven track record with 500+ successful events across India",
                  },
                  {
                    title: "Professional Team",
                    description: "Certified choreographers and performers with industry expertise",
                  },
                  {
                    title: "Custom Choreography",
                    description: "Tailored performances that match your vision and theme perfectly",
                  },
                  {
                    title: "End-to-End Service",
                    description: "From concept to execution, we handle every detail professionally",
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-purple-100">
                <img
                  src="/placeholder.svg?height=500&width=500"
                  alt="7 Colours Entertainment Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from the families and companies we've helped create magic
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya & Arjun Sharma",
                role: "Wedding Couple",
                content:
                  "7 Colours Entertainment made our Sangeet absolutely magical! The choreography was perfect, and they made sure even our shy relatives were dancing with confidence. Truly unforgettable!",
                rating: 5,
                image: "happy indian couple in wedding attire smiling together",
              },
              {
                name: "Rajesh Kumar",
                role: "Corporate Event Manager, TechCorp",
                content:
                  "Professional, creative, and absolutely spectacular! Their corporate performance elevated our annual gala to new heights. The LED visuals were mind-blowing.",
                rating: 5,
                image: "professional businessman in suit smiling confidently",
              },
              {
                name: "Mrs. Sunita Patel",
                role: "School Principal",
                content:
                  "The way they trained our 200+ students for the annual day was remarkable. Every child felt special and confident on stage. Parents were amazed!",
                rating: 5,
                image: "female school principal in professional attire smiling warmly",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>

                  <div className="relative">
                    <Quote className="h-8 w-8 text-red-200 absolute -top-2 -left-2" />
                    <p className="text-gray-700 leading-relaxed pl-6">"{testimonial.content}"</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                      <img
                        src={`/placeholder.svg?height=48&width=48&query=${testimonial.image}`}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold">Awards & Recognition</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our commitment to excellence has been recognized by industry leaders and clients alike
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Best Choreography",
                year: "2023",
                organization: "Indian Wedding Awards",
                icon: Trophy,
              },
              {
                title: "Excellence in Entertainment",
                year: "2022",
                organization: "Corporate Events India",
                icon: Award,
              },
              {
                title: "Cultural Ambassador",
                year: "2021",
                organization: "Ministry of Culture",
                icon: Star,
              },
              {
                title: "Innovation in Performance",
                year: "2023",
                organization: "Entertainment Industry Guild",
                icon: Sparkles,
              },
            ].map((award, index) => (
              <div key={index} className="text-center space-y-4 group">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-purple-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <award.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{award.title}</h3>
                  <p className="text-gray-400 text-sm">{award.organization}</p>
                  <p className="text-red-400 font-medium">{award.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Upcoming Events & Workshops</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us for exclusive workshops and witness our upcoming performances
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Bollywood Dance Workshop",
                date: "March 15, 2024",
                location: "Mumbai Studio",
                type: "Workshop",
                price: "₹2,500",
              },
              {
                title: "Corporate Training Session",
                date: "March 22, 2024",
                location: "Client Location",
                type: "Training",
                price: "Contact Us",
              },
              {
                title: "Cultural Festival Performance",
                date: "April 5, 2024",
                location: "NSCI Dome, Mumbai",
                type: "Performance",
                price: "Free Entry",
              },
            ].map((event, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
                      {event.type}
                    </span>
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </p>
                    <p className="text-gray-600 text-sm">{event.location}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="font-semibold text-red-600">{event.price}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-orange-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white">
              Ready to Create Unforgettable Moments?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              We don't just perform – we create moments you'll remember forever. Let's bring every shade of celebration
              to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
                Get Free Consultation
              </Button>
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
              <div className="flex items-center space-x-3">
                <Image
                  src="/images/7-colours-logo.png"
                  alt="7 Colours Entertainment Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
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
