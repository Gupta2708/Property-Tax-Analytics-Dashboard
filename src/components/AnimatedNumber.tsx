import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

type AnimatedNumberProps = {
  value: number;
  formatter?: (value: number) => string;
};

export function AnimatedNumber({ value, formatter = (item) => Math.round(item).toLocaleString("en-IN") }: AnimatedNumberProps) {
  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (latest) => formatter(latest));

  useEffect(() => {
    const controls = animate(motionValue, value, { duration: 0.9, ease: "easeOut" });
    return controls.stop;
  }, [motionValue, value]);

  return <motion.span>{display}</motion.span>;
}
