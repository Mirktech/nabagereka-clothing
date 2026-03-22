import { motion } from "framer-motion";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const products = [
  { id: 1, name: "The Kampala Wrap", price: "UGX 450,000", image: collection1 },
  { id: 2, name: "The Sovereign Blazer", price: "UGX 680,000", image: collection2 },
  { id: 3, name: "The Evening Gown", price: "UGX 920,000", image: collection3 },
  { id: 4, name: "The Garden Dress", price: "UGX 520,000", image: collection4 },
];

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUpItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0, 0, 1] as const } },
};

const CollectionsSection = () => {
  return (
    <section id="collections" className="section-spacing px-6 md:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="caps-label text-muted-foreground block mb-4">Featured</span>
        <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic text-foreground">
          The Collection
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={fadeUpItem}
            className="group cursor-pointer card-shadow-hover"
          >
            <div className="overflow-hidden mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-[5/7] object-cover image-contain transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex justify-between items-baseline">
              <h3 className="font-serif text-lg font-light text-foreground">{product.name}</h3>
              <span className="text-xs text-muted-foreground tabular-nums opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {product.price}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="text-center mt-16">
        <a href="#" className="text-link-underline text-foreground">
          View All Pieces
        </a>
      </div>
    </section>
  );
};

export default CollectionsSection;
