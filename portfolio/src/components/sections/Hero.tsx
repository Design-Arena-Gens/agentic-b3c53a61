'use client';

import { CSSProperties, useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const roles = ["Data Analyst", "AI Developer", "Automation Builder"];

const floatingShapes = [
  {
    size: 320,
    position: { top: "-12%", left: "-8%" },
    gradient:
      "radial-gradient(circle at 30% 20%, rgba(123, 190, 255, 0.28), transparent 65%)",
  },
  {
    size: 280,
    position: { bottom: "-16%", right: "-15%" },
    gradient:
      "radial-gradient(circle at 70% 80%, rgba(109, 124, 255, 0.32), transparent 60%)",
  },
  {
    size: 220,
    position: { top: "40%", right: "18%" },
    gradient:
      "radial-gradient(circle, rgba(63, 216, 255, 0.35), transparent 60%)",
  },
];

function ParallaxShape({
  depth,
  style,
  springX,
  springY,
  index,
}: {
  depth: number;
  style: CSSProperties;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  index: number;
}) {
  const translateX = useTransform(springX, (value) => value / depth);
  const translateY = useTransform(springY, (value) => value / depth);

  return (
    <motion.div
      style={{ ...style, translateX, translateY }}
      className="parallax-shape"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.9, scale: 1 }}
      transition={{
        opacity: { duration: 1.4, ease: "easeOut" },
        scale: { duration: 1.4, ease: "easeOut" },
      }}
    >
      <motion.div
        animate={{ rotate: [0, 15, -12, 0] }}
        transition={{ duration: 18 + index * 4, repeat: Infinity, ease: "easeInOut" }}
        className="h-full w-full"
      />
    </motion.div>
  );
}

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-7 overflow-hidden text-lg text-gradient">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 font-semibold"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function HeroSection() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 120, damping: 18, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 18, mass: 0.5 });

  const shapeTransforms = useMemo(
    () =>
      floatingShapes.map((shape, idx) => ({
        depth: 1 + idx * 0.45,
        style: {
          position: "absolute",
          width: shape.size,
          height: shape.size,
          background: shape.gradient,
          ...shape.position,
        } as CSSProperties,
        index: idx,
      })),
    []
  );

  useEffect(() => {
    const unsubX = springX.on("change", (value) => {
      const root = document.documentElement;
      root.style.setProperty("--pointer-x", `${value}px`);
    });
    const unsubY = springY.on("change", (value) => {
      const root = document.documentElement;
      root.style.setProperty("--pointer-y", `${value}px`);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY]);

  return (
    <section
      className="relative hero-grid overflow-hidden rounded-[32px] border border-white/10 bg-white/5 px-8 pb-24 pt-28 shadow-[0_30px_120px_rgba(10,15,45,0.45)] sm:px-14 sm:pt-32"
      onPointerMove={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        const offsetX = event.clientX - left - width / 2;
        const offsetY = event.clientY - top - height / 2;
        pointerX.set(offsetX * 0.12);
        pointerY.set(offsetY * 0.12);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      <div className="pointer-events-none absolute inset-0">
        {shapeTransforms.map((shape) => (
          <ParallaxShape
            key={shape.index}
            depth={shape.depth}
            style={shape.style}
            springX={springX}
            springY={springY}
            index={shape.index}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col gap-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-sm text-white/80 backdrop-blur">
          <Sparkles size={16} className="text-[#6d7cff]" />
          Precision-driven insights & intelligent automations
        </div>

        <div className="max-w-3xl space-y-6">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl"
          >
            Veerendra Kumar <span className="text-white/60">(Veeru)</span>
          </motion.h1>
          <motion.p
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="max-w-2xl text-lg text-white/70 sm:text-xl"
          >
            I build data-driven decision systems and AI-powered automation stacks that transform business operations into adaptive, predictive, and self-optimizing ecosystems.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.18 }}
          className="flex flex-wrap items-center gap-6"
        >
          <div className="min-w-[210px]">
            <span className="block text-sm text-white/50">What I do</span>
            <RotatingRole />
          </div>
          <a
            href="#projects"
            className="glow-ring inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20"
          >
            View selected projects
            <ArrowUpRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white hover:text-white"
          >
            Schedule a discovery call
          </a>
        </motion.div>
      </div>
    </section>
  );
}
