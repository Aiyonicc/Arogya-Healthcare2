import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Calendar } from "lucide-react"
import Link from "next/link"
import { ScrollAnimationProvider } from "@/components/scroll-animations"

export default function DoctorPage() {
  return (
    <ScrollAnimationProvider>
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-24 lg:py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 scroll-animate">
                👨‍⚕️ For Healthcare Professionals
              </Badge>

              {/* Animated Title */}
              <div className="text-5xl lg:text-6xl font-bold leading-tight">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Empower</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-teal-300">Your Practice</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right">with</span>
                </div>
                <div className="text-animate" data-delay="600">
                  <span className="inline-block word-slide-in-up bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Advanced Tools
                  </span>
                </div>
              </div>

              <p className="text-xl lg:text-2xl text-teal-100 leading-relaxed max-w-3xl mx-auto scroll-animate typewriter-on-scroll">
                Join thousands of healthcare professionals who trust Arogya Healthcare to streamline their practice,
                enhance patient care, and improve clinical outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
                <Button
                  size="lg"
                  className="bg-white text-teal-600 hover:bg-teal-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                >
                  <Stethoscope className="mr-2 h-5 w-5" />
                  Start Free Trial
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-teal-600 text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Animated CTA Title */}
              <div className="text-4xl lg:text-5xl font-bold">
                <div className="text-animate" data-delay="0">
                  <span className="inline-block word-slide-in-left">Ready to</span>
                </div>
                <div className="text-animate" data-delay="200">
                  <span className="inline-block word-slide-in-up text-glow text-yellow-300">Revolutionize</span>
                </div>
                <div className="text-animate" data-delay="400">
                  <span className="inline-block word-slide-in-right">Your Practice?</span>
                </div>
              </div>

              <p className="text-xl text-teal-100 leading-relaxed scroll-animate">
                Join thousands of healthcare professionals who have already transformed their practice with our
                platform. Start your free trial today and experience the difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center scroll-animate">
                <Button
                  size="lg"
                  className="bg-white text-teal-600 hover:bg-teal-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pulse-glow"
                >
                  <Stethoscope className="mr-2 h-5 w-5" />
                  Start Free Trial
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-teal-600 text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  <Link href="/enquiry">Contact Sales</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ScrollAnimationProvider>
  )
}
