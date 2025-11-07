import { Clock, Target, TrendingUp } from 'lucide-react';

interface ProductTileProps {
  title: string;
  category: string;
  duration: string;
  difficulty: string;
  objective: string;
  price: string;
  onClick?: () => void;
}

export function ProductTile({
  title,
  category,
  duration,
  difficulty,
  objective,
  price,
  onClick
}: ProductTileProps) {
  return (
    <button
      onClick={onClick}
      className="group w-full border border-neutral-300 hover:border-neutral-900 transition-all text-left bg-white"
    >
      {/* Category Strip */}
      <div className="bg-black text-white px-4 py-2 text-xs tracking-widest uppercase">
        {category}
      </div>
      
      {/* Content */}
      <div className="p-6">
        <h3 className="mb-4 tracking-wide group-hover:underline">{title}</h3>
        
        {/* Meta Information */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Clock className="w-4 h-4" strokeWidth={1.5} />
            <span className="tracking-wide">{duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <TrendingUp className="w-4 h-4" strokeWidth={1.5} />
            <span className="tracking-wide">{difficulty}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <Target className="w-4 h-4" strokeWidth={1.5} />
            <span className="tracking-wide">{objective}</span>
          </div>
        </div>
        
        {/* Price */}
        <div className="pt-4 border-t border-neutral-200">
          <span className="tracking-wider">${price}</span>
        </div>
      </div>
    </button>
  );
}
