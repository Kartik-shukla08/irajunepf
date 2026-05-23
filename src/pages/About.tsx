import { motion } from "motion/react";

export default function About() {
  return (
    <div className="bg-ink text-paper min-h-screen pt-32 px-6 md:px-12 lg:px-24 pb-24">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
        
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2"
        >
          <div className="aspect-[3/4] w-full overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop" 
              alt="Portrait" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2 flex flex-col justify-center"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight mb-12">
            The Artist
          </h1>
          
          <div className="space-y-6 text-white/70 font-sans font-light leading-relaxed text-lg mb-16 max-w-xl">
            <p>
              Based between Paris and New York, my work explores the intersection of light, shadow, and human emotion. I believe photography is not just about capturing what is there, but revealing what is felt.
            </p>
            <p>
              With a background in fine arts and cinematic direction, every frame is meticulously composed to tell a story that transcends the immediate moment.
            </p>
          </div>

          <div className="w-full h-[1px] bg-white/10 mb-16" />

          <h2 className="text-2xl font-serif font-light mb-8">Inquiries</h2>
          
          <form className="space-y-8 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input 
                type="text" 
                id="name"
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-white transition-colors peer placeholder-transparent"
                placeholder="Name"
              />
              <label htmlFor="name" className="absolute left-0 -top-4 text-xs text-white/50 uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/80">
                Name
              </label>
            </div>
            
            <div className="relative">
              <input 
                type="email" 
                id="email"
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-white transition-colors peer placeholder-transparent"
                placeholder="Email"
              />
              <label htmlFor="email" className="absolute left-0 -top-4 text-xs text-white/50 uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/80">
                Email
              </label>
            </div>

            <div className="relative">
              <textarea 
                id="message"
                rows={3}
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-white transition-colors peer placeholder-transparent resize-none"
                placeholder="Message"
              />
              <label htmlFor="message" className="absolute left-0 -top-4 text-xs text-white/50 uppercase tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white/80">
                Message
              </label>
            </div>

            <button 
              type="submit"
              className="mt-8 px-8 py-3 border border-white/30 rounded-full text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-ink transition-colors duration-300"
            >
              Send Message
            </button>
          </form>

          <div className="mt-24 flex gap-8 text-xs uppercase tracking-[0.2em] text-white/50">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Behance</a>
            <a href="mailto:hello@example.com" className="hover:text-white transition-colors">hello@example.com</a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
