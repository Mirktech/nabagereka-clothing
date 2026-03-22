import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="section-spacing px-6 md:px-12 lg:px-20">
      <div className="editorial-grid">
        <motion.div
          className="md:col-span-4 md:col-start-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
          style={{ perspective: 1000 }}
        >
          <span className="caps-label text-muted-foreground">The Brand</span>
          <motion.img
            src="/nabagereka logo black.png"
            alt="Nabagereka Clothing Logo"
            className="h-40 md:h-48 w-auto mt-20"
            animate={{ rotateY: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            style={{ transformStyle: "preserve-3d" }}
          />
        </motion.div>

        <motion.div
          className="md:col-span-6 md:col-start-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.1 }}
        >
          <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic mb-8 text-foreground">
            Redefining Feminine Style in Uganda
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
            Nabagereka Clothing is more than a brand — it's a movement. Born in Kampala, 
            rooted in the richness of Ugandan heritage, and designed for the modern woman 
            who wears her identity with pride.
          </p>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-10">
            Every piece is a conversation between tradition and tomorrow — structured 
            silhouettes that speak of confidence, fabrics that honour craft, and designs 
            that refuse to be quiet.
          </p>
          <a href="#bespoke" className="text-link-underline text-foreground">
            Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
