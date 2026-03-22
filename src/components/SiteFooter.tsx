import { useState } from "react";

const SiteFooter = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-foreground text-background px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="editorial-grid">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex flex-col items-start gap-4">
            <img
              src="/nabagereka logo black.png"
              alt="Nabagereka Clothing"
              className="h-8 md:h-10 w-auto invert"
            />
            <span className="font-serif text-2xl font-light tracking-tight text-background">
              Nabagereka Clothing
            </span>
          </div>
          <p className="text-background/50 text-xs leading-relaxed max-w-xs mt-4">
            Modern silhouettes rooted in Ugandan identity. Kampala, Uganda.
          </p>
        </div>

        {/* Links */}
        <div className="md:col-span-2 md:col-start-6 mt-8 md:mt-0">
          <span className="caps-label text-background/30 block mb-4">Navigate</span>
          <div className="flex flex-col gap-3">
            {["Collections", "Bespoke", "About", "Sustainability"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-background/60 text-xs hover:text-background transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Social */}
        <div className="md:col-span-2 mt-8 md:mt-0">
          <span className="caps-label text-background/30 block mb-4">Connect</span>
          <div className="flex flex-col gap-3">
            {["Instagram", "TikTok", "Pinterest"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-background/60 text-xs hover:text-background transition-colors duration-200"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-3 md:col-start-10 mt-8 md:mt-0">
          <span className="caps-label text-background/30 block mb-4">Newsletter</span>
          <p className="text-background/50 text-xs mb-4 leading-relaxed">
            Be the first to know about new collections and private events.
          </p>
          <div className="flex border-b border-background/20">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent text-background text-xs flex-1 py-2 outline-none placeholder:text-background/30"
            />
            <button className="caps-label text-background/60 hover:text-background transition-colors duration-200 py-2 pl-4">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-16 md:mt-24 pt-6 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-background/30 text-[10px] tracking-wider">
          © 2026 Nabagereka Clothing. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-background/30 text-[10px] tracking-wider hover:text-background/60 transition-colors">
            Privacy
          </a>
          <a href="#" className="text-background/30 text-[10px] tracking-wider hover:text-background/60 transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
