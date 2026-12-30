import type { ProjectCategory, ProjectStatus } from '../../api/types';
import { CATEGORY_LABELS, STATUS_LABELS } from '../../lib/format';
import { Badge } from '../ui/Badge';

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <Badge tone={status === 'LIVE' ? 'success' : 'outline'}>
      {status === 'LIVE' ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" /> : null}
      {STATUS_LABELS[status] ?? status}
    </Badge>
  );
}

export function CategoryBadge({ category }: { category: ProjectCategory }) {
  return <Badge tone="neutral">{CATEGORY_LABELS[category] ?? category}</Badge>;
}

export function TechTags({ technologies, maxVisible }: { technologies: string[]; maxVisible?: number }) {
  if (technologies.length === 0) return null;
  const shown = maxVisible !== undefined ? technologies.slice(0, maxVisible) : technologies;
  const hidden = maxVisible !== undefined ? technologies.slice(maxVisible) : [];
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {shown.map((tech) => (
        <li key={tech} className="rounded-control border border-line bg-surface-2/60 px-2.5 py-1 font-mono text-xs text-muted">
          {tech}
        </li>
      ))}
      {hidden.length > 0 ? (
        <li
          title={hidden.join(', ')}
          className="rounded-control border border-dashed border-field/60 px-2.5 py-1 font-mono text-xs font-medium text-muted"
        >
          +{hidden.length} more
        </li>
      ) : null}
    </ul>
  );
}
