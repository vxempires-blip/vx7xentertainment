import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Users, Award, Star, Clock, CheckCircle, Music, Camera, Zap, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ServicesPage() {
  const services = [
    {
      id: "sangeet",
      title: "Sangeet Choreography",
      subtitle: "Make Your Celebration Unforgettable",
      description:
        "Transform your special day with our expert Sangeet choreography that blends traditional and contemporary dance styles. We create personalized routines that reflect your story and ensure every family member can participate, regardless of their dance experience.",
      icon: Sparkles,
      color: "from-red-500 to-pink-500",
      image:
        "beautiful indian wedding sangeet dance performance with bride groom and family in colorful lehengas and sherwanis",
      features: [
        "Custom choreography for bride, groom & families",
        "Mix of Bollywood, Punjabi & regional styles",
        "Beginner-friendly routines",
        "Costume & music consultation",
        "Rehearsal coordination",
        "Performance day support",
      ],
      pricing: "Starting from ₹25,000",
      duration: "2-4 weeks preparation",
      popular: true,
    },
    {
      id: "corporate",
      title: "Corporate Performance",
      subtitle: "Energize Your Business Events",
      description:
        "Elevate your corporate gatherings with professional entertainment that engages audiences and creates lasting impressions. From annual parties to product launches, we deliver performances that align with your brand values and event objectives.",
      icon: Users,
      color: "from-orange-500 to-red-500",
      image:
        "professional corporate event performance with dancers in business attire on modern stage with company branding",
      features: [
        "Customized themes & concepts",
        "Professional dancers & performers",
        "Brand integration opportunities",
        "Multi-cultural performances",
        "Technical production support",
        "Event coordination assistance",
      ],
      pricing: "Starting from ₹50,000",
      duration: "1-3 weeks preparation",
    },
    {
      id: "school",
      title: "School Training",
      subtitle: "Inspire the Next Generation",
      description:
        "Comprehensive dance education programs designed to nurture creativity, build confidence, and develop artistic skills in students. Our structured curriculum covers various dance forms while promoting discipline and teamwork.",
      icon: Award,
      color: "from-green-500 to-blue-500",
      image:
        "children learning various dance forms in bright school dance studio with mirrors and professional instructor",
      features: [
        "Age-appropriate curriculum",
        "Multiple dance styles covered",
        "Performance opportunities",
        "Confidence building activities",
        "Competition preparation",
        "Annual showcase events",
      ],
      pricing: "₹3,000/month per student",
      duration: "Ongoing programs",
    },
    {
      id: "visuals",
      title: "Visuals & SFX",
      subtitle: "Cinematic Stage Experiences",
      description:
        "Transform any venue into a spectacular stage with our cutting-edge visual effects and production services. We combine lighting design, projection mapping, and special effects to create immersive experiences that captivate audiences.",
      icon: Star,
      color: "from-purple-500 to-blue-500",
      image: "dramatic stage setup with colorful LED lighting fog machines pyrotechnics and projection mapping effects",
      features: [
        "LED wall & projection mapping",
        "Dynamic lighting design",
        "Fog & pyrotechnic effects",
        "Audio-visual synchronization",
        "Custom content creation",
        "Technical crew support",
      ],
      pricing: "Starting from ₹75,000",
      duration: "1-2 weeks setup",
    },
  ]

  const additionalServices = [
    { icon: Music, title: "Music Production", description: "Custom soundtracks and remixes" },
    { icon: Camera, title: "Event Photography", description: "Professional event documentation" },
    { icon: Zap, title: "Live Streaming", description: "Multi-camera live broadcast setup" },
    { icon: Heart, title: "Event Planning", description: "Complete event management services" },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-orange-50 to-purple-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <Badge className="bg-gradient-to-r from-red-500 to-purple-600 text-white px-4 py-2 text-sm">
              Professional Entertainment Services
            </Badge>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Bringing Every Shade of{" "}
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent">
                Celebration to Life
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From intimate family celebrations to large-scale corporate shows, we deliver performances that are both
              visually stunning and emotionally powerful.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center`}
                    >
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                    {service.popular && (
                      <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">Most Popular</Badge>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">{service.title}</h2>
                    <p className="text-lg text-gray-600 font-medium">{service.subtitle}</p>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{service.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{service.pricing}</div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className={`bg-gradient-to-r ${service.color} hover:opacity-90 text-white px-6`}>
                      Get Quote for {service.title}
                    </Button>
                    <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                      View Portfolio
                    </Button>
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      <img
                        src={`/placeholder.svg?height=400&width=600&query=${service.image}`}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">500+</div>
                        <div className="text-xs text-gray-600">Happy Clients</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Additional Services</h2>
            <p className="text-xl text-gray-600">Complete entertainment solutions under one roof</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded-lg flex items-center justify-center mx-auto">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Our Process</h2>
            <p className="text-xl text-gray-600">How we bring your vision to life</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision and requirements" },
              { step: "02", title: "Planning", description: "Creating detailed concepts and timelines" },
              { step: "03", title: "Preparation", description: "Rehearsals, training, and technical setup" },
              { step: "04", title: "Performance", description: "Flawless execution on your special day" },
            ].map((process, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-lg">{process.step}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-900">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-orange-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Let's discuss your event and create a customized entertainment experience that exceeds expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
                  Get Free Consultation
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
