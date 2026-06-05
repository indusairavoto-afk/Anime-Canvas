import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-tight text-white uppercase">
                NOIR<span className="text-white/50">ANIME</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              A premium anime streaming experience. Pure aesthetics. Uncompromised quality.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">Home</Link></li>
              <li><Link href="/browse" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">Browse</Link></li>
              <li><Link href="/community" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">Community</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-white uppercase tracking-wider">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">Terms</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">Privacy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-widest">DMCA</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} NoirAnime. All rights reserved.
          </p>
          <div className="text-white/40 text-xs uppercase tracking-widest">
            Designed for connoisseurs.
          </div>
        </div>
      </div>
    </footer>
  );
}
