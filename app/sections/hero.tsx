'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/ui/navbar';
import About from './about';
const Hero = () => {
  const [particles, setParticles] = useState<Array<{ left: string; delay: string; duration: string }>>([]);

  useEffect(() => {
    // Generate particles on client side to avoid hydration mismatch
    const particleData = Array.from({ length: 60 }, () => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${4 + Math.random() * 6}s`
    }));
    setParticles(particleData);
  }, []);

  return (
    <>
      <Navbar />
      <section id="home" className="relative min-h-screen overflow-hidden aurora-container">
        {/* Aurora Background */}
        <div className="absolute inset-0">
          {/* Base dark gradient with enhanced aurora colors */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-blue-950"></div>
          
          {/* Enhanced Aurora layers */}
          <div className="absolute inset-0 aurora-layer-1"></div>
          <div className="absolute inset-0 aurora-layer-2"></div>
          <div className="absolute inset-0 aurora-layer-3"></div>
          <div className="absolute inset-0 aurora-layer-4"></div>
          
          {/* Animated particles */}
          <div className="particles">
            {particles.map((particle, i) => (
              <div
                key={i}
                className="particle"
                style={{
                  left: particle.left,
                  animationDelay: particle.delay,
                  animationDuration: particle.duration
                }}
              />
            ))}
          </div>

          {/* Aurora glow effect */}
          <div className="aurora-glow"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
          <div className="text-center max-w-4xl mx-auto">
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 aurora-text">
              Full Stack Developer
            </h1>
            
            <p className="text-xl md:text-2xl text-purple-200/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Transforming ideas into interactive experiences with a spark of creativity and innovation.
            </p>
            
            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-xl hover:shadow-purple-500/25 transition-all duration-300"
              >
                Explore My Work
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-purple-400/30 bg-background/10 text-purple-200 hover:bg-purple-500/20 backdrop-blur-sm"
              >
                Get In Touch
              </Button>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {[
                { title: "Design", description: "Creative visual solutions" },
                { title: "Development", description: "Modern web technologies" },
                { title: "Innovation", description: "Cutting-edge approaches" }
              ].map((item, index) => (
                <Card key={index} className="bg-background/5 border-purple-400/20 backdrop-blur-sm hover:bg-background/10 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-purple-200/70 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .aurora-layer-1 {
            background: radial-gradient(ellipse at 30% 20%, 
              rgba(147, 51, 234, 0.4) 0%, 
              rgba(126, 34, 206, 0.2) 25%,
              rgba(255, 255, 255, 0) 60%);
            animation: aurora1 12s ease-in-out infinite alternate;
          }

          .aurora-layer-2 {
            background: radial-gradient(ellipse at 70% 80%, 
              rgba(59, 130, 246, 0.3) 0%, 
              rgba(37, 99, 235, 0.15) 30%,
              rgba(255, 255, 255, 0) 60%);
            animation: aurora2 16s ease-in-out infinite alternate-reverse;
          }

          .aurora-layer-3 {
            background: radial-gradient(ellipse at 10% 60%, 
              rgba(168, 85, 247, 0.35) 0%, 
              rgba(139, 69, 19, 0.2) 20%,
              rgba(255, 255, 255, 0) 50%);
            animation: aurora3 14s ease-in-out infinite alternate;
          }

          .aurora-layer-4 {
            background: radial-gradient(ellipse at 90% 30%, 
              rgba(99, 102, 241, 0.25) 0%, 
              rgba(67, 56, 202, 0.15) 35%,
              rgba(255, 255, 255, 0) 70%);
            animation: aurora4 18s ease-in-out infinite alternate-reverse;
          }

          .aurora-text {
            background: linear-gradient(135deg, 
              #e0e7ff, 
              #c7d2fe, 
              #a5b4fc, 
              #8b5cf6, 
              #7c3aed, 
              #6d28d9);
            background-size: 300% 300%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: textShimmer 4s ease-in-out infinite alternate;
          }

          .particle {
            position: absolute;
            width: 3px;
            height: 3px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(168, 85, 247, 0.6) 50%, transparent 100%);
            border-radius: 50%;
            animation: float linear infinite;
            box-shadow: 0 0 6px rgba(168, 85, 247, 0.6);
          }

          @keyframes aurora1 {
            0% {
              transform: translateX(-120px) translateY(-60px) scale(0.8) rotate(-2deg);
              opacity: 0.8;
            }
            50% {
              transform: translateX(20px) translateY(20px) scale(1.1) rotate(1deg);
              opacity: 0.6;
            }
            100% {
              transform: translateX(140px) translateY(80px) scale(1.3) rotate(2deg);
              opacity: 0.4;
            }
          }

          @keyframes aurora2 {
            0% {
              transform: translateX(80px) translateY(120px) scale(0.7) rotate(1deg);
              opacity: 0.6;
            }
            50% {
              transform: translateX(-20px) translateY(-20px) scale(1.0) rotate(-1deg);
              opacity: 0.8;
            }
            100% {
              transform: translateX(-100px) translateY(-140px) scale(1.2) rotate(-2deg);
              opacity: 0.3;
            }
          }

          @keyframes aurora3 {
            0% {
              transform: translateX(-80px) translateY(-120px) scale(1.0) rotate(-1deg);
              opacity: 0.7;
            }
            50% {
              transform: translateX(40px) translateY(40px) scale(0.9) rotate(1deg);
              opacity: 0.5;
            }
            100% {
              transform: translateX(160px) translateY(140px) scale(1.1) rotate(2deg);
              opacity: 0.6;
            }
          }

          @keyframes aurora4 {
            0% {
              transform: translateX(100px) translateY(-80px) scale(1.1) rotate(2deg);
              opacity: 0.4;
            }
            50% {
              transform: translateX(-40px) translateY(60px) scale(0.8) rotate(-1deg);
              opacity: 0.7;
            }
            100% {
              transform: translateX(-120px) translateY(120px) scale(1.0) rotate(-2deg);
              opacity: 0.5;
            }
          }

          @keyframes textShimmer {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }

          @keyframes float {
            0% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 0;
            }
            5% {
              opacity: 1;
            }
            95% {
              opacity: 1;
            }
            100% {
              transform: translateY(-100px) rotate(360deg);
              opacity: 0;
            }
          }

          .aurora-container {
            background: linear-gradient(135deg, 
              #0f0f23 0%, 
              #1a1a2e 25%, 
              #16213e 50%, 
              #1a1a2e 75%, 
              #0f0f23 100%);
          }
        `}</style>
      </section>

      {/* Placeholder sections for navigation */}
      <About />

      <section id="work" className="min-h-screen bg-slate-800 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Work</h2>
          <p className="text-purple-200">Coming soon...</p>
        </div>
      </section>

      <section id="contact" className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Contact</h2>
          <p className="text-purple-200">Coming soon...</p>
        </div>
      </section>
    </>
  );
};

export default Hero;