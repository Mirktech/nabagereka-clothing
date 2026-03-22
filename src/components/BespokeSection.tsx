import { motion } from "framer-motion";
import bespokeImage from "@/assets/bespoke-image.jpg";

const BespokeSection = () => {
  return (
    <section id="bespoke" className="bg-foreground text-background section-spacing">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="editorial-grid items-center">
          {/* Left: Vertical text + heading */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
          >
            <span className="caps-label text-background/50 block mb-6">Bespoke</span>
            <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic text-background mb-8">
              The Nabagereka Fit
            </h2>
            <p className="text-background/60 leading-relaxed text-sm md:text-base mb-8 max-w-sm">
              Every woman's body tells a different story. Our bespoke service ensures
              your garment speaks yours — from initial consultation to final fitting.
            </p>

            {/* The 3 steps */}
            <div className="space-y-6 mb-10">
              {[
                { step: "01", title: "Consultation", desc: "Share your vision, occasion, and inspiration." },
                { step: "02", title: "Design & Fitting", desc: "We create your pattern and bring it to life." },
                { step: "03", title: "Delivery", desc: "Your one-of-a-kind piece, delivered to you." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <span className="text-[10px] text-background/30 font-medium tabular-nums mt-1">{item.step}</span>
                  <div>
                    <h4 className="font-serif text-lg font-light text-background">{item.title}</h4>
                    <p className="text-background/50 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" className="inline-block border-b border-background/40 pb-1.5 text-background text-[11px] tracking-[0.2em] uppercase font-medium transition-opacity duration-200 hover:opacity-60">
              Begin Your Bespoke Journey
            </a>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            className="md:col-span-6 md:col-start-7 mt-12 md:mt-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.15 }}
          >
            <img
              src={bespokeImage}
              alt="Bespoke tailoring at Nabagereka"
              className="w-full aspect-[3/4] object-cover image-contain"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BespokeSection;
