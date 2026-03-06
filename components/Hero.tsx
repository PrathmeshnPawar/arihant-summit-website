import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative bg-[#003366] min-h-[70vh] flex items-center overflow-hidden">
      {/* 2D Mumbai Skyline - Absolute Bottom */}
      <div className="absolute bottom-0 left-0 w-full opacity-15 pointer-events-none">
        <div className="relative h-64 w-full">
          {/* Use a 2D vector PNG/SVG here */}
          <Image 
            src="/mumbai_skyline-2d.jpg" 
            alt="Mumbai Skyline" 
            fill 
            className="object-bottom object-contain"
            priority
          />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center py-20">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">Bharat Connect 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
            RISING <span className="text-orange-500">STAR</span><br />
            <span className="font-light opacity-90">INVESTOR SUMMIT</span>
          </h1>
          
          <p className="text-lg text-blue-100/80 max-w-lg mb-10 leading-relaxed">
            Gain exclusive access to high-potential SME and Mainboard companies. 
            Direct management interaction for the future of Indian markets.
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="https://forms.gle/tgNcN97Ha6GcFxVy8" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-transform hover:scale-105 shadow-lg shadow-orange-900/20"
            >
              Secure Your Spot
            </a>
            <a 
              href="#agenda" 
              className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all"
            >
              View Agenda
            </a>
          </div>
        </div>

        {/* 2D Gateway of India Illustration */}
        <div className="relative hidden md:block">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <Image 
              src="/gateway-2d.png" 
              alt="Gateway of India Illustration" 
              fill 
              className="object-contain drop-shadow-[0_0_50px_rgba(255,165,0,0.2)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}