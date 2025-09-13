import React from 'react';
import { motion } from 'framer-motion';
import { Circle } from 'lucide-react';


const FallingHearts = ({ children }) => {
  const circles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    initialX: Math.random() * 100, 
    initialDelay: Math.random() * 5,
    duration: 10 + Math.random() * 15,
    size:  Math.random() * 24,
    opacity: 0.3 + Math.random() * 0.4,
  }));

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {circles.map((circle) => (
        <motion.div
          key={circle.id}
          className="absolute text-blue/60"
          initial={{
            x: `${circle.initialX}vw`,
            y: -50,
            scale: 0,
            opacity: 0,
          }}
          animate={{
            y: '110vh',
            scale: [0, 1, 0.8, 1],
            opacity: [0, circle.opacity, circle.opacity, 0],
            x: [
              `${circle.initialX}vw`,
              `${circle.initialX + (Math.random() * 20 - 10)}vw`,
              `${circle.initialX + (Math.random() * 30 - 15)}vw`,
            ],
          }}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            delay: circle.initialDelay,
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{
            width: circle.size,
            height: circle.size,
          }}
        >
          <Circle
            className="w-full h-full"
            fill="currentColor"
          />
        </motion.div>
      ))}
      {children}
    </div>
  );
};

export default FallingHearts;