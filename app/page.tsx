'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border/40 sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AJ
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/projects" className="text-foreground hover:text-primary transition-colors">Projects</Link>
            <a href="mailto:anshul.jaiswal@mnnit.ac.in" className="text-foreground hover:text-primary transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-card">
            <div className="px-4 py-4 space-y-3">
              <Link href="/" className="block text-foreground hover:text-primary transition-colors py-2">Home</Link>
              <Link href="/about" className="block text-foreground hover:text-primary transition-colors py-2">About</Link>
              <Link href="/projects" className="block text-foreground hover:text-primary transition-colors py-2">Projects</Link>
              <a href="mailto:anshul.jaiswal@mnnit.ac.in" className="block text-foreground hover:text-primary transition-colors py-2">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Hi, I'm <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Anshul</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Electronics and Communication Engineering student at MNNIT Allahabad. Passionate about building innovative projects and exploring emerging technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link 
              href="/about" 
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-center"
            >
              Learn More
            </Link>
            <Link 
              href="/projects" 
              className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium text-center"
            >
              View Projects
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-card hover:bg-primary/20 rounded-lg transition-colors text-foreground">
              <Github size={20} />
            </a>
            <a href="#" className="p-3 bg-card hover:bg-primary/20 rounded-lg transition-colors text-foreground">
              <Linkedin size={20} />
            </a>
            <a href="mailto:8756631188@gmail.com" className="p-3 bg-card hover:bg-primary/20 rounded-lg transition-colors text-foreground">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 border-y border-border/40">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">20224024</div>
          <p className="text-muted-foreground">Registration Number</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">ECE</div>
          <p className="text-muted-foreground">B.Tech Branch</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">MNNIT</div>
          <p className="text-muted-foreground">Allahabad</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-muted-foreground">
          <p>&copy; 2025 Anshul Jaiswal. Built with passion.</p>
        </div>
      </footer>
    </main>
  )
}
