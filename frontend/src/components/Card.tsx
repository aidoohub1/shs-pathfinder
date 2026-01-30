import { motion } from "framer-motion";

type CardProps = {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  hover?: boolean;
};

export default function Card({ children, onClick, style, hover = true }: CardProps) {
  const base = {
    background: "var(--color-bg-card)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--color-border)",
    boxShadow: "0 2px 8px var(--color-shadow)",
    overflow: "hidden",
    ...style,
  };

  if (onClick || hover) {
    return (
      <motion.div
        style={base}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        whileHover={hover ? { y: -4, boxShadow: "0 8px 24px var(--color-shadow-lg)" } : undefined}
        whileTap={onClick ? { scale: 0.98 } : undefined}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {children}
      </motion.div>
    );
  }

  return <div style={base}>{children}</div>;
}
