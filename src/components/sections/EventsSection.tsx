import { motion } from "framer-motion";
import { Music, Mic2, Camera, Crown } from "lucide-react";

const events = [
  {
    title: "Anybody Can Dance",
    icon: Music,
    description: "Unleash your moves! Solo or group dance competition open to all styles — classical, hip-hop, freestyle, and more.",
    fee: "₹200 per team",
    team: "2-6 members",
    color: "from-fire-orange to-fire-red",
  },
  {
    title: "Voice Duet",
    icon: Mic2,
    description: "Harmonize and mesmerize! Singing duo competition — any genre, any language. Show your vocal chemistry.",
    fee: "₹150 per duo",
    team: "2 members",
    color: "from-neon-blue to-neon-purple",
  },
  {
    title: "Fame by Frame",
    icon: Camera,
    description: "Capture the moment! Photography and short video contest. Theme will be revealed on spot.",
    fee: "₹100 per person",
    team: "Individual",
    color: "from-neon-purple to-fire-orange",
  },
  {
    title: "Walk of Fame",
    icon: Crown,
    description: "Own the runway! Fashion show and ramp walk competition. Dazzle with your style and confidence.",
    fee: "₹250 per team",
    team: "4-8 members",
    color: "from-fire-red to-neon-blue",
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="relative z-10 py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold gradient-text mb-4">
            Events
          </h2>
          <p className="font-rajdhani text-lg text-muted-foreground max-w-2xl mx-auto">
            Four electrifying competitions. One stage. Infinite possibilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card rounded-xl p-6 md:p-8 group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${event.color} shrink-0`}>
                  <event.icon className="w-6 h-6 text-background" />
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron text-lg md:text-xl font-bold text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="font-rajdhani text-muted-foreground leading-relaxed mb-4">
                    {event.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-rajdhani font-semibold bg-primary/10 text-primary border border-primary/20">
                      {event.fee}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-rajdhani font-semibold bg-secondary/10 text-secondary border border-secondary/20">
                      {event.team}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
