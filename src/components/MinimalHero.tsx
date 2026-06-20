'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { smoothEasing } from '@/lib/animations';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: smoothEasing,
    },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: smoothEasing,
    },
  },
  hover: {
    y: -4,
    transition: { duration: 0.2 },
  },
};

export default function MinimalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const t = useTranslations('Home.hero');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', reduceMotion ? '0%' : '15%']
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] md:min-h-screen w-full overflow-hidden bg-[var(--color-background-main)]"
    >
      {/* Background imagery with parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/nature_hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-right"
        />
        <Image
          src="/images/nature_hero_phone.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="md:hidden object-cover object-center"
        />
      </motion.div>

      {/* Centered content */}
      <div className="relative z-20 mx-auto flex min-h-[92vh] md:min-h-screen w-full flex-col items-center justify-center px-6 md:px-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center max-w-3xl"
        >
          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-white"
          >
            {t('titleLine1')}
            <br />
            {t('titleLine2')}{' '}
            <span className="relative inline-block whitespace-nowrap">
              {t('highlight')}
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 md:bottom-2 h-[0.1em] bg-[var(--color-accent-green)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.6,
                  duration: 0.8,
                  ease: smoothEasing,
                }}
                style={{ originX: 'left' }}
              />
            </span>
            .
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mb-12 text-base md:text-lg leading-relaxed text-white/85"
          >
            {t('subtitle')}
          </motion.p>

          {/* Primary CTA button */}
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            className="inline-block"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent-green)] text-white font-semibold rounded-lg transition-all duration-300 hover:opacity-90 hover:shadow-xl"
            >
              {t('ctaPrimary')}
              <motion.div
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight size={18} />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? {} : { y: [0, 12, 0] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          repeatType: 'loop' as const,
        }}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 md:block"
      >
        <ChevronDown className="h-5 w-5 text-white/60" />
      </motion.div>
    </section>
  );
}
