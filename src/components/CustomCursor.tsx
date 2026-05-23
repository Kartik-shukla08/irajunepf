import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("custom-cursor-active");
    setIsVisible(true);

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for elements that should trigger the hover state
      const interactiveElement = target.closest("a, button, [data-cursor]");
      if (interactiveElement) {
        setIsHovering(true);
        const text = interactiveElement.getAttribute("data-cursor");
        setHoverText(text || "");
      } else {
        setIsHovering(false);
        setHoverText("");
      }
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-50 pointer-events-none flex items-center justify-center mix-blend-difference"
      animate={{
        x: position.x - (isHovering ? 40 : 8),
        y: position.y - (isHovering ? 40 : 8),
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    >
      <motion.div
        className={cn(
          "bg-white rounded-full flex items-center justify-center overflow-hidden text-ink font-sans text-[10px] uppercase tracking-widest font-medium",
          isHovering ? "w-20 h-20" : "w-4 h-4"
        )}
        animate={{
          width: isHovering ? 80 : 16,
          height: isHovering ? 80 : 16,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 25,
        }}
      >
        {isHovering && hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
