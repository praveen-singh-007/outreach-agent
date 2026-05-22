// components/ui/EmptyState.tsx

import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  const defaultIcon = <Inbox size={48} />;
  
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <div className="text-4xl">{icon || defaultIcon}</div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-light-1">{title}</h3>
        {description && <p className="text-sm text-light-3">{description}</p>}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 rounded-lg bg-primary-500 px-6 py-2 text-sm font-medium text-light-1 hover:bg-primary-600"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
