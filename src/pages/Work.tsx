import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import Lightbox from "../components/Lightbox";

const IMAGES = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop", // Portrait 1
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop", // Fashion 1
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop", // Abstract
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop", // Fashion 2
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop", // Fashion 3
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop", // Portrait 2
  "https://images.unsplash.com/photo-1485230405346-71acb9518d9c?q=80&w=1000&auto=format&fit=crop", // Architecture/Minimal
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop", // Fashion 4
];

export default function Work() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Hero Parallax
  const heroY = useTransform(scrollYProgress, [0, 0.2], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={containerRef} className="bg-ink text-paper min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src={IMAGES[0]} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif font-light tracking-tighter mb-4"
          >
            Irajune
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-sm md:text-base font-sans tracking-[0.2em] uppercase text-white/70 max-w-md"
          >
            Capturing the ephemeral. <br/> Cinematic & Editorial Photography.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="relative z-20 bg-ink py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1600px] mx-auto">
          
          {/* Row 1: Split Asymmetrical */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-24 mb-32 items-center">
            <GalleryImage 
              src={IMAGES[1]} 
              className="w-full md:w-5/12 aspect-[3/4]" 
              onClick={() => setSelectedImage(IMAGES[1])}
              delay={0.1}
            />
            <div className="w-full md:w-7/12 flex flex-col items-start">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-serif font-light mb-12 max-w-lg leading-tight"
              >
                "Light is the ink, the world is the canvas."
              </motion.h2>
              <GalleryImage 
                src={IMAGES[2]} 
                className="w-full md:w-4/5 aspect-square" 
                onClick={() => setSelectedImage(IMAGES[2])}
                delay={0.2}
              />
            </div>
          </div>

          {/* Row 2: Full Width Parallax */}
          <div className="w-full mb-32">
            <GalleryImage 
              src={IMAGES[3]} 
              className="w-full aspect-[21/9]" 
              onClick={() => setSelectedImage(IMAGES[3])}
              parallax
            />
          </div>

          {/* Row 3: Masonry-ish */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-6 mb-32 items-start">
            <div className="md:col-span-4 md:mt-24">
              <GalleryImage 
                src={IMAGES[4]} 
                className="w-full aspect-[4/5]" 
                onClick={() => setSelectedImage(IMAGES[4])}
              />
            </div>
            <div className="md:col-span-8">
              <GalleryImage 
                src={IMAGES[5]} 
                className="w-full aspect-[16/10]" 
                onClick={() => setSelectedImage(IMAGES[5])}
                delay={0.2}
              />
            </div>
          </div>

          {/* Row 4: Stacked Collage */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-32">
            <div className="w-full md:w-1/3">
              <GalleryImage 
                src={IMAGES[6]} 
                className="w-full aspect-[3/4]" 
                onClick={() => setSelectedImage(IMAGES[6])}
              />
            </div>
            <div className="w-full md:w-1/2 md:-mb-24">
              <GalleryImage 
                src={IMAGES[7]} 
                className="w-full aspect-[4/5]" 
                onClick={() => setSelectedImage(IMAGES[7])}
                delay={0.2}
              />
            </div>
          </div>

        </div>
      </section>

      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
}

// Helper component for images with scroll reveal and hover effects
function GalleryImage({ 
  src, 
  className, 
  onClick, 
  delay = 0,
  parallax = false
}: { 
  src: string; 
  className: string; 
  onClick: () => void;
  delay?: number;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-10%", "10%"] : ["0%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden group cursor-none ${className}`}
      onClick={onClick}
      data-cursor="view"
    >
      <motion.div style={{ y, height: "100%", width: "100%" }}>
        <motion.img 
          style={{ scale: parallax ? scale : 1 }}
          src={src} 
          alt="Gallery item" 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </motion.div>
      {/* Subtle overlay on hover */}
      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10 pointer-events-none" />
    </motion.div>
  );
}
