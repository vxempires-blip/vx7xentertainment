"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Calendar,
  Users,
  Star,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    budget: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        eventDate: "",
        guestCount: "",
        budget: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 87654 32109"],
      description: "Available 9 AM - 9 PM, 7 days a week",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@7coloursentertainment.com", "bookings@7coloursentertainment.com"],
      description: "We respond within 2-4 hours",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["123 Dance Street, Andheri West", "Mumbai, Maharashtra 400058"],
      description: "By appointment only",
      color: "from-purple-500 to-blue-500",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Monday - Saturday: 9 AM - 9 PM", "Sunday: 10 AM - 6 PM"],
      description: "Emergency bookings available 24/7",
      color: "from-green-500 to-blue-500",
    },
  ]

  const faqs = [
    {
      question: "How far in advance should I book?",
      answer: "We recommend booking 4-6 weeks in advance for Sangeet events and 2-3 weeks for corporate shows.",
    },
    {
      question: "Do you travel outside Mumbai?",
      answer: "Yes! We perform across India. Travel and accommodation costs are additional to our service fees.",
    },
    {
      question: "Can you customize choreography for beginners?",
      answer: "We specialize in creating routines that anyone can learn, regardless of dance experience.",
    },
    {
      question: "What's included in your packages?",
      answer:
        "Our packages include choreography, rehearsals, costume consultation, music editing, and performance day support.",
    },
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
                  Get In Touch
                </Badge>
                <h1 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Let's Create Something{" "}
                  <span className="bg-gradient-to-r from-red-500 via-orange-500 to-purple-600 bg-clip-text text-transparent">
                    Extraordinary Together
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Ready to bring your vision to life? We're here to discuss your event, answer your questions, and
                  create a customized entertainment experience that exceeds your expectations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <MessageSquare className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">2-4 hrs</div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">4.9/5</div>
                  <div className="text-sm text-gray-600">Client Rating</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-purple-100">
                <img
                  src="/placeholder.svg?height=600&width=600"
                  alt="7 Colours Entertainment Team Planning"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-semibold">Free Consultation</span>
                </div>
                <p className="text-sm text-gray-600">No obligation quote</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl border-0">
                <CardHeader className="space-y-4">
                  <CardTitle className="font-serif text-2xl text-gray-900">Tell Us About Your Event</CardTitle>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you with a customized proposal within 24 hours.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isSubmitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-gray-900">Thank You!</h3>
                      <p className="text-gray-600">
                        We've received your inquiry and will get back to you within 2-4 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="+91 98765 43210"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="eventType">Event Type *</Label>
                          <Select
                            value={formData.eventType}
                            onValueChange={(value) => handleInputChange("eventType", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="sangeet">Sangeet Choreography</SelectItem>
                              <SelectItem value="corporate">Corporate Performance</SelectItem>
                              <SelectItem value="school">School Training</SelectItem>
                              <SelectItem value="visuals">Visuals & SFX</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="eventDate">Event Date</Label>
                          <Input
                            id="eventDate"
                            type="date"
                            value={formData.eventDate}
                            onChange={(e) => handleInputChange("eventDate", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="guestCount">Guest Count</Label>
                          <Select
                            value={formData.guestCount}
                            onValueChange={(value) => handleInputChange("guestCount", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Number of guests" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-50">1-50 guests</SelectItem>
                              <SelectItem value="51-100">51-100 guests</SelectItem>
                              <SelectItem value="101-200">101-200 guests</SelectItem>
                              <SelectItem value="201-500">201-500 guests</SelectItem>
                              <SelectItem value="500+">500+ guests</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="budget">Budget Range</Label>
                          <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="25k-50k">₹25,000 - ₹50,000</SelectItem>
                              <SelectItem value="50k-100k">₹50,000 - ₹1,00,000</SelectItem>
                              <SelectItem value="100k-200k">₹1,00,000 - ₹2,00,000</SelectItem>
                              <SelectItem value="200k+">₹2,00,000+</SelectItem>
                              <SelectItem value="discuss">Let's discuss</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Tell Us More About Your Vision</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="Describe your event, special requirements, themes, or any specific ideas you have in mind..."
                          rows={4}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white py-3"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Inquiry
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-lg bg-gradient-to-r ${info.color} flex items-center justify-center`}
                      >
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700 font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Social Media */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-gray-900">Follow Our Work</h3>
                  <div className="flex gap-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      <Instagram className="h-4 w-4 mr-2" />
                      Instagram
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-blue-500 text-blue-600 hover:bg-blue-50 bg-transparent"
                    >
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      <Youtube className="h-4 w-4 mr-2" />
                      YouTube
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Have more questions?</p>
            <Button className="bg-gradient-to-r from-red-500 to-purple-600 text-white">
              <Phone className="h-4 w-4 mr-2" />
              Call Us Now
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900">Visit Our Studio</h2>
            <p className="text-xl text-gray-600">Located in the heart of Mumbai's entertainment district</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-gray-900">7 Colours Entertainment Studio</h3>
                <div className="space-y-2 text-gray-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-red-500" />
                    123 Dance Street, Andheri West, Mumbai 400058
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-red-500" />
                    Monday - Saturday: 9 AM - 9 PM
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-red-500" />
                    By appointment only
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">What to Expect:</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Professional dance studios with mirrors and sound systems
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Costume and prop consultation area
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Meeting rooms for event planning discussions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Free parking available
                  </li>
                </ul>
              </div>

              <Button className="bg-gradient-to-r from-red-500 to-purple-600 text-white">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Studio Visit
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="7 Colours Entertainment Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg">
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Studio Hours</div>
                  <div className="text-xs text-gray-600">Mon-Sat: 9AM-9PM</div>
                </div>
              </div>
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
