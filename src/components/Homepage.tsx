import { Search, Instagram, Facebook, Youtube } from 'lucide-react';
import { Header } from './Header';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomepageProps {
  onNavigate: (page: 'home' | 'product' | 'blog') => void;
}

export function Homepage({ onNavigate }: HomepageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1745351415586-f1316feadea1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBlYWtzJTIwbW9ub2Nocm9tZXxlbnwxfHx8fDE3NjI1MDMxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Mountain peaks"
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-32 pb-20">
          <div className="max-w-2xl">
            <h1 className="mb-10 tracking-wide custom-box">
              Precision Fitness for Mountain & Tactical Professionals
            </h1>
            
            {/* Search Bar - Hero Element */}
            <div className="relative">
              <input
                type="text"
                placeholder="Enter Your Mission, Objective or Goal"
                className="w-full px-6 py-5 bg-white border border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 placeholder:text-neutral-400 tracking-wide"
              />
              <button className="absolute right-0 top-0 bottom-0 px-8 bg-black text-white tracking-wider uppercase hover:bg-neutral-800 transition-colors">
                Find Your Plan
              </button>
            </div>
            
            <p className="mt-6 text-sm text-neutral-600 tracking-wide">
              Examples: SFAS, Denali, Wildland Fire, AFT, SWAT, Ultra, Ranger, Smokejumper
            </p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="absolute bottom-8 left-6 z-10 flex items-center gap-4">
          <a href="#" className="text-white hover:text-neutral-300 transition-colors">
            <Instagram className="w-5 h-5" strokeWidth={1.5} />
          </a>
          <a href="#" className="text-white hover:text-neutral-300 transition-colors">
            <Facebook className="w-5 h-5" strokeWidth={1.5} />
          </a>
          <a href="#" className="text-white hover:text-neutral-300 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" className="text-white hover:text-neutral-300 transition-colors">
            <Youtube className="w-5 h-5" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      {/* Secondary Section */}
      <div className="bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="mb-4 tracking-wide">Built for Professionals</h3>
              <p className="text-neutral-600 tracking-wide">
                Evidence-based programming for military, law enforcement, wildland fire, and mountain athletes. 
                No gimmicks. No trends. Just results.
              </p>
            </div>
            <div>
              <h3 className="mb-4 tracking-wide">Mission-Specific</h3>
              <p className="text-neutral-600 tracking-wide">
                Every program is designed for a specific objective. Search by your mission, 
                and we'll provide the exact training plan you need.
              </p>
            </div>
            <div>
              <h3 className="mb-4 tracking-wide">Performance-Tested</h3>
              <p className="text-neutral-600 tracking-wide">
                Our methods are refined through real-world application with operators, 
                firefighters, and alpinists at the highest levels.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-[1400px] mx-auto px-6 py-20">
        <h2 className="mb-12 tracking-wide">Training Categories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Tactical', desc: 'Military, LE, Fire' },
            { title: 'Mountain', desc: 'Alpinism, Ski, Hiking' },
            { title: 'Endurance', desc: 'Ultra, Ruck, Events' },
            { title: 'Strength', desc: 'Operator, Durability' }
          ].map((category) => (
            <button
              key={category.title}
              onClick={() => onNavigate('product')}
              className="group border border-neutral-900 p-8 hover:bg-black hover:text-white transition-all text-left"
            >
              <h4 className="mb-2 tracking-wider uppercase">{category.title}</h4>
              <p className="text-sm text-neutral-600 group-hover:text-neutral-300 tracking-wide">
                {category.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="tracking-[0.15em] mb-1">MTI</div>
              <div className="text-xs tracking-[0.08em] uppercase text-neutral-600">
                Professional-Grade Fitness | Mountain & Tactical
              </div>
            </div>
            <div className="text-sm text-neutral-600">
              © 2025 Mountain Tactical Institute. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
