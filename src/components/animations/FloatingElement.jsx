import { motion } from 'framer-motion';

export default function FloatingElement({
  children,
  className,
  duration = 6,
  distance = 20,
  delay = 0,
  rotation = 2,
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-distance / 2, distance / 2, -distance / 2],
        rotate: [-rotation, rotation, -rotation],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
