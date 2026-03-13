import { useState, useRef } from "react";
import { motion } from "motion/react";

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-32 px-6 md:px-8 max-w-7xl mx-auto">
      <div 
        className="relative aspect-video w-full overflow-hidden bg-white/5 group cursor-pointer"
        onClick={handlePlay}
      >
        <video 
          ref={videoRef}
          src="https://res.cloudinary.com/dtbm0rzxc/video/upload/v1773399176/8533110-uhd_3840_2160_25fps_ztz8sa.mp4"
          className={`w-full h-full object-cover object-center transition-all duration-700 ${isPlaying ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'}`}
          loop
          muted
          playsInline
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/20">
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-24 h-24 md:w-32 md:h-32 bg-foreground text-background rounded-full flex items-center justify-center font-display text-xl uppercase tracking-tighter"
            >
              Play
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
