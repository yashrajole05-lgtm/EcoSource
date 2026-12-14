import { Inbox, AlertCircle, Lock, FileQuestion, type LucideIcon } from 'lucide-react';
import { Button } from './Button';

interface StateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

function State({ icon: Icon = Inbox, title, description, action }: StateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage-100">
        <Icon className="h-6 w-6 text-ink-400" />
      </div>
      <h3 className="text-sm font-semibold text-ink-800">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-ink-500">{description}</p>}
      {action && (
        <Button size="sm" className="mt-4" onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  );
}

export function EmptyState(props: StateProps) {
  return <State {...props} />;
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <State
      icon={AlertCircle}
      title="Something went wrong"
      description="We couldn't load this data. Please try again."
      action={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
    />
  );
}

export function ForbiddenState() {
  return (
    <State
      icon={Lock}
      title="Access restricted"
      description="You don't have permission to view this page. Contact your administrator if you believe this is an error."
    />
  );
}

export function NotFoundState() {
  return (
    <State
      icon={FileQuestion}
      title="Not found"
      description="The resource you're looking for doesn't exist or has been removed."
    />
  );
}
