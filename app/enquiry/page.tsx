"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react"
import { ScrollAnimationProvider } from "@/components/scroll-animations"

export default function EnquiryPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <ScrollAnimationProvider>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-24 lg:py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 scroll-animate">
                📞 Get In Touch
              </Badge>

              {/* Animated Title */}
              <div className="text-5xl lg:text-6xl font-bold leading-tight">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Let's Start</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-teal-300">Your</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Healthcare Journey
                  </span>
                </div>
              </div>

              <p className="text-xl lg:text-2xl text-teal-100 leading-relaxed max-w-3xl mx-auto scroll-animate typewriter-on-scroll">
                Have questions about our services? Need help getting started? Our team is here to assist you every step
                of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-teal-100 text-teal-700 scroll-animate">Contact Form</Badge>

                  {/* Animated Section Title */}
                  <div className="text-4xl font-bold text-gray-900">
                    <div className="text-animate" data-delay="0">
                      <span className="inline-block word-slide-in-left">Send Us</span>
                    </div>
                    <div className="text-animate" data-delay="200">
                      <span className="inline-block word-slide-in-up text-glow text-teal-600">a Message</span>
                    </div>
                  </div>

                  <p className="text-xl text-gray-600 scroll-animate">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>

                <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm scroll-animate">
                  <CardContent className="p-8">
                    {isSubmitted ? (
                      <div className="text-center py-8 space-y-4">
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto pulse-glow" />
                        <h3 className="text-2xl font-bold text-gray-900">Message Sent Successfully!</h3>
                        <p className="text-gray-600">
                          Thank you for contacting us. We'll get back to you within 24 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              placeholder="Enter your first name"
                              className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              placeholder="Enter your last name"
                              className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email address"
                            className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="userType">I am a</Label>
                          <Select required>
                            <SelectTrigger className="border-gray-300 focus:border-teal-500 focus:ring-teal-500">
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="patient">Patient</SelectItem>
                              <SelectItem value="doctor">Healthcare Provider</SelectItem>
                              <SelectItem value="hospital">Hospital Administrator</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject</Label>
                          <Input
                            id="subject"
                            placeholder="What is this regarding?"
                            className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us more about your inquiry..."
                            rows={5}
                            className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                            required
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-teal-600 hover:bg-teal-700 text-lg py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                        >
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-blue-100 text-blue-700 scroll-animate">Contact Information</Badge>

                  {/* Animated Section Title */}
                  <div className="text-4xl font-bold text-gray-900">
                    <div className="text-animate" data-delay="0">
                      <span className="inline-block word-slide-in-left">Get in</span>
                    </div>
                    <div className="text-animate" data-delay="200">
                      <span className="inline-block word-slide-in-up text-glow text-blue-600">Touch</span>
                    </div>
                  </div>

                  <p className="text-xl text-gray-600 scroll-animate">
                    Reach out to us through any of these channels. We're here to help you 24/7.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300 scroll-animate">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-teal-100 rounded-lg">
                          <Phone className="h-6 w-6 text-teal-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone Support</h3>
                          <p className="text-gray-600 mb-2">Call us for immediate assistance</p>
                          <p className="text-teal-600 font-medium">+91 9472653572</p>
                          <p className="text-sm text-gray-500">Available 24/7</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300 scroll-animate">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <Mail className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
                          <p className="text-gray-600 mb-2">Send us an email anytime</p>
                          <p className="text-blue-600 font-medium">support@arogyahealthcare.com</p>
                          <p className="text-sm text-gray-500">Response within 24 hours</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300 scroll-animate">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                          <MapPin className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Office Location</h3>
                          <p className="text-gray-600 mb-2">Visit us at our headquarters</p>
                          <p className="text-green-600 font-medium">
                            123 Healthcare Avenue
                            <br />
                            Medical District, MD 12345
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300 scroll-animate">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-purple-100 rounded-lg">
                          <Clock className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Hours</h3>
                          <p className="text-gray-600 mb-2">Our support team is available</p>
                          <div className="text-purple-600 font-medium space-y-1">
                            <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                            <p>Saturday: 9:00 AM - 5:00 PM</p>
                            <p>Sunday: 10:00 AM - 4:00 PM</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ScrollAnimationProvider>
  )
}
