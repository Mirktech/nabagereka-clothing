import { motion } from "framer-motion";
import sustainabilityImage from "@/assets/sustainability.jpg";

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="section-spacing px-6 md:px-12 lg:px-20">
      <div className="editorial-grid items-center">
        <motion.div
          className="md:col-span-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        >
          <img
            src={sustainabilityImage}
            alt="Mindful fabric craftsmanship"
            className="w-full aspect-[4/3] object-cover image-contain"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className="md:col-span-5 md:col-start-8 mt-10 md:mt-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.1 }}
        >
          <span className="caps-label text-muted-foreground block mb-4">Responsibility</span>
          <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic text-foreground mb-8">
            Made With Intention
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
            We believe luxury and responsibility are not opposites. Every Nabagereka 
            piece is crafted with mindful production — from upcycled fabrics to 
            small-batch runs that reduce waste.
          </p>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-10">
            Our commitment extends to the hands that make each garment — fair wages, 
            safe workshops, and a community of artisans we're proud to support.
          </p>
          <a href="#" className="text-link-underline text-foreground">
            Our Commitment
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
