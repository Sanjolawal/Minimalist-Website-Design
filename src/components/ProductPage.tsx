import { Check, Download, Calendar, Users, BarChart3 } from 'lucide-react';
import { Header } from './Header';
import { ProductTile } from './ProductTile';

interface ProductPageProps {
  onNavigate: (page: 'home' | 'product' | 'blog') => void;
}

export function ProductPage({ onNavigate }: ProductPageProps) {
  const relatedPlans = [
    {
      title: 'SFAS Preparation',
      category: 'Tactical - Selection',
      duration: '8 Weeks',
      difficulty: 'Advanced',
      objective: 'Special Forces Assessment',
      price: '79'
    },
    {
      title: 'Law Enforcement Academy',
      category: 'Tactical - LE',
      duration: '6 Weeks',
      difficulty: 'Intermediate',
      objective: 'Academy Preparation',
      price: '69'
    },
    {
      title: 'Smokejumper Training',
      category: 'Tactical - Fire',
      duration: '10 Weeks',
      difficulty: 'Advanced',
      objective: 'Wildland Fire',
      price: '89'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      <div className="pt-24 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-[1400px] mx-auto px-6 py-6 border-b border-neutral-200">
          <div className="text-sm text-neutral-600 tracking-wide">
            <button onClick={() => onNavigate('home')} className="hover:text-black">
              Home
            </button>
            <span className="mx-2">/</span>
            <span>Tactical</span>
            <span className="mx-2">/</span>
            <span className="text-black">Ranger School Training Plan</span>
          </div>
        </div>

        {/* Product Header */}
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="max-w-4xl">
            <div className="inline-block bg-black text-white px-4 py-2 text-xs tracking-widest uppercase mb-6">
              Tactical - Military Selection
            </div>
            
            <h1 className="mb-6 tracking-wide">
              Ranger School Training Plan
            </h1>
            
            <p className="text-neutral-600 tracking-wide mb-8">
              An 8-week, mission-specific training program designed to prepare soldiers for the physical 
              and mental demands of U.S. Army Ranger School. Built for performance, not hype.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-6 mb-12 pb-12 border-b border-neutral-200">
              <div>
                <div className="flex items-center gap-2 text-neutral-600 mb-2">
                  <Calendar className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm tracking-wide uppercase">Duration</span>
                </div>
                <p className="tracking-wide">8 Weeks</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-neutral-600 mb-2">
                  <BarChart3 className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm tracking-wide uppercase">Difficulty</span>
                </div>
                <p className="tracking-wide">Advanced</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-neutral-600 mb-2">
                  <Users className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm tracking-wide uppercase">Tested By</span>
                </div>
                <p className="tracking-wide">Active Duty SOF</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <h2 className="mb-6 tracking-wide">Overview</h2>
              <div className="space-y-4 text-neutral-600 tracking-wide">
                <p>
                  This program is designed to prepare soldiers for the specific physical demands of Ranger School, 
                  including heavy rucking, calisthenics under fatigue, and functional strength work.
                </p>
                <p>
                  The plan prioritizes work capacity, durability, and mental toughness. It assumes you have a solid 
                  fitness base and focuses on mission-specific conditioning.
                </p>
                <p>
                  Each week builds progressively, balancing volume and intensity to peak your fitness at the start 
                  of the course while avoiding overtraining.
                </p>
              </div>
            </div>

            {/* What's Included */}
            <div className="mb-12">
              <h2 className="mb-6 tracking-wide">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  '8 weeks of daily programming',
                  'Detailed exercise prescriptions',
                  'Progressive ruck march protocols',
                  'Calisthenics and strength work',
                  'Work capacity conditioning',
                  'Durability and injury prevention',
                  'Mental toughness sessions',
                  'Equipment substitution guidance'
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span className="tracking-wide text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-12 p-6 border border-neutral-300 bg-neutral-50">
              <h3 className="mb-4 tracking-wide">Requirements</h3>
              <ul className="space-y-2 text-sm text-neutral-600 tracking-wide">
                <li>• Minimum: 50 push-ups, 60 sit-ups, 12 pull-ups, 5-mile run under 40:00</li>
                <li>• Access to barbell, plates, pull-up bar, and ruck</li>
                <li>• 6-8 hours per week for training</li>
                <li>• Cleared by medical professional for strenuous activity</li>
              </ul>
            </div>

            {/* Purchase Section */}
            <div className="flex items-center gap-6 p-8 border-2 border-black bg-white">
              <div className="flex-1">
                <div className="mb-2">
                  <span className="text-xs tracking-widest uppercase text-neutral-600">One-Time Purchase</span>
                </div>
                <div className="tracking-wide">$79</div>
              </div>
              <button className="px-12 py-4 bg-black text-white tracking-wider uppercase hover:bg-neutral-800 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" strokeWidth={2} />
                Purchase Plan
              </button>
            </div>
          </div>
        </div>

        {/* Related Plans */}
        <div className="max-w-[1400px] mx-auto px-6 py-12 border-t border-neutral-200">
          <h2 className="mb-8 tracking-wide">Related Training Plans</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPlans.map((plan) => (
              <ProductTile key={plan.title} {...plan} />
            ))}
          </div>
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
