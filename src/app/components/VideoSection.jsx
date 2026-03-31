'use client';
import { useState, useRef } from 'react';
import { FiPlay, FiPause, FiMonitor } from 'react-icons/fi';
export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const iframeRef = useRef(null);
  const togglePlay = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }
    if (iframeRef.current && iframeRef.current.contentWindow) {
      const method = isPlaying ? 'pause' : 'play';
      iframeRef.current.contentWindow.postMessage(JSON.stringify({ method: method }), '*');
      setIsPlaying(!isPlaying);
    }
  };
  return (
    <section className="py-12 md:py-20 px-4 md:px-8 bg-white flex flex-col items-center justify-center relative overflow-hidden w-full">
      <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-rose-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="text-center mb-8 md:mb-12 relative z-10 w-full max-w-4xl px-2 flex flex-col items-center">
        <div className="inline-flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4 border border-red-100 shadow-sm">
          <FiMonitor className="w-4 h-4 flex-shrink-0" />
          <span>Step-by-Step Guide</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4 w-full break-words">
          Watch <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">RedotPay Tutorial</span>
        </h2>
        <p className="text-gray-500 font-medium text-sm sm:text-base md:text-lg max-w-2xl mx-auto w-full break-words">
          See exactly how easy it is to set up your crypto card and claim your exclusive bonuses.
        </p>
      </div>
      <div className="w-full max-w-5xl mx-auto relative group z-10" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div className="absolute -inset-1 md:-inset-2 bg-gradient-to-r from-red-600 to-rose-500 rounded-2xl md:rounded-3xl opacity-30 blur-md group-hover:opacity-50 transition duration-500 hidden sm:block pointer-events-none"></div>
        <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-black border border-red-500/20">
          {!hasStarted && (
            <div className="absolute inset-0 z-20 bg-[url('/hero.png')] bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105">
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          )}
          {hasStarted && (
            <iframe ref={iframeRef} src="https://player.vimeo.com/video/1169800342?api=1&autoplay=1&controls=0&title=0&byline=0&portrait=0&muted=0" className="absolute inset-0 w-full h-full z-10 border-0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen loading="lazy" title="RedotPay Tutorial"></iframe>
          )}
          <div className="absolute inset-0 z-30 cursor-pointer flex items-center justify-center transition-colors duration-300 w-full h-full" onClick={togglePlay} style={{ backgroundColor: hasStarted && isPlaying && !isHovered ? 'transparent' : 'rgba(0,0,0,0.3)' }}>
            <div className={`flex flex-col items-center justify-center transition-all duration-300 ${hasStarted && isPlaying && !isHovered ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-40 duration-1000 pointer-events-none"></div>
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-red-600 to-rose-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 z-10 border border-white/20">
                  {isPlaying ? (
                    <FiPause className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" fill="currentColor" />
                  ) : (
                    <FiPlay className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white ml-1 sm:ml-2" fill="currentColor" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}