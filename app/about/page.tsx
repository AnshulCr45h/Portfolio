'use client'

import Link from 'next/link'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'
import { useState } from 'react'

export default function About() {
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
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-semibold text-primary">About</Link>
            <Link href="/projects" className="text-foreground hover:text-primary transition-colors">Projects</Link>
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
              <Link href="/about" className="block text-foreground hover:text-primary transition-colors py-2 font-semibold text-primary">About</Link>
              <Link href="/projects" className="block text-foreground hover:text-primary transition-colors py-2">Projects</Link>
              <a href="mailto:anshul.jaiswal@mnnit.ac.in" className="block text-foreground hover:text-primary transition-colors py-2">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-foreground">About Me</h1>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Who I Am</h2>
            <p>
              I'm Anshul Jaiswal, a B.Tech student in Electronics and Communication Engineering at Motilal Nehru National Institute of Technology (MNNIT) Allahabad. I'm passionate about leveraging technology to solve real-world problems and create meaningful impact through innovation.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">My Journey</h2>
            <p>
              My academic journey began with a strong foundation in electronics and communication fundamentals. Over the years, I've developed a keen interest in embedded systems, digital signal processing, and IoT applications. I believe in continuous learning and staying updated with the latest technological advancements in the field.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Skills & Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-card p-6 rounded-lg border border-border/40 hover:border-primary/40 transition-colors">
                <h3 className="text-primary font-semibold mb-3">Electronics</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Microcontroller Programming (Arduino, 8051)</li>
                  <li>• Circuit Design & Analysis</li>
                  <li>• PCB Design</li>
                  <li>• Embedded Systems</li>
                </ul>
              </div>
              
              <div className="bg-card p-6 rounded-lg border border-border/40 hover:border-primary/40 transition-colors">
                <h3 className="text-primary font-semibold mb-3">Programming</h3>
                <ul className="space-y-2 text-sm">
                  <li>• C / C++</li>
                  <li>• Python</li>
                  <li>• JavaScript</li>
                  <li>• Assembly Language</li>
                </ul>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border/40 hover:border-primary/40 transition-colors">
                <h3 className="text-primary font-semibold mb-3">Signal Processing</h3>
                <ul className="space-y-2 text-sm">
                  <li>• DSP Fundamentals</li>
                  <li>• Filter Design</li>
                  <li>• Communication Systems</li>
                  <li>• MATLAB & Simulink</li>
                </ul>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border/40 hover:border-primary/40 transition-colors">
                <h3 className="text-primary font-semibold mb-3">Tools & Technologies</h3>
                <ul className="space-y-2 text-sm">
                  <li>• MATLAB</li>
                  <li>• LTspice</li>
                  <li>• Multisim</li>
                  <li>• Git & GitHub</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
            <div className="bg-card p-6 rounded-lg border border-border/40">
              <p className="mb-2"><strong className="text-foreground">Phone:</strong> +91 8756631188</p>
              <p className="mb-2"><strong className="text-foreground">Email:</strong> 8756631188@gmail.com</p>
              <p className="mb-2"><strong className="text-foreground">College Email:</strong> anshul.jaiswal@mnnit.ac.in</p>
              <p className="mb-2"><strong className="text-foreground">Registration Number:</strong> 20224024</p>
              <p><strong className="text-foreground">Institute:</strong> Motilal Nehru National Institute of Technology (MNNIT), Allahabad</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Beyond the Classroom</h2>
            <p>
              Beyond academics, I actively participate in technical workshops, hackathons, and competitions. I'm always eager to collaborate with like-minded individuals and contribute to open-source projects. When not coding or tinkering with electronics, you'll find me exploring new technologies or reading about recent advancements in the tech industry.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 pt-8 border-t border-border/40">
          <p className="text-muted-foreground mb-6">Ready to work together or have a conversation?</p>
          <Link 
            href="/projects" 
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            View My Projects
          </Link>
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
