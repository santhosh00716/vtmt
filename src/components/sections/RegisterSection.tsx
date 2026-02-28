import { motion } from "framer-motion";
import { ExternalLink, Mail, QrCode } from "lucide-react";

const RegisterSection = () => {
  return (
    <section id="register" className="relative z-10 py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold gradient-text mb-4">
            Register Now
          </h2>
          <p className="font-rajdhani text-lg text-muted-foreground">
            Secure your spot in the galaxy's biggest cultural fest!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-orbitron text-xl font-bold text-foreground mb-4">
                How to Register
              </h3>
              <div className="space-y-4 font-rajdhani text-muted-foreground">
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">01</span>
                  <p>Visit our registration portal or scan the QR code</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">02</span>
                  <p>Fill in your details and select your event(s)</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">03</span>
                  <p>Complete payment and receive your confirmation</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://esperanza2k26.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-orbitron text-sm rounded-full hover:bg-primary/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Register Online
                </a>
                <a
                  href="mailto:esperanza2k26yrint@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary/30 text-primary font-orbitron text-sm rounded-full hover:bg-primary/10 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-48 h-48 glass rounded-xl flex items-center justify-center border border-primary/20">
                <div className="text-center">
                  <QrCode className="w-16 h-16 text-primary mx-auto mb-2" />
                  <p className="font-rajdhani text-xs text-muted-foreground">Scan to Register</p>
                </div>
              </div>
              <p className="mt-3 font-rajdhani text-xs text-muted-foreground text-center">
                esperanza2k26.vercel.app
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RegisterSection;
