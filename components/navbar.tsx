"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"

export default function Navbar() {
  const pathname = usePathname()
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check if dark mode is already enabled
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    const newDarkMode = !isDark

    if (newDarkMode) {
      html.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      html.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }

    setIsDark(newDarkMode)
  }

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo/Name */}
        <Link href="/" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
          Verah Mokaya
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8">
            <Link
              href="/projects"
              className={`text-sm transition-colors ${
                isActive("/projects") ? "text-primary font-medium" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Projects
            </Link>
            <Link
              href="/skills"
              className={`text-sm transition-colors ${
                isActive("/skills") ? "text-primary font-medium" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Skills
            </Link>
            <Link
              href="/about"
              className={`text-sm transition-colors ${
                isActive("/about") ? "text-primary font-medium" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`text-sm transition-colors ${
                isActive("/contact") ? "text-primary font-medium" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Contact
            </Link>
          </div>

          {mounted && (
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full w-10 h-10 bg-transparent"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </Button>
          )}

          {/* Resume Button */}
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <a href="/resume.pdf" download>
              Resume
            </a>
          </Button>
        </div>
      </div>
    </nav>
  )
}
