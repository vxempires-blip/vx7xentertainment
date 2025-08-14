import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, Heart, Target, Lightbulb, Trophy, MapPin } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { number: "500+", label: "Events Completed", icon: Trophy },
    { number: "15+", label: "Years Experience", icon: Award },
    { number: "50+", label: "Cities Covered", icon: MapPin },
    { number: "100%", label: "Client Satisfaction", icon: Heart },
  ]

  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Every performance is infused with genuine passion and dedication to creating magical moments.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Meticulous attention to detail ensures flawless execution from concept to final performance.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Lightbulb,
      title: "Creativity",
      description: "Innovative choreography and visual concepts that push boundaries and exceed expectations.",
      color: "from-purple-500 to-blue-500",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients, artists, and brands to bring shared visions to life.",
      color: "from-green-500 to-blue-500",
    },
  ]

  const team = [
    {
      name: "Priya Sharma",
      role: "Founder & Creative Director",
      image: "professional indian woman dance choreographer in studio",
      description: "15+ years of experience in Bollywood and contemporary dance",
    },
    {
      name: "Arjun Patel",
      role: "Technical Director",
      image: "professional man operating stage lighting and sound equipment",
      description: "Expert in stage production, lighting design, and visual effects",
    },
    {
      name: "Meera Singh",
      role: "Lead Choreographer",
      image: "professional indian woman teaching dance to group",
      description: "Specialist in traditional Indian dance forms and fusion styles",
    },
    {
      name: "Rahul Kumar",
      role: "Corporate Events Manager",
      image: "professional man in suit coordinating corporate event",
      description: "10+ years managing large-scale corporate entertainment",
    },
  ]

  const milestones = [
    {
      year: "2009",
      title: "Founded 7 Colours Entertainment",
      description: "Started with a vision to transform celebrations",
    },
    { year: "2012", title: "First Corporate Partnership", description: "Collaborated with Fortune 500 companies" },
    { year: "2015", title: "100 Events Milestone", description: "Celebrated our 100th successful event" },
    { year: "2018", title: "National Recognition", description: "Featured in leading entertainment magazines" },
    { year: "2020", title: "Digital Innovation", description: "Pioneered virtual and hybrid event solutions" },
    { year: "2024", title: "500+ Events Strong", description: "Continuing to create unforgettable moments" },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-orange-50 to-purple-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-red-500 to-purple-600 text-white px-4 py-2 text-sm">
                  Our Story
                </Badge>
                <h1 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Creating Magic Through{" "}
                  <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent">
                    Movement & Music
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  At 7 Colours Entertainment, we believe every event deserves the magic of movement, music, and
                  memories. With years of professional experience, we specialize in creating unforgettable moments that
                  leave audiences spellbound.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm">
                    <stat.icon className="h-8 w-8 text-red-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-purple-100">
                <img
                  src="/placeholder.svg?height=600&width=600"
                  alt="7 Colours Entertainment Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">15+ Years</span>
                </div>
                <p className="text-sm text-gray-600">Of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Our Mission</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  From intimate family celebrations to large-scale corporate shows, our team brings creativity,
                  precision, and passion to every stage. We have successfully worked on hundreds of events across India,
                  collaborating with top artists, renowned brands, and schools.
                </p>
                <p>
                  Our strength lies in blending artistic excellence with technical innovation – crafting choreography
                  that tells a story, designing visuals that elevate the atmosphere, and adding SFX magic that turns
                  every performance into an experience.
                </p>
                <p>
                  Whether it's making your Sangeet the talk of the town, energizing your corporate gala, inspiring the
                  next generation of dancers, or delivering cinematic stage visuals – we bring every shade of
                  celebration to life.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="Behind the scenes at 7 Colours Entertainment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${value.color} flex items-center justify-center mx-auto`}
                  >
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The creative minds behind every spectacular performance</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    <img
                      src={`/placeholder.svg?height=300&width=300&query=${member.image}`}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-red-600 font-medium">{member.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Our Journey</h2>
            <p className="text-xl text-gray-600">Milestones that shaped our story</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-500 to-purple-600 rounded-full"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6 space-y-2">
                        <div className="text-2xl font-bold text-red-600">{milestone.year}</div>
                        <h3 className="font-serif text-lg font-semibold text-gray-900">{milestone.title}</h3>
                        <p className="text-gray-600 text-sm">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-white border-4 border-red-500 rounded-full"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-orange-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white">Ready to Work With Us?</h2>
            <p className="text-xl text-white/90 leading-relaxed">
              We don't just perform – we create moments you'll remember forever. Let's bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10 px-8 py-3 bg-transparent"
                >
                  View Our Services
                </Button>
              </Link>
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
