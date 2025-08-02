"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Loader from "./loader"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 3000) // 3 seconds loading time

    return () => clearTimeout(timer)
    }, [])

    if (isLoading) {
    return <Loader />
    }

    return <>{children}</>
}