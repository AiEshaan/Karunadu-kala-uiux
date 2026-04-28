import { motion, useScroll, useTransform } from 'motion/react';

export function MotionBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotateS = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      <div className="grain-bg" />
      
      {/* Decorative Kannada Scripts - Floating */}
      <motion.div 
        style={{ y: y1, rotate: rotateS }}
        className="absolute top-[15%] -left-12 text-[18vw] font-serif font-black text-art-border opacity-[0.03] flex items-center"
      >
        ಕಲ
      </motion.div>

      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[50%] -right-20 text-[25vw] font-serif font-black text-art-terra opacity-[0.02] rotate-12"
      >
        ಕರ್ನಾಟಕ
      </motion.div>

      <motion.div 
        style={{ y: y3, rotate: -15 }}
        className="absolute bottom-[10%] left-[20%] text-[12vw] font-serif font-black text-art-clay opacity-[0.03]"
      >
        ಸಂಸ್ಕೃತಿ
      </motion.div>

      {/* Dynamic Blob Gradients */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.4, 0.3],
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-art-terra/10 blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
          x: [0, -40, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-art-brand/5 blur-[100px]"
      />

      {/* Fine lines pattern */}
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-art-ink) 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
    </div>
  );
}
