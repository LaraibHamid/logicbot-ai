import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const x = useSpring(mouseX, { stiffness: 100, damping: 28 });
  const y = useSpring(mouseY, { stiffness: 100, damping: 28 });

  const handleMove = (e) => {
    mouseX.set(e.clientX - 200);
    mouseY.set(e.clientY - 200);
  };

  return (
    <div
      onMouseMove={handleMove}
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ x, y }}
        className="absolute h-[400px] w-[400px] rounded-full bg-primary/8 blur-3xl"
      />
    </div>
  );
}
