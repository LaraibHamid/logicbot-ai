import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-primary text-white border border-primary/80 shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-primary/30",
  secondary:
    "bg-transparent text-white border border-white/10 hover:border-accent/50 hover:bg-white/5",
  ghost:
    "bg-white/5 text-gray-300 border border-white/10 hover:text-white hover:border-accent/40 hover:bg-white/10",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
  icon: Icon,
}) {
  const classes = `inline-flex items-center justify-center gap-2 h-12 px-6 rounded-2xl text-sm font-semibold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon && (
        <span className="flex items-center">
          <Icon size={18} />
        </span>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
