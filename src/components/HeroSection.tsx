import { motion } from "framer-motion";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-svh flex items-end">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Woman in Nabagereka Clothing"
          className="w-full h-full object-cover image-contain"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/5" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.3 }}
        >
          <h1 className="font-serif font-light text-primary-foreground text-5xl md:text-7xl lg:text-8xl tracking-tight italic mb-6">
            Wear Your Power
          </h1>
          <p className="font-sans text-primary-foreground/80 text-sm md:text-base max-w-md leading-relaxed mb-8">
            Modern silhouettes rooted in Ugandan identity. Designed for the woman who commands the room.
          </p>
          <a href="#collections" className="inline-block border-b border-primary-foreground/70 pb-1.5 text-primary-foreground text-[11px] tracking-[0.2em] uppercase font-medium transition-opacity duration-200 hover:opacity-60">
            Explore the Collection
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
