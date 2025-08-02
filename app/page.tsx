import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Clock, Users, Stethoscope, Calendar, FileText, Phone } from "lucide-react"
import { ScrollAnimationProvider } from "@/components/scroll-animations"

export default function HomePage() {
  return (
    <ScrollAnimationProvider>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 via-teal-700 to-blue-600 text-white">
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Floating background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-teal-200/20 rounded-full float animation-delay-1000"></div>
            <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-blue-200/20 rounded-full float animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-green-200/20 rounded-full float animation-delay-1500"></div>
          </div>

          <div className="relative container mx-auto px-4 py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 scroll-animate">
                  🏥 Trusted Healthcare Platform
                </Badge>

                {/* Animated Title with Scroll Trigger */}
                <div className="text-5xl lg:text-7xl font-bold leading-tight">
                  <div className="text-animate" data-delay="0">
                    <span className="inline-block word-slide-in-left">Welcome</span>
                  </div>
                  <div className="text-animate" data-delay="200">
                    <span className="inline-block word-slide-in-left">to</span>
                  </div>
                  <div className="text-animate" data-delay="400">
                    <span className="inline-block word-slide-in-up bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent text-glow">
                      Arogya
                    </span>
                  </div>
                  <div className="text-animate" data-delay="600">
                    <span className="inline-block word-slide-in-right">Healthcare</span>
                  </div>
                </div>

                <p className="text-xl lg:text-2xl text-teal-100 leading-relaxed scroll-animate typewriter-on-scroll">
                  Your trusted partner in providing seamless healthcare solutions. We bridge the gap between doctors and
                  patients for a smooth medical experience.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 scroll-animate">
                  <Button
                    size="lg"
                    className="bg-white text-teal-600 hover:bg-teal-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                  >
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-teal-600 text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Emergency Contact
                  </Button>
                </div>
              </div>

              <div className="relative scroll-animate">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-400 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <Image
                  src="/hospital-svgrepo-com.png?height=600&width=600"
                  alt="Healthcare Professional"
                  width={600}
                  height={600}
                  className="relative rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="facilities" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="bg-teal-100 text-teal-700 mb-4 scroll-animate">Our Services</Badge>

              {/* Scroll-triggered section title */}
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Advanced</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-teal-600">Healthcare</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right">Facilities</span>
                </div>
              </div>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto scroll-animate">
                At Arogya Healthcare, we offer cutting-edge medical solutions designed to enhance patient care and
                streamline healthcare delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: "Secure Electronic Health Records",
                  description: "HIPAA-compliant EHR system with end-to-end encryption for complete data security.",
                  color: "from-teal-500 to-cyan-500",
                },
                {
                  icon: <Calendar className="h-8 w-8" />,
                  title: "Smart Appointment Scheduling",
                  description: "AI-powered scheduling system that optimizes doctor-patient appointments efficiently.",
                  color: "from-blue-500 to-indigo-500",
                },
                {
                  icon: <Clock className="h-8 w-8" />,
                  title: "24/7 Online Consultation",
                  description: "Round-the-clock telemedicine services with certified healthcare professionals.",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: <FileText className="h-8 w-8" />,
                  title: "Digital Patient Records",
                  description: "Comprehensive digital health records accessible anytime, anywhere securely.",
                  color: "from-green-500 to-teal-500",
                },
                {
                  icon: <Stethoscope className="h-8 w-8" />,
                  title: "AI-Powered Diagnosis Support",
                  description: "Advanced AI algorithms to assist healthcare providers in accurate diagnosis.",
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: <Users className="h-8 w-8" />,
                  title: "Patient Care Management",
                  description: "Comprehensive care coordination and patient journey management system.",
                  color: "from-cyan-500 to-blue-500",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm scroll-animate"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-8">
                    <div
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { number: "10,000+", label: "Patients Served" },
                { number: "500+", label: "Healthcare Providers" },
                { number: "50+", label: "Hospitals Connected" },
                { number: "99.9%", label: "System Uptime" },
              ].map((stat, index) => (
                <div key={index} className="space-y-2 scroll-animate" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="text-4xl lg:text-5xl font-bold text-yellow-300 text-bounce">{stat.number}</div>
                  <div className="text-teal-100 text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-0 shadow-2xl scroll-animate">
              <CardContent className="p-12 text-center">
                <Heart className="h-16 w-16 text-teal-600 mx-auto mb-6 pulse-glow" />
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Ready to Transform Your Healthcare Experience?
                </h2>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                  Join thousands of healthcare providers and patients who trust Arogya Healthcare for their medical
                  needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <Link href="/enquiry">
                      <Phone className="mr-2 h-5 w-5" />
                      Get Started Today
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                  >
                    <Link href="/about">Learn More</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </ScrollAnimationProvider>
  )
}
