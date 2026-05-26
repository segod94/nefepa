import { motion } from "framer-motion";
import { Flag, Scale, ShieldAlert } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-bold uppercase tracking-wider">
              <Flag className="w-4 h-4" />
              Why We Exist
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-black text-foreground leading-tight">
              Challenging the <span className="text-primary underline decoration-primary/30 underline-offset-8">limitations</span> placed on women.
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground font-medium border-l-4 border-primary pl-6">
              <p>
                NE.FE.PA was created to challenge the limitations placed on women by outdated systems and beliefs.
              </p>
              <p>
                For generations, women have been asked to adjust, to compromise, and to accept less in the name of "balance." <strong className="text-foreground font-bold">We reject that expectation.</strong>
              </p>
              <p>
                We believe progress does not come from maintaining equality within an unequal system, but from restructuring power itself.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/5 border border-border relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
              <Scale className="w-10 h-10 text-primary-foreground" />
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-6">Our Core Mission</h3>
            <p className="text-xl text-foreground/80 leading-relaxed font-medium">
              To elevate women's status across social, economic, and political spaces, ensuring not just participation, but <span className="text-primary font-bold">absolute leadership</span>.
            </p>
            
            <div className="mt-10 pt-8 border-t border-border flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                <ShieldAlert className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">No Compromises</h4>
                <p className="text-muted-foreground text-sm">We are not here to ask for a seat at the table. We are here to build a new one.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
