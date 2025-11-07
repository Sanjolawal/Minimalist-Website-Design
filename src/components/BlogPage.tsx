import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Header } from './Header';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BlogPageProps {
  onNavigate: (page: 'home' | 'product' | 'blog') => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const featuredArticle = {
    title: 'Training for Selection: What Really Matters',
    excerpt: 'After 15 years of programming for special operations candidates, we\'ve identified the key physical attributes that predict success. Here\'s what the data shows.',
    category: 'Tactical',
    date: 'November 3, 2025',
    author: 'Rob Shaul',
    readTime: '8 min read'
  };

  const articles = [
    {
      title: 'The Myth of "Functional" Fitness',
      excerpt: 'Why most functional fitness trends miss the mark for tactical and mountain athletes.',
      category: 'Training Philosophy',
      date: 'October 28, 2025',
      readTime: '6 min read'
    },
    {
      title: 'Ruck Training Essentials',
      excerpt: 'Progressive protocols for building ruck endurance without breaking down.',
      category: 'Tactical',
      date: 'October 22, 2025',
      readTime: '10 min read'
    },
    {
      title: 'Altitude Preparation for Alpinists',
      excerpt: 'Evidence-based approaches to preparing for high-altitude mountaineering.',
      category: 'Mountain',
      date: 'October 15, 2025',
      readTime: '12 min read'
    },
    {
      title: 'Work Capacity vs. Strength',
      excerpt: 'Understanding the balance between maximal strength and sustainable work capacity.',
      category: 'Training Philosophy',
      date: 'October 8, 2025',
      readTime: '7 min read'
    },
    {
      title: 'Mental Toughness Training',
      excerpt: 'Practical methods for building psychological resilience in training.',
      category: 'Mindset',
      date: 'October 1, 2025',
      readTime: '9 min read'
    },
    {
      title: 'Injury Prevention for Operators',
      excerpt: 'Common injuries in tactical athletes and how to avoid them through smart programming.',
      category: 'Tactical',
      date: 'September 24, 2025',
      readTime: '11 min read'
    }
  ];

  const categories = [
    'All Articles',
    'Tactical',
    'Mountain',
    'Training Philosophy',
    'Mindset',
    'Research'
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      <div className="pt-24 pb-20">
        {/* Page Header */}
        <div className="max-w-[1400px] mx-auto px-6 py-12 border-b border-neutral-200">
          <h1 className="mb-4 tracking-wide">MTI Journal</h1>
          <p className="text-neutral-600 max-w-2xl tracking-wide">
            Research, training philosophy, and practical guidance for mountain and tactical athletes.
            No trends. No fluff. Just evidence and experience.
          </p>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
            {/* Main Content */}
            <div>
              {/* Featured Article */}
              <div className="mb-16 pb-16 border-b border-neutral-200">
                <div className="inline-block bg-black text-white px-3 py-1 text-xs tracking-widest uppercase mb-6">
                  Featured
                </div>
                
                <article className="group cursor-pointer">
                  <h2 className="mb-4 tracking-wide group-hover:underline">
                    {featuredArticle.title}
                  </h2>
                  
                  <p className="text-neutral-600 tracking-wide mb-6">
                    {featuredArticle.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-6 text-sm text-neutral-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" strokeWidth={1.5} />
                      <span className="tracking-wide">{featuredArticle.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" strokeWidth={1.5} />
                      <span className="tracking-wide">{featuredArticle.author}</span>
                    </div>
                    <span className="tracking-wide">{featuredArticle.readTime}</span>
                  </div>
                  
                  <button className="mt-6 flex items-center gap-2 text-sm tracking-wider uppercase hover:gap-3 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </article>
              </div>

              {/* Articles Grid */}
              <div className="space-y-12">
                {articles.map((article) => (
                  <article
                    key={article.title}
                    className="group cursor-pointer pb-12 border-b border-neutral-200 last:border-0"
                  >
                    <div className="inline-block px-3 py-1 text-xs tracking-widest uppercase border border-neutral-300 mb-4">
                      {article.category}
                    </div>
                    
                    <h3 className="mb-3 tracking-wide group-hover:underline">
                      {article.title}
                    </h3>
                    
                    <p className="text-neutral-600 tracking-wide mb-4">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-6 text-sm text-neutral-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" strokeWidth={1.5} />
                        <span className="tracking-wide">{article.date}</span>
                      </div>
                      <span className="tracking-wide">{article.readTime}</span>
                    </div>
                    
                    <button className="flex items-center gap-2 text-sm tracking-wider uppercase hover:gap-3 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-12">
              {/* Search */}
              <div>
                <h3 className="mb-4 tracking-wide">Search Articles</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-4 py-3 border border-neutral-300 focus:outline-none focus:border-neutral-900 placeholder:text-neutral-400 tracking-wide"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Search className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="mb-4 tracking-wide">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="w-full text-left px-4 py-2 border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-50 transition-all tracking-wide"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* About */}
              <div className="p-6 border border-neutral-300 bg-neutral-50">
                <h3 className="mb-3 tracking-wide">About MTI</h3>
                <p className="text-sm text-neutral-600 tracking-wide mb-4">
                  Mountain Tactical Institute designs evidence-based fitness programming for 
                  professional mountain and tactical athletes.
                </p>
                <button 
                  onClick={() => onNavigate('home')}
                  className="text-sm tracking-wider uppercase hover:underline"
                >
                  Learn More
                </button>
              </div>

              {/* Newsletter */}
              <div className="p-6 border-2 border-black bg-white">
                <h3 className="mb-3 tracking-wide">Newsletter</h3>
                <p className="text-sm text-neutral-600 tracking-wide mb-4">
                  Training insights and new research delivered weekly.
                </p>
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 border border-neutral-300 mb-3 focus:outline-none focus:border-neutral-900 placeholder:text-neutral-400 tracking-wide"
                />
                <button className="w-full px-4 py-3 bg-black text-white tracking-wider uppercase hover:bg-neutral-800 transition-colors">
                  Subscribe
                </button>
              </div>
            </aside>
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
