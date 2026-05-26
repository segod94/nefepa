import { motion } from "framer-motion";
import { ArrowRight, Instagram } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-primary to-rose-700 rounded-[3rem] p-10 sm:p-16 lg:p-20 text-center overflow-hidden shadow-2xl shadow-primary/20"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-black/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-primary-foreground mb-6">
              Be Part of the Movement
            </h2>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
              We are actively looking for leaders, thinkers, and revolutionaries who are ready to redefine power.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://instagram.com/nefepa.sharad"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-primary font-bold text-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Instagram className="w-6 h-6" />
                DM to Join
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-primary-foreground/70 font-semibold mt-4 sm:mt-0 sm:ml-4">
                Reach out to @nefepa.sharad
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
