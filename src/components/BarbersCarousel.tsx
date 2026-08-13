import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare, Sparkles } from 'lucide-react';

interface Barber {
  id: number;
  name: string;
  driveId: string;
  fallbackImg: string;
}

const BARBERS: Barber[] = [
  {
    id: 1,
    name: 'Pedrinho',
    driveId: '12Tw2dSLqMmY0rH2gMpjEPLkwklFmlKAw',
    fallbackImg: '/media/barbers/pedrinho.jpg'
  },
  {
    id: 2,
    name: 'Juninho',
    driveId: '1jGHttAy456zREuEy77BTNtVfpbunZei1',
    fallbackImg: '/media/barbers/juninho.jpg'
  },
  {
    id: 3,
    name: 'Pablo',
    driveId: '1JBcVy75hMB-qBVh6OsDa6ghijJxdEkMZ',
    fallbackImg: '/media/barbers/pablo.jpg'
  },
  {
    id: 4,
    name: 'Guga',
    driveId: '1M-Vzii85DBv51_q9G4sno6xDdXARisiO',
    fallbackImg: '/media/barbers/guga.jpg'
  }
];

interface BarbersCarouselProps {
  onSelectBarber: (name: string) => void;
}

export function BarbersCarousel({ onSelectBarber }: BarbersCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Touch swipe support
  const touchStartX = useRef<number | null>(null);

  // Timelapse Auto-advance timer (3.2s interval)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BARBERS.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? BARBERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % BARBERS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <div 
      className="relative w-full max-w-7xl mx-auto px-4 py-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Time-lapse subtle status indicator */}
      <div className="flex items-center justify-between mb-6 px-3 text-xs sm:text-sm uppercase tracking-widest text-[#FECD40]/90">
        <span className="flex items-center gap-2 font-bold">
          <Sparkles className="w-4 h-4 text-[#FECD40] animate-pulse" />
          {isPaused ? 'Carrossel Pausado' : 'Carrossel em Timelapse'}
        </span>
        <span className="text-white/50 font-semibold">
          {currentIndex + 1} de {BARBERS.length}
        </span>
      </div>

      {/* Main Carousel Viewport */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#17120D] shadow-2xl p-4 sm:p-8">
        
        {/* Nav Arrows - Desktop & Mobile */}
        <button
          onClick={handlePrev}
          aria-label="Barbeiro anterior"
          className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0A0705]/85 hover:bg-[#FECD40] text-white hover:text-[#0A0705] border border-[#FECD40]/40 hover:border-[#FECD40] flex items-center justify-center transition-all duration-300 shadow-2xl backdrop-blur-md active:scale-95"
        >
          <ChevronLeft className="w-7 h-7 sm:w-9 sm:h-9" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Próximo barbeiro"
          className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0A0705]/85 hover:bg-[#FECD40] text-white hover:text-[#0A0705] border border-[#FECD40]/40 hover:border-[#FECD40] flex items-center justify-center transition-all duration-300 shadow-2xl backdrop-blur-md active:scale-95"
        >
          <ChevronRight className="w-7 h-7 sm:w-9 sm:h-9" />
        </button>

        {/* Sliding Track for Desktop & Mobile */}
        <div className="overflow-hidden py-2">
          {/* Desktop Showcase View - Large High Impact Barber Cards */}
          <div className="hidden md:grid grid-cols-4 gap-6">
            {BARBERS.map((barber, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={barber.id}
                  onClick={() => {
                    setCurrentIndex(index);
                  }}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 border ${
                    isActive
                      ? 'border-[#FECD40] ring-4 ring-[#FECD40]/40 scale-[1.04] shadow-2xl z-10'
                      : 'border-white/10 opacity-75 hover:opacity-100 hover:border-white/40 scale-100'
                  }`}
                >
                  {/* Large Portrait Image Container - 520px height on PC */}
                  <div className="relative w-full h-[500px] lg:h-[540px] overflow-hidden bg-[#0A0705]">
                    <img
                      src={`https://lh3.googleusercontent.com/d/${barber.driveId}=w800-rw`}
                      srcSet={`https://lh3.googleusercontent.com/d/${barber.driveId}=w400-rw 400w, https://lh3.googleusercontent.com/d/${barber.driveId}=w800-rw 800w, https://lh3.googleusercontent.com/d/${barber.driveId}=w1200-rw 1200w`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      alt={`Foto do barbeiro ${barber.name}`}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={540}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = barber.fallbackImg;
                      }}
                    />
                    {/* Gradient Overlay for Text Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0705] via-[#0A0705]/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
                    
                    {/* Barber Name Banner */}
                    <div className="absolute bottom-0 inset-x-0 p-6 text-center">
                      <span className="inline-block px-3 py-1 bg-[#FECD40]/20 border border-[#FECD40]/40 rounded-full text-[11px] uppercase font-bold tracking-widest text-[#FECD40] mb-2">
                        Barbeiro
                      </span>
                      <h3 className="font-['Anton'] text-3xl lg:text-4xl uppercase tracking-wide text-white drop-shadow-md group-hover:text-[#FECD40] transition-colors">
                        {barber.name}
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectBarber(barber.name);
                        }}
                        className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FECD40] hover:bg-white text-[#0A0705] font-extrabold text-xs lg:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Agendar com {barber.name}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Active Single Focused Card View - Extra Large */}
          <div className="block md:hidden">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              {BARBERS.map((barber, index) => {
                if (index !== currentIndex) return null;
                return (
                  <div
                    key={barber.id}
                    className="relative rounded-3xl overflow-hidden border-2 border-[#FECD40] shadow-2xl bg-[#0A0705] animate-fade-in transition-all duration-500"
                  >
                    <div className="relative w-full h-[480px] sm:h-[520px] overflow-hidden">
                      <img
                        src={`https://lh3.googleusercontent.com/d/${barber.driveId}=w800-rw`}
                        srcSet={`https://lh3.googleusercontent.com/d/${barber.driveId}=w400-rw 400w, https://lh3.googleusercontent.com/d/${barber.driveId}=w800-rw 800w`}
                        sizes="(max-width: 640px) 100vw, 400px"
                        alt={`Foto do barbeiro ${barber.name}`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={520}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = barber.fallbackImg;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0705] via-[#0A0705]/20 to-transparent" />
                      
                      {/* Barber Name & Action overlay */}
                      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-center">
                        <span className="inline-block px-3.5 py-1 bg-[#FECD40]/20 border border-[#FECD40]/40 rounded-full text-xs uppercase font-bold tracking-widest text-[#FECD40] mb-2">
                          Barbeiro
                        </span>
                        <h3 className="font-['Anton'] text-4xl sm:text-5xl uppercase tracking-wide text-white drop-shadow-lg mb-4">
                          {barber.name}
                        </h3>
                        <button
                          onClick={() => onSelectBarber(barber.name)}
                          className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#FECD40] text-[#0A0705] font-extrabold text-base uppercase tracking-wider shadow-2xl active:scale-95 transition-all"
                        >
                          <MessageSquare className="w-5 h-5" />
                          <span>Agendar com {barber.name}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timelapse Progress Bar */}
        <div className="mt-5 w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-[#FECD40] h-full transition-all duration-300 ease-out"
            style={{ width: `${((currentIndex + 1) / BARBERS.length) * 100}%` }}
          />
        </div>

        {/* Carousel Dots Navigation */}
        <div className="flex items-center justify-center gap-2.5 mt-4">
          {BARBERS.map((barber, idx) => (
            <button
              key={barber.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para barbeiro ${barber.name}`}
              className={`transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? 'w-8 h-2.5 bg-[#FECD40] shadow-md'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
