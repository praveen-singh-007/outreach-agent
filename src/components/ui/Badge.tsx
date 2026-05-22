// components/ui/Badge.tsx

interface BadgeProps {
  children: React.ReactNode;
  variant?: "neutral" | "success" | "error" | "warning";
}

export default function Badge({
  children,
  variant = "neutral",
}: BadgeProps) {
  const variantClasses = {
    neutral: "bg-dark-4 text-light-3",
    success: "bg-green-500/20 text-green-400",
    error: "bg-red-500/20 text-red-400",
    warning: "bg-yellow-500/20 text-yellow-400",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-md text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}