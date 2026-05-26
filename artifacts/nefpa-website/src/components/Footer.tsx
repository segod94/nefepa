import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground/60 py-12 border-t border-secondary-foreground/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          <div className="flex items-center gap-3">
            <img 
              src={`${import.meta.env.BASE_URL}images/nefpa-logo.png`} 
              alt="NE.FE.PA Logo" 
              className="h-14 w-14 object-contain opacity-90" 
            />
            <div className="flex flex-col">
              <span className="font-display font-black text-2xl leading-none text-secondary-foreground tracking-tight">
                NE.FE.PA
              </span>
              <span className="text-xs font-bold tracking-widest uppercase">
                Nepal Feminist Party
              </span>
            </div>
          </div>

          <p className="text-xl md:text-2xl font-bold italic text-secondary-foreground/80 max-w-lg text-center md:text-right font-display">
            "We don't seek equality. We redefine power."
          </p>

        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} NE.FE.PA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#agendas" className="hover:text-primary transition-colors">Agendas</a>
            <a href="#leadership" className="hover:text-primary transition-colors">Leadership</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
