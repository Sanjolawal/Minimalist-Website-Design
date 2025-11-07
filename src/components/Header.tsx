import { Menu } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'product' | 'blog') => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-neutral-200 z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="flex flex-col items-start hover:opacity-70 transition-opacity"
        >
          <div className="tracking-[0.15em] mb-0.5">MTI</div>
          <div className="text-[10px] tracking-[0.08em] uppercase">Mountain Tactical Institute</div>
        </button>
        
        <div className="flex items-center gap-8">
          <button 
            onClick={() => onNavigate('blog')}
            className="text-sm tracking-wider uppercase hover:opacity-70 transition-opacity"
          >
            Blog
          </button>
          <button 
            onClick={() => onNavigate('product')}
            className="text-sm tracking-wider uppercase hover:opacity-70 transition-opacity"
          >
            Plans
          </button>
          <button className="text-sm tracking-wider uppercase hover:opacity-70 transition-opacity">
            Login
          </button>
          <button className="hover:opacity-70 transition-opacity">
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
