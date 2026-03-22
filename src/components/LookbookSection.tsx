import { motion } from "framer-motion";
import lookbook1 from "@/assets/lookbook-1.jpg";
import lookbook2 from "@/assets/lookbook-2.jpg";
import lookbook3 from "@/assets/lookbook-3.jpg";

const LookbookSection = () => {
  return (
    <section id="lookbook" className="section-spacing px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="caps-label text-muted-foreground block mb-4">Editorial</span>
        <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic text-foreground">
          The Lookbook
        </h2>
      </motion.div>

      {/* Asymmetric editorial grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <motion.div
          className="md:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        >
          <div className="overflow-hidden">
            <img
              src={lookbook1}
              alt="Evening gown editorial"
              className="w-full aspect-[4/5] object-cover image-contain hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)]"
              loading="lazy"
            />
          </div>
        </motion.div>

        <div className="md:col-span-5 flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.08 }}
          >
            <div className="overflow-hidden">
              <img
                src={lookbook2}
                alt="Portrait editorial"
                className="w-full aspect-[4/5] object-cover image-contain hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)]"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.16 }}
          >
            <div className="overflow-hidden">
              <img
                src={lookbook3}
                alt="Street style editorial"
                className="w-full aspect-square object-cover image-contain hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LookbookSection;
