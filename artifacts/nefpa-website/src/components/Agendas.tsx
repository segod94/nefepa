import { motion } from "framer-motion";
import { Brain, Briefcase, GraduationCap, Scale, Landmark, Sparkles, Rocket } from "lucide-react";

const agendas = [
  {
    id: 1,
    title: "Leadership First, Not Participation",
    description: "We advocate for women not just to be included, but to lead. Representation is not enough. Decision-making power must shift.",
    icon: Brain,
    featured: true
  },
  {
    id: 2,
    title: "Economic Control & Independence",
    description: "We push for stronger financial independence for women through equal pay enforcement, business ownership support, and access to resources.",
    icon: Briefcase,
    featured: false
  },
  {
    id: 3,
    title: "Education Without Limitation",
    description: "We promote unrestricted access to education for women in all fields, especially in areas traditionally dominated by men.",
    icon: GraduationCap,
    featured: false
  },
  {
    id: 4,
    title: "Legal Strength & Protection",
    description: "We support stricter laws and faster justice systems to protect women from violence, exploitation, and discrimination.",
    icon: Scale,
    featured: false
  },
  {
    id: 5,
    title: "Political Power Expansion",
    description: "We aim to increase women's presence in governance, not as symbolic figures, but as key decision-makers shaping the nation.",
    icon: Landmark,
    featured: false
  },
  {
    id: 6,
    title: "Cultural Reset",
    description: "We challenge societal norms that place women in secondary roles and work to rebuild a culture where women are seen as primary drivers of progress.",
    icon: Sparkles,
    featured: false
  },
  {
    id: 7,
    title: "Future Built by Women",
    description: "We believe the future must be shaped by women's perspectives, innovations, and leadership across every sector.",
    icon: Rocket,
    featured: true
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Agendas() {
  return (
    <section id="agendas" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-6">
            Core <span className="text-primary">Agendas</span>
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Clean, strong, and uncompromising goals designed to restructure the nation's power dynamics.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {agendas.map((agenda, index) => {
            const Icon = agenda.icon;
            // Make the 1st and 7th span full/more space depending on grid for a dynamic masonry-like look
            const isWide = index === 0 || index === 6;
            
            return (
              <motion.div
                key={agenda.id}
                variants={itemVariants}
                className={`group bg-card rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-border/50 hover:border-primary/30 relative overflow-hidden ${
                  isWide ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-card to-primary/5" : ""
                }`}
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110 pointer-events-none">
                  <Icon size={120} />
                </div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className={`mb-6 inline-flex items-center justify-center rounded-2xl w-14 h-14 ${
                    isWide ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "bg-primary/10 text-primary"
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-primary font-black text-xl opacity-60">0{agenda.id}</span>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {agenda.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mt-auto">
                    {agenda.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
