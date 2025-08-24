'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface NavbarProps {
  className?: string;
}

const Navbar = ({ className }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar when scrolled past hero section (assuming hero is full viewport height)
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string, id: string) => {
    setActiveSection(id);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-3 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500",
        "bg-background/10 backdrop-blur-md border border-purple-400/20",
        "rounded-full shadow-xl max-w-[95vw]",
        "px-3 py-2 md:px-6 md:py-3",
        // Always visible on large screens, scroll-based on md and smaller
        "lg:opacity-100 lg:translate-y-0",
        // Only show when scrolled past hero section on md and smaller
        isScrolled ? "opacity-100 translate-y-0" : "max-lg:opacity-0 max-lg:-translate-y-4 max-lg:pointer-events-none",
        isScrolled && "bg-background/20 shadow-2xl shadow-purple-500/10",
        className
      )}
    >
      <div className="flex items-center justify-center w-full">
        {/* Navigation Items - Show text on sm+ screens, dots on mobile */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection(item.href, item.id)}
              className={cn(
                "text-purple-200 hover:text-white hover:bg-purple-500/20",
                "transition-all duration-300 rounded-full relative overflow-hidden",
                // Always show text, responsive padding
                "px-2 py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2",
                activeSection === item.id && "text-white bg-purple-600/30"
              )}
            >
              {/* Always show text */}
              <span className="text-xs sm:text-xs md:text-sm">{item.label}</span>
              {activeSection === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full" />
              )}
            </Button>
          ))}
        </div>

        {/* Status Badge and CTA - Only on large desktop */}
        <div className="hidden xl:flex items-center gap-3 ml-4">
          <Badge 
            variant="outline" 
            className="bg-green-500/10 border-green-400/30 text-green-300 text-xs"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            Available
          </Badge>
          
          
        </div>
      </div>

      {/* Floating navbar glow effect */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 blur-xl" />
      
      <style jsx>{`
        nav {
          backdrop-filter: blur(20px);
          box-shadow: 
            0 8px 32px rgba(147, 51, 234, 0.12),
            0 2px 8px rgba(168, 85, 247, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        
        nav::before {
          content: '';
          position: absolute;
          inset: 0;
          padding: 1px;
          background: linear-gradient(135deg, 
            rgba(147, 51, 234, 0.3), 
            rgba(59, 130, 246, 0.2),
            rgba(168, 85, 247, 0.3));
          border-radius: inherit;
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: xor;
          -webkit-mask-composite: xor;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
