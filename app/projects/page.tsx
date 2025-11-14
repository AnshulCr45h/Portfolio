'use client'

import Link from 'next/link'
import { Menu, X, ExternalLink, Github } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    description: "A full-featured e-commerce platform built with modern web technologies. The site features product browsing, shopping cart functionality, and a seamless checkout experience with responsive design for all devices.",
    technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Vercel"],
    link: "https://e-commerce-frontend-beige-kappa.vercel.app/",
    github: "#",
    year: "2024"
  }
]

export default function Projects() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border/40 sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AJ
          </Link>
          
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/projects" className="text-foreground hover:text-primary transition-colors font-semibold text-primary">Projects</Link>
            <a href="mailto:anshul.jaiswal@mnnit.ac.in" className="text-foreground hover:text-primary transition-colors">Contact</a>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-card">
            <div className="px-4 py-4 space-y-3">
              <Link href="/" className="block text-foreground hover:text-primary transition-colors py-2">Home</Link>
              <Link href="/about" className="block text-foreground hover:text-primary transition-colors py-2">About</Link>
              <Link href="/projects" className="block text-foreground hover:text-primary transition-colors py-2 font-semibold text-primary">Projects</Link>
              <a href="mailto:anshul.jaiswal@mnnit.ac.in" className="block text-foreground hover:text-primary transition-colors py-2">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-foreground">Projects</h1>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          <p className="text-muted-foreground mt-4 text-lg">A showcase of my projects and work</p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-card border border-border/40 rounded-lg p-6 hover:border-primary/40 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors flex-1">
                  {project.title}
                </h3>
                <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full whitespace-nowrap ml-2">
                  {project.year}
                </span>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="text-xs bg-secondary/40 text-accent px-3 py-1 rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border/40">
                <a 
                  href={project.link} 
                  className="flex items-center gap-2 text-primary hover:text-accent transition-colors flex-1 group/link"
                >
                  <ExternalLink size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  <span className="text-sm">View Project</span>
                </a>
                <a 
                  href={project.github} 
                  className="flex items-center gap-2 text-primary hover:text-accent transition-colors"
                >
                  <Github size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 pt-12 border-t border-border/40 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Want to collaborate?</h2>
          <p className="text-muted-foreground mb-6">I'm always open to interesting projects and opportunities.</p>
          <a 
            href="mailto:8756631188@gmail.com" 
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20 bg-card/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-muted-foreground">
          <p>&copy; 2025 Anshul Jaiswal. Built with passion.</p>
        </div>
      </footer>
    </main>
  )
}
