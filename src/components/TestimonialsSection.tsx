import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Nabagereka makes me feel like the woman I've always known I am — bold, rooted, unapologetic.",
    author: "Amara K.",
    location: "Kampala",
  },
  {
    quote: "The craftsmanship is extraordinary. Every stitch carries intention. This is what luxury should feel like.",
    author: "Grace N.",
    location: "Entebbe",
  },
  {
    quote: "I wore my bespoke piece to a gala and every woman asked where it was from. That's the Nabagereka effect.",
    author: "Sarah M.",
    location: "Nairobi",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-spacing px-6 md:px-12 lg:px-20 bg-sand">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="caps-label text-muted-foreground block mb-4">Voices</span>
        <h2 className="font-serif font-light text-3xl md:text-4xl lg:text-5xl tracking-tight italic text-foreground">
          In Their Words
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: i * 0.08 }}
            className="text-center"
          >
            <p className="font-serif text-lg md:text-xl font-light italic text-foreground leading-relaxed mb-6">
              "{t.quote}"
            </p>
            <p className="caps-label text-muted-foreground">
              {t.author} — {t.location}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
