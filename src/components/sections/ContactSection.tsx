import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MapPin, Trophy } from "lucide-react";

const prizes = [
  { place: "1st Prize", amount: "₹5,000", color: "text-accent" },
  { place: "2nd Prize", amount: "₹3,000", color: "text-primary" },
  { place: "3rd Prize", amount: "₹2,000", color: "text-secondary" },
];

const contacts = [
  { label: "Hari Prasath S", phone: "93453 90498" },
  { label: "Srihari V", phone: "63838 27994" },
  { label: "Harishankar G", phone: "90258 50858" },
  { label: "Kousik P", phone: "82488 20569" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative z-10 py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold gradient-text mb-4">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Prize Pool */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <Trophy className="w-5 h-5 text-accent" />
              <h3 className="font-orbitron text-lg font-bold text-foreground">Prize Pool</h3>
            </div>
            <div className="space-y-3">
              {prizes.map((p) => (
                <div key={p.place} className="flex justify-between items-center font-rajdhani">
                  <span className="text-muted-foreground">{p.place}</span>
                  <span className={`font-bold text-lg ${p.color}`}>{p.amount}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Student Coordinators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <Phone className="w-5 h-5 text-primary" />
              <h3 className="font-orbitron text-lg font-bold text-foreground">Coordinators</h3>
            </div>
            <div className="space-y-3 font-rajdhani">
              {contacts.map((c) => (
                <div key={c.phone} className="flex justify-between items-center">
                  <span className="text-muted-foreground">{c.label}</span>
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="text-primary hover:underline text-sm">
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border space-y-1 font-rajdhani text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Faculty Coordinators</p>
              <p>Dr. K. Bala Murugan</p>
              <p>Dr. J. Bella Malavizhi</p>
            </div>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <MapPin className="w-5 h-5 text-secondary" />
              <h3 className="font-orbitron text-lg font-bold text-foreground">Venue</h3>
            </div>
            <p className="font-rajdhani text-muted-foreground leading-relaxed mb-5">
              Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College, Avadi, Chennai - 600062
            </p>
            <div className="space-y-3">
              <a
                href="mailto:esperanza2k26yrint@gmail.com"
                className="flex items-center gap-2 font-rajdhani text-sm text-primary hover:underline"
              >
                <Mail className="w-4 h-4" />
                esperanza2k26yrint@gmail.com
              </a>
              <a
                href="https://instagram.com/esperanza_2k26_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-rajdhani text-sm text-secondary hover:underline"
              >
                <Instagram className="w-4 h-4" />
                @esperanza_2k26_
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
