'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export const MotionSection = ({ children, className, id, delay = 0 }: MotionSectionProps) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 150, rotateX: 45, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 1.5, 
        delay, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={className}
      style={{ perspective: '3000px', transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.section>
  );
};
