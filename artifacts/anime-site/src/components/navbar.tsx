import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl tracking-tight text-white uppercase">
            NOIR<span className="text-white/50">ANIME</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/80">
          <Link href="/browse" className="hover:text-white transition-colors">Browse</Link>
          <Link href="/community" className="hover:text-white transition-colors">Community</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10 rounded-none">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="hidden md:flex rounded-none border-white/20 hover:bg-white hover:text-black transition-colors font-semibold uppercase tracking-widest text-xs">
            Sign In
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-white/80 hover:text-white hover:bg-white/10 rounded-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-b border-white/10 bg-black p-4 flex flex-col gap-4"
        >
          <Link href="/browse" className="text-white/80 hover:text-white font-medium uppercase tracking-widest text-sm p-2" onClick={() => setIsOpen(false)}>Browse</Link>
          <Link href="/community" className="text-white/80 hover:text-white font-medium uppercase tracking-widest text-sm p-2" onClick={() => setIsOpen(false)}>Community</Link>
          <Button variant="outline" className="w-full rounded-none border-white/20 hover:bg-white hover:text-black transition-colors font-semibold uppercase tracking-widest text-xs">
            Sign In
          </Button>
        </motion.div>
      )}
    </header>
  );
}
