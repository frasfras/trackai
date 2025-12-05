import React, { useState, useEffect } from 'react';
import { Ghost, Moon, Skull, Eye, Wind } from 'lucide-react';

export default function HauntingGhostApp() {
  const [spirits, setSpirits] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpirits(prev => {
        const newSpirits = prev.filter(s => Date.now() - s.time < 3000);
        if (Math.random() > 0.7) {
          newSpirits.push({
            id: Date.now(),
            x: Math.random() * 100,
            y: Math.random() * 100,
            time: Date.now(),
            size: Math.random() * 20 + 30
          });
        }
        return newSpirits;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Animated fog background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-purple-950 to-black opacity-90" />
      
      {/* Floating spirits */}
      {spirits.map(spirit => (
        <div
          key={spirit.id}
          className="absolute pointer-events-none transition-opacity duration-1000 opacity-0 animate-pulse"
          style={{
            left: `${spirit.x}%`,
            top: `${spirit.y}%`,
            opacity: (Date.now() - spirit.time) < 2000 ? 0.3 : 0,
            fontSize: `${spirit.size}px`
          }}
        >
          <Ghost className="text-white/20" />
        </div>
      ))}

      {/* Eerie glow cursor follower */}
      <div
        className="absolute pointer-events-none w-96 h-96 rounded-full blur-3xl bg-purple-600/10 transition-all duration-500"
        style={{
          left: mousePos.x - 192,
          top: mousePos.y - 192
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        <div className="text-center space-y-8">
          {/* Glowing moon */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 blur-2xl bg-purple-500/30 rounded-full" />
            <Moon className="relative w-24 h-24 text-purple-200 animate-pulse" />
          </div>

          {/* Title with ghostly effect */}
          <h1 
            className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-purple-200 via-purple-400 to-purple-900 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] animate-pulse"
            style={{
              textShadow: '0 0 40px rgba(168, 85, 247, 0.6), 0 0 80px rgba(168, 85, 247, 0.3)'
            }}
          >
            Spirit Realm
          </h1>
          
          <p className="text-purple-300/80 text-xl tracking-widest font-light">
            Where shadows whisper secrets
          </p>

          {/* Haunting buttons */}
          <div className="flex gap-6 justify-center mt-12">
            <button
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="group relative px-8 py-4 bg-purple-950/30 border-2 border-purple-700/50 rounded-lg backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative flex items-center gap-2 text-purple-200 font-semibold">
                <Eye className="w-5 h-5" />
                Enter the Void
              </span>
            </button>

            <button className="group relative px-8 py-4 bg-purple-950/30 border-2 border-purple-700/50 rounded-lg backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative flex items-center gap-2 text-purple-200 font-semibold">
                <Skull className="w-5 h-5" />
                Summon Spirit
              </span>
            </button>
          </div>

          {/* Floating ghost cards */}
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="group relative p-6 bg-gradient-to-br from-purple-950/40 to-black/40 border border-purple-800/30 rounded-xl backdrop-blur-md transition-all duration-500 hover:scale-105 hover:border-purple-600/60 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]"
                style={{
                  animation: `float ${3 + i}s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-purple-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Ghost className="w-12 h-12 text-purple-400/60 mx-auto mb-4 group-hover:text-purple-300 transition-colors" />
                <p className="text-purple-300/70 text-sm text-center">Ethereal Presence {i}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating wind indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-purple-400/40 animate-pulse">
          <Wind className="w-5 h-5" />
          <span className="text-sm tracking-wider">The veil is thin tonight...</span>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}