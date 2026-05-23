import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Work", path: "/" },
    { name: "About & Contact", path: "/about" },
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-40 px-6 py-8 md:px-12 mix-blend-difference text-white flex justify-between items-center pointer-events-none"
    >
      <Link to="/" className="pointer-events-auto text-xl font-serif tracking-widest uppercase">
        Irajune
      </Link>

      <div className="flex gap-8 pointer-events-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "text-xs uppercase tracking-[0.2em] font-medium transition-opacity duration-300 relative",
              location.pathname === item.path ? "opacity-100" : "opacity-50 hover:opacity-100"
            )}
          >
            {item.name}
            {location.pathname === item.path && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -bottom-2 left-0 w-full h-[1px] bg-white"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
