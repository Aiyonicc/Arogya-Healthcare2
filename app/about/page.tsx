import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Target, Users, Award, Shield, Clock } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "MOHIT NAIDU(BOT)",
      role: "Project Manager",
      description:
        "With over 1 year of experience in healthcare project management, Mohit ensures that our EHR project meets the highest standards of quality, compliance, and innovation.",
      image: "/hospital-svgrepo-com.png?height=300&width=300",
    },
    {
      name: "AIYAN KAR",
      role: "Lead Developer",
      description:
        "Aiyan leads the development of our EHR platform, focusing on creating a robust and scalable system that meets the needs of healthcare professionals and patients alike.",
      image: "/coder.jpeg?height=300&width=300",
    },
    {
      name: "SUJAL SHUKLA(bot)",
      role: "Data Security Expert",
      description:
        "Sujal is responsible for ensuring the security and privacy of patient data. He works tirelessly to implement industry-leading encryption and compliance measures.",
      image: "/hospital-svgrepo-com.png?height=300&width=300",
    },
    {
      name: "ADARSH SINGH(bot)",
      role: "Healthcare Researcher",
      description:
        "As a researcher in this project, Adarsh focuses on bridging the gap between patients and doctors through efficient, secure, and user-friendly digital healthcare solutions.",
      image: "/hospital-svgrepo-com.png?height=300&width=300",
    },
  ]

  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Patient-Centered Care",
      description: "We focus on improving the patient experience by making healthcare more accessible and efficient.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Data Security",
      description: "We prioritize data protection and comply with all relevant regulations such as HIPAA.",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Efficiency",
      description: "Our EHR system streamlines processes, reducing paperwork and allowing more time for patient care.",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Scalability",
      description: "Our system grows with your practice, offering flexible solutions that adapt to changing needs.",
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">About Arogya Healthcare</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Transforming Healthcare Through{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Innovation
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-teal-100 leading-relaxed">
              Our mission is to transform the healthcare industry by providing a seamless, efficient, and secure way for
              healthcare providers to manage patient data and improve patient care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-teal-100 text-teal-700">Our Mission</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Creating a Better Healthcare Future</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our goal is to create a user-friendly, highly secure, and scalable EHR platform that improves the
                delivery of healthcare services while protecting patient privacy and enhancing clinical efficiency.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that by making healthcare data easily accessible and actionable, we can improve the overall
                quality of care worldwide and create meaningful connections between patients and healthcare providers.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-400 rounded-3xl blur-3xl opacity-20"></div>
              <Image
                src="/hb.png?height=500&width=600"
                alt="Healthcare Technology"
                width={600}
                height={500}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 mb-4">Our Values</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Why Choose Arogya Healthcare?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our core values drive everything we do, ensuring we deliver the best possible healthcare technology
              solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-teal-100 text-teal-700 mb-4">Our Team</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Meet the Innovators Behind Arogya</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team is composed of passionate and experienced professionals with backgrounds in healthcare, software
              development, data security, and project management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
              >
                <div className="relative">
                  <Image
                    src={member.image || "/hospital-svgrepo-com.png"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-teal-100">Making a difference in healthcare, one innovation at a time</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10,000+", label: "Patients Served", icon: <Users className="h-8 w-8" /> },
              { number: "500+", label: "Healthcare Providers", icon: <Award className="h-8 w-8" /> },
              { number: "50+", label: "Hospitals Connected", icon: <Heart className="h-8 w-8" /> },
              { number: "99.9%", label: "System Uptime", icon: <Shield className="h-8 w-8" /> },
            ].map((stat, index) => (
              <div key={index} className="space-y-4">
                <div className="flex justify-center text-yellow-300">{stat.icon}</div>
                <div className="text-4xl lg:text-5xl font-bold text-yellow-300">{stat.number}</div>
                <div className="text-teal-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
