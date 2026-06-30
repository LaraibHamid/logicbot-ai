export default function Badge({ children, icon: Icon, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium leading-none text-accent ${className}`}
    >
      {Icon && <Icon size={15} className="shrink-0" />}
      {children}
    </div>
  );
}
