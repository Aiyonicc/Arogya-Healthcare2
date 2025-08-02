"use client"

import { useState, useEffect } from "react"
import { Heart, Activity, Shield, Stethoscope } from "lucide-react"

export default function Loader() {
    const [progress, setProgress] = useState(0)
    const [currentIcon, setCurrentIcon] = useState(0)

    const icons = [
    { icon: Heart, color: "text-red-500" },
    { icon: Activity, color: "text-green-500" },
    { icon: Shield, color: "text-blue-500" },
    { icon: Stethoscope, color: "text-purple-500" },
    ]

    useEffect(() => {
    const progressInterval = setInterval(() => {
        setProgress((prev) => {
        if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
        }
        return prev + 2
        })
    }, 60)

    const iconInterval = setInterval(() => {
        setCurrentIcon((prev) => (prev + 1) % icons.length)
    }, 800)

    return () => {
        clearInterval(progressInterval)
        clearInterval(iconInterval)
        }
    }, [])

    const CurrentIcon = icons[currentIcon].icon

    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-blue-50">
      {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-teal-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-blue-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-green-200 rounded-full opacity-20 animate-pulse delay-500"></div>
        </div>

        <div className="relative flex flex-col items-center space-y-8">
        {/* Main Icon with Spinning Ring */}
        <div className="relative">
          {/* Spinning Ring */}
            <div className="absolute inset-0 w-24 h-24 border-4 border-transparent border-t-teal-500 border-r-teal-500 rounded-full animate-spin"></div>

          {/* Icon Container */}
            <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center transform transition-all duration-500 hover:scale-110">
            <CurrentIcon className={`w-12 h-12 ${icons[currentIcon].color} transition-colors duration-500`} />
            </div>
        </div>

        {/* Brand Name */}
        <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            Arogya Healthcare
            </h1>
            <p className="text-gray-600 text-lg">Loading your healthcare experience...</p>
        </div>

        {/* Progress Bar */}
        <div className="w-80 max-w-sm">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Loading</span>
            <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
                className="h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            ></div>
            </div>
        </div>

        {/* Loading Dots */}
        <div className="flex space-x-2">
            <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce delay-200"></div>
        </div>

        {/* Status Text */}
        <div className="text-center">
            <p className="text-sm text-gray-500">Preparing your personalized healthcare dashboard</p>
        </div>
    </div>
    </div>)
}