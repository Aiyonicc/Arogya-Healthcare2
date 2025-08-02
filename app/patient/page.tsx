import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Calendar, Shield, Clock, Smartphone, FileText, Video, Bell } from "lucide-react"
import Link from "next/link"
import { ScrollAnimationProvider } from "@/components/scroll-animations"

export default function PatientPage() {
  return (
    <ScrollAnimationProvider>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-teal-600 to-cyan-600 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-24 lg:py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 scroll-animate">
                🏥 For Patients & Families
              </Badge>

              {/* Animated Title */}
              <div className="text-5xl lg:text-6xl font-bold leading-tight">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Your Health</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-cyan-300">Journey</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Simplified
                  </span>
                </div>
              </div>

              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto scroll-animate typewriter-on-scroll">
                Take control of your healthcare with our patient-centered platform. Access your medical records, book
                appointments, and connect with healthcare providers seamlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="bg-blue-100 text-blue-700 mb-4 scroll-animate">Patient Features</Badge>

              {/* Animated Section Title */}
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Healthcare Made</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-blue-600">Simple</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right">and Accessible</span>
                </div>
              </div>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto scroll-animate">
                Our patient portal puts you in control of your healthcare journey with easy-to-use tools and secure
                access to your medical information.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Calendar className="h-8 w-8" />,
                  title: "Easy Appointment Booking",
                  description:
                    "Schedule appointments with your preferred doctors at your convenience, 24/7 online booking.",
                  color: "from-blue-500 to-indigo-500",
                },
                {
                  icon: <FileText className="h-8 w-8" />,
                  title: "Digital Health Records",
                  description:
                    "Access your complete medical history, test results, and prescriptions anytime, anywhere.",
                  color: "from-teal-500 to-cyan-500",
                },
                {
                  icon: <Video className="h-8 w-8" />,
                  title: "Virtual Consultations",
                  description:
                    "Connect with healthcare providers through secure video calls from the comfort of your home.",
                  color: "from-green-500 to-teal-500",
                },
                {
                  icon: <Bell className="h-8 w-8" />,
                  title: "Smart Reminders",
                  description: "Never miss appointments or medications with intelligent reminders and notifications.",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: "Privacy & Security",
                  description: "Your health data is protected with bank-level security and HIPAA compliance standards.",
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: <Smartphone className="h-8 w-8" />,
                  title: "Mobile Access",
                  description:
                    "Access all features on-the-go with our responsive design and mobile-optimized interface.",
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
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="bg-blue-100 text-blue-700 mb-4 scroll-animate">How It Works</Badge>

              {/* Animated Section Title */}
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Getting Started</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-blue-600">is Simple</span>
                </div>
              </div>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto scroll-animate">
                Follow these easy steps to begin your digital healthcare journey with Arogya Healthcare.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Create Your Account",
                  description: "Sign up with your basic information and verify your identity securely.",
                  icon: <Heart className="h-8 w-8" />,
                },
                {
                  step: "02",
                  title: "Complete Your Profile",
                  description: "Add your medical history, insurance details, and emergency contacts.",
                  icon: <FileText className="h-8 w-8" />,
                },
                {
                  step: "03",
                  title: "Start Managing Your Health",
                  description: "Book appointments, access records, and connect with healthcare providers.",
                  icon: <Calendar className="h-8 w-8" />,
                },
              ].map((step, index) => (
                <Card
                  key={index}
                  className="text-center border-0 bg-gradient-to-br from-blue-50 to-teal-50 scroll-animate"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto text-white pulse-glow">
                        {step.icon}
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative scroll-animate">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-teal-400 rounded-3xl blur-3xl opacity-20"></div>
                <Card className="relative bg-white/90 backdrop-blur-sm border-0 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="text-center space-y-6">
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto pulse-glow">
                        <Heart className="h-10 w-10 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Trusted by 10,000+ Patients</h3>
                        <p className="text-gray-600">Join our growing community of satisfied patients</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-3xl font-bold text-blue-600">4.9★</div>
                          <div className="text-sm text-gray-600">Patient Rating</div>
                        </div>
                        <div>
                          <div className="text-3xl font-bold text-blue-600">24/7</div>
                          <div className="text-sm text-gray-600">Support Available</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-blue-100 text-blue-700 scroll-animate">Patient Benefits</Badge>

                  {/* Animated Section Title */}
                  <div className="text-4xl lg:text-5xl font-bold text-gray-900">
                    <div className="text-animate" data-delay="0">
                      <span className="inline-block word-slide-in-left">Take Control</span>
                    </div>
                    <div className="text-animate" data-delay="200">
                      <span className="inline-block word-slide-in-up text-glow text-blue-600">of Your Health</span>
                    </div>
                    <div className="text-animate" data-delay="400">
                      <span className="inline-block word-slide-in-right">Journey</span>
                    </div>
                  </div>

                  <p className="text-xl text-gray-600 leading-relaxed scroll-animate">
                    Experience healthcare the way it should be - convenient, accessible, and centered around your needs.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      icon: <Clock className="h-6 w-6 text-blue-600" />,
                      title: "Save Time & Reduce Wait Times",
                      description: "Skip the phone calls and long waits with instant online appointment booking.",
                    },
                    {
                      icon: <Shield className="h-6 w-6 text-blue-600" />,
                      title: "Secure & Private",
                      description: "Your health information is protected with the highest security standards.",
                    },
                    {
                      icon: <Smartphone className="h-6 w-6 text-blue-600" />,
                      title: "Access Anywhere, Anytime",
                      description: "Manage your health from any device, whether at home or on the go.",
                    },
                  ].map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-4 scroll-animate"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg">{benefit.icon}</div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 scroll-animate pulse-glow"
                >
                  Get Started Today
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Animated CTA Title */}
              <div className="text-4xl lg:text-5xl font-bold">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Ready to</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-yellow-300">Transform</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right">Your Healthcare?</span>
                </div>
              </div>

              <p className="text-xl text-blue-100 leading-relaxed scroll-animate">
                Join thousands of patients who have already taken control of their health journey. Sign up today and
                experience the future of healthcare.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Sign Up Free
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  <Link href="/enquiry">Contact Support</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ScrollAnimationProvider>
  )
}
