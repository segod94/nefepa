import { motion } from "framer-motion";
import { Instagram, Camera } from "lucide-react";

const leaders = [
  {
    role: "अध्यक्ष",
    englishRole: "President",
    handle: "@ayush49__",
    url: "https://instagram.com/ayush49__",
    photo: `${import.meta.env.BASE_URL}images/ayush49.png`
  },
  {
    role: "वरिष्ठ उपाध्यक्ष",
    englishRole: "Senior Vice President",
    handle: "@jenish.zx",
    url: "https://instagram.com/jenish.zx",
    photo: `${import.meta.env.BASE_URL}images/jenish2.png`
  },
  {
    role: "उपाध्यक्ष",
    englishRole: "Vice President",
    handle: "@nefepa.sharad",
    url: "https://instagram.com/nefepa.sharad",
    photo: `${import.meta.env.BASE_URL}images/sharad.png`
  },
  {
    role: "महासचिव",
    englishRole: "General Secretary",
    handle: "@unique_th4pa07",
    url: "https://instagram.com/unique_th4pa07",
    photo: `${import.meta.env.BASE_URL}images/unique.png`
  },
  {
    role: "उप–महासचिव",
    englishRole: "Deputy General Secretary",
    handle: "@aashish__0_3_",
    url: "https://instagram.com/aashish__0_3_",
    photo: `${import.meta.env.BASE_URL}images/aashish.png`
  }
];

export function Leadership() {
  return (
    <section id="leadership" className="py-24 lg:py-32 bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-secondary-foreground/10 pb-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              Party <span className="text-primary">Leadership</span>
            </h2>
            <p className="text-xl text-secondary-foreground/70">
              The driving forces behind NE.FE.PA. We lead by example.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-3xl overflow-hidden group shadow-2xl"
            >
              {/* Photo */}
              <div className="aspect-square bg-[#0a0a0a] flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                {leader.photo ? (
                  <img
                    src={leader.photo}
                    alt={leader.handle}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <>
                    <Camera className="w-10 h-10 text-white/20 mb-2 group-hover:text-primary transition-colors" />
                    <span className="text-white/30 text-xs font-semibold uppercase tracking-wider">Add Photo</span>
                  </>
                )}
              </div>
              
              {/* Info */}
              <div className="p-6 text-center border-t-4 border-primary">
                <h3 className="text-2xl font-black text-foreground font-display mb-1">
                  {leader.role}
                </h3>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
                  {leader.englishRole}
                </p>
                <a 
                  href={leader.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors bg-primary/5 hover:bg-primary/10 px-4 py-2 rounded-full w-full"
                >
                  <Instagram className="w-4 h-4" />
                  {leader.handle}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
