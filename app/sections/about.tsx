'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const About = () => {
  const technicalExpertise = [
    "React & Next.js",
    "TypeScript", 
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "AWS & Vercel",
  ];

  const whatIBring = [
    "End-to-end project development",
    "Performance optimization", 
    "Scalable architecture design",
    "Collaborative team leadership"
  ];

  return (
    <section id="about" className="relative min-h-screen overflow-hidden about-container">
      {/* Background with aurora effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0 about-aurora-1"></div>
        <div className="absolute inset-0 about-aurora-2"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 py-20">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 about-text">
              About Me
            </h2>
            <div className="w-16 h-1 bg-purple-400 mx-auto"></div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column - Description */}
            <div className="space-y-6">
              <p className="text-lg text-purple-200/90 leading-relaxed">
                I'm a passionate full-stack developer with a love for creating digital experiences that matter. With expertise spanning modern web technologies, I bridge the gap between innovative design and robust functionality.
              </p>
              
              <p className="text-lg text-purple-200/90 leading-relaxed">
                My journey in development has been driven by curiosity and a commitment to continuous learning. I thrive on solving complex problems and turning ambitious ideas into reality through clean, efficient code and thoughtful user experiences.
              </p>
              
              <p className="text-lg text-purple-200/90 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>

            {/* Right Column - Cards */}
            <div className="space-y-8">
              
              {/* Technical Expertise Card */}
              <Card className="bg-purple-600/20 border-purple-400/30 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">Technical Expertise</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {technicalExpertise.map((tech, index) => (
                      <div key={index} className="text-purple-200/80 text-base">
                        {tech}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* What I Bring Card */}
              <Card className="bg-purple-600/20 border-purple-400/30 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">What I Bring</h3>
                  
                  <div className="space-y-4">
                    {whatIBring.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-purple-200/80 text-base">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-16">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-6 text-lg rounded-lg">
              Let's Work Together
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-aurora-1 {
          background: radial-gradient(ellipse at 20% 30%, 
            rgba(147, 51, 234, 0.15) 0%, 
            rgba(126, 34, 206, 0.08) 25%,
            rgba(255, 255, 255, 0) 60%);
          animation: aboutAurora1 20s ease-in-out infinite alternate;
        }

        .about-aurora-2 {
          background: radial-gradient(ellipse at 80% 70%, 
            rgba(168, 85, 247, 0.12) 0%, 
            rgba(139, 69, 219, 0.06) 30%,
            rgba(255, 255, 255, 0) 60%);
          animation: aboutAurora2 25s ease-in-out infinite alternate-reverse;
        }

        .about-text {
          background: linear-gradient(135deg, 
            #e9d5ff, 
            #d8b4fe, 
            #c4b5fd, 
            #a78bfa);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: aboutTextShimmer 4s ease-in-out infinite alternate;
        }

        @keyframes aboutAurora1 {
          0% {
            transform: translateX(-80px) translateY(-40px) scale(0.9);
            opacity: 0.6;
          }
          100% {
            transform: translateX(80px) translateY(40px) scale(1.1);
            opacity: 0.3;
          }
        }

        @keyframes aboutAurora2 {
          0% {
            transform: translateX(60px) translateY(80px) scale(0.8);
            opacity: 0.4;
          }
          100% {
            transform: translateX(-60px) translateY(-80px) scale(1.0);
            opacity: 0.6;
          }
        }

        @keyframes aboutTextShimmer {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 100% 50%;
          }
        }

        .about-container {
          background: linear-gradient(135deg, 
            #0f172a 0%, 
            #1e293b 25%, 
            #334155 50%, 
            #1e293b 75%, 
            #0f172a 100%);
        }
      `}</style>
    </section>
  );
};

export default About;