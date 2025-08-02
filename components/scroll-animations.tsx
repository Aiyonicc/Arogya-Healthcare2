"use client"

import type React from "react"

import { useEffect } from "react"

export function useScrollAnimation() {
    useEffect(() => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate-in-view")
        }
        })
    }, observerOptions)

    // Observe all elements with scroll-animate class
    const animateElements = document.querySelectorAll(".scroll-animate")
    animateElements.forEach((el) => observer.observe(el))

    // Observe text animation elements
    const textElements = document.querySelectorAll(".text-animate")
    textElements.forEach((el) => observer.observe(el))

    return () => {
        animateElements.forEach((el) => observer.unobserve(el))
        textElements.forEach((el) => observer.unobserve(el))
    }
    }, [])
}

export function ScrollAnimationProvider({ children }: { children: React.ReactNode }) {
    useScrollAnimation()
    return <>{children}</>
}
