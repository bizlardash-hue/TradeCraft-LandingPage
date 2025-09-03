import React, { useEffect } from 'react';
import background from '../assets/background.png';
import newImg from '../assets/new.png';
import line from '../assets/line.png';

const FirstBody = () => {
  useEffect(() => {
    const heading = document.querySelector('.animate-heading');
    heading.style.opacity = '1';
    heading.style.transform = 'translateX(0)';
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image layer */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
        aria-hidden="true"
      />

      {/* Updated overlay with proper gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-transparent" 
        aria-hidden="true" 
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-screen-xl px-4 h-full flex flex-col md:flex-row items-center justify-between">
        {/* Left: Copy */}
        <div className="text-white flex flex-col items-start md:w-2/3 py-12">
          <h1 
            className="animate-heading text-5xl md:text-6xl font-extrabold font-poppins mb-6 leading-tight drop-shadow-lg transition-all duration-1000 ease-out"
            style={{ 
              opacity: '0',
              transform: 'translateX(-100px)',
            }}
          >
            Unlock Your Potential<br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Learn from the Best
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl font-poppins mb-8 max-w-xl text-slate-200">
            Start, switch, or advance your career with 5,800+ courses, certificates, and degrees from world-class universities and companies.
            <span className="inline-flex items-center gap-2">
              Become your best self with TradeCraft
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </span>
          </p>

          {/* Decorative line with updated opacity */}
          <img 
            className="mb-8 w-48 opacity-60" 
            src={line} 
            alt="Decorative line" 
          />

          {/* Primary CTA Button */}
          <a
            href="#get-started"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white 
                     font-semibold px-8 py-3 rounded-lg 
                     shadow-lg shadow-blue-600/10
                     hover:shadow-xl hover:shadow-blue-600/20
                     transition-all duration-300 ease-in-out"
            style={{
              animation: 'pulse-scale 2s ease-in-out infinite'
            }}
          >
            Get Started
          </a>
        </div>

        {/* Right: Illustration */}
        <div className="hidden md:flex items-end justify-end md:w-1/3 pt-6">
          <div className="relative">
            <img
              src={newImg}
              alt="TradeCraft illustration"
              className="w-[120%] rounded-xl shadow-lg shadow-slate-900/10 
                       hover:shadow-xl hover:shadow-slate-900/20 
                       transition-shadow duration-300
                       object-cover"
              style={{
                animation: 'floating 6s ease-in-out infinite'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstBody;